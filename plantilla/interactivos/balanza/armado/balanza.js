var Hr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Gr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Vm=0,Lh=1,jm=2;var Go=1,Wm=2,ms=3,Ui=0,Zt=1,vn=2,Bi=0,fa=1,gi=2,Ih=3,Dh=4,qm=5;var gs=100,Xm=101,Ym=102,Km=103,Jm=104,$m=200,Zm=201,Qm=202,eg=203,tg=204,ng=205,ig=206,rg=207,ag=208,sg=209,og=210,lg=211,cg=212,ug=213,hg=214,Nh=0,Oh=1,Fh=2,Uc=3,Uh=4,Bh=5,zh=6,kh=7,dg=0,pg=1,fg=2,zi=0,Hh=1,Gh=2,Vh=3,jh=4,Wh=5,qh=6,Xh=7;var Vo=301,vs=302,Bc=303,zc=304,ma=1e3,bs=1001,kc=1002,vi=1003,Hc=1004;var ga=1005;var bn=1006,_s=1007;var bi=1008;var _i=1009,mg=1010,gg=1011,jo=1012,Yh=1013,Vr=1014,br=1015,ki=1016,Kh=1017,Jh=1018,va=1020,vg=35902,bg=35899,_g=1021,xg=1022,Hi=1023,xs=1026,jr=1027,yg=1028,$h=1029,ba=1030,Zh=1031;var Qh=1033,Gc=33776,Vc=33777,jc=33778,Wc=33779,ed=35840,td=35841,nd=35842,id=35843,rd=36196,ad=37492,sd=37496,od=37488,ld=37489,qc=37490,cd=37491,ud=37808,hd=37809,dd=37810,pd=37811,fd=37812,md=37813,gd=37814,vd=37815,bd=37816,_d=37817,xd=37818,yd=37819,Md=37820,Sd=37821,Ed=36492,Td=36494,wd=36495,Ad=36283,Rd=36284,Xc=36285,Cd=36286;var Pd=2300,Yc=2301;var Ld=0,Wo=1,ys=2;var Id=0,Mg=1,_a="",un="srgb",Pn="srgb-linear",Dd="linear",wt="srgb";var Sg=512,Eg=513,Tg=514,Nd=515,wg=516,Ag=517,Od=518,Fd=519;var Ud="300 es",Bd=2e3;function Ab(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Rb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rg(){let i=Xa("canvas");return i.style.display="block",i}var Yf={},Ya=null;function po(...i){let e="THREE."+i.shift();Ya?Ya("log",e,...i):console.log(e,...i)}function Cg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){let e="THREE."+(i=Cg(i)).shift();if(Ya)Ya("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){let e="THREE."+(i=Cg(i)).shift();if(Ya)Ya("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function aa(...i){let e=i.join(" ");e in Yf||(Yf[e]=!0,Ge(...i))}function Pg(i,e,t){return new Promise(function(n,r){setTimeout(function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}},t)})}var Lg={[Nh]:0,[Fh]:6,[Uh]:4,[Uc]:5,[Oh]:1,[zh]:2,[kh]:7,[Bh]:3},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kf=1234567,Wa=Math.PI/180,sa=180/Math.PI;function xi(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(fn[255&i]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[255&e]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[63&t|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[255&n]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function zd(i,e){return(i%e+e)%e}function Cb(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Pb(i,e,t){return i!==e?(t-i)/(e-i):0}function co(i,e,t){return(1-t)*i+t*e}function Lb(i,e,t,n){return co(i,e,1-Math.exp(-t*n))}function Ib(i,e=1){return e-Math.abs(zd(i,2*e)-e)}function Db(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)}function Nb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)}function Ob(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Fb(i,e){return i+Math.random()*(e-i)}function Ub(i){return i*(.5-Math.random())}function Bb(i){i!==void 0&&(Kf=i);let e=Kf+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function zb(i){return i*Wa}function kb(i){return i*sa}function Hb(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Gb(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vb(i,e,t,n,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+n)/2),u=s((e+n)/2),h=a((e-n)/2),f=s((e-n)/2),d=a((n-e)/2),p=s((n-e)/2);switch(r){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*u,o*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Kc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hd(i,e){if(e.constructor===Float32Array)return i;let t=Kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Gd(i,e){if(e.constructor===Float32Array)return i;let t=Kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ln={DEG2RAD:Wa,RAD2DEG:sa,generateUUID:xi,clamp:st,euclideanModulo:zd,mapLinear:Cb,inverseLerp:Pb,lerp:co,damp:Lb,pingpong:Ib,smoothstep:Db,smootherstep:Nb,randInt:Ob,randFloat:Fb,randFloatSpread:Ub,seededRandom:Bb,degToRad:zb,radToDeg:kb,isPowerOfTwo:Hb,ceilPowerOfTwo:Gb,floorPowerOfTwo:kd,setQuaternionFromProperEuler:Vb,normalize:Gd,denormalize:Hd},Xd=class Xd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xd.prototype.isVector2=!0;var te=Xd,Mt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=a[s+0],d=a[s+1],p=a[s+2],v=a[s+3];if(h!==v||l!==f||c!==d||u!==p){let g=l*f+c*d+u*p+h*v;g<0&&(f=-f,d=-d,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let b=Math.acos(g),_=Math.sin(b);m=Math.sin(m*b)/_,l=l*m+f*(o=Math.sin(o*b)/_),c=c*m+d*o,u=u*m+p*o,h=h*m+v*o}else{l=l*m+f*o,c=c*m+d*o,u=u*m+p*o,h=h*m+v*o;let b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,a,s){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=a[s],f=a[s+1],d=a[s+2],p=a[s+3];return e[t]=o*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-o*d,e[t+2]=c*p+u*d+o*f-l*h,e[t+3]=u*p-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(a/2),f=l(n/2),d=l(r/2),p=l(a/2);switch(s){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(a-c)*d,this._z=(s-r)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+s)/d,this._z=(a+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(a-c)/d,this._x=(r+s)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(s-r)/d,this._x=(a+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+s*o+r*c-a*l,this._y=r*u+s*l+a*o-n*c,this._z=a*u+s*c+n*l-r*o,this._w=s*u-n*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,a=-a,s=-s,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Yd=class Yd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*n),u=2*(o*t-a*r),h=2*(a*n-s*t);return this.x=t+l*c+s*h-o*u,this.y=n+l*u+o*c-a*h,this.z=r+l*h+a*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-n*l,this.z=n*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wu.copy(this).projectOnVector(e),this.sub(Wu)}reflect(e){return this.sub(Wu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yd.prototype.isVector3=!0;var w=Yd,Wu=new w,Jf=new Mt,Kd=class Kd{constructor(e,t,n,r,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c)}set(e,t,n,r,a,s,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=n,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],v=r[0],g=r[3],m=r[6],b=r[1],_=r[4],x=r[7],S=r[2],M=r[5],y=r[8];return a[0]=s*v+o*b+l*S,a[3]=s*g+o*_+l*M,a[6]=s*m+o*x+l*y,a[1]=c*v+u*b+h*S,a[4]=c*g+u*_+h*M,a[7]=c*m+u*x+h*y,a[2]=f*v+d*b+p*S,a[5]=f*g+d*_+p*M,a[8]=f*m+d*x+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*o*c-n*a*u+n*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*s-o*c,f=o*l-u*a,d=c*a-s*l,p=t*h+n*f+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=h*v,e[1]=(r*c-u*n)*v,e[2]=(o*n-r*s)*v,e[3]=f*v,e[4]=(u*t-r*l)*v,e[5]=(r*a-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(s*t-n*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return aa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qu.makeScale(e,t)),this}rotate(e){return aa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qu.makeRotation(-e)),this}translate(e,t){return aa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Kd.prototype.isMatrix3=!0;var Qe=Kd,qu=new Qe,$f=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zf=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jb(){let i={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer==="srgb"&&(r.r=hr(r.r),r.g=hr(r.g),r.b=hr(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(r.r=qa(r.r),r.g=qa(r.g),r.b=qa(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?"linear":this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pn]:{primaries:e,whitePoint:n,transfer:"linear",toXYZ:$f,fromXYZ:Zf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[un]:{primaries:e,whitePoint:n,transfer:"srgb",toXYZ:$f,fromXYZ:Zf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),i}var ht=jb();function hr(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function qa(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Da,ic=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Da===void 0&&(Da=Xa("canvas")),Da.width=e.width,Da.height=e.height;let r=Da.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Da}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*hr(a[s]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*hr(t[n]/255)):t[n]=hr(t[n]);return{data:t,width:e.width,height:e.height}}return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wb=0,Ka=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wb++}),this.uuid=xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Xu(r[s].image)):a.push(Xu(r[s]))}else a=Xu(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function Xu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ic.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var qb=0,Yu=new w,Jt=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qb++}),this.uuid=xi(),this.name="",this.source=new Ka(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yu).x}get height(){return this.source.getSize(Yu).y}get depth(){return this.source.getSize(Yu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n:Ge(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null,Jt.DEFAULT_MAPPING=300,Jt.DEFAULT_ANISOTROPY=1;var Jd=class Jd{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(d+1)/2,S=(m+1)/2,M=(u+f)/4,y=(h+v)/4,T=(p+g)/4;return _>x&&_>S?_<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(_),r=M/n,a=y/n):x>S?x<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(x),n=M/r,a=T/r):S<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(S),n=y/a,r=T/a),this.set(n,r,a,t),this}let b=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(h-v)/b,this.z=(f-u)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jd.prototype.isVector4=!0;var St=Jd,rc=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=new Jt({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ka(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends rc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fo=class extends Jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ac=class extends Jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Fc=class Fc{constructor(e,t,n,r,a,s,o,l,c,u,h,f,d,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c,u,h,f,d,p,v,g)}set(e,t,n,r,a,s,o,l,c,u,h,f,d,p,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=a,m[5]=s,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Na.setFromMatrixColumn(e,0).length(),a=1/Na.setFromMatrixColumn(e,1).length(),s=1/Na.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let f=s*u,d=s*h,p=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=p+d*c,t[10]=s*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f+v*o,t[4]=p*o-d,t[8]=s*c,t[1]=s*h,t[5]=s*u,t[9]=-o,t[2]=d*o-p,t[6]=v+f*o,t[10]=s*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f-v*o,t[4]=-s*h,t[8]=p+d*o,t[1]=d+p*o,t[5]=s*u,t[9]=v-f*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let f=s*u,d=s*h,p=o*u,v=o*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let f=s*l,d=s*c,p=o*l,v=o*c;t[0]=l*u,t[4]=v-f*h,t[8]=p*h+d,t[1]=h,t[5]=s*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-v*h}else if(e.order==="XZY"){let f=s*l,d=s*c,p=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=s*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=o*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xb,e,Yb)}lookAt(e,t,n){let r=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Cr.crossVectors(n,Hn),Cr.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Cr.crossVectors(n,Hn)),Cr.normalize(),Al.crossVectors(Hn,Cr),r[0]=Cr.x,r[4]=Al.x,r[8]=Hn.x,r[1]=Cr.y,r[5]=Al.y,r[9]=Hn.y,r[2]=Cr.z,r[6]=Al.z,r[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],b=n[3],_=n[7],x=n[11],S=n[15],M=r[0],y=r[4],T=r[8],P=r[12],R=r[1],H=r[5],N=r[9],B=r[13],j=r[2],Y=r[6],q=r[10],U=r[14],V=r[3],oe=r[7],de=r[11],Te=r[15];return a[0]=s*M+o*R+l*j+c*V,a[4]=s*y+o*H+l*Y+c*oe,a[8]=s*T+o*N+l*q+c*de,a[12]=s*P+o*B+l*U+c*Te,a[1]=u*M+h*R+f*j+d*V,a[5]=u*y+h*H+f*Y+d*oe,a[9]=u*T+h*N+f*q+d*de,a[13]=u*P+h*B+f*U+d*Te,a[2]=p*M+v*R+g*j+m*V,a[6]=p*y+v*H+g*Y+m*oe,a[10]=p*T+v*N+g*q+m*de,a[14]=p*P+v*B+g*U+m*Te,a[3]=b*M+_*R+x*j+S*V,a[7]=b*y+_*H+x*Y+S*oe,a[11]=b*T+_*N+x*q+S*de,a[15]=b*P+_*B+x*U+S*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],v=e[7],g=e[11],m=e[15],b=l*d-c*f,_=o*d-c*h,x=o*f-l*h,S=s*d-c*u,M=s*f-l*u,y=s*h-o*u;return t*(v*b-g*_+m*x)-n*(p*b-g*S+m*M)+r*(p*_-v*S+m*y)-a*(p*x-v*M+g*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],s=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(s*u-o*c)-n*(a*u-o*l)+r*(a*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],v=e[13],g=e[14],m=e[15],b=t*o-n*s,_=t*l-r*s,x=t*c-a*s,S=n*l-r*o,M=n*c-a*o,y=r*c-a*l,T=u*v-h*p,P=u*g-f*p,R=u*m-d*p,H=h*g-f*v,N=h*m-d*v,B=f*m-d*g,j=b*B-_*N+x*H+S*R-M*P+y*T;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/j;return e[0]=(o*B-l*N+c*H)*Y,e[1]=(r*N-n*B-a*H)*Y,e[2]=(v*y-g*M+m*S)*Y,e[3]=(f*M-h*y-d*S)*Y,e[4]=(l*R-s*B-c*P)*Y,e[5]=(t*B-r*R+a*P)*Y,e[6]=(g*x-p*y-m*_)*Y,e[7]=(u*y-f*x+d*_)*Y,e[8]=(s*N-o*R+c*T)*Y,e[9]=(n*R-t*N-a*T)*Y,e[10]=(p*M-v*x+m*b)*Y,e[11]=(h*x-u*M-d*b)*Y,e[12]=(o*P-s*H-l*T)*Y,e[13]=(t*H-n*P+r*T)*Y,e[14]=(v*_-p*S-g*b)*Y,e[15]=(u*S-h*_+f*b)*Y,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,l=e.z,c=a*s,u=a*o;return this.set(c*s+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*s,0,c*l-r*o,u*l+r*s,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,u=s+s,h=o+o,f=a*c,d=a*u,p=a*h,v=s*u,g=s*h,m=o*h,b=l*c,_=l*u,x=l*h,S=n.x,M=n.y,y=n.z;return r[0]=(1-(v+m))*S,r[1]=(d+x)*S,r[2]=(p-_)*S,r[3]=0,r[4]=(d-x)*M,r[5]=(1-(f+m))*M,r[6]=(g+b)*M,r[7]=0,r[8]=(p+_)*y,r[9]=(g-b)*y,r[10]=(1-(f+v))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let s=Na.set(r[0],r[1],r[2]).length(),o=Na.set(r[4],r[5],r[6]).length(),l=Na.set(r[8],r[9],r[10]).length();a<0&&(s=-s),ui.copy(this);let c=1/s,u=1/o,h=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=u,ui.elements[5]*=u,ui.elements[6]*=u,ui.elements[8]*=h,ui.elements[9]*=h,ui.elements[10]*=h,t.setFromRotationMatrix(ui),n.x=s,n.y=o,n.z=l,this}makePerspective(e,t,n,r,a,s,o=2e3,l=!1){let c=this.elements,u=2*a/(t-e),h=2*a/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),p,v;if(l)p=a/(s-a),v=s*a/(s-a);else if(o===2e3)p=-(s+a)/(s-a),v=-2*s*a/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),v=-s*a/(s-a)}return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=2e3,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),p,v;if(l)p=1/(s-a),v=s/(s-a);else if(o===2e3)p=-2/(s-a),v=-(s+a)/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);p=-1/(s-a),v=-a/(s-a)}return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Fc.prototype.isMatrix4=!0;var He=Fc,Na=new w,ui=new He,Xb=new w(0,0,0),Yb=new w(1,1,1),Cr=new w,Al=new w,Hn=new w,Qf=new He,em=new Mt,Pi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-st(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return em.setFromEuler(this),this.setFromQuaternion(em,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var Ja=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Kb=0,tm=new w,Oa=new Mt,nr=new He,Rl=new w,Qs=new w,Jb=new w,$b=new Mt,nm=new w(1,0,0),im=new w(0,1,0),rm=new w(0,0,1),am={type:"added"},Zb={type:"removed"},Fa={type:"childadded",child:null},Ku={type:"childremoved",child:null},Bt=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kb++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new w,t=new Pi,n=new Mt,r=new w(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new He},normalMatrix:{value:new Qe}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oa.setFromAxisAngle(e,t),this.quaternion.multiply(Oa),this}rotateOnWorldAxis(e,t){return Oa.setFromAxisAngle(e,t),this.quaternion.premultiply(Oa),this}rotateX(e){return this.rotateOnAxis(nm,e)}rotateY(e){return this.rotateOnAxis(im,e)}rotateZ(e){return this.rotateOnAxis(rm,e)}translateOnAxis(e,t){return tm.copy(e).applyQuaternion(this.quaternion),this.position.add(tm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nm,e)}translateY(e){return this.translateOnAxis(im,e)}translateZ(e){return this.translateOnAxis(rm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rl.copy(e):Rl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(Qs,Rl,this.up):nr.lookAt(Rl,Qs,this.up),this.quaternion.setFromRotationMatrix(nr),r&&(nr.extractRotation(r.matrixWorld),Oa.setFromRotationMatrix(nr),this.quaternion.premultiply(Oa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(am),Fa.child=e,this.dispatchEvent(Fa),Fa.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zb),Ku.child=e,this.dispatchEvent(Ku),Ku.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(am),Fa.child=e,this.dispatchEvent(Fa),Fa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,e,Jb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,$b,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),h=s(e.shapes),f=s(e.skeletons),d=s(e.animations),p=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=r,n;function s(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Bt.DEFAULT_UP=new w(0,1,0),Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yt=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qb={type:"move"},$a=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qb)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ig={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pr={h:0,s:0,l:0},Cl={h:0,s:0,l:0};function Ju(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ht.workingColorSpace){if(e=zd(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=Ju(s,a,e+1/3),this.g=Ju(s,a,e),this.b=Ju(s,a,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t="srgb"){function n(a){a!==void 0&&parseFloat(a)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Ig[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}copyLinearToSRGB(e){return this.r=qa(e.r),this.g=qa(e.g),this.b=qa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return ht.workingToColorSpace(mn.copy(this),e),65536*Math.round(st(255*mn.r,0,255))+256*Math.round(st(255*mn.g,0,255))+Math.round(st(255*mn.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(mn.copy(this),t);let n=mn.r,r=mn.g,a=mn.b,s=Math.max(n,r,a),o=Math.min(n,r,a),l,c,u=(o+s)/2;if(o===s)l=0,c=0;else{let h=s-o;switch(c=u<=.5?h/(s+o):h/(2-s-o),s){case n:l=(r-a)/h+(r<a?6:0);break;case r:l=(a-n)/h+2;break;case a:l=(n-r)/h+4}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e="srgb"){ht.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,r=mn.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(Pr),this.setHSL(Pr.h+e,Pr.s+t,Pr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pr),e.getHSL(Cl);let n=co(Pr.h,Cl.h,t),r=co(Pr.s,Cl.s,t),a=co(Pr.l,Cl.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Fe;Fe.NAMES=Ig;var Or=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hi=new w,ir=new w,$u=new w,rr=new w,Ua=new w,Ba=new w,sm=new w,Zu=new w,Qu=new w,eh=new w,th=new St,nh=new St,ih=new St,lr=class i{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),hi.subVectors(e,t),r.cross(hi);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){hi.subVectors(r,t),ir.subVectors(n,t),$u.subVectors(e,t);let s=hi.dot(hi),o=hi.dot(ir),l=hi.dot($u),c=ir.dot(ir),u=ir.dot($u),h=s*c-o*o;if(h===0)return a.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,p=(s*u-o*l)*f;return a.set(1-d-p,p,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,rr)!==null&&rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(e,t,n,r,a,s,o,l){return this.getBarycoord(e,t,n,r,rr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,rr.x),l.addScaledVector(s,rr.y),l.addScaledVector(o,rr.z),l)}static getInterpolatedAttribute(e,t,n,r,a,s){return th.setScalar(0),nh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(e,t),nh.fromBufferAttribute(e,n),ih.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(th,a.x),s.addScaledVector(nh,a.y),s.addScaledVector(ih,a.z),s}static isFrontFacing(e,t,n,r){return hi.subVectors(n,t),ir.subVectors(e,t),hi.cross(ir).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),.5*hi.cross(ir).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,s,o;Ua.subVectors(r,n),Ba.subVectors(a,n),Zu.subVectors(e,n);let l=Ua.dot(Zu),c=Ba.dot(Zu);if(l<=0&&c<=0)return t.copy(n);Qu.subVectors(e,r);let u=Ua.dot(Qu),h=Ba.dot(Qu);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return s=l/(l-u),t.copy(n).addScaledVector(Ua,s);eh.subVectors(e,a);let d=Ua.dot(eh),p=Ba.dot(eh);if(p>=0&&d<=p)return t.copy(a);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ba,o);let g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return sm.subVectors(a,r),o=(h-u)/(h-u+(d-p)),t.copy(r).addScaledVector(sm,o);let m=1/(g+v+f);return s=v*m,o=f*m,t.copy(n).addScaledVector(Ua,s).addScaledVector(Ba,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xt=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,di):di.fromBufferAttribute(a,s),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pl.copy(n.boundingBox)),Pl.applyMatrix4(e.matrixWorld),this.union(Pl)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(eo),Ll.subVectors(this.max,eo),za.subVectors(e.a,eo),ka.subVectors(e.b,eo),Ha.subVectors(e.c,eo),Lr.subVectors(ka,za),Ir.subVectors(Ha,ka),ta.subVectors(za,Ha);let t=[0,-Lr.z,Lr.y,0,-Ir.z,Ir.y,0,-ta.z,ta.y,Lr.z,0,-Lr.x,Ir.z,0,-Ir.x,ta.z,0,-ta.x,-Lr.y,Lr.x,0,-Ir.y,Ir.x,0,-ta.y,ta.x,0];return!!rh(t,za,ka,Ha,Ll)&&(t=[1,0,0,0,1,0,0,0,1],!!rh(t,za,ka,Ha,Ll)&&(Il.crossVectors(Lr,Ir),t=[Il.x,Il.y,Il.z],rh(t,za,ka,Ha,Ll)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(di).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ar)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ar=[new w,new w,new w,new w,new w,new w,new w,new w],di=new w,Pl=new xt,za=new w,ka=new w,Ha=new w,Lr=new w,Ir=new w,ta=new w,eo=new w,Ll=new w,Il=new w,na=new w;function rh(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){na.fromArray(i,a);let o=r.x*Math.abs(na.x)+r.y*Math.abs(na.y)+r.z*Math.abs(na.z),l=e.dot(na),c=t.dot(na),u=n.dot(na);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Cw=e_();function e_(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;!(8388608&c);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,a[l]=c|u}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var Xt=new w,Dl=new te,t_=0,Vt=class extends pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:t_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Kc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Dl.fromBufferAttribute(this,t),Dl.applyMatrix3(e),this.setXY(t,Dl.x,Dl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gd(e,this.array)}};var mo=class extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var go=class extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},n_=new xt,to=new w,ah=new w,cn=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):n_.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);let t=to.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(to,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ah.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(ah)),this.expandByPoint(to.copy(e.center).sub(ah))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},i_=0,Jn=new He,sh=new Bt,Ga=new w,Gn=new xt,no=new xt,sn=new w,vt=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ab(e)?go:mo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Qe().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return sh.lookAt(e),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ga).negate(),this.translate(Ga.x,Ga.y,Ga.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];Gn.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new w,1/0);if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];no.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Gn.min,no.min),Gn.expandByPoint(sn),sn.addVectors(Gn.max,no.max),Gn.expandByPoint(sn)):(Gn.expandByPoint(no.min),Gn.expandByPoint(no.max))}Gn.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)sn.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(sn));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)sn.fromBufferAttribute(o,c),l&&(Ga.fromBufferAttribute(e,c),sn.add(Ga)),r=Math.max(r,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");s!==void 0&&s.count===n.count||(s=new Vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new w,l[P]=new w;let u=new w,h=new w,f=new w,d=new te,p=new te,v=new te,g=new w,m=new w;function b(P,R,H){c[P]=c[R]=c[H]=1,u.fromBufferAttribute(n,P),h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,H),d.fromBufferAttribute(a,P),p.fromBufferAttribute(a,R),v.fromBufferAttribute(a,H),h.sub(u),f.sub(u),p.sub(d),v.sub(d);let N=1/(p.x*v.y-v.x*p.y);isFinite(N)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(N),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(N),o[P].add(g),o[R].add(g),o[H].add(g),l[P].add(m),l[R].add(m),l[H].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,R=_.length;P<R;++P){let H=_[P],N=H.start;for(let B=N,j=N+H.count;B<j;B+=3)b(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let x=new w,S=new w,M=new w,y=new w;function T(P){M.fromBufferAttribute(r,P),y.copy(M);let R=o[P];x.copy(R),x.sub(M.multiplyScalar(M.dot(R))).normalize(),S.crossVectors(y,R);let H=S.dot(l[P])<0?-1:1;s.setXYZW(P,x.x,x.y,x.z,H)}for(let P=0,R=n.count;P<R;++P)c[P]&&T(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Vt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new w,a=new w,s=new w,o=new w,l=new w,c=new w,u=new w,h=new w;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,p),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,g),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let v=0,g=l.length;v<g;v++){d=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*u;for(let m=0;m<u;m++)f[p++]=c[d++]}return new Vt(f,u,h)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],n);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,h=c.length;u<h;u++){let f=e(c[u],n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],h=a[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,u=s.length;c<u;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Za=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=om(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=om(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function om(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=xi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Mn=new w,Qa=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?Kc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){po("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){po("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gd(e,this.data.array)}},oh=new w,r_=new w,a_=new Qe,ln=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=oh.subVectors(n,t).cross(r_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(oh),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||a_.getNormalMatrix(e),r=this.coplanarPoint(oh).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var s_=0,Cn=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s_++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:Ge(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ln().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Pw=new w,Lw=new w,Iw=new w,Dw=new te,Nw=new te,Ow=new He,Fw=new w,Uw=new w,Bw=new w,zw=new te,kw=new te,Hw=new te;var Gw=new w,Vw=new w;var sr=new w,lh=new w,Nl=new w,Ol=new w,Li=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sr.copy(this.origin).addScaledVector(this.direction,t),sr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){lh.copy(e).add(t).multiplyScalar(.5),Nl.copy(t).sub(e).normalize(),Ol.copy(this.origin).sub(lh);let a=.5*e.distanceTo(t),s=-this.direction.dot(Nl),o=Ol.dot(this.direction),l=-Ol.dot(Nl),c=Ol.lengthSq(),u=Math.abs(1-s*s),h,f,d,p;if(u>0)if(h=s*l-o,f=s*o-l,p=a*u,h>=0)if(f>=-p)if(f<=p){let v=1/u;h*=v,f*=v,d=h*(h+s*f+2*o)+f*(s*h+f+2*l)+c}else f=a,h=Math.max(0,-(s*f+o)),d=-h*h+f*(f+2*l)+c;else f=-a,h=Math.max(0,-(s*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-s*a+o)),f=h>0?-a:Math.min(Math.max(-a,-l),a),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-a,-l),a),d=f*(f+2*l)+c):(h=Math.max(0,-(s*a+o)),f=h>0?a:Math.min(Math.max(-a,-l),a),d=-h*h+f*(f+2*l)+c);else f=s>0?-a:a,h=Math.max(0,-(s*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(lh).addScaledVector(Nl,f),d}intersectSphere(e,t){if(e.radius<0)return null;sr.subVectors(e.center,this.origin);let n=sr.dot(this.direction),r=sr.dot(sr)-n*n,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(a=(e.min.y-f.y)*u,s=(e.max.y-f.y)*u):(a=(e.max.y-f.y)*u,s=(e.min.y-f.y)*u),n>s||a>r?null:((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,sr)!==null}intersectTriangle(e,t,n,r,a){let s=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-s.x,f=e.y-s.y,d=e.z-s.z,p=t.x-s.x,v=t.y-s.y,g=t.z-s.z,m=n.x-s.x,b=n.y-s.y,_=n.z-s.z,x=Math.abs(l),S=Math.abs(c),M=Math.abs(u),y,T,P,R,H,N,B,j,Y,q,U,V;if(x>=S&&x>=M?(P=l,N=h,Y=p,V=m,l>=0?(y=c,T=u,R=f,H=d,B=v,j=g,q=b,U=_):(y=u,T=c,R=d,H=f,B=g,j=v,q=_,U=b)):S>=M?(P=c,N=f,Y=v,V=b,c>=0?(y=u,T=l,R=d,H=h,B=g,j=p,q=_,U=m):(y=l,T=u,R=h,H=d,B=p,j=g,q=m,U=_)):(P=u,N=d,Y=g,V=_,u>=0?(y=l,T=c,R=h,H=f,B=p,j=v,q=m,U=b):(y=c,T=l,R=f,H=h,B=v,j=p,q=b,U=m)),P===0)return null;let oe=y/P,de=T/P,Te=R-oe*N,J=H-de*N,he=B-oe*Y,me=j-de*Y,ge=q-oe*V,Ae=U-de*V,be=ge*me-Ae*he,Le=Te*Ae-J*ge,pe=he*J-me*Te;if(r){if(be<0||Le<0||pe<0)return null}else if((be<0||Le<0||pe<0)&&(be>0||Le>0||pe>0))return null;let Ce=be+Le+pe;if(Ce===0)return null;let ne=1/P*(be*N+Le*Y+pe*V);return(Ce>0?ne<0:ne>0)?null:this.at(ne/Ce,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class extends Cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lm=new He,ia=new Li,Fl=new cn,cm=new w,Ul=new w,Bl=new w,zl=new w,ch=new w,kl=new w,um=new w,Hl=new w,mt=class extends Bt{constructor(e=new vt,t=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){kl.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let u=o[l],h=a[l];u!==0&&(ch.fromBufferAttribute(h,e),s?kl.addScaledVector(ch,u):kl.addScaledVector(ch.sub(t),u))}t.add(kl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Fl.copy(n.boundingSphere),Fl.applyMatrix4(a),ia.copy(e.ray).recast(e.near),Fl.containsPoint(ia.origin)===!1&&(ia.intersectSphere(Fl,cm)===null||ia.origin.distanceToSquared(cm)>(e.far-e.near)**2))return;lm.copy(a).invert(),ia.copy(e.ray).applyMatrix4(lm),n.boundingBox!==null&&ia.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,ia)}}_computeIntersections(e,t,n){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,f=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(s))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=s[g.materialIndex];for(let b=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));b<_;b+=3)r=Gl(this,m,e,n,c,u,h,o.getX(b),o.getX(b+1),o.getX(b+2)),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);p<v;p+=3)r=Gl(this,s,e,n,c,u,h,o.getX(p),o.getX(p+1),o.getX(p+2)),r&&(r.faceIndex=Math.floor(p/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=s[g.materialIndex];for(let b=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));b<_;b+=3)r=Gl(this,m,e,n,c,u,h,b,b+1,b+2),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);p<v;p+=3)r=Gl(this,s,e,n,c,u,h,p,p+1,p+2),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}};function o_(i,e,t,n,r,a,s,o){let l;if(l=e.side===1?n.intersectTriangle(s,a,r,!0,o):n.intersectTriangle(r,a,s,e.side===0,o),l===null)return null;Hl.copy(o),Hl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Hl);return c<t.near||c>t.far?null:{distance:c,point:Hl.clone(),object:i}}function Gl(i,e,t,n,r,a,s,o,l,c){i.getVertexPosition(o,Ul),i.getVertexPosition(l,Bl),i.getVertexPosition(c,zl);let u=o_(i,e,t,n,Ul,Bl,zl,um);if(u){let h=new w;lr.getBarycoord(um,Ul,Bl,zl,h),r&&(u.uv=lr.getInterpolatedAttribute(r,o,l,c,h,new te)),a&&(u.uv1=lr.getInterpolatedAttribute(a,o,l,c,h,new te)),s&&(u.normal=lr.getInterpolatedAttribute(s,o,l,c,h,new w),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new w,materialIndex:0};lr.getNormal(Ul,Bl,zl,f.normal),u.face=f,u.barycoord=h}return u}var io=new St,hm=new St,dm=new St,l_=new St,pm=new He,Vl=new w,uh=new cn,fm=new He,hh=new Li,vo=class extends mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vl),this.boundingBox.expandByPoint(Vl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vl),this.boundingSphere.expandByPoint(Vl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uh.copy(this.boundingSphere),uh.applyMatrix4(r),e.ray.intersectsSphere(uh)!==!1&&(fm.copy(r).invert(),hh.copy(e.ray).applyMatrix4(fm),this.boundingBox!==null&&hh.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,hh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new St,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;hm.fromBufferAttribute(r.attributes.skinIndex,e),dm.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(io.copy(t),t.set(0,0,0,0)):(io.set(t.x,t.y,t.z,1),t.set(0,0,0)),io.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let s=dm.getComponent(a);if(s!==0){let o=hm.getComponent(a);pm.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(l_.copy(io).applyMatrix4(pm),s)}}return t.isVector4&&(t.w=io.w),t.applyMatrix4(this.bindMatrixInverse)}},es=class extends Bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fr=class extends Jt{constructor(e=null,t=1,n=1,r,a,s,o,l,c=1003,u=1003,h,f){super(null,s,o,l,c,u,r,a,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mm=new He,c_=new He,bo=class i{constructor(e=[],t=[]){this.uuid=xi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:c_;mm.multiplyMatrices(o,t[a]),mm.toArray(n,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Fr(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let a=e.bones[n],s=t[a];s===void 0&&(Ge("Skeleton: No bone found with UUID:",a),s=new es),this.bones.push(s),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},dr=class extends Vt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Va=new He,gm=new He,jl=[],vm=new xt,u_=new He,ro=new mt,ao=new cn,_o=class extends mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dr(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,u_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Va),vm.copy(e.boundingBox).applyMatrix4(Va),this.boundingBox.union(vm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Va),ao.copy(e.boundingSphere).applyMatrix4(Va),this.boundingSphere.union(ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(n.length+1)+1;for(let s=0;s<n.length;s++)n[s]=r[a+s]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(n),e.ray.intersectsSphere(ao)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Va),gm.multiplyMatrices(n,Va),ro.matrixWorld=gm,ro.raycast(e,jl);for(let s=0,o=jl.length;s<o;s++){let l=jl[s];l.instanceId=a,l.object=this,t.push(l)}jl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new dr(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(r*this.count),r,this.count,1028,1015));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<n.length;c++)s+=n[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ra=new cn,h_=new te(.5,.5),Wl=new w,pr=class{constructor(e=new ln,t=new ln,n=new ln,r=new ln,a=new ln,s=new ln){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],u=a[4],h=a[5],f=a[6],d=a[7],p=a[8],v=a[9],g=a[10],m=a[11],b=a[12],_=a[13],x=a[14],S=a[15];if(r[0].setComponents(c-s,d-u,m-p,S-b).normalize(),r[1].setComponents(c+s,d+u,m+p,S+b).normalize(),r[2].setComponents(c+o,d+h,m+v,S+_).normalize(),r[3].setComponents(c-o,d-h,m-v,S-_).normalize(),n)r[4].setComponents(l,f,g,x).normalize(),r[5].setComponents(c-l,d-f,m-g,S-x).normalize();else if(r[4].setComponents(c-l,d-f,m-g,S-x).normalize(),t===2e3)r[5].setComponents(c+l,d+f,m+g,S+x).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(l,f,g,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ra.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ra.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ra)}intersectsSprite(e){ra.center.set(0,0,0);let t=h_.distanceTo(e.center);return ra.radius=.7071067811865476+t,ra.applyMatrix4(e.matrixWorld),this.intersectsSphere(ra)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Wl.x=r.normal.x>0?e.max.x:e.min.x,Wl.y=r.normal.y>0?e.max.y:e.min.y,Wl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bm=new He,xo=class i{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];bm.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new pr),n[r].setFromProjectionMatrix(bm,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new pr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var _h=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},jw=new He,Ww=new Fe(1,1,1),qw=new pr,Xw=new xo,Yw=new xt,Kw=new cn,Jw=new w,$w=new w,Zw=new w,Qw=new w,eA=new _h,tA=new mt;var Ur=class extends Cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},sc=new w,oc=new w,_m=new He,so=new Li,ql=new cn,dh=new w,xm=new w,oa=class extends Bt{constructor(e=new vt,t=new Ur){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)sc.fromBufferAttribute(t,r-1),oc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=sc.distanceTo(oc);e.setAttribute("lineDistance",new qe(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ql.copy(n.boundingSphere),ql.applyMatrix4(r),ql.radius+=a,e.ray.intersectsSphere(ql)===!1)return;_m.copy(r).invert(),so.copy(e.ray).applyMatrix4(_m);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,s.start),d=Math.min(u.count,s.start+s.count);for(let p=f,v=d-1;p<v;p+=c){let g=u.getX(p),m=u.getX(p+1),b=Xl(this,e,so,l,g,m,p);b&&t.push(b)}if(this.isLineLoop){let p=u.getX(d-1),v=u.getX(f),g=Xl(this,e,so,l,p,v,d-1);g&&t.push(g)}}else{let f=Math.max(0,s.start),d=Math.min(h.count,s.start+s.count);for(let p=f,v=d-1;p<v;p+=c){let g=Xl(this,e,so,l,p,p+1,p);g&&t.push(g)}if(this.isLineLoop){let p=Xl(this,e,so,l,d-1,f,d-1);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Xl(i,e,t,n,r,a,s){let o=i.geometry.attributes.position;if(sc.fromBufferAttribute(o,r),oc.fromBufferAttribute(o,a),t.distanceSqToSegment(sc,oc,dh,xm)>n)return;dh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(dh);return l<e.near||l>e.far?void 0:{distance:l,point:xm.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var ym=new w,Mm=new w,la=class extends oa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)ym.fromBufferAttribute(t,r),Mm.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+ym.distanceTo(Mm);e.setAttribute("lineDistance",new qe(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},yo=class extends oa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Br=class extends Cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sm=new He,xh=new Li,Yl=new cn,Kl=new w,zr=class extends Bt{constructor(e=new vt,t=new Br){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yl.copy(n.boundingSphere),Yl.applyMatrix4(r),Yl.radius+=a,e.ray.intersectsSphere(Yl)===!1)return;Sm.copy(r).invert(),xh.copy(e.ray).applyMatrix4(Sm);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null)for(let h=Math.max(0,s.start),f=Math.min(c.count,s.start+s.count);h<f;h++){let d=c.getX(h);Kl.fromBufferAttribute(u,d),Em(Kl,d,l,r,e,t,this)}else for(let h=Math.max(0,s.start),f=Math.min(u.count,s.start+s.count);h<f;h++)Kl.fromBufferAttribute(u,h),Em(Kl,h,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Em(i,e,t,n,r,a,s){let o=xh.distanceSqToPoint(i);if(o<t){let l=new w;xh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var Mo=class extends Jt{constructor(e=[],t=301,n,r,a,s,o,l,c,u){super(e,t,n,r,a,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ca=class extends Jt{constructor(e,t,n,r,a,s,o,l,c){super(e,t,n,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fr=class extends Jt{constructor(e,t,n=1014,r,a,s,o=1003,l=1003,c,u=1026,h=1){if(u!==1026&&u!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:h},r,a,s,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ka(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},So=class extends fr{constructor(e,t=1014,n=301,r,a,s=1003,o=1003,l,c=1026){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,a,s,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Eo=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fi=class i extends vt{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=0,d=0;function p(v,g,m,b,_,x,S,M,y,T,P){let R=x/y,H=S/T,N=x/2,B=S/2,j=M/2,Y=y+1,q=T+1,U=0,V=0,oe=new w;for(let de=0;de<q;de++){let Te=de*H-B;for(let J=0;J<Y;J++){let he=J*R-N;oe[v]=he*b,oe[g]=Te*_,oe[m]=j,c.push(oe.x,oe.y,oe.z),oe[v]=0,oe[g]=0,oe[m]=M>0?1:-1,u.push(oe.x,oe.y,oe.z),h.push(J/y),h.push(1-de/T),U+=1}}for(let de=0;de<T;de++)for(let Te=0;Te<y;Te++){let J=f+Te+Y*de,he=f+Te+Y*(de+1),me=f+(Te+1)+Y*(de+1),ge=f+(Te+1)+Y*de;l.push(J,he,ge),l.push(he,me,ge),V+=6}o.addGroup(d,V,P),d+=V,f+=U}p("z","y","x",-1,-1,n,t,e,s,a,0),p("z","y","x",1,-1,n,t,-e,s,a,1),p("x","z","y",1,1,e,n,t,r,s,2),p("x","z","y",1,-1,e,n,-t,r,s,3),p("x","y","z",1,-1,e,t,n,r,a,4),p("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},lc=class i extends vt{constructor(e=1,t=1,n=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let s=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,p=2*n+a,v=r+1,g=new w,m=new w;for(let b=0;b<=p;b++){let _=0,x=0,S=0,M=0;if(b<=n){let P=b/n,R=P*Math.PI/2;x=-u-e*Math.cos(R),S=e*Math.sin(R),M=-e*Math.cos(R),_=P*h}else if(b<=n+a){let P=(b-n)/a;x=P*t-u,S=e,M=0,_=h+P*f}else{let P=(b-n-a)/n,R=P*Math.PI/2;x=u+e*Math.sin(R),S=e*Math.cos(R),M=e*Math.sin(R),_=h+f+P*h}let y=Math.max(0,Math.min(1,_/d)),T=0;b===0?T=.5/r:b===p&&(T=-.5/r);for(let P=0;P<=r;P++){let R=P/r,H=R*Math.PI*2,N=Math.sin(H),B=Math.cos(H);m.x=-S*B,m.y=x,m.z=S*N,o.push(m.x,m.y,m.z),g.set(-S*B,M,S*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+T,y)}if(b>0){let P=(b-1)*v;for(let R=0;R<r;R++){let H=P+R,N=P+R+1,B=b*v+R,j=b*v+R+1;s.push(H,N,B),s.push(N,j,B)}}}this.setIndex(s),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ts=class i extends vt{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new w,u=new te;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),s.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(s[f]/e+1)/2,u.y=(s[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(o,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ii=class i extends vt{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let u=[],h=[],f=[],d=[],p=0,v=[],g=n/2,m=0;function b(_){let x=p,S=new te,M=new w,y=0,T=_===!0?e:t,P=_===!0?1:-1;for(let H=1;H<=r;H++)h.push(0,g*P,0),f.push(0,P,0),d.push(.5,.5),p++;let R=p;for(let H=0;H<=r;H++){let N=H/r*l+o,B=Math.cos(N),j=Math.sin(N);M.x=T*j,M.y=g*P,M.z=T*B,h.push(M.x,M.y,M.z),f.push(0,P,0),S.x=.5*B+.5,S.y=.5*j*P+.5,d.push(S.x,S.y),p++}for(let H=0;H<r;H++){let N=x+H,B=R+H;_===!0?u.push(B,B+1,N):u.push(B+1,B,N),y+=3}c.addGroup(m,y,_===!0?1:2),m+=y}(function(){let _=new w,x=new w,S=0,M=(t-e)/n;for(let y=0;y<=a;y++){let T=[],P=y/a,R=P*(t-e)+e;for(let H=0;H<=r;H++){let N=H/r,B=N*l+o,j=Math.sin(B),Y=Math.cos(B);x.x=R*j,x.y=-P*n+g,x.z=R*Y,h.push(x.x,x.y,x.z),_.set(j,M,Y).normalize(),f.push(_.x,_.y,_.z),d.push(N,1-P),T.push(p++)}v.push(T)}for(let y=0;y<r;y++)for(let T=0;T<a;T++){let P=v[T][y],R=v[T+1][y],H=v[T+1][y+1],N=v[T][y+1];(e>0||T!==0)&&(u.push(P,R,N),S+=3),(t>0||T!==a-1)&&(u.push(R,H,N),S+=3)}c.addGroup(m,S,0),m+=S})(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cc=class i extends Ii{constructor(e=1,t=1,n=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,n,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},kr=class i extends vt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let a=[],s=[];function o(d,p,v,g){let m=g+1,b=[];for(let _=0;_<=m;_++){b[_]=[];let x=d.clone().lerp(v,_/m),S=p.clone().lerp(v,_/m),M=m-_;for(let y=0;y<=M;y++)b[_][y]=y===0&&_===m?x:x.clone().lerp(S,y/M)}for(let _=0;_<m;_++)for(let x=0;x<2*(m-_)-1;x++){let S=Math.floor(x/2);x%2==0?(l(b[_][S+1]),l(b[_+1][S]),l(b[_][S])):(l(b[_][S+1]),l(b[_+1][S+1]),l(b[_+1][S]))}}function l(d){a.push(d.x,d.y,d.z)}function c(d,p){let v=3*d;p.x=e[v+0],p.y=e[v+1],p.z=e[v+2]}function u(d,p,v,g){g<0&&d.x===1&&(s[p]=d.x-1),v.x===0&&v.z===0&&(s[p]=g/2/Math.PI+.5)}function h(d){return Math.atan2(d.z,-d.x)}function f(d){return Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))}(function(d){let p=new w,v=new w,g=new w;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],v),c(t[m+2],g),o(p,v,g,d)})(r),(function(d){let p=new w;for(let v=0;v<a.length;v+=3)p.x=a[v+0],p.y=a[v+1],p.z=a[v+2],p.normalize().multiplyScalar(d),a[v+0]=p.x,a[v+1]=p.y,a[v+2]=p.z})(n),(function(){let d=new w;for(let p=0;p<a.length;p+=3){d.x=a[p+0],d.y=a[p+1],d.z=a[p+2];let v=h(d)/2/Math.PI+.5,g=f(d)/Math.PI+.5;s.push(v,1-g)}(function(){let p=new w,v=new w,g=new w,m=new w,b=new te,_=new te,x=new te;for(let S=0,M=0;S<a.length;S+=9,M+=6){p.set(a[S+0],a[S+1],a[S+2]),v.set(a[S+3],a[S+4],a[S+5]),g.set(a[S+6],a[S+7],a[S+8]),b.set(s[M+0],s[M+1]),_.set(s[M+2],s[M+3]),x.set(s[M+4],s[M+5]),m.copy(p).add(v).add(g).divideScalar(3);let y=h(m);u(b,M+0,p,y),u(_,M+2,v,y),u(x,M+4,g,y)}})(),(function(){for(let p=0;p<s.length;p+=6){let v=s[p+0],g=s[p+2],m=s[p+4],b=Math.max(v,g,m),_=Math.min(v,g,m);b>.9&&_<.1&&(v<.2&&(s[p+0]+=1),g<.2&&(s[p+2]+=1),m<.2&&(s[p+4]+=1))}})()})(),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(a.slice(),3)),this.setAttribute("uv",new qe(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},uc=class i extends kr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Jl=new w,$l=new w,ph=new w,Zl=new lr,ns=class extends vt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Wa*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),f=new Map,d=[];for(let p=0;p<l;p+=3){s?(c[0]=s.getX(p),c[1]=s.getX(p+1),c[2]=s.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:g,c:m}=Zl;if(v.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Zl.getNormal(ph),h[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,h[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let b=0;b<3;b++){let _=(b+1)%3,x=h[b],S=h[_],M=Zl[u[b]],y=Zl[u[_]],T=`${x}_${S}`,P=`${S}_${x}`,R=f.get(P);R?(ph.dot(R.normal)<=a&&(d.push(M.x,M.y,M.z),d.push(y.x,y.y,y.z)),f.set(P,null)):f.has(T)||f.set(T,{index0:c[b],index1:c[_],normal:ph.clone()})}}for(let p of f.values())if(p){let{index0:v,index1:g}=p;Jl.fromBufferAttribute(o,v),$l.fromBufferAttribute(o,g),d.push(Jl.x,Jl.y,Jl.z),d.push($l.x,$l.y,$l.z)}this.setAttribute("position",new qe(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,a=n.length,s;s=t||e*n[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===s)return r/(a-1);let u=n[r];return(r+(s-u)/(n[r+1]-u))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new te:new w);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new w,r=[],a=[],s=[],o=new w,l=new He;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new w)}a[0]=new w,s[0]=new w;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),s[d]=s[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(st(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(l.makeRotationAxis(o,p))}s[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(st(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(d=-d);for(let p=1;p<=e;p++)a[p].applyMatrix4(l.makeRotationAxis(r[p],d*p)),s[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},is=class extends Vn{constructor(e=0,t=0,n=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new te){let n=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hc=class extends is{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Vd(){let i=0,e=0,t=0,n=0;function r(a,s,o,l){i=a,e=o,t=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,u,h){let f=(s-a)/c-(o-a)/(c+u)+(o-s)/u,d=(o-s)/u-(l-s)/(u+h)+(l-o)/h;f*=u,d*=u,r(s,o,f,d)},calc:function(a){let s=a*a;return i+e*a+t*s+n*(s*a)}}}var Tm=new w,wm=new w,fh=new Vd,mh=new Vd,gh=new Vd,dc=class extends Vn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new w){let n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),u=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:u===0&&c===a-1&&(c=a-2,u=1),this.closed||c>0?o=r[(c-1)%a]:(wm.subVectors(r[0],r[1]).add(r[0]),o=wm);let h=r[c%a],f=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(Tm.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=Tm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(o.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(l),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),fh.initNonuniformCatmullRom(o.x,h.x,f.x,l.x,p,v,g),mh.initNonuniformCatmullRom(o.y,h.y,f.y,l.y,p,v,g),gh.initNonuniformCatmullRom(o.z,h.z,f.z,l.z,p,v,g)}else this.curveType==="catmullrom"&&(fh.initCatmullRom(o.x,h.x,f.x,l.x,this.tension),mh.initCatmullRom(o.y,h.y,f.y,l.y,this.tension),gh.initCatmullRom(o.z,h.z,f.z,l.z,this.tension));return n.set(fh.calc(u),mh.calc(u),gh.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new w().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Am(i,e,t,n,r){let a=.5*(n-e),s=.5*(r-t),o=i*i;return(2*t-2*n+a+s)*(i*o)+(-3*t+3*n-2*a-s)*o+a*i+t}function d_(i,e){let t=1-i;return t*t*e}function p_(i,e){return 2*(1-i)*i*e}function f_(i,e){return i*i*e}function uo(i,e,t,n){return d_(i,e)+p_(i,t)+f_(i,n)}function m_(i,e){let t=1-i;return t*t*t*e}function g_(i,e){let t=1-i;return 3*t*t*i*e}function v_(i,e){return 3*(1-i)*i*i*e}function b_(i,e){return i*i*i*e}function ho(i,e,t,n,r){return m_(i,e)+g_(i,t)+v_(i,n)+b_(i,r)}var To=class extends Vn{constructor(e=new te,t=new te,n=new te,r=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new te){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(ho(e,r.x,a.x,s.x,o.x),ho(e,r.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pc=class extends Vn{constructor(e=new w,t=new w,n=new w,r=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new w){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(ho(e,r.x,a.x,s.x,o.x),ho(e,r.y,a.y,s.y,o.y),ho(e,r.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wo=class extends Vn{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fc=class extends Vn{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ao=class extends Vn{constructor(e=new te,t=new te,n=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new te){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(uo(e,r.x,a.x,s.x),uo(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ro=class extends Vn{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(uo(e,r.x,a.x,s.x),uo(e,r.y,a.y,s.y),uo(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Co=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){let n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],u=r[s>r.length-2?r.length-1:s+1],h=r[s>r.length-3?r.length-1:s+2];return n.set(Am(o,l.x,c.x,u.x,h.x),Am(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new te().fromArray(r))}return this}},mc=Object.freeze({__proto__:null,ArcCurve:hc,CatmullRomCurve3:dc,CubicBezierCurve:To,CubicBezierCurve3:pc,EllipseCurve:is,LineCurve:wo,LineCurve3:fc,QuadraticBezierCurve:Ao,QuadraticBezierCurve3:Ro,SplineCurve:Co}),gc=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let s=r[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new mc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Po=class extends gc{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new wo(this.currentPoint.clone(),new te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new Ao(this.currentPoint.clone(),new te(e,t),new te(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){let o=new To(this.currentPoint.clone(),new te(e,t),new te(n,r),new te(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Co(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,a,s,o,l),this}absellipse(e,t,n,r,a,s,o,l){let c=new is(e,t,n,r,a,s,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Lo=class extends Po{constructor(e){super(e),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Po().fromJSON(r))}return this}};function __(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=Dg(i,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c;if(n&&(a=E_(i,e,a,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let f=t;f<r;f+=t){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Io(a,s,t,o,l,c,0),s}function Dg(i,e,t,n,r){let a;if(r===O_(i,e,t,n)>0)for(let s=e;s<t;s+=n)a=Rm(s/n|0,i[s],i[s+1],a);else for(let s=t-n;s>=e;s-=n)a=Rm(s/n|0,i[s],i[s+1],a);return a&&rs(a,a.next)&&(No(a),a=a.next),a}function ua(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!rs(n,n.next)&&Ut(n.prev,n,n.next)!==0)n=n.next;else{if(No(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Io(i,e,t,n,r,a,s){if(!i)return;!s&&a&&C_(i,n,r,a);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(a?y_(i,n,r,a):x_(i))e.push(l.i,i.i,c.i),No(i),i=c.next,o=c.next;else if((i=c)===o){s?s===1?Io(i=M_(ua(i),e),e,t,n,r,a,2):s===2&&S_(i,e,t,n,r,a):Io(ua(i),e,t,n,r,a,1);break}}}function x_(i){let e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;let r=e.x,a=t.x,s=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(r,a,s),h=Math.min(o,l,c),f=Math.max(r,a,s),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&oo(r,o,a,l,s,c,p.x,p.y)&&Ut(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function y_(i,e,t,n){let r=i.prev,a=i,s=i.next;if(Ut(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,u=r.y,h=a.y,f=s.y,d=Math.min(o,l,c),p=Math.min(u,h,f),v=Math.max(o,l,c),g=Math.max(u,h,f),m=yh(d,p,e,t,n),b=yh(v,g,e,t,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=m&&x&&x.z<=b;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==r&&_!==s&&oo(o,u,l,h,c,f,_.x,_.y)&&Ut(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==r&&x!==s&&oo(o,u,l,h,c,f,x.x,x.y)&&Ut(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==r&&_!==s&&oo(o,u,l,h,c,f,_.x,_.y)&&Ut(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=b;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==r&&x!==s&&oo(o,u,l,h,c,f,x.x,x.y)&&Ut(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function M_(i,e){let t=i;do{let n=t.prev,r=t.next.next;!rs(n,r)&&Og(n,t,t.next,r)&&Do(n,r)&&Do(r,n)&&(e.push(n.i,t.i,r.i),No(t),No(t.next),t=i=r),t=t.next}while(t!==i);return ua(t)}function S_(i,e,t,n,r,a){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&I_(s,o)){let l=Fg(s,o);return s=ua(s,s.next),l=ua(l,l.next),Io(s,e,t,n,r,a,0),void Io(l,e,t,n,r,a,0)}o=o.next}s=s.next}while(s!==i)}function E_(i,e,t,n){let r=[];for(let a=0,s=e.length;a<s;a++){let o=Dg(i,e[a]*n,a<s-1?e[a+1]*n:i.length,n,!1);o===o.next&&(o.steiner=!0),r.push(L_(o))}r.sort(T_);for(let a=0;a<r.length;a++)t=w_(r[a],t);return t}function T_(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function w_(i,e){let t=A_(i,e);if(!t)return e;let n=Fg(t,i);return ua(n,n.next),ua(t,t.next)}function A_(i,e){let t=e,n=i.x,r=i.y,a,s=-1/0;if(rs(i,t))return t;do{if(rs(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ng(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let h=Math.abs(r-t.y)/(n-t.x);Do(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&R_(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function R_(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function C_(i,e,t,n){let r=i;do r.z===0&&(r.z=yh(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,P_(r)}function P_(i){let e,t=1;do{let n,r=i;i=null;let a=null;for(e=0;r;){e++;let s=r,o=0;for(let c=0;c<t&&(o++,s=s.nextZ,s);c++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(n=r,r=r.nextZ,o--):(n=s,s=s.nextZ,l--),a?a.nextZ=n:i=n,n.prevZ=a,a=n;r=s}a.nextZ=null,t*=2}while(e>1);return i}function yh(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function L_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ng(i,e,t,n,r,a,s,o){return(r-s)*(e-o)>=(i-s)*(a-o)&&(i-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(n-o)}function oo(i,e,t,n,r,a,s,o){return!(i===s&&e===o)&&Ng(i,e,t,n,r,a,s,o)}function I_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!D_(i,e)&&(Do(i,e)&&Do(e,i)&&N_(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||rs(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function rs(i,e){return i.x===e.x&&i.y===e.y}function Og(i,e,t,n){let r=ec(Ut(i,e,t)),a=ec(Ut(i,e,n)),s=ec(Ut(t,n,i)),o=ec(Ut(t,n,e));return r!==a&&s!==o||!(r!==0||!Ql(i,t,e))||!(a!==0||!Ql(i,n,e))||!(s!==0||!Ql(t,i,n))||!(o!==0||!Ql(t,e,n))}function Ql(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ec(i){return i>0?1:i<0?-1:0}function D_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Og(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Do(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function N_(i,e){let t=i,n=!1,r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Fg(i,e){let t=Mh(i.i,i.x,i.y),n=Mh(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Rm(i,e,t,n){let r=Mh(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function No(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function O_(i,e,t,n){let r=0;for(let a=e,s=t-n;a<t;a+=n)r+=(i[s]-i[a])*(i[a+1]+i[s+1]),s=a;return r}var Sh=class{static triangulate(e,t,n=2){return __(e,t,n)}},Ri=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];Cm(e),Pm(n,e);let s=e.length;t.forEach(Cm);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,Pm(n,t[l]);let o=Sh.triangulate(n,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Cm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Pm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var vc=class i extends vt{constructor(e=new Lo([new te(.5,.5),new te(-.5,.5),new te(-.5,-.5),new te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled===void 0||t.bevelEnabled,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:F_,_,x,S,M,y,T=!1;if(m){_=m.getSpacedPoints(u),T=!0,f=!1;let ne=!!m.isCatmullRomCurve3&&m.closed;x=m.computeFrenetFrames(u,ne),S=new w,M=new w,y=new w}f||(g=0,d=0,p=0,v=0);let P=o.extractPoints(c),R=P.shape,H=P.holes;if(!Ri.isClockWise(R)){R=R.reverse();for(let ne=0,fe=H.length;ne<fe;ne++){let I=H[ne];Ri.isClockWise(I)&&(H[ne]=I.reverse())}}function N(ne){let fe=10000000000000001e-36,I=ne[0];for(let Z=1;Z<=ne.length;Z++){let A=Z%ne.length,E=ne[A],D=E.x-I.x,W=E.y-I.y,z=D*D+W*W,K=Math.max(Math.abs(E.x),Math.abs(E.y),Math.abs(I.x),Math.abs(I.y));z<=fe*K*K?(ne.splice(A,1),Z--):I=E}}N(R),H.forEach(N);let B=H.length,j=R;for(let ne=0;ne<B;ne++){let fe=H[ne];R=R.concat(fe)}function Y(ne,fe,I){return fe||Ye("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(fe,I)}let q=R.length;function U(ne,fe,I){let Z,A,E,D=ne.x-fe.x,W=ne.y-fe.y,z=I.x-ne.x,K=I.y-ne.y,ie=D*D+W*W,O=D*K-W*z;if(Math.abs(O)>Number.EPSILON){let ae=Math.sqrt(ie),we=Math.sqrt(z*z+K*K),Ie=fe.x-W/ae,ue=fe.y+D/ae,Ke=((I.x-K/we-Ie)*K-(I.y+z/we-ue)*z)/(D*K-W*z);Z=Ie+D*Ke-ne.x,A=ue+W*Ke-ne.y;let _e=Z*Z+A*A;if(_e<=2)return new te(Z,A);E=Math.sqrt(_e/2)}else{let ae=!1;D>Number.EPSILON?z>Number.EPSILON&&(ae=!0):D<-Number.EPSILON?z<-Number.EPSILON&&(ae=!0):Math.sign(W)===Math.sign(K)&&(ae=!0),ae?(Z=-W,A=D,E=Math.sqrt(ie)):(Z=D,A=W,E=Math.sqrt(ie/2))}return new te(Z/E,A/E)}let V=[];for(let ne=0,fe=j.length,I=fe-1,Z=ne+1;ne<fe;ne++,I++,Z++)I===fe&&(I=0),Z===fe&&(Z=0),V[ne]=U(j[ne],j[I],j[Z]);let oe=[],de,Te,J=V.concat();for(let ne=0,fe=B;ne<fe;ne++){let I=H[ne];de=[];for(let Z=0,A=I.length,E=A-1,D=Z+1;Z<A;Z++,E++,D++)E===A&&(E=0),D===A&&(D=0),de[Z]=U(I[Z],I[E],I[D]);oe.push(de),J=J.concat(de)}if(g===0)Te=Ri.triangulateShape(j,H);else{let ne=[],fe=[];for(let I=0;I<g;I++){let Z=I/g,A=d*Math.cos(Z*Math.PI/2),E=p*Math.sin(Z*Math.PI/2)+v;for(let D=0,W=j.length;D<W;D++){let z=Y(j[D],V[D],E);Ae(z.x,z.y,-A),Z===0&&ne.push(z)}for(let D=0,W=B;D<W;D++){let z=H[D];de=oe[D];let K=[];for(let ie=0,O=z.length;ie<O;ie++){let ae=Y(z[ie],de[ie],E);Ae(ae.x,ae.y,-A),Z===0&&K.push(ae)}Z===0&&fe.push(K)}}Te=Ri.triangulateShape(ne,fe)}let he=Te.length,me=p+v;for(let ne=0;ne<q;ne++){let fe=f?Y(R[ne],J[ne],me):R[ne];T?(M.copy(x.normals[0]).multiplyScalar(fe.x),S.copy(x.binormals[0]).multiplyScalar(fe.y),y.copy(_[0]).add(M).add(S),Ae(y.x,y.y,y.z)):Ae(fe.x,fe.y,0)}for(let ne=1;ne<=u;ne++)for(let fe=0;fe<q;fe++){let I=f?Y(R[fe],J[fe],me):R[fe];T?(M.copy(x.normals[ne]).multiplyScalar(I.x),S.copy(x.binormals[ne]).multiplyScalar(I.y),y.copy(_[ne]).add(M).add(S),Ae(y.x,y.y,y.z)):Ae(I.x,I.y,h/u*ne)}for(let ne=g-1;ne>=0;ne--){let fe=ne/g,I=d*Math.cos(fe*Math.PI/2),Z=p*Math.sin(fe*Math.PI/2)+v;for(let A=0,E=j.length;A<E;A++){let D=Y(j[A],V[A],Z);Ae(D.x,D.y,h+I)}for(let A=0,E=H.length;A<E;A++){let D=H[A];de=oe[A];for(let W=0,z=D.length;W<z;W++){let K=Y(D[W],de[W],Z);T?Ae(K.x,K.y+_[u-1].y,_[u-1].x+I):Ae(K.x,K.y,h+I)}}}function ge(ne,fe){let I=ne.length;for(;--I>=0;){let Z=I,A=I-1;A<0&&(A=ne.length-1);for(let E=0,D=u+2*g;E<D;E++){let W=q*E,z=q*(E+1);Le(fe+Z+W,fe+A+W,fe+A+z,fe+Z+z)}}}function Ae(ne,fe,I){l.push(ne),l.push(fe),l.push(I)}function be(ne,fe,I){pe(ne),pe(fe),pe(I);let Z=r.length/3,A=b.generateTopUV(n,r,Z-3,Z-2,Z-1);Ce(A[0]),Ce(A[1]),Ce(A[2])}function Le(ne,fe,I,Z){pe(ne),pe(fe),pe(Z),pe(fe),pe(I),pe(Z);let A=r.length/3,E=b.generateSideWallUV(n,r,A-6,A-3,A-2,A-1);Ce(E[0]),Ce(E[1]),Ce(E[3]),Ce(E[1]),Ce(E[2]),Ce(E[3])}function pe(ne){r.push(l[3*ne+0]),r.push(l[3*ne+1]),r.push(l[3*ne+2])}function Ce(ne){a.push(ne.x),a.push(ne.y)}(function(){let ne=r.length/3;if(f){let fe=0,I=q*fe;for(let Z=0;Z<he;Z++){let A=Te[Z];be(A[2]+I,A[1]+I,A[0]+I)}fe=u+2*g,I=q*fe;for(let Z=0;Z<he;Z++){let A=Te[Z];be(A[0]+I,A[1]+I,A[2]+I)}}else{for(let fe=0;fe<he;fe++){let I=Te[fe];be(I[2],I[1],I[0])}for(let fe=0;fe<he;fe++){let I=Te[fe];be(I[0]+q*u,I[1]+q*u,I[2]+q*u)}}n.addGroup(ne,r.length/3-ne,0)})(),(function(){let ne=r.length/3,fe=0;ge(j,fe),fe+=j.length;for(let I=0,Z=H.length;I<Z;I++){let A=H[I];ge(A,fe),fe+=A.length}n.addGroup(ne,r.length/3-ne,1)})()}this.setAttribute("position",new qe(r,3)),this.setAttribute("uv",new qe(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return U_(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new mc[r.type]().fromJSON(r)),new i(n,e.options)}},F_={generateTopUV:function(i,e,t,n,r){let a=e[3*t],s=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*r],u=e[3*r+1];return[new te(a,s),new te(o,l),new te(c,u)]},generateSideWallUV:function(i,e,t,n,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],u=e[3*n+1],h=e[3*n+2],f=e[3*r],d=e[3*r+1],p=e[3*r+2],v=e[3*a],g=e[3*a+1],m=e[3*a+2];return Math.abs(o-u)<Math.abs(s-c)?[new te(s,1-l),new te(c,1-h),new te(f,1-p),new te(v,1-m)]:[new te(o,1-l),new te(u,1-h),new te(d,1-p),new te(g,1-m)]}};function U_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var as=class i extends kr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ss=class i extends vt{constructor(e=[new te(0,-.5),new te(.5,0),new te(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=st(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],u=1/t,h=new w,f=new te,d=new w,p=new w,v=new w,g=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,d.x=1*m,d.y=-g,d.z=0*m,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,d.x=1*m,d.y=-g,d.z=0*m,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let b=0;b<=t;b++){let _=n+b*u*r,x=Math.sin(_),S=Math.cos(_);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*x,h.y=e[M].y,h.z=e[M].x*S,s.push(h.x,h.y,h.z),f.x=b/t,f.y=M/(e.length-1),o.push(f.x,f.y);let y=l[3*M+0]*x,T=l[3*M+1],P=l[3*M+0]*S;c.push(y,T,P)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){let x=_+b*e.length,S=x,M=x+e.length,y=x+e.length+1,T=x+1;a.push(S,M,T),a.push(y,T,M)}this.setIndex(a),this.setAttribute("position",new qe(s,3)),this.setAttribute("uv",new qe(o,2)),this.setAttribute("normal",new qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},bc=class i extends kr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Di=class i extends vt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=e/o,f=t/l,d=[],p=[],v=[],g=[];for(let m=0;m<u;m++){let b=m*f-s;for(let _=0;_<c;_++){let x=_*h-a;p.push(x,-b,0),v.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let _=b+c*m,x=b+c*(m+1),S=b+1+c*(m+1),M=b+1+c*m;d.push(_,x,M),d.push(x,S,M)}this.setIndex(d),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(v,3)),this.setAttribute("uv",new qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},_c=class i extends vt{constructor(e=.5,t=1,n=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n);let o=[],l=[],c=[],u=[],h=e,f=(t-e)/(r=Math.max(1,r)),d=new w,p=new te;for(let v=0;v<=r;v++){for(let g=0;g<=n;g++){let m=a+g/n*s;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let v=0;v<r;v++){let g=v*(n+1);for(let m=0;m<n;m++){let b=m+g,_=b,x=b+n+1,S=b+n+2,M=b+1;o.push(_,x,M),o.push(x,S,M)}}this.setIndex(o),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},xc=class i extends vt{constructor(e=new Lo([new te(0,.5),new te(-.5,-.5),new te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;function c(u){let h=r.length/3,f=u.extractPoints(t),d=f.shape,p=f.holes;Ri.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let b=p[g];Ri.isClockWise(b)===!0&&(p[g]=b.reverse())}let v=Ri.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let b=p[g];d=d.concat(b)}for(let g=0,m=d.length;g<m;g++){let b=d[g];r.push(b.x,b.y,0),a.push(0,0,1),s.push(b.x,b.y)}for(let g=0,m=v.length;g<m;g++){let b=v[g],_=b[0]+h,x=b[1]+h,S=b[2]+h;n.push(_,x,S),l+=3}}this.setIndex(n),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(a,3)),this.setAttribute("uv",new qe(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return B_(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}return new i(n,e.curveSegments)}};function B_(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var ha=class i extends vt{constructor(e=1,t=32,n=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(s+o,Math.PI),c=0,u=[],h=new w,f=new w,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let b=[],_=m/n,x=s+_*o,S=e*Math.cos(x),M=Math.sqrt(e*e-S*S),y=0;m===0&&s===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let P=T/t,R=r+P*a;h.x=-M*Math.cos(R),h.y=S,h.z=M*Math.sin(R),p.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(P+y,1-_),b.push(c++)}u.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let _=u[m][b+1],x=u[m][b],S=u[m+1][b],M=u[m+1][b+1];(m!==0||s>0)&&d.push(_,x,M),(m!==n-1||l<Math.PI)&&d.push(x,S,M)}this.setIndex(d),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(v,3)),this.setAttribute("uv",new qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},yc=class i extends kr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},os=class i extends vt{constructor(e=1,t=.4,n=12,r=48,a=2*Math.PI,s=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],u=[],h=[],f=new w,d=new w,p=new w;for(let v=0;v<=n;v++){let g=s+v/n*o;for(let m=0;m<=r;m++){let b=m/r*a;d.x=(e+t*Math.cos(g))*Math.cos(b),d.y=(e+t*Math.cos(g))*Math.sin(b),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(m/r),h.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=r;g++){let m=(r+1)*v+g-1,b=(r+1)*(v-1)+g-1,_=(r+1)*(v-1)+g,x=(r+1)*v+g;l.push(m,b,x),l.push(b,_,x)}this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Mc=class i extends vt{constructor(e=1,t=.4,n=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:a,q:s},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],u=[],h=new w,f=new w,d=new w,p=new w,v=new w,g=new w,m=new w;for(let _=0;_<=n;++_){let x=_/n*a*Math.PI*2;b(x,a,s,e,d),b(x+.01,a,s,e,p),g.subVectors(p,d),m.addVectors(p,d),v.crossVectors(g,m),m.crossVectors(v,g),v.normalize(),m.normalize();for(let S=0;S<=r;++S){let M=S/r*Math.PI*2,y=-t*Math.cos(M),T=t*Math.sin(M);h.x=d.x+(y*m.x+T*v.x),h.y=d.y+(y*m.y+T*v.y),h.z=d.z+(y*m.z+T*v.z),l.push(h.x,h.y,h.z),f.subVectors(h,d).normalize(),c.push(f.x,f.y,f.z),u.push(_/n),u.push(S/r)}}for(let _=1;_<=n;_++)for(let x=1;x<=r;x++){let S=(r+1)*(_-1)+(x-1),M=(r+1)*_+(x-1),y=(r+1)*_+x,T=(r+1)*(_-1)+x;o.push(S,M,T),o.push(M,y,T)}function b(_,x,S,M,y){let T=Math.cos(_),P=Math.sin(_),R=S/x*_,H=Math.cos(R);y.x=M*(2+H)*.5*T,y.y=M*(2+H)*P*.5,y.z=M*Math.sin(R)*.5}this.setIndex(o),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Sc=class i extends vt{constructor(e=new Ro(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new w,l=new w,c=new te,u=new w,h=[],f=[],d=[],p=[];function v(g){u=e.getPointAt(g/t,u);let m=s.normals[g],b=s.binormals[g];for(let _=0;_<=r;_++){let x=_/r*Math.PI*2,S=Math.sin(x),M=-Math.cos(x);l.x=M*m.x+S*b.x,l.y=M*m.y+S*b.y,l.z=M*m.z+S*b.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}(function(){for(let g=0;g<t;g++)v(g);v(a===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let m=0;m<=r;m++)c.x=g/t,c.y=m/r,d.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let m=1;m<=r;m++){let b=(r+1)*(g-1)+(m-1),_=(r+1)*g+(m-1),x=(r+1)*g+m,S=(r+1)*(g-1)+m;p.push(b,_,S),p.push(_,x,S)}})()})(),this.setIndex(p),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new mc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ec=class extends vt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new w,a=new w;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let h=l[c],f=h.start;for(let d=f,p=f+h.count;d<p;d+=3)for(let v=0;v<3;v++){let g=o.getX(d+v),m=o.getX(d+(v+1)%3);r.fromBufferAttribute(s,g),a.fromBufferAttribute(s,m),Lm(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let u=3*o+c,h=3*o+(c+1)%3;r.fromBufferAttribute(s,u),a.fromBufferAttribute(s,h),Lm(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new qe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Lm(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var nA=Object.freeze({__proto__:null,BoxGeometry:fi,CapsuleGeometry:lc,CircleGeometry:ts,ConeGeometry:cc,CylinderGeometry:Ii,DodecahedronGeometry:uc,EdgesGeometry:ns,ExtrudeGeometry:vc,IcosahedronGeometry:as,LatheGeometry:ss,OctahedronGeometry:bc,PlaneGeometry:Di,PolyhedronGeometry:kr,RingGeometry:_c,ShapeGeometry:xc,SphereGeometry:ha,TetrahedronGeometry:yc,TorusGeometry:os,TorusKnotGeometry:Mc,TubeGeometry:Sc,WireframeGeometry:Ec});function xa(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Im(r))r.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Im(r[0])){let a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function _n(i){let e={};for(let t=0;t<i.length;t++){let n=xa(i[t]);for(let r in n)e[r]=n[r]}return e}function Im(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function z_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Ug={clone:xa,merge:_n},k_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ht=class extends Cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=k_,this.fragmentShader=H_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xa(e.uniforms),this.uniformsGroups=z_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(r.value);break;case"v2":this.uniforms[n].value=new te().fromArray(r.value);break;case"v3":this.uniforms[n].value=new w().fromArray(r.value);break;case"v4":this.uniforms[n].value=new St().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(r.value);break;case"m4":this.uniforms[n].value=new He().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Tc=class extends Ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},da=class extends Cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sn=class extends da{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new te(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return aa('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){aa('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var wc=class extends Cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ac=class extends Cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Nr(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function lo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function G_(i){let e=i.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,r){return i[n]-i[r]}),t}function Dm(i,e,t){let n=i.length,r=new i.constructor(n);for(let a=0,s=0;s!==n;++a){let o=t[a]*e;for(let l=0;l!==e;++l)r[s++]=i[o+l]}return r}function V_(i,e,t,n){let r=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[r++];if(a===void 0)return;let s=a[n];if(s!==void 0)if(Array.isArray(s))do s=a[n],s!==void 0&&(e.push(a.time),t.push(...s)),a=i[r++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[n],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=i[r++];while(a!==void 0);else do s=a[n],s!==void 0&&(e.push(a.time),t.push(s)),a=i[r++];while(a!==void 0)}var Ni=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=r,r=t[++n],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=a,a=t[--n-1],e>=a)break e}s=n,n=0;break t}break n}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rc=class extends Ni{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:a=e,o=2*t-n;break;case 2402:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:s=e,l=2*n-t;break;case 2402:s=1,l=n+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(n-t),u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(r-t),v=p*p,g=v*p,m=-f*g+2*f*v-f*p,b=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*p+1,_=(-1-d)*g+(1.5+d)*v+.5*p,x=d*g-d*v;for(let S=0;S!==o;++S)a[S]=m*s[u+S]+b*s[c+S]+_*s[l+S]+x*s[h+S];return a}},Cc=class extends Ni{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==o;++f)a[f]=s[c+f]*h+s[l+f]*u;return a}},Pc=class extends Ni{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Lc=class extends Ni{interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(r-t),v=1-p;for(let g=0;g!==o;++g)a[g]=s[c+g]*v+s[l+g]*p;return a}let f=2*o,d=e-1;for(let p=0;p!==o;++p){let v=s[c+p],g=s[l+p],m=d*f+2*p,b=h[m],_=h[m+1],x=e*f+2*p,S=u[x],M=u[x+1],y=W_(n,t,b,S,r);a[p]=Bg(y,v,_,M,g)}return a}};function Bg(i,e,t,n,r){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*r}function j_(i,e,t,n,r){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(r-n)}function W_(i,e,t,n,r){let a=(i-e)/(r-e);for(let s=0;s<8;s++){let o=Bg(a,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=j_(a,e,t,n,r);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var Rn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nr(t,this.TimeBufferType),this.values=Nr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Nr(e.times,Array),values:Nr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),lo(e.settings)&&(n.settings={inTangents:Nr(e.settings.inTangents,Array),outTangents:Nr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Lc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;lo(this.settings)&&(Nm(this.settings.inTangents,e),Nm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;lo(this.settings)&&(Om(this.settings.inTangents,e),Om(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,a=0,s=r-1;for(;a!==r&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){Ye("KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&Rb(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*n,h=u-n,f=u+n;for(let d=0;d!==n;++d){let p=t[u+d];if(p!==t[h+d]||p!==t[f+d]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let u=o*n,h=s*n;for(let f=0;f!==n;++f)t[h+f]=t[u+f]}++s}}if(a>0){e[s]=e[a];for(let o=a*n,l=s*n,c=0;c!==n;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,lo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Nm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Om(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Rn.prototype.ValueTypeName="",Rn.prototype.TimeBufferType=Float32Array,Rn.prototype.ValueBufferType=Float32Array,Rn.prototype.DefaultInterpolation=2301;var cr=class extends Rn{constructor(e,t,n){super(e,t,n)}};cr.prototype.ValueTypeName="bool",cr.prototype.ValueBufferType=Array,cr.prototype.DefaultInterpolation=2300,cr.prototype.InterpolantFactoryMethodLinear=void 0,cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends Rn{constructor(e,t,n,r){super(e,t,n,r)}};Oo.prototype.ValueTypeName="color";var mr=class extends Rn{constructor(e,t,n,r){super(e,t,n,r)}};mr.prototype.ValueTypeName="number";var Ic=class extends Ni{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)Mt.slerpFlat(a,0,s,c-o,s,c,l);return a}},Oi=class extends Rn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ic(this.times,this.values,this.getValueSize(),e)}};Oi.prototype.ValueTypeName="quaternion",Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends Rn{constructor(e,t,n){super(e,t,n)}};ur.prototype.ValueTypeName="string",ur.prototype.ValueBufferType=Array,ur.prototype.DefaultInterpolation=2300,ur.prototype.InterpolantFactoryMethodLinear=void 0,ur.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends Rn{constructor(e,t,n,r){super(e,t,n,r)}};gr.prototype.ValueTypeName="vector";var ls=class{constructor(e="",t=-1,n=[],r=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=xi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let s=0,o=n.length;s!==o;++s)t.push(X_(n[s]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,s=n.length;a!==s;++a)t.push(Rn.toJSON(n[a]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let a=t.length,s=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);let u=G_(l);l=Dm(l,1,u),c=Dm(c,1,u),r||l[0]!==0||(l.push(a),c.push(c[0])),s.push(new mr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(a);if(u&&u.length>1){let h=u[1],f=r[h];f||(r[h]=f=[]),f.push(c)}}let s=[];for(let o in r)s.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return s}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function q_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mr;case"vector":case"vector2":case"vector3":case"vector4":return gr;case"color":return Oo;case"quaternion":return Oi;case"bool":case"boolean":return cr;case"string":return ur}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function X_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=q_(i.type);if(i.times===void 0){let n=[],r=[];V_(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return t=e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation),lo(i.settings)&&(t.settings={inTangents:Nr(i.settings.inTangents,Float32Array),outTangents:Nr(i.settings.outTangents,Float32Array)}),t}var Ci={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Fm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Fm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Fm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Dc=class{constructor(e,t,n){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,l),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zg=new Dc,Fi=class{constructor(e){this.manager=e!==void 0?e:zg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var or={},Eh=class extends Error{constructor(e,t){super(e),this.response=t}},cs=class extends Fi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=Ci.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),void setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);if(or[e]!==void 0)return void or[e].push({onLoad:t,onProgress:n,onError:r});or[e]=[],or[e].push({onLoad:t,onProgress:n,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(s).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=or[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,v=0,g=new ReadableStream({start(m){(function b(){h.read().then(({done:_,value:x})=>{if(_)m.close();else{v+=x.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let M=0,y=u.length;M<y;M++){let T=u[M];T.onProgress&&T.onProgress(S)}m.enqueue(x),b()}},_=>{m.error(_)})})()}});return new Response(g)}throw new Eh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),h=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(d=>f.decode(d))}}}).then(c=>{Ci.add(`file:${e}`,c);let u=or[e];delete or[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=or[e];if(u===void 0)throw this.manager.itemError(e),c;delete or[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ja=new WeakMap,Nc=class extends Fi{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Ci.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let h=ja.get(s);h===void 0&&(h=[],ja.set(s,h)),h.push({onLoad:t,onError:r})}return s}let o=Xa("img");function l(){u(),t&&t(this);let h=ja.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}ja.delete(this),a.manager.itemEnd(e)}function c(h){u(),r&&r(h),Ci.remove(`image:${e}`);let f=ja.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}ja.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ci.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Fo=class extends Fi{constructor(e){super(e)}load(e,t,n,r){let a=new Jt,s=new Nc(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,r),a}},us=class extends Bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var vh=new He,Um=new w,Bm=new w,hs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pr,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Um.setFromMatrixPosition(e.matrixWorld),t.position.copy(Um),Bm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){vh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vh,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,l=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tc=new w,nc=new Mt,Ai=new w,ds=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tc,nc,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,nc,Ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(tc,nc,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,nc,Ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Dr=new w,zm=new te,km=new te,kt=class extends ds{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*sa*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Wa*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*sa*Math.atan(Math.tan(.5*Wa*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z),Dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z)}getViewSize(e,t){return this.getViewBounds(e,zm,km),t.subVectors(km,zm)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Wa*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*n/c,r*=s.width/l,n*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Th=class extends hs{constructor(){super(new kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*sa*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;n===t.fov&&r===t.aspect&&a===t.far||(t.fov=n,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Uo=class extends us{constructor(e,t,n=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=n,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new Th}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},wh=class extends hs{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0}},Bo=class extends us{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new wh}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},pa=class extends ds{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,s=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ah=class extends hs{constructor(){super(new pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zo=class extends us{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Ah}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var vr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var bh=new WeakMap,ko=class extends Fi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ge("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ge("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Ci.get(`image-bitmap:${e}`);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then(c=>{bh.has(s)===!0?(r&&r(bh.get(s)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))}):void setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ci.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){r&&r(c),bh.set(l,c),Ci.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});Ci.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var iA=new He,rA=new He,aA=new He;var ps=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new kt(-90,1,e,t);r.layers=this.layers,this.add(r);let a=new kt(-90,1,e,t);a.layers=this.layers,this.add(a);let s=new kt(-90,1,e,t);s.layers=this.layers,this.add(s);let o=new kt(-90,1,e,t);o.layers=this.layers,this.add(o);let l=new kt(-90,1,e,t);l.layers=this.layers,this.add(l);let c=new kt(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Oc=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var sA=new w,oA=new Mt,lA=new w,cA=new w,uA=new w;var hA=new w,dA=new Mt,pA=new w,fA=new w;var Y_=new RegExp("[\\[\\]\\.:\\/]","g"),Wd="[^\\[\\]\\.:\\/]",K_="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",J_=/((?:WC+[\/:])*)/.source.replace("WC",Wd),$_=/(WCOD+)?/.source.replace("WCOD",K_),Z_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wd),Q_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wd),ex=new RegExp("^"+J_+$_+Z_+Q_+"$"),tx=["material","materials","bones","map"],Rh=class{constructor(e,t,n){let r=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Y_,"")}static parseTrackName(e){let t=ex.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);tx.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Ge("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0)return void Ye("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+r+" but it wasn't found.",e);let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Rh,Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray],Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mA=new Float32Array(1);var Hm=new He,mi=class{constructor(e,t,n=0,r=1/0){this.ray=new Li(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ja,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ye("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hm),this}intersectObject(e,t=!0,n=[]){return Ch(e,this,n,t),n.sort(Gm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,a=e.length;r<a;r++)Ch(e[r],this,n,t);return n.sort(Gm),n}};function Gm(i,e){return i.distance-e.distance}function Ch(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let a=i.children;for(let s=0,o=a.length;s<o;s++)Ch(a[s],e,t,!0)}}var fs=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=st(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(st(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var $d=class $d{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=r,this}};$d.prototype.isMatrix2=!0;var Ph=$d,gA=new te;var vA=new w,bA=new w,_A=new w,xA=new w,yA=new w,MA=new w,SA=new w;var EA=new w;var TA=new w,wA=new He,AA=new He;var RA=new w,CA=new Fe,PA=new Fe;var LA=new w,IA=new w,DA=new w;var NA=new w,OA=new ds;var FA=new xt;var UA=new w;var Ho=class extends pi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function qd(i,e,t,n){let r=nx(n);switch(t){case 1021:return i*e;case 1028:case 1029:return i*e/r.components*r.byteLength;case 1030:case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case 1023:case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nx(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function s0(){let i=null,e=!1,t=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function lx(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,u=i.createBuffer(),h;if(i.bindBuffer(s,u),i.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)h=i.HALF_FLOAT;else if(o instanceof Uint16Array)h=a.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)h=i.SHORT;else if(o instanceof Uint32Array)h=i.UNSIGNED_INT;else if(o instanceof Int32Array)h=i.INT;else if(o instanceof Int8Array)h=i.BYTE;else if(o instanceof Uint8Array)h=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);h=i.UNSIGNED_BYTE}return{buffer:u,type:h,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(i.bindBuffer(o,a),c.length===0)i.bufferSubData(o,0,l);else{c.sort((h,f)=>h.start-f.start);let u=0;for(let h=1;h<c.length;h++){let f=c[u],d=c[h];d.start<=f.start+f.count+1?f.count=Math.max(f.count,d.start+d.count-f.start):(++u,c[u]=d)}c.length=u+1;for(let h=0,f=c.length;h<f;h++){let d=c[h];i.bufferSubData(o,d.start*l.BYTES_PER_ELEMENT,l,d.start,d.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var cx=`#ifdef USE_ALPHAHASH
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
#endif`,bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_x=`vec3 transformed = vec3( position );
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
#endif`,Bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",zx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kx=`#ifdef USE_GRADIENTMAP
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
#endif`,by=`#if defined( USE_POINTS_UV )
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
#endif`,_y=`float metalnessFactor = metalness;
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
#endif`,zy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ky=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gy=`float roughnessFactor = roughness;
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
}`,Yy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ky=`#ifdef USE_SKINNING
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_1=`uniform sampler2D tEquirect;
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
}`,z1=`uniform vec3 color;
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
}`,k1=`uniform float rotation;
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
}`,H1=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:cx,alphahash_pars_fragment:ux,alphamap_fragment:hx,alphamap_pars_fragment:dx,alphatest_fragment:px,alphatest_pars_fragment:fx,aomap_fragment:mx,aomap_pars_fragment:gx,batching_pars_vertex:vx,batching_vertex:bx,begin_vertex:_x,beginnormal_vertex:xx,bsdfs:yx,iridescence_fragment:Mx,bumpmap_pars_fragment:Sx,clipping_planes_fragment:Ex,clipping_planes_pars_fragment:Tx,clipping_planes_pars_vertex:wx,clipping_planes_vertex:Ax,color_fragment:Rx,color_pars_fragment:Cx,color_pars_vertex:Px,color_vertex:Lx,common:Ix,defaultnormal_vertex:Dx,displacementmap_pars_vertex:Nx,displacementmap_vertex:Ox,emissivemap_fragment:Fx,emissivemap_pars_fragment:Ux,colorspace_fragment:Bx,colorspace_pars_fragment:zx,envmap_fragment:kx,envmap_common_pars_fragment:Hx,envmap_pars_fragment:Gx,envmap_pars_vertex:Vx,envmap_physical_pars_fragment:ey,envmap_vertex:jx,fog_vertex:Wx,fog_pars_vertex:qx,fog_fragment:Xx,fog_pars_fragment:Yx,gradientmap_pars_fragment:Kx,lightmap_pars_fragment:Jx,lights_lambert_fragment:$x,lights_lambert_pars_fragment:Zx,lights_pars_begin:Qx,lights_toon_fragment:ty,lights_toon_pars_fragment:ny,lights_phong_fragment:iy,lights_phong_pars_fragment:ry,lights_physical_fragment:ay,lights_physical_pars_fragment:sy,lights_fragment_begin:oy,lights_fragment_maps:ly,lights_fragment_end:cy,lightprobes_pars_fragment:uy,logdepthbuf_fragment:hy,logdepthbuf_pars_fragment:dy,logdepthbuf_pars_vertex:py,logdepthbuf_vertex:fy,map_fragment:my,map_pars_fragment:gy,map_particle_fragment:vy,map_particle_pars_fragment:by,metalnessmap_fragment:_y,metalnessmap_pars_fragment:xy,morphinstance_vertex:yy,morphcolor_vertex:My,morphnormal_vertex:Sy,morphtarget_pars_vertex:Ey,morphtarget_vertex:Ty,normal_fragment_begin:wy,normal_fragment_maps:Ay,normal_pars_fragment:Ry,normal_pars_vertex:Cy,normal_vertex:Py,normalmap_pars_fragment:Ly,clearcoat_normal_fragment_begin:Iy,clearcoat_normal_fragment_maps:Dy,clearcoat_pars_fragment:Ny,iridescence_pars_fragment:Oy,opaque_fragment:Fy,packing:Uy,premultiplied_alpha_fragment:By,project_vertex:zy,dithering_fragment:ky,dithering_pars_fragment:Hy,roughnessmap_fragment:Gy,roughnessmap_pars_fragment:Vy,shadowmap_pars_fragment:jy,shadowmap_pars_vertex:Wy,shadowmap_vertex:qy,shadowmask_pars_fragment:Xy,skinbase_vertex:Yy,skinning_pars_vertex:Ky,skinning_vertex:Jy,skinnormal_vertex:$y,specularmap_fragment:Zy,specularmap_pars_fragment:Qy,tonemapping_fragment:e1,tonemapping_pars_fragment:t1,transmission_fragment:n1,transmission_pars_fragment:i1,uv_pars_fragment:r1,uv_pars_vertex:a1,uv_vertex:s1,worldpos_vertex:o1,background_vert:l1,background_frag:c1,backgroundCube_vert:u1,backgroundCube_frag:h1,cube_vert:d1,cube_frag:p1,depth_vert:f1,depth_frag:m1,distance_vert:g1,distance_frag:v1,equirect_vert:b1,equirect_frag:_1,linedashed_vert:x1,linedashed_frag:y1,meshbasic_vert:M1,meshbasic_frag:S1,meshlambert_vert:E1,meshlambert_frag:T1,meshmatcap_vert:w1,meshmatcap_frag:A1,meshnormal_vert:R1,meshnormal_frag:C1,meshphong_vert:P1,meshphong_frag:L1,meshphysical_vert:I1,meshphysical_frag:D1,meshtoon_vert:N1,meshtoon_frag:O1,points_vert:F1,points_frag:U1,shadow_vert:B1,shadow_frag:z1,sprite_vert:k1,sprite_frag:H1},De={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Vi={basic:{uniforms:_n([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:_n([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:_n([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:_n([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:_n([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Fe(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:_n([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:_n([De.points,De.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:_n([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:_n([De.common,De.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:_n([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:_n([De.sprite,De.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:_n([De.common,De.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:_n([De.lights,De.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Vi.physical={uniforms:_n([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Jc={r:0,b:0,g:0},G1=new He,o0=new Qe;function V1(i,e,t,n,r,a){let s=new Fe(0),o,l,c=r===!0?0:1,u=null,h=0,f=null;function d(v){let g=v.isScene===!0?v.background:null;if(g&&g.isTexture){let m=v.backgroundBlurriness>0;g=e.get(g,m)}return g}function p(v,g){v.getRGB(Jc,jd(i)),t.buffers.color.setClear(Jc.r,Jc.g,Jc.b,g,a)}return{getClearColor:function(){return s},setClearColor:function(v,g=1){s.set(v),c=g,p(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(s,c)},render:function(v){let g=!1,m=d(v);m===null?p(s,c):m&&m.isColor&&(p(m,1),g=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(v,g){let m=d(g);m&&m.isCubeTexture?(l===void 0&&(l=new mt(new fi(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:xa(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,_,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(G1.makeRotationFromEuler(g.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(o0),l.material.toneMapped=ht.getTransfer(m.colorSpace)!==wt,u===m&&h===m.version&&f===i.toneMapping||(l.material.needsUpdate=!0,u=m,h=m.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new mt(new Di(2,2),new Ht({name:"BackgroundMaterial",uniforms:xa(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,o.material.toneMapped=ht.getTransfer(m.colorSpace)!==wt,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),u===m&&h===m.version&&f===i.toneMapping||(o.material.needsUpdate=!0,u=m,h=m.version,f=i.toneMapping),o.layers.enableAll(),v.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function j1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),a=r,s=!1;function o(m){return i.bindVertexArray(m)}function l(m){return i.deleteVertexArray(m)}function c(m){let b=[],_=[],x=[];for(let S=0;S<t;S++)b[S]=0,_[S]=0,x[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:_,attributeDivisors:x,object:m,attributes:{},index:null}}function u(){let m=a.newAttributes;for(let b=0,_=m.length;b<_;b++)m[b]=0}function h(m){f(m,0)}function f(m,b){let _=a.newAttributes,x=a.enabledAttributes,S=a.attributeDivisors;_[m]=1,x[m]===0&&(i.enableVertexAttribArray(m),x[m]=1),S[m]!==b&&(i.vertexAttribDivisor(m,b),S[m]=b)}function d(){let m=a.newAttributes,b=a.enabledAttributes;for(let _=0,x=b.length;_<x;_++)b[_]!==m[_]&&(i.disableVertexAttribArray(_),b[_]=0)}function p(m,b,_,x,S,M,y){y===!0?i.vertexAttribIPointer(m,b,_,S,M):i.vertexAttribPointer(m,b,_,x,S,M)}function v(){g(),s=!0,a!==r&&(a=r,o(a.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(m,b,_,x,S){let M=!1,y=(function(T,P,R,H){let N=H.wireframe===!0,B=n[P.id];B===void 0&&(B={},n[P.id]=B);let j=T.isInstancedMesh===!0?T.id:0,Y=B[j];Y===void 0&&(Y={},B[j]=Y);let q=Y[R.id];q===void 0&&(q={},Y[R.id]=q);let U=q[N];return U===void 0&&(U=c(i.createVertexArray()),q[N]=U),U})(m,x,_,b);a!==y&&(a=y,o(a.object)),M=(function(T,P,R,H){let N=a.attributes,B=P.attributes,j=0,Y=R.getAttributes();for(let q in Y)if(Y[q].location>=0){let U=N[q],V=B[q];if(V===void 0&&(q==="instanceMatrix"&&T.instanceMatrix&&(V=T.instanceMatrix),q==="instanceColor"&&T.instanceColor&&(V=T.instanceColor)),U===void 0||U.attribute!==V||V&&U.data!==V.data)return!0;j++}return a.attributesNum!==j||a.index!==H})(m,x,_,S),M&&(function(T,P,R,H){let N={},B=P.attributes,j=0,Y=R.getAttributes();for(let q in Y)if(Y[q].location>=0){let U=B[q];U===void 0&&(q==="instanceMatrix"&&T.instanceMatrix&&(U=T.instanceMatrix),q==="instanceColor"&&T.instanceColor&&(U=T.instanceColor));let V={};V.attribute=U,U&&U.data&&(V.data=U.data),N[q]=V,j++}a.attributes=N,a.attributesNum=j,a.index=H})(m,x,_,S),S!==null&&e.update(S,i.ELEMENT_ARRAY_BUFFER),(M||s)&&(s=!1,(function(T,P,R,H){u();let N=H.attributes,B=R.getAttributes(),j=P.defaultAttributeValues;for(let Y in B){let q=B[Y];if(q.location>=0){let U=N[Y];if(U===void 0&&(Y==="instanceMatrix"&&T.instanceMatrix&&(U=T.instanceMatrix),Y==="instanceColor"&&T.instanceColor&&(U=T.instanceColor)),U!==void 0){let V=U.normalized,oe=U.itemSize,de=e.get(U);if(de===void 0)continue;let Te=de.buffer,J=de.type,he=de.bytesPerElement,me=J===i.INT||J===i.UNSIGNED_INT||U.gpuType===Yh;if(U.isInterleavedBufferAttribute){let ge=U.data,Ae=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,be=U.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Le=0;Le<q.locationSize;Le++)f(q.location+Le,ge.meshPerAttribute);T.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Le=0;Le<q.locationSize;Le++)h(q.location+Le);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let Le=0;Le<q.locationSize;Le++)p(q.location+Le,oe/q.locationSize,J,V,Ae*he,(be+oe/q.locationSize*Le)*he,me)}else{if(U.isInstancedBufferAttribute){for(let ge=0;ge<q.locationSize;ge++)f(q.location+ge,U.meshPerAttribute);T.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ge=0;ge<q.locationSize;ge++)h(q.location+ge);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let ge=0;ge<q.locationSize;ge++)p(q.location+ge,oe/q.locationSize,J,V,oe*he,oe/q.locationSize*ge*he,me)}}else if(j!==void 0){let V=j[Y];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(q.location,V);break;case 3:i.vertexAttrib3fv(q.location,V);break;case 4:i.vertexAttrib4fv(q.location,V);break;default:i.vertexAttrib1fv(q.location,V)}}}}d()})(m,b,_,x),S!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(S).buffer))},reset:v,resetDefaultState:g,dispose:function(){v();for(let m in n){let b=n[m];for(let _ in b){let x=b[_];for(let S in x){let M=x[S];for(let y in M)l(M[y].object),delete M[y];delete x[S]}}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let b=n[m.id];for(let _ in b){let x=b[_];for(let S in x){let M=x[S];for(let y in M)l(M[y].object),delete M[y];delete x[S]}}delete n[m.id]},releaseStatesOfObject:function(m){for(let b in n){let _=n[b],x=m.isInstancedMesh===!0?m.id:0,S=_[x];if(S!==void 0){for(let M in S){let y=S[M];for(let T in y)l(y[T].object),delete y[T];delete S[M]}delete _[x],Object.keys(_).length===0&&delete n[b]}}},releaseStatesOfProgram:function(m){for(let b in n){let _=n[b];for(let x in _){let S=_[x];if(S[m.id]===void 0)continue;let M=S[m.id];for(let y in M)l(M[y].object),delete M[y];delete S[m.id]}}},initAttributes:u,enableAttribute:h,disableUnusedAttributes:d}}function W1(i,e,t){let n;this.setMode=function(r){n=r},this.render=function(r,a){i.drawArrays(n,r,a),t.update(a,n,1)},this.renderInstances=function(r,a,s){s!==0&&(i.drawArraysInstanced(n,r,a,s),t.update(a,n,s))},this.renderMultiDraw=function(r,a,s){if(s===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,r,0,a,0,s);let o=0;for(let l=0;l<s;l++)o+=a[l];t.update(o,n,1)}}function q1(i,e,t,n){let r;function a(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(Ge("WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&l===!1;return t.reversedDepthBuffer===!0&&l===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(u){return u===Hi||n.convert(u)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let h=u===ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==_i&&u!==br&&!h&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function X1(i){let e=this,t=null,n=0,r=!1,a=!1,s=new ln,o=new Qe,l={value:null,needsUpdate:!1};function c(u,h,f,d){let p=u!==null?u.length:0,v=null;if(p!==0){if(v=l.value,d!==!0||v===null){let g=f+4*p,m=h.matrixWorldInverse;o.getNormalMatrix(m),(v===null||v.length<g)&&(v=new Float32Array(g));for(let b=0,_=f;b!==p;++b,_+=4)s.copy(u[b]).applyMatrix4(m,o),s.normal.toArray(v,_),v[_+3]=s.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||n!==0||r;return r=h,n=u.length,f},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,f){let d=u.clippingPlanes,p=u.clipIntersection,v=u.clipShadows,g=i.get(u);if(!r||d===null||d.length===0||a&&!v)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let m=a?0:n,b=4*m,_=g.clippingState||null;l.value=_,_=c(d,h,b,f);for(let x=0;x!==b;++x)_[x]=t[x];g.clippingState=_,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=m}}}o0.set(-1,0,0,0,1,0,0,0,1);var Yo=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Mo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fi(5,5,5),a=new Ht({name:"CubemapFromEquirect",uniforms:xa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:Bi});a.uniforms.tEquirect.value=t;let s=new mt(r,a),o=t.minFilter;return t.minFilter===bi&&(t.minFilter=bn),new ps(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}};var Y1=new w,K1=new Fe,Zc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ps(1,10,null),this._boxMesh=new mt(new fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){let{size:s=256,position:o=Y1}=a,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(K1));let g=new ps(n,r,u);return g.position.copy(o),g.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,kd(e))}_fromTexture(e,t){e.mapping===Vo||e.mapping===vs?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=kg(e,!1,!1),n=Math.log2(e)-3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Vo||e.mapping===vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=J1(),this._integrationMaterial=$1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/16);for(let s=0;s<=n;s++){let o=i.lodToRoughness(s,n);if(s>n-3)a.roughness.value=o,this._renderCube(e,s,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Z1());let n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(a,0,n)}};function kg(i,e,t){return new Yo(i,{minFilter:bi,generateMipmaps:e,type:ki,colorSpace:Pn,depthBuffer:t})}function Ko(i,e,t){return new Ht({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:Zt,blending:Bi,depthTest:!1,depthWrite:!1})}function J1(){return Ko("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function $1(){return Ko("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function Z1(){return Ko("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Hg(){return Ko("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gg(){return Ko("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Q1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(o,l){return l===Bc?o.mapping=Vo:l===zc&&(o.mapping=vs),o}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let u=c.mapping,h=u===Bc||u===zc,f=u===Vo||u===vs;if(h||f){let d=t.get(c),p=d!==void 0?d.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==p)return n===null&&(n=new Zc(i)),d=h?n.fromEquirectangular(c,d):n.fromCubemap(c,d),d.texture.pmremVersion=c.pmremVersion,t.set(c,d),d.texture;if(d!==void 0)return d.texture;{let v=c.image;return h&&v&&v.height>0||f&&v&&(function(g){let m=0,b=6;for(let _=0;_<b;_++)g[_]!==void 0&&m++;return m===b})(v)?(n===null&&(n=new Zc(i)),d=h?n.fromEquirectangular(c):n.fromCubemap(c),d.texture.pmremVersion=c.pmremVersion,t.set(c,d),c.addEventListener("dispose",s),d.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let u=c.mapping;if(u===Bc||u===zc){if(e.has(c))return r(e.get(c).texture,c.mapping);{let h=c.image;if(h&&h.height>0){let f=new Yo(h.height);return f.fromEquirectangularTexture(i,c),e.set(c,f),c.addEventListener("dispose",a),r(f.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function eM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&aa("WebGLRenderer: "+n+" extension not supported."),r}}}function tM(i,e,t,n){let r={},a=new WeakMap,s=new FinalizationRegistry(u=>delete r[u]);function o(u){l(u.target)}function l(u){u.index!==null&&e.remove(u.index);for(let f in u.attributes)e.remove(u.attributes[f]);u.removeEventListener("dispose",o),delete r[u.id],s.unregister(u);let h=a.get(u);h&&(e.remove(h),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function c(u){let h=u.index,f=u.attributes.position,d=0;if(f===void 0)return;let p=h!==null?h.array.length:f.array.length/3-1,v=new(f.count>=65535?go:mo)(6*Math.ceil(p/3),1),g=v.array;if(h!==null){let b=h.array;d=h.version;for(let _=0,x=0;_<p;_+=3){let S=b[_+0],M=b[_+1],y=b[_+2];g[x++]=S,g[x++]=M,g[x++]=M,g[x++]=y,g[x++]=y,g[x++]=S}}else{d=f.version;for(let b=0,_=0;b<p;b+=3){let x=b+0,S=b+1,M=b+2;g[_++]=x,g[_++]=S,g[_++]=S,g[_++]=M,g[_++]=M,g[_++]=x}}v.version=d;let m=a.get(u);m&&e.remove(m),a.set(u,v)}return{get:function(u,h){return r[h.id]!==void 0||(h.addEventListener("dispose",o),r[h.id]=new WeakRef(h),s.register(h,h.id,h),t.memory.geometries++),h},update:function(u){let h=u.attributes;for(let f in h)e.update(h[f],i.ARRAY_BUFFER)},getWireframeAttribute:function(u){let h=a.get(u);if(h){let f=u.index;f!==null&&h.version<f.version&&c(u)}else c(u);return a.get(u)},dispose:function(){for(let u in r){let h=r[u].deref();h!==void 0&&l(h)}}}}function nM(i,e,t){let n,r,a;this.setMode=function(s){n=s},this.setIndex=function(s){r=s.type,a=s.bytesPerElement},this.render=function(s,o){i.drawElements(n,o,r,s*a),t.update(o,n,1)},this.renderInstances=function(s,o,l){l!==0&&(i.drawElementsInstanced(n,o,r,s*a,l),t.update(o,n,l))},this.renderMultiDraw=function(s,o,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,r,s,0,l);let c=0;for(let u=0;u<l;u++)c+=o[u];t.update(c,n,1)}}function iM(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:Ye("WebGLInfo: Unknown draw mode:",n)}}}}function rM(i,e,t){let n=new WeakMap,r=new St;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=c!==void 0?c.length:0,h=n.get(s);if(h===void 0||h.count!==u){h!==void 0&&h.texture.dispose();let f=s.morphAttributes.position!==void 0,d=s.morphAttributes.normal!==void 0,p=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],g=s.morphAttributes.normal||[],m=s.morphAttributes.color||[],b=0;f===!0&&(b=1),d===!0&&(b=2),p===!0&&(b=3);let _=s.attributes.position.count*b,x=1;_>e.maxTextureSize&&(x=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*x*4*u),M=new fo(S,_,x,u);M.type=br,M.needsUpdate=!0;let y=4*b;for(let T=0;T<u;T++){let P=v[T],R=g[T],H=m[T],N=_*x*4*T;for(let B=0;B<P.count;B++){let j=B*y;f===!0&&(r.fromBufferAttribute(P,B),S[N+j+0]=r.x,S[N+j+1]=r.y,S[N+j+2]=r.z,S[N+j+3]=0),d===!0&&(r.fromBufferAttribute(R,B),S[N+j+4]=r.x,S[N+j+5]=r.y,S[N+j+6]=r.z,S[N+j+7]=0),p===!0&&(r.fromBufferAttribute(H,B),S[N+j+8]=r.x,S[N+j+9]=r.y,S[N+j+10]=r.z,S[N+j+11]=H.itemSize===4?r.w:1)}}h={count:u,texture:M,size:new te(_,x)},n.set(s,h),s.addEventListener("dispose",function T(){M.dispose(),n.delete(s),s.removeEventListener("dispose",T)})}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let p=0;p<l.length;p++)f+=l[p];let d=s.morphTargetsRelative?1:1-f;o.getUniforms().setValue(i,"morphTargetBaseInfluence",d),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}}}function aM(i,e,t,n,r){let a=new WeakMap;function s(o){let l=o.target;l.removeEventListener("dispose",s),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(o){let l=r.render.frame,c=o.geometry,u=e.get(o,c);if(a.get(u)!==l&&(e.update(u),a.set(u,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),a.get(o)!==l&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),a.set(o,l))),o.isSkinnedMesh){let h=o.skeleton;a.get(h)!==l&&(h.update(),a.set(h,l))}return u},dispose:function(){a=new WeakMap}}}var sM={[Hh]:"LINEAR_TONE_MAPPING",[Gh]:"REINHARD_TONE_MAPPING",[Vh]:"CINEON_TONE_MAPPING",[jh]:"ACES_FILMIC_TONE_MAPPING",[qh]:"AGX_TONE_MAPPING",[Xh]:"NEUTRAL_TONE_MAPPING",[Wh]:"CUSTOM_TONE_MAPPING"};function oM(i,e,t,n,r,a){let s=new gn(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new vt;u.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new qe([0,2,0,0,2,0],2));let h=new Tc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new mt(u,h),d=new pa(-1,1,1,-1,0,1),p,v=null,g=null,m=!1,b=null,_=[],x=!1;this.setSize=function(S,M){s.setSize(S,M),o!==null&&o.setSize(S,M),l!==null&&l.setSize(S,M);for(let y=0;y<_.length;y++){let T=_[y];T.setSize&&T.setSize(S,M)}},this.setEffects=function(S){_=S,x=_.length>0&&_[0].isRenderPass===!0;let M=s.width,y=s.height;_.length>0&&o===null&&(o=new gn(M,y,{type:ki,depthBuffer:!1,stencilBuffer:!1}),l=new gn(M,y,{type:ki,depthBuffer:!1,stencilBuffer:!1}));let T=r===!0&&_.some(P=>P.needsDepthTexture===!0);T!==(s.depthTexture!==null)&&(T===!0&&c===null&&(c=new fr(M,y),a===!0&&(c.format=jr,c.type=va)),s.dispose(),s.depthTexture=T?c:null,s.resolveDepthBuffer=T,s.storeMultisampledDepthBuffer=T);for(let P=0;P<_.length;P++){let R=_[P];R.setSize&&R.setSize(M,y),T&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,M){if(m||S.toneMapping===zi&&_.length===0)return!1;if(b=M,M!==null){let y=M.width,T=M.height;s.width===y&&s.height===T||this.setSize(y,T)}return x===!1&&S.setRenderTarget(s),p=S.toneMapping,S.toneMapping=zi,!0},this.hasRenderPass=function(){return x},this.end=function(S,M){S.toneMapping=p,m=!0;let y=s,T=o;for(let P=0;P<_.length;P++){let R=_[P];R.enabled!==!1&&(R.render(S,T,y,M),R.needsSwap!==!1&&(y=T,T=T===o?l:o))}if(v!==S.outputColorSpace||g!==S.toneMapping){v=S.outputColorSpace,g=S.toneMapping,h.defines={},ht.getTransfer(v)===wt&&(h.defines.SRGB_TRANSFER="");let P=sM[g];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,S.setRenderTarget(b),S.render(f,d),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var l0=new Jt,c0=new fr(1,1),u0=new So(1),h0=new fo,d0=new ac,p0=new Mo,Vg=[],jg=[],Wg=new Float32Array(16),qg=new Float32Array(9),Xg=new Float32Array(4);function Ss(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=Vg[r];if(a===void 0&&(a=new Float32Array(r),Vg[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function eu(i,e){let t=jg[e];t===void 0&&(t=new Int32Array(e),jg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function uM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function hM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function dM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Xg.set(n),i.uniformMatrix2fv(this.addr,!1,Xg),en(t,n)}}function pM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;qg.set(n),i.uniformMatrix3fv(this.addr,!1,qg),en(t,n)}}function fM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Wg.set(n),i.uniformMatrix4fv(this.addr,!1,Wg),en(t,n)}}function mM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function vM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function bM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function _M(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function xM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function yM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function MM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function tu(i){return i.version===0&&(i.compareFunction=Fd,i.needsUpdate=!0),i}function SM(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_2D_SHADOW?tu(c0):l0,t.setTexture2D(e||a,r)}function EM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||d0,r)}function TM(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_CUBE_SHADOW?tu(u0):p0,t.setTextureCube(e||a,r)}function wM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||h0,r)}function AM(i){switch(i){case 5126:return lM;case 35664:return cM;case 35665:return uM;case 35666:return hM;case 35674:return dM;case 35675:return pM;case 35676:return fM;case 5124:case 35670:return mM;case 35667:case 35671:return gM;case 35668:case 35672:return vM;case 35669:case 35673:return bM;case 5125:return _M;case 36294:return xM;case 36295:return yM;case 36296:return MM;case 35678:case 36198:case 36298:case 36306:case 35682:return SM;case 35679:case 36299:case 36307:return EM;case 35680:case 36300:case 36308:case 36293:return TM;case 36289:case 36303:case 36311:case 36292:return wM}}function RM(i,e){i.uniform1fv(this.addr,e)}function CM(i,e){let t=Ss(e,this.size,2);i.uniform2fv(this.addr,t)}function PM(i,e){let t=Ss(e,this.size,3);i.uniform3fv(this.addr,t)}function LM(i,e){let t=Ss(e,this.size,4);i.uniform4fv(this.addr,t)}function IM(i,e){let t=Ss(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function DM(i,e){let t=Ss(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function NM(i,e){let t=Ss(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function OM(i,e){i.uniform1iv(this.addr,e)}function FM(i,e){i.uniform2iv(this.addr,e)}function UM(i,e){i.uniform3iv(this.addr,e)}function BM(i,e){i.uniform4iv(this.addr,e)}function zM(i,e){i.uniform1uiv(this.addr,e)}function kM(i,e){i.uniform2uiv(this.addr,e)}function HM(i,e){i.uniform3uiv(this.addr,e)}function GM(i,e){i.uniform4uiv(this.addr,e)}function VM(i,e,t){let n=this.cache,r=e.length,a=eu(t,r),s;Qt(n,a)||(i.uniform1iv(this.addr,a),en(n,a)),s=this.type===i.SAMPLER_2D_SHADOW?tu(c0):l0;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function jM(i,e,t){let n=this.cache,r=e.length,a=eu(t,r);Qt(n,a)||(i.uniform1iv(this.addr,a),en(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||d0,a[s])}function WM(i,e,t){let n=this.cache,r=e.length,a=eu(t,r),s;Qt(n,a)||(i.uniform1iv(this.addr,a),en(n,a)),s=this.type===i.SAMPLER_CUBE_SHADOW?tu(u0):p0;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function qM(i,e,t){let n=this.cache,r=e.length,a=eu(t,r);Qt(n,a)||(i.uniform1iv(this.addr,a),en(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||h0,a[s])}function XM(i){switch(i){case 5126:return RM;case 35664:return CM;case 35665:return PM;case 35666:return LM;case 35674:return IM;case 35675:return DM;case 35676:return NM;case 5124:case 35670:return OM;case 35667:case 35671:return FM;case 35668:case 35672:return UM;case 35669:case 35673:return BM;case 5125:return zM;case 36294:return kM;case 36295:return HM;case 36296:return GM;case 35678:case 36198:case 36298:case 36306:case 35682:return VM;case 35679:case 36299:case 36307:return jM;case 35680:case 36300:case 36308:case 36293:return WM;case 36289:case 36303:case 36311:case 36292:return qM}}var ep=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=AM(t.type)}},tp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=XM(t.type)}},np=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],n)}}},Zd=/(\w+)(\])?(\[|\.)?/g;function Yg(i,e){i.seq.push(e),i.map[e.id]=e}function YM(i,e,t){let n=i.name,r=n.length;for(Zd.lastIndex=0;;){let a=Zd.exec(n),s=Zd.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){Yg(t,c===void 0?new ep(o,i,e):new tp(o,i,e));break}{let u=t.map[o];u===void 0&&(u=new np(o),Yg(t,u)),t=u}}}var Ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let o=e.getActiveUniform(t,s);YM(o,e.getUniformLocation(t,o.name),this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function Kg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var KM=0;function JM(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}var Jg=new Qe;function $M(i){ht._getMatrix(Jg,ht.workingColorSpace,i);let e=`mat3( ${Jg.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case Dd:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $g(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+JM(i.getShaderSource(e),s)}return r}function ZM(i,e){let t=$M(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var QM={[Hh]:"Linear",[Gh]:"Reinhard",[Vh]:"Cineon",[jh]:"ACESFilmic",[qh]:"AgX",[Xh]:"Neutral",[Wh]:"Custom"};function eS(i,e){let t=QM[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $c=new w;function tS(){return ht.getLuminanceCoefficients($c),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${$c.x.toFixed(4)}, ${$c.y.toFixed(4)}, ${$c.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function iS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(e,r),s=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function Xo(i){return i!==""}function Zg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var aS=/^[ \t]*#include +<([\w\d./]+)>/gm;function ip(i){return i.replace(aS,sS)}function sS(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ip(t)}var oS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function e0(i){return i.replace(oS,lS)}function lS(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function t0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var cS={[Go]:"SHADOWMAP_TYPE_PCF",[ms]:"SHADOWMAP_TYPE_VSM"};function uS(i){return cS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hS={[vs]:"ENVMAP_MODE_REFRACTION"};function dS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":hS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pS={[dg]:"ENVMAP_BLENDING_MULTIPLY",[pg]:"ENVMAP_BLENDING_MIX",[fg]:"ENVMAP_BLENDING_ADD"};function fS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":pS[i.combine]||"ENVMAP_BLENDING_NONE"}function mS(i,e,t,n){let r=i.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=uS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=dS(t),h=fS(t),f=nS(t),d=iS(a),p=r.createProgram(),v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Xo).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Xo).join(`
`),g.length>0&&(g+=`
`)):(v=[t0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),g=[t0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?lt.tonemapping_pars_fragment:"",t.toneMapping!==zi?eS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,ZM("linearToOutputTexel",t.outputColorSpace),tS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xo).join(`
`)),s=ip(s),s=Zg(s,t),s=Qg(s,t),o=ip(o),o=Zg(o,t),o=Qg(o,t),s=e0(s),o=e0(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===Ud?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ud?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+v+s,_=m+g+o,x=Kg(r,r.VERTEX_SHADER,b),S=Kg(r,r.FRAGMENT_SHADER,_);function M(R){if(i.debug.checkShaderErrors){let H=r.getProgramInfoLog(p)||"",N=r.getShaderInfoLog(x)||"",B=r.getShaderInfoLog(S)||"",j=H.trim(),Y=N.trim(),q=B.trim(),U=!0,V=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,x,S);else{let oe=$g(r,x,"vertex"),de=$g(r,S,"fragment");Ye("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+j+`
`+oe+`
`+de)}else j!==""?Ge("WebGLProgram: Program Info Log:",j):Y!==""&&q!==""||(V=!1);V&&(R.diagnostics={runnable:U,programLog:j,vertexShader:{log:Y,prefix:v},fragmentShader:{log:q,prefix:g}})}r.deleteShader(x),r.deleteShader(S),y=new Ms(r,p),T=rS(r,p)}let y,T;r.attachShader(p,x),r.attachShader(p,S),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p),this.getUniforms=function(){return y===void 0&&M(this),y},this.getAttributes=function(){return T===void 0&&M(this),T};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(p,37297)),P},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=KM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=S,this}var gS=0,rp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ap(e),t.set(e,n)),n}},ap=class{constructor(e){this.id=gS++,this.code=e,this.usedTimes=0}};function vS(i){return i===ba||i===qc||i===Xc}function bS(i,e,t,n,r,a){let s=new Ja,o=new rp,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,v,g,m,b,_){let x=m.fog,S=b.geometry,M=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?m.environment:null,y=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,T=e.get(p.envMap||M,y),P=f[p.type],R=n.precision;p.precision!==null&&(R=n.getMaxPrecision(p.precision),R!==p.precision&&Ge("WebGLProgram.getParameters:",p.precision,"not supported, using",R,"instead."));let H=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,N=H!==void 0?H.length:0,B,j,Y,q,U=0;if(S.morphAttributes.position!==void 0&&(U=1),S.morphAttributes.normal!==void 0&&(U=2),S.morphAttributes.color!==void 0&&(U=3),P){let Q=Vi[P];B=Q.vertexShader,j=Q.fragmentShader}else{B=p.vertexShader,j=p.fragmentShader;let Q=o.getVertexShaderStage(p),Ee=o.getFragmentShaderStage(p);o.update(p,Q,Ee),Y=Q.id,q=Ee.id}let V=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),de=b.isInstancedMesh===!0,Te=b.isBatchedMesh===!0,J=!!p.map,he=!!p.matcap,me=!!T,ge=me&&T.isPMREMTexture===!0,Ae=!!p.aoMap,be=!!p.lightMap,Le=!!p.bumpMap&&p.wireframe===!1,pe=!!p.normalMap,Ce=!!p.displacementMap,ne=!!p.emissiveMap,fe=!!p.metalnessMap,I=!!p.roughnessMap,Z=p.anisotropy>0,A=p.clearcoat>0,E=p.diffuseRoughness>0,D=p.dispersion>0,W=p.retroreflectivity>0,z=p.iridescence>0,K=p.sheen>0,ie=p.transmission>0,O=Z&&!!p.anisotropyMap,ae=A&&!!p.clearcoatMap,we=A&&!!p.clearcoatNormalMap,Ie=A&&!!p.clearcoatRoughnessMap,ue=E&&!!p.diffuseRoughnessMap,Ke=z&&!!p.iridescenceMap,_e=z&&!!p.iridescenceThicknessMap,Se=K&&!!p.sheenColorMap,ut=K&&!!p.sheenRoughnessMap,tt=!!p.specularMap,Me=!!p.specularColorMap,ze=!!p.specularIntensityMap,Je=ie&&!!p.transmissionMap,k=ie&&!!p.thicknessMap,X=!!p.gradientMap,ce=!!p.alphaMap,ve=p.alphaTest>0,se=!!p.alphaHash,ye=!!p.extensions,Ve=zi;p.toneMapped&&(V!==null&&V.isXRRenderTarget!==!0||(Ve=i.toneMapping));let nt=ge?T.isCompressedCubeTexture?T.image[0].mipmaps:T.mipmaps:null,rt={shaderID:P,shaderType:p.type,shaderName:p.name,vertexShader:B,fragmentShader:j,defines:p.defines,customVertexShaderID:Y,customFragmentShaderID:q,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:R,batching:Te,batchingColor:Te&&b._colorsTexture!==null,instancing:de,instancingColor:de&&b.instanceColor!==null,instancingMorph:de&&b.morphTexture!==null,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:J,matcap:he,envMap:me,envMapMode:me&&T.mapping,envMapPMREM:ge,envMapMaxLod:ge?nt.length-1:null,envMapSize:ge?nt[0].width:null,aoMap:Ae,lightMap:be,bumpMap:Le,normalMap:pe,displacementMap:Ce,emissiveMap:ne,normalMapObjectSpace:pe&&p.normalMapType===Mg,normalMapTangentSpace:pe&&p.normalMapType===Id,packedNormalMap:pe&&p.normalMapType===Id&&vS(p.normalMap.format),metalnessMap:fe,roughnessMap:I,anisotropy:Z,anisotropyMap:O,clearcoat:A,clearcoatMap:ae,clearcoatNormalMap:we,clearcoatRoughnessMap:Ie,diffuseRoughness:E,diffuseRoughnessMap:ue,dispersion:D,retroreflection:W,iridescence:z,iridescenceMap:Ke,iridescenceThicknessMap:_e,sheen:K,sheenColorMap:Se,sheenRoughnessMap:ut,specularMap:tt,specularColorMap:Me,specularIntensityMap:ze,transmission:ie,transmissionMap:Je,thicknessMap:k,gradientMap:X,opaque:p.transparent===!1&&p.blending===fa&&p.alphaToCoverage===!1,alphaMap:ce,alphaTest:ve,alphaHash:se,combine:p.combine,mapUv:J&&d(p.map.channel),aoMapUv:Ae&&d(p.aoMap.channel),lightMapUv:be&&d(p.lightMap.channel),bumpMapUv:Le&&d(p.bumpMap.channel),normalMapUv:pe&&d(p.normalMap.channel),displacementMapUv:Ce&&d(p.displacementMap.channel),emissiveMapUv:ne&&d(p.emissiveMap.channel),metalnessMapUv:fe&&d(p.metalnessMap.channel),roughnessMapUv:I&&d(p.roughnessMap.channel),anisotropyMapUv:O&&d(p.anisotropyMap.channel),clearcoatMapUv:ae&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:we&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:Ke&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:ut&&d(p.sheenRoughnessMap.channel),specularMapUv:tt&&d(p.specularMap.channel),specularColorMapUv:Me&&d(p.specularColorMap.channel),specularIntensityMapUv:ze&&d(p.specularIntensityMap.channel),transmissionMapUv:Je&&d(p.transmissionMap.channel),thicknessMapUv:k&&d(p.thicknessMap.channel),alphaMapUv:ce&&d(p.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(pe||Z),vertexNormals:!!S.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!S.attributes.uv&&(J||ce),fog:!!x,useFog:p.fog===!0,fogExp2:!!x&&x.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||S.attributes.normal===void 0&&pe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:oe,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:U,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:_.filter(Q=>Q.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&g.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:J&&p.map.isVideoTexture===!0&&ht.getTransfer(p.map.colorSpace)===wt,decodeVideoTextureEmissive:ne&&p.emissiveMap.isVideoTexture===!0&&ht.getTransfer(p.emissiveMap.colorSpace)===wt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===vn,flipSided:p.side===Zt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ye&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&p.extensions.multiDraw===!0||Te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt},getProgramCacheKey:function(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let g in p.defines)v.push(g),v.push(p.defines[g]);return p.isRawShaderMaterial===!1&&((function(g,m){g.push(m.precision),g.push(m.outputColorSpace),g.push(m.envMapMode),g.push(m.envMapPMREM),g.push(m.envMapMaxLod),g.push(m.envMapSize),g.push(m.mapUv),g.push(m.alphaMapUv),g.push(m.lightMapUv),g.push(m.aoMapUv),g.push(m.bumpMapUv),g.push(m.normalMapUv),g.push(m.displacementMapUv),g.push(m.emissiveMapUv),g.push(m.metalnessMapUv),g.push(m.roughnessMapUv),g.push(m.anisotropyMapUv),g.push(m.clearcoatMapUv),g.push(m.clearcoatNormalMapUv),g.push(m.clearcoatRoughnessMapUv),g.push(m.diffuseRoughnessMapUv),g.push(m.iridescenceMapUv),g.push(m.iridescenceThicknessMapUv),g.push(m.sheenColorMapUv),g.push(m.sheenRoughnessMapUv),g.push(m.specularMapUv),g.push(m.specularColorMapUv),g.push(m.specularIntensityMapUv),g.push(m.transmissionMapUv),g.push(m.thicknessMapUv),g.push(m.combine),g.push(m.fogExp2),g.push(m.sizeAttenuation),g.push(m.morphTargetsCount),g.push(m.numSunLights),g.push(m.numDirLights),g.push(m.numPointLights),g.push(m.numSpotLights),g.push(m.numSpotLightMaps),g.push(m.numHemiLights),g.push(m.numRectAreaLights),g.push(m.numSunLightShadows),g.push(m.numDirLightShadows),g.push(m.numPointLightShadows),g.push(m.numSpotLightShadows),g.push(m.numSpotLightShadowsWithMaps),g.push(m.numLightProbes),g.push(m.numLightProbeGrids),g.push(m.shadowMapType),g.push(m.toneMapping),g.push(m.numClippingPlanes),g.push(m.numClipIntersection),g.push(m.depthPacking)})(v,p),(function(g,m){s.disableAll(),m.instancing&&s.enable(0),m.instancingColor&&s.enable(1),m.instancingMorph&&s.enable(2),m.matcap&&s.enable(3),m.envMap&&s.enable(4),m.normalMapObjectSpace&&s.enable(5),m.normalMapTangentSpace&&s.enable(6),m.clearcoat&&s.enable(7),m.iridescence&&s.enable(8),m.alphaTest&&s.enable(9),m.vertexColors&&s.enable(10),m.vertexAlphas&&s.enable(11),m.vertexUv1s&&s.enable(12),m.vertexUv2s&&s.enable(13),m.vertexUv3s&&s.enable(14),m.vertexTangents&&s.enable(15),m.anisotropy&&s.enable(16),m.alphaHash&&s.enable(17),m.batching&&s.enable(18),m.dispersion&&s.enable(19),m.retroreflection&&s.enable(24),m.diffuseRoughness&&s.enable(25),m.batchingColor&&s.enable(20),m.gradientMap&&s.enable(21),m.packedNormalMap&&s.enable(22),m.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),m.fog&&s.enable(0),m.useFog&&s.enable(1),m.flatShading&&s.enable(2),m.logarithmicDepthBuffer&&s.enable(3),m.reversedDepthBuffer&&s.enable(4),m.skinning&&s.enable(5),m.morphTargets&&s.enable(6),m.morphNormals&&s.enable(7),m.morphColors&&s.enable(8),m.premultipliedAlpha&&s.enable(9),m.shadowMapEnabled&&s.enable(10),m.doubleSided&&s.enable(11),m.flipSided&&s.enable(12),m.useDepthPacking&&s.enable(13),m.dithering&&s.enable(14),m.transmission&&s.enable(15),m.sheen&&s.enable(16),m.opaque&&s.enable(17),m.pointsUvs&&s.enable(18),m.decodeVideoTexture&&s.enable(19),m.decodeVideoTextureEmissive&&s.enable(20),m.alphaToCoverage&&s.enable(21),m.numLightProbeGrids>0&&s.enable(22),m.hasPositionAttribute&&s.enable(23),g.push(s.mask)})(v,p),v.push(i.outputColorSpace)),v.push(p.customProgramCacheKey),v.join()},getUniforms:function(p){let v=f[p.type],g;if(v){let m=Vi[v];g=Ug.clone(m.uniforms)}else g=p.uniforms;return g},acquireProgram:function(p,v){let g=u.get(v);return g!==void 0?++g.usedTimes:(g=new mS(i,v,p,r),c.push(g),u.set(v,g)),g},releaseProgram:function(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}},releaseShaderCache:function(p){o.remove(p)},programs:c,dispose:function(){o.dispose()}}}function _S(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function xS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function n0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function i0(){let i=[],e=0,t=[],n=[],r=[];function a(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function s(o,l,c,u,h,f){let d=i[e];return d===void 0?(d={id:o.id,object:o,geometry:l,material:c,materialVariant:a(o),groupOrder:u,renderOrder:o.renderOrder,z:h,group:f},i[e]=d):(d.id=o.id,d.object=o,d.geometry=l,d.material=c,d.materialVariant=a(o),d.groupOrder=u,d.renderOrder=o.renderOrder,d.z=h,d.group=f),e++,d}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(o,l,c,u,h,f,d){d.reversedDepth===!0&&(h=-h);let p=s(o,l,c,u,h,f);c.transmission>0?n.push(p):c.transparent===!0?r.push(p):t.push(p)},unshift:function(o,l,c,u,h,f){let d=s(o,l,c,u,h,f);c.transmission>0?n.unshift(d):c.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let o=e,l=i.length;o<l;o++){let c=i[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){t.length>1&&t.sort(o||xS),n.length>1&&n.sort(l||n0),r.length>1&&r.sort(l||n0)}}}function yS(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new i0,i.set(e,[r])):t>=n.length?(r=new i0,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function MS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new w,color:new Fe};break;case"SpotLight":t={position:new w,direction:new w,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new w,halfWidth:new w,halfHeight:new w}}return i[e.id]=t,t}}}function SS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3}}return i[e.id]=t,t}}}var ES=0;function TS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function wS(i){let e=new MS,t=SS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new w);let r=new w,a=new He,s=new He;return{setup:function(o){let l=0,c=0,u=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let h=0,f=0,d=0,p=0,v=0,g=0,m=0,b=0,_=0,x=0,S=0,M=0,y=0,T=0;o.sort(TS);for(let R=0,H=o.length;R<H;R++){let N=o[R],B=N.color,j=N.intensity,Y=N.distance,q=null;if(N.shadow&&N.shadow.map&&(q=N.shadow.map.texture.format===ba?N.shadow.map.texture:N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)l+=B.r*j,c+=B.g*j,u+=B.b*j;else if(N.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(N.sh.coefficients[U],j);T++}else if(N.isSunLight){let U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let V=N.shadow,oe=t.get(N);oe.shadowIntensity=V.intensity,oe.shadowBias=V.bias,oe.shadowNormalBias=V.normalBias,oe.shadowRadius=V.radius,oe.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[f]=oe,n.sunShadowMap[f]=q;let de=V.getViewportCount();for(let Te=0;Te<de;Te++)n.sunShadowMatrix[d+Te]=V.getMatrix(Te),n.sunShadowCascade[d+Te]=V._cascadeData[Te];d+=de,f++}n.sun[h]=U,h++}else if(N.isDirectionalLight){let U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let V=N.shadow,oe=t.get(N);oe.shadowIntensity=V.intensity,oe.shadowBias=V.bias,oe.shadowNormalBias=V.normalBias,oe.shadowRadius=V.radius,oe.shadowMapSize=V.mapSize,n.directionalShadow[p]=oe,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=N.shadow.matrix,_++}n.directional[p]=U,p++}else if(N.isSpotLight){let U=e.get(N);U.position.setFromMatrixPosition(N.matrixWorld),U.color.copy(B).multiplyScalar(j),U.distance=Y,U.coneCos=Math.cos(N.angle),U.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),U.decay=N.decay,n.spot[g]=U;let V=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,V.updateMatrices(N),N.castShadow&&y++),n.spotLightMatrix[g]=V.matrix,N.castShadow){let oe=t.get(N);oe.shadowIntensity=V.intensity,oe.shadowBias=V.bias,oe.shadowNormalBias=V.normalBias,oe.shadowRadius=V.radius,oe.shadowMapSize=V.mapSize,n.spotShadow[g]=oe,n.spotShadowMap[g]=q,S++}g++}else if(N.isRectAreaLight){let U=e.get(N);U.color.copy(B).multiplyScalar(j),U.halfWidth.set(.5*N.width,0,0),U.halfHeight.set(0,.5*N.height,0),n.rectArea[m]=U,m++}else if(N.isPointLight){let U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),U.distance=N.distance,U.decay=N.decay,N.castShadow){let V=N.shadow,oe=t.get(N);oe.shadowIntensity=V.intensity,oe.shadowBias=V.bias,oe.shadowNormalBias=V.normalBias,oe.shadowRadius=V.radius,oe.shadowMapSize=V.mapSize,oe.shadowCameraNear=V.camera.near,oe.shadowCameraFar=V.camera.far,n.pointShadow[v]=oe,n.pointShadowMap[v]=q,n.pointShadowMatrix[v]=N.shadow.matrix,x++}n.point[v]=U,v++}else if(N.isHemisphereLight){let U=e.get(N);U.skyColor.copy(N.color).multiplyScalar(j),U.groundColor.copy(N.groundColor).multiplyScalar(j),n.hemi[b]=U,b++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=u;let P=n.hash;P.sunLength===h&&P.directionalLength===p&&P.pointLength===v&&P.spotLength===g&&P.rectAreaLength===m&&P.hemiLength===b&&P.numSunShadows===f&&P.numDirectionalShadows===_&&P.numPointShadows===x&&P.numSpotShadows===S&&P.numSpotMaps===M&&P.numLightProbes===T||(n.sun.length=h,n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=v,n.hemi.length=b,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=d,n.sunShadowCascade.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+M-y,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=T,P.sunLength=h,P.directionalLength=p,P.pointLength=v,P.spotLength=g,P.rectAreaLength=m,P.hemiLength=b,P.numSunShadows=f,P.numDirectionalShadows=_,P.numPointShadows=x,P.numSpotShadows=S,P.numSpotMaps=M,P.numLightProbes=T,n.version=ES++)},setupView:function(o,l){let c=0,u=0,h=0,f=0,d=0,p=0,v=l.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let b=o[g];if(b.isSunLight){let _=n.sun[c];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(v),c++}else if(b.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(v),u++}else if(b.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(v),_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(v),f++}else if(b.isRectAreaLight){let _=n.rectArea[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(v),s.identity(),a.copy(b.matrixWorld),a.premultiply(v),s.extractRotation(a),_.halfWidth.set(.5*b.width,0,0),_.halfHeight.set(0,.5*b.height,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),d++}else if(b.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(v),h++}else if(b.isHemisphereLight){let _=n.hemi[p];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(v),p++}}},state:n}}function r0(i){let e=new wS(i),t=[],n=[],r=[],a={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(s){a.camera=s,t.length=0,n.length=0,r.length=0},state:a,setupLights:function(){e.setup(t),r.sort((s,o)=>s.priority-o.priority||s.id-o.id)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){s.isLightProbeGrid?r.push(s):t.push(s)},pushShadow:function(s){n.push(s)}}}function AS(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),a;return r===void 0?(a=new r0(i),e.set(t,[a])):n>=r.length?(a=new r0(i),r.push(a)):a=r[n],a},dispose:function(){e=new WeakMap}}}var RS=`void main() {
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
}`,PS=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],LS=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],a0=new He,qo=new w,Qd=new w;function IS(i,e,t){let n=new pr,r=new te,a=new te,s=new St,o=new wc,l=new Ac,c={},u=t.maxTextureSize,h={[Ui]:Zt,[Zt]:Ui,[vn]:vn},f=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:RS,fragmentShader:CS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new vt;p.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new mt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Go;let m=this.type;function b(M,y){let T=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new gn(r.x,r.y,{format:ba,type:ki}):M.mapPass.width===M.map.width&&M.mapPass.height===M.map.height||M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(y,null,T,f,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(y,null,T,d,v,null)}function _(M,y,T,P){let R=null,H=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(H!==void 0)R=H;else if(R=T.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let N=R.uuid,B=y.uuid,j=c[N];j===void 0&&(j={},c[N]=j);let Y=j[B];Y===void 0&&(Y=R.clone(),j[B]=Y,y.addEventListener("dispose",S)),R=Y}return R.visible=y.visible,R.wireframe=y.wireframe,R.side=P===ms?y.shadowSide!==null?y.shadowSide:y.side:y.shadowSide!==null?y.shadowSide:h[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0&&(i.properties.get(R).light=T),R}function x(M,y,T,P,R,H){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&H===ms)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let B=e.update(M),j=M.material;if(Array.isArray(j)){let Y=B.groups;for(let q=0,U=Y.length;q<U;q++){let V=Y[q],oe=j[V.materialIndex];if(oe&&oe.visible){let de=_(M,oe,P,H);M.onBeforeShadow(i,M,y,T,B,de,V),i.renderBufferDirect(T,null,B,de,M,V),M.onAfterShadow(i,M,y,T,B,de,V)}}}else if(j.visible){let Y=_(M,j,P,H);M.onBeforeShadow(i,M,y,T,B,Y,null),i.renderBufferDirect(T,null,B,Y,M,null),M.onAfterShadow(i,M,y,T,B,Y,null)}}let N=M.children;for(let B=0,j=N.length;B<j;B++)x(N[B],y,T,P,R,H)}function S(M){M.target.removeEventListener("dispose",S);for(let y in c){let T=c[y],P=M.target.uuid;P in T&&(T[P].dispose(),delete T[P])}}this.render=function(M,y,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Wm&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Go);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Bi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=m!==this.type;B&&y.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(Y=>Y.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,Y=M.length;j<Y;j++){let q=M[j],U=q.shadow;if(U===void 0){Ge("WebGLShadowMap:",q,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let V=U.getFrameExtents();r.multiply(V),a.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/V.x),r.x=a.x*V.x,U.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/V.y),r.y=a.y*V.y,U.mapSize.y=a.y));let oe=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=oe,U.map===null||B===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ms){if(q.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new gn(r.x,r.y,{format:ba,type:ki,minFilter:bn,magFilter:bn,generateMipmaps:!1}),U.map.texture.name=q.name+".shadowMap",U.map.depthTexture=new fr(r.x,r.y,br),U.map.depthTexture.name=q.name+".shadowMapDepth",U.map.depthTexture.format=xs,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=vi,U.map.depthTexture.magFilter=vi}else q.isPointLight?(U.map=new Yo(r.x),U.map.depthTexture=new So(r.x,Vr)):(U.map=new gn(r.x,r.y),U.map.depthTexture=new fr(r.x,r.y,Vr)),U.map.depthTexture.name=q.name+".shadowMap",U.map.depthTexture.format=xs,this.type===Go?(U.map.depthTexture.compareFunction=oe?Od:Nd,U.map.depthTexture.minFilter=bn,U.map.depthTexture.magFilter=bn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=vi,U.map.depthTexture.magFilter=vi);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget===!0||U.map.width===r.x&&U.map.height===r.y||U.map.setSize(r.x,r.y);let de=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();q.isPointLight!==!0&&U.updateMatrices(q,T);let Te=4294967294&U.camera.layers.mask?U.camera.layers:T.layers;for(let J=0;J<de;J++){let he=U.getCamera(J);if(q.isPointLight){let me=U.camera,ge=U.matrix,Ae=q.distance||me.far;Ae!==me.far&&(me.far=Ae,me.updateProjectionMatrix()),qo.setFromMatrixPosition(q.matrixWorld),me.position.copy(qo),Qd.copy(me.position),Qd.add(PS[J]),me.up.copy(LS[J]),me.lookAt(Qd),me.updateMatrixWorld(),ge.makeTranslation(-qo.x,-qo.y,-qo.z),a0.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),U._frustum.setFromProjectionMatrix(a0,me.coordinateSystem,me.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,J),i.clear();else{J===0&&(i.setRenderTarget(U.map),i.clear());let me=U.getViewport(J);s.set(a.x*me.x,a.y*me.y,a.x*me.z,a.y*me.w),N.viewport(s)}n=U.getFrustum(J),x(y,T,he,q,Te,this.type)}U.isPointLightShadow!==!0&&this.type===ms&&b(U,T),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(P,R,H)}}function DS(i,e){let t=new function(){let I=!1,Z=new St,A=null,E=new St(0,0,0,0);return{setMask:function(D){A===D||I||(i.colorMask(D,D,D,D),A=D)},setLocked:function(D){I=D},setClear:function(D,W,z,K,ie){ie===!0&&(D*=K,W*=K,z*=K),Z.set(D,W,z,K),E.equals(Z)===!1&&(i.clearColor(D,W,z,K),E.copy(Z))},reset:function(){I=!1,A=null,E.set(-1,0,0,0)}}},n=new function(){let I=!1,Z=!1,A=null,E=null,D=null;return{setReversed:function(W){if(Z!==W){let z=e.get("EXT_clip_control");W?z.clipControlEXT(z.LOWER_LEFT_EXT,z.ZERO_TO_ONE_EXT):z.clipControlEXT(z.LOWER_LEFT_EXT,z.NEGATIVE_ONE_TO_ONE_EXT),Z=W;let K=D;D=null,this.setClear(K)}},getReversed:function(){return Z},setTest:function(W){W?ge(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(W){A===W||I||(i.depthMask(W),A=W)},setFunc:function(W){if(Z&&(W=Lg[W]),E!==W){switch(W){case Nh:i.depthFunc(i.NEVER);break;case Oh:i.depthFunc(i.ALWAYS);break;case Fh:i.depthFunc(i.LESS);break;case Uc:i.depthFunc(i.LEQUAL);break;case Uh:i.depthFunc(i.EQUAL);break;case Bh:i.depthFunc(i.GEQUAL);break;case zh:i.depthFunc(i.GREATER);break;case kh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}E=W}},setLocked:function(W){I=W},setClear:function(W){D!==W&&(D=W,Z&&(W=1-W),i.clearDepth(W))},reset:function(){I=!1,A=null,E=null,D=null,Z=!1}}},r=new function(){let I=!1,Z=null,A=null,E=null,D=null,W=null,z=null,K=null,ie=null;return{setTest:function(O){I||(O?ge(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(O){Z===O||I||(i.stencilMask(O),Z=O)},setFunc:function(O,ae,we){A===O&&E===ae&&D===we||(i.stencilFunc(O,ae,we),A=O,E=ae,D=we)},setOp:function(O,ae,we){W===O&&z===ae&&K===we||(i.stencilOp(O,ae,we),W=O,z=ae,K=we)},setLocked:function(O){I=O},setClear:function(O){ie!==O&&(i.clearStencil(O),ie=O)},reset:function(){I=!1,Z=null,A=null,E=null,D=null,W=null,z=null,K=null,ie=null}}},a={},s=new WeakMap,o={},l={},c={},u=new WeakMap,h=[],f=null,d=!1,p=null,v=null,g=null,m=null,b=null,_=null,x=null,S=new Fe(0,0,0),M=0,y=!1,T=null,P=null,R=null,H=null,N=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,Y=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(q)[1]),j=Y>=1):q.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),j=Y>=2);let U=null,V={},oe=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),Te=new St().fromArray(oe),J=new St().fromArray(de);function he(I,Z,A,E){let D=new Uint8Array(4),W=i.createTexture();i.bindTexture(I,W),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let z=0;z<A;z++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,E,0,i.RGBA,i.UNSIGNED_BYTE,D):i.texImage2D(Z+z,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,D);return W}let me={};function ge(I){o[I]!==!0&&(i.enable(I),o[I]=!0)}function Ae(I){o[I]!==!1&&(i.disable(I),o[I]=!1)}me[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),ge(i.DEPTH_TEST),n.setFunc(Uc),Ce(!1),ne(Lh),ge(i.CULL_FACE),pe(Bi);let be={[gs]:i.FUNC_ADD,[Xm]:i.FUNC_SUBTRACT,[Ym]:i.FUNC_REVERSE_SUBTRACT};be[Km]=i.MIN,be[Jm]=i.MAX;let Le={[$m]:i.ZERO,[Zm]:i.ONE,[Qm]:i.SRC_COLOR,[tg]:i.SRC_ALPHA,[og]:i.SRC_ALPHA_SATURATE,[ag]:i.DST_COLOR,[ig]:i.DST_ALPHA,[eg]:i.ONE_MINUS_SRC_COLOR,[ng]:i.ONE_MINUS_SRC_ALPHA,[sg]:i.ONE_MINUS_DST_COLOR,[rg]:i.ONE_MINUS_DST_ALPHA,[lg]:i.CONSTANT_COLOR,[cg]:i.ONE_MINUS_CONSTANT_COLOR,[ug]:i.CONSTANT_ALPHA,[hg]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(I,Z,A,E,D,W,z,K,ie,O){if(I!==Bi){if(d===!1&&(ge(i.BLEND),d=!0),I===qm)D=D||Z,W=W||A,z=z||E,Z===v&&D===b||(i.blendEquationSeparate(be[Z],be[D]),v=Z,b=D),A===g&&E===m&&W===_&&z===x||(i.blendFuncSeparate(Le[A],Le[E],Le[W],Le[z]),g=A,m=E,_=W,x=z),K.equals(S)!==!1&&ie===M||(i.blendColor(K.r,K.g,K.b,ie),S.copy(K),M=ie),p=I,y=!1;else if(I!==p||O!==y){if(v===gs&&b===gs||(i.blendEquation(i.FUNC_ADD),v=gs,b=gs),O)switch(I){case fa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFunc(i.ONE,i.ONE);break;case Ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",I)}else switch(I){case fa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ih:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",I)}g=null,m=null,_=null,x=null,S.set(0,0,0),M=0,p=I,y=O}}else d===!0&&(Ae(i.BLEND),d=!1)}function Ce(I){T!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),T=I)}function ne(I){I!==Vm?(ge(i.CULL_FACE),I!==P&&(I===Lh?i.cullFace(i.BACK):I===jm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),P=I}function fe(I,Z,A){I?(ge(i.POLYGON_OFFSET_FILL),H===Z&&N===A||(H=Z,N=A,n.getReversed()&&(Z=-Z,A=-A),i.polygonOffset(Z,A))):Ae(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:ge,disable:Ae,bindFramebuffer:function(I,Z){return c[I]!==Z&&(i.bindFramebuffer(I,Z),c[I]=Z,I===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=Z),I===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=Z),!0)},drawBuffers:function(I,Z){let A=h,E=!1;if(I){A=u.get(Z),A===void 0&&(A=[],u.set(Z,A));let D=I.textures;if(A.length!==D.length||A[0]!==i.COLOR_ATTACHMENT0){for(let W=0,z=D.length;W<z;W++)A[W]=i.COLOR_ATTACHMENT0+W;A.length=D.length,E=!0}}else A[0]!==i.BACK&&(A[0]=i.BACK,E=!0);E&&i.drawBuffers(A)},useProgram:function(I){return f!==I&&(i.useProgram(I),f=I,!0)},setBlending:pe,setMaterial:function(I,Z){I.side===vn?Ae(i.CULL_FACE):ge(i.CULL_FACE);let A=I.side===Zt;Z&&(A=!A),Ce(A),I.blending===fa&&I.transparent===!1?pe(Bi):pe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),n.setFunc(I.depthFunc),n.setTest(I.depthTest),n.setMask(I.depthWrite),t.setMask(I.colorWrite);let E=I.stencilWrite;r.setTest(E),E&&(r.setMask(I.stencilWriteMask),r.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),r.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),fe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:Ce,setCullFace:ne,setLineWidth:function(I){I!==R&&(j&&i.lineWidth(I),R=I)},setPolygonOffset:fe,setScissorTest:function(I){I?ge(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)},activeTexture:function(I){I===void 0&&(I=i.TEXTURE0+B-1),U!==I&&(i.activeTexture(I),U=I)},bindTexture:function(I,Z,A){A===void 0&&(A=U===null?i.TEXTURE0+B-1:U);let E=V[A];E===void 0&&(E={type:void 0,texture:void 0},V[A]=E),E.type===I&&E.texture===Z||(U!==A&&(i.activeTexture(A),U=A),i.bindTexture(I,Z||me[I]),E.type=I,E.texture=Z)},unbindTexture:function(){let I=V[U];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}},pixelStorei:function(I,Z){l[I]!==Z&&(i.pixelStorei(I,Z),l[I]=Z)},getParameter:function(I){return l[I]!==void 0?l[I]:i.getParameter(I)},updateUBOMapping:function(I,Z){let A=s.get(Z);A===void 0&&(A=new WeakMap,s.set(Z,A));let E=A.get(I);E===void 0&&(E=i.getUniformBlockIndex(Z,I.name),i.uniformBlockBinding(Z,E,E),A.set(I,E))},uniformBlockBinding:function(I,Z,A){let E=s.get(Z).get(I);a[E]!==A&&(i.bindBufferBase(i.UNIFORM_BUFFER,E,A),a[E]=A)},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(I){Ye("WebGLState:",I)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(I){Ye("WebGLState:",I)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}},scissor:function(I){Te.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Te.copy(I))},viewport:function(I){J.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),J.copy(I))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),o={},l={},U=null,V={},c={},a={},u=new WeakMap,h=[],f=null,d=!1,p=null,v=null,g=null,m=null,b=null,_=null,x=null,S=new Fe(0,0,0),M=0,y=!1,T=null,P=null,R=null,H=null,N=null,Te.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function NS(i,e,t,n,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new te,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,E){return g?new OffscreenCanvas(A,E):Xa("canvas")}function b(A,E,D){let W=1,z=Z(A);if((z.width>D||z.height>D)&&(W=D/Math.max(z.width,z.height)),W<1){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let K=Math.floor(W*z.width),ie=Math.floor(W*z.height);f===void 0&&(f=m(K,ie));let O=E?m(K,ie):f;return O.width=K,O.height=ie,O.getContext("2d").drawImage(A,0,0,K,ie),Ge("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+K+"x"+ie+")."),O}return"data"in A&&Ge("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),A}return A}function _(A){return A.generateMipmaps}function x(A){i.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,E,D,W,z,K=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ie;W&&(ie=e.get("EXT_texture_norm16"),ie||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let O=E;if(E===i.RED&&(D===i.FLOAT&&(O=i.R32F),D===i.HALF_FLOAT&&(O=i.R16F),D===i.UNSIGNED_BYTE&&(O=i.R8),D===i.UNSIGNED_SHORT&&ie&&(O=ie.R16_EXT),D===i.SHORT&&ie&&(O=ie.R16_SNORM_EXT)),E===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(O=i.R8UI),D===i.UNSIGNED_SHORT&&(O=i.R16UI),D===i.UNSIGNED_INT&&(O=i.R32UI),D===i.BYTE&&(O=i.R8I),D===i.SHORT&&(O=i.R16I),D===i.INT&&(O=i.R32I)),E===i.RG&&(D===i.FLOAT&&(O=i.RG32F),D===i.HALF_FLOAT&&(O=i.RG16F),D===i.UNSIGNED_BYTE&&(O=i.RG8),D===i.UNSIGNED_SHORT&&ie&&(O=ie.RG16_EXT),D===i.SHORT&&ie&&(O=ie.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(O=i.RG8UI),D===i.UNSIGNED_SHORT&&(O=i.RG16UI),D===i.UNSIGNED_INT&&(O=i.RG32UI),D===i.BYTE&&(O=i.RG8I),D===i.SHORT&&(O=i.RG16I),D===i.INT&&(O=i.RG32I)),E===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(O=i.RGB8UI),D===i.UNSIGNED_SHORT&&(O=i.RGB16UI),D===i.UNSIGNED_INT&&(O=i.RGB32UI),D===i.BYTE&&(O=i.RGB8I),D===i.SHORT&&(O=i.RGB16I),D===i.INT&&(O=i.RGB32I)),E===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(O=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(O=i.RGBA16UI),D===i.UNSIGNED_INT&&(O=i.RGBA32UI),D===i.BYTE&&(O=i.RGBA8I),D===i.SHORT&&(O=i.RGBA16I),D===i.INT&&(O=i.RGBA32I)),E===i.RGB&&(D===i.UNSIGNED_SHORT&&ie&&(O=ie.RGB16_EXT),D===i.SHORT&&ie&&(O=ie.RGB16_SNORM_EXT),D===i.UNSIGNED_INT_5_9_9_9_REV&&(O=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(O=i.R11F_G11F_B10F)),E===i.RGBA){let ae=K?Dd:ht.getTransfer(z);D===i.FLOAT&&(O=i.RGBA32F),D===i.HALF_FLOAT&&(O=i.RGBA16F),D===i.UNSIGNED_BYTE&&(O=ae===wt?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT&&ie&&(O=ie.RGBA16_EXT),D===i.SHORT&&ie&&(O=ie.RGBA16_SNORM_EXT),D===i.UNSIGNED_SHORT_4_4_4_4&&(O=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(O=i.RGB5_A1)}return O!==i.R16F&&O!==i.R32F&&O!==i.RG16F&&O!==i.RG32F&&O!==i.RGBA16F&&O!==i.RGBA32F||e.get("EXT_color_buffer_float"),O}function y(A,E){let D;return A?E===null||E===Vr||E===va?D=i.DEPTH24_STENCIL8:E===br?D=i.DEPTH32F_STENCIL8:E===jo&&(D=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Vr||E===va?D=i.DEPTH_COMPONENT24:E===br?D=i.DEPTH_COMPONENT32F:E===jo&&(D=i.DEPTH_COMPONENT16),D}function T(A,E){return _(A)===!0||A.isFramebufferTexture&&A.minFilter!==vi&&A.minFilter!==bn?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function P(A){let E=new WeakRef(A);n.get(A).__ref=E,p.add(E),v.register(A,E,E)}function R(A){let E=n.get(A).__ref;E!==void 0&&(p.delete(E),v.unregister(E))}function H(A){B(A.target)}function N(A){j(A.target)}function B(A){A.removeEventListener("dispose",H),R(A),(function(E){let D=n.get(E);if(D.__webglInit===void 0)return;let W=E.source,z=d.get(W);if(z){let K=z[D.__cacheKey];K.usedTimes--,K.usedTimes===0&&Y(E),Object.keys(z).length===0&&d.delete(W)}n.remove(E)})(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&h.delete(A)}function j(A){A.removeEventListener("dispose",N),R(A),(function(E){let D=n.get(E);D.__depthDisposeCallback&&D.__depthDisposeCallback();let W=E.depthTexture;if(W&&W.renderTarget===E&&B(W),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(D.__webglFramebuffer[K]))for(let ie=0;ie<D.__webglFramebuffer[K].length;ie++)i.deleteFramebuffer(D.__webglFramebuffer[K][ie]);else i.deleteFramebuffer(D.__webglFramebuffer[K]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[K])}else{if(Array.isArray(D.__webglFramebuffer))for(let K=0;K<D.__webglFramebuffer.length;K++)i.deleteFramebuffer(D.__webglFramebuffer[K]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let K=0;K<D.__webglColorRenderbuffer.length;K++)D.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[K]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let z=E.textures;for(let K=0,ie=z.length;K<ie;K++){let O=n.get(z[K]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),s.memory.textures--),n.remove(z[K])}n.remove(E)})(A)}function Y(A){let E=n.get(A);i.deleteTexture(E.__webglTexture);let D=A.source;delete d.get(D)[E.__cacheKey],s.memory.textures--}let q=0;function U(A,E){let D=n.get(A);if(A.isVideoTexture&&(function(W){let z=s.render.frame;u.get(W)!==z&&(u.set(W,z),W.update())})(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&D.__version!==A.version){let W=A.image;if(W===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else{if(W.complete!==!1)return void ge(D,A,E);Ge("WebGLRenderer: Texture marked for update but image is incomplete")}}else A.isExternalTexture&&(D.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+E)}function V(A,E){let D=n.get(A);A.version>0&&D.__version!==A.version?(function(W,z,K){if(z.image.length!==6)return;let ie=he(W,z),O=z.source;t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+K);let ae=n.get(O);if(O.version!==ae.__version||ie===!0){t.activeTexture(i.TEXTURE0+K);let we=ht.getPrimaries(ht.workingColorSpace),Ie=z.colorSpace===_a?null:ht.getPrimaries(z.colorSpace),ue=z.colorSpace===_a||we===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,z.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,z.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Ke=z.isCompressedTexture||z.image[0].isCompressedTexture,_e=z.image[0]&&z.image[0].isDataTexture,Se=[];for(let se=0;se<6;se++)Se[se]=Ke||_e?_e?z.image[se].image:z.image[se]:b(z.image[se],!0,r.maxCubemapSize),Se[se]=I(z,Se[se]);let ut=Se[0],tt=a.convert(z.format,z.colorSpace),Me=a.convert(z.type),ze=M(z.internalFormat,tt,Me,z.normalized,z.colorSpace),Je=z.isVideoTexture!==!0,k=ae.__version===void 0||ie===!0,X=O.dataReady,ce,ve=T(z,ut);if(J(i.TEXTURE_CUBE_MAP,z),z.isDepthTexture){if(ze=y(z.format===jr,z.type),k)if(Je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ze,ut.width,ut.height);else for(let se=0;se<6;se++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ze,ut.width,ut.height,0,tt,Me,null)}else if(Ke){Je&&k&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,ze,ut.width,ut.height);for(let se=0;se<6;se++){ce=Se[se].mipmaps;for(let ye=0;ye<ce.length;ye++){let Ve=ce[ye];z.format!==Hi?tt!==null?Je?X&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye,0,0,Ve.width,Ve.height,tt,Ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye,ze,Ve.width,Ve.height,0,Ve.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye,0,0,Ve.width,Ve.height,tt,Me,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye,ze,Ve.width,Ve.height,0,tt,Me,Ve.data)}}}else{if(ce=z.mipmaps,Je&&k){ce.length>0&&ve++;let se=Z(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,ze,se.width,se.height)}for(let se=0;se<6;se++)if(_e){Je?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Se[se].width,Se[se].height,tt,Me,Se[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ze,Se[se].width,Se[se].height,0,tt,Me,Se[se].data);for(let ye=0;ye<ce.length;ye++){let Ve=ce[ye].image[se].image;Je?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye+1,0,0,Ve.width,Ve.height,tt,Me,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye+1,ze,Ve.width,Ve.height,0,tt,Me,Ve.data)}}else{Je?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,tt,Me,Se[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ze,tt,Me,Se[se]);for(let ye=0;ye<ce.length;ye++){let Ve=ce[ye];Je?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye+1,0,0,tt,Me,Ve.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye+1,ze,tt,Me,Ve.image[se])}}}_(z)&&z.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ae.__version=O.version,z.onUpdate&&z.onUpdate(z)}W.__version=z.version})(D,A,E):t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+E)}let oe={[ma]:i.REPEAT,[bs]:i.CLAMP_TO_EDGE,[kc]:i.MIRRORED_REPEAT},de={[vi]:i.NEAREST,[Hc]:i.NEAREST_MIPMAP_NEAREST,[ga]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[_s]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},Te={[Sg]:i.NEVER,[Fd]:i.ALWAYS,[Eg]:i.LESS,[Nd]:i.LEQUAL,[Tg]:i.EQUAL,[Od]:i.GEQUAL,[wg]:i.GREATER,[Ag]:i.NOTEQUAL};function J(A,E){if(E.type!==br||e.has("OES_texture_float_linear")!==!1||E.magFilter!==bn&&E.magFilter!==_s&&E.magFilter!==ga&&E.magFilter!==bi&&E.minFilter!==bn&&E.minFilter!==_s&&E.minFilter!==ga&&E.minFilter!==bi||Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,oe[E.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,oe[E.wrapT]),A!==i.TEXTURE_3D&&A!==i.TEXTURE_2D_ARRAY||i.texParameteri(A,i.TEXTURE_WRAP_R,oe[E.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,de[E.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,de[E.minFilter]),E.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Te[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===vi||E.minFilter!==ga&&E.minFilter!==bi||E.type===br&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function he(A,E){let D=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",H),P(E));let W=E.source,z=d.get(W);z===void 0&&(z={},d.set(W,z));let K=(function(ie){let O=[];return O.push(ie.wrapS),O.push(ie.wrapT),O.push(ie.wrapR||0),O.push(ie.magFilter),O.push(ie.minFilter),O.push(ie.anisotropy),O.push(ie.internalFormat),O.push(ie.format),O.push(ie.type),O.push(ie.generateMipmaps),O.push(ie.mipmapsAutoUpdate),O.push(ie.premultiplyAlpha),O.push(ie.flipY),O.push(ie.unpackAlignment),O.push(ie.colorSpace),O.join()})(E);if(K!==A.__cacheKey){z[K]===void 0&&(z[K]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,D=!0),z[K].usedTimes++;let ie=z[A.__cacheKey];ie!==void 0&&(z[A.__cacheKey].usedTimes--,ie.usedTimes===0&&Y(E)),A.__cacheKey=K,A.__webglTexture=z[K].texture}return D}function me(A,E,D){return Math.floor(Math.floor(A/D)/E)}function ge(A,E,D){let W=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(W=i.TEXTURE_3D);let z=he(A,E),K=E.source;t.bindTexture(W,A.__webglTexture,i.TEXTURE0+D);let ie=n.get(K);if(K.version!==ie.__version||z===!0){if(t.activeTexture(i.TEXTURE0+D),!(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)){let Me=ht.getPrimaries(ht.workingColorSpace),ze=E.colorSpace===_a?null:ht.getPrimaries(E.colorSpace),Je=E.colorSpace===_a||Me===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let O=b(E.image,!1,r.maxTextureSize);O=I(E,O);let ae=a.convert(E.format,E.colorSpace),we=a.convert(E.type),Ie,ue=M(E.internalFormat,ae,we,E.normalized,E.colorSpace,E.isVideoTexture);J(W,E);let Ke=E.mipmaps,_e=E.isVideoTexture!==!0,Se=ie.__version===void 0||z===!0,ut=K.dataReady,tt=T(E,O);if(E.isDepthTexture)ue=y(E.format===jr,E.type),Se&&(_e?t.texStorage2D(i.TEXTURE_2D,1,ue,O.width,O.height):t.texImage2D(i.TEXTURE_2D,0,ue,O.width,O.height,0,ae,we,null));else if(E.isDataTexture)if(Ke.length>0){_e&&Se&&t.texStorage2D(i.TEXTURE_2D,tt,ue,Ke[0].width,Ke[0].height);for(let Me=0,ze=Ke.length;Me<ze;Me++)Ie=Ke[Me],_e?ut&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ie.width,Ie.height,ae,we,Ie.data):t.texImage2D(i.TEXTURE_2D,Me,ue,Ie.width,Ie.height,0,ae,we,Ie.data);E.generateMipmaps=!1}else _e?(Se&&t.texStorage2D(i.TEXTURE_2D,tt,ue,O.width,O.height),ut&&(function(Me,ze,Je,k){let X=Me.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,ze.width,ze.height,Je,k,ze.data);else{X.sort((Ve,nt)=>Ve.start-nt.start);let ce=0;for(let Ve=1;Ve<X.length;Ve++){let nt=X[ce],rt=X[Ve],Q=nt.start+nt.count,Ee=me(rt.start,ze.width,4),xe=me(nt.start,ze.width,4);rt.start<=Q+1&&Ee===xe&&me(rt.start+rt.count-1,ze.width,4)===Ee?nt.count=Math.max(nt.count,rt.start+rt.count-nt.start):(++ce,X[ce]=rt)}X.length=ce+1;let ve=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,ze.width);for(let Ve=0,nt=X.length;Ve<nt;Ve++){let rt=X[Ve],Q=Math.floor(rt.start/4),Ee=Math.ceil(rt.count/4),xe=Q%ze.width,F=Math.floor(Q/ze.width),$e=Ee;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,xe,F,$e,1,Je,k,ze.data)}Me.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ve),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}})(E,O,ae,we)):t.texImage2D(i.TEXTURE_2D,0,ue,O.width,O.height,0,ae,we,O.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){_e&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,ue,Ke[0].width,Ke[0].height,O.depth);for(let Me=0,ze=Ke.length;Me<ze;Me++)if(Ie=Ke[Me],E.format!==Hi)if(ae!==null)if(_e){if(ut)if(E.layerUpdates.size>0){let Je=qd(Ie.width,Ie.height,E.format,E.type);for(let k of E.layerUpdates){let X=Ie.data.subarray(k*Je/Ie.data.BYTES_PER_ELEMENT,(k+1)*Je/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,k,Ie.width,Ie.height,1,ae,X)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Ie.width,Ie.height,O.depth,ae,Ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,ue,Ie.width,Ie.height,O.depth,0,Ie.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?ut&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Ie.width,Ie.height,O.depth,ae,we,Ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,ue,Ie.width,Ie.height,O.depth,0,ae,we,Ie.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{_e&&Se&&t.texStorage2D(i.TEXTURE_2D,tt,ue,Ke[0].width,Ke[0].height);for(let Me=0,ze=Ke.length;Me<ze;Me++)Ie=Ke[Me],E.format!==Hi?ae!==null?_e?ut&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,Ie.width,Ie.height,ae,Ie.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,ue,Ie.width,Ie.height,0,Ie.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?ut&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ie.width,Ie.height,ae,we,Ie.data):t.texImage2D(i.TEXTURE_2D,Me,ue,Ie.width,Ie.height,0,ae,we,Ie.data)}else if(E.isDataArrayTexture)if(_e){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,ue,O.width,O.height,O.depth),ut)if(E.layerUpdates.size>0){let Me=qd(O.width,O.height,E.format,E.type);for(let ze of E.layerUpdates){let Je=O.data.subarray(ze*Me/O.data.BYTES_PER_ELEMENT,(ze+1)*Me/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,O.width,O.height,1,ae,we,Je)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,ae,we,O.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ue,O.width,O.height,O.depth,0,ae,we,O.data);else if(E.isData3DTexture)_e?(Se&&t.texStorage3D(i.TEXTURE_3D,tt,ue,O.width,O.height,O.depth),ut&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,ae,we,O.data)):t.texImage3D(i.TEXTURE_3D,0,ue,O.width,O.height,O.depth,0,ae,we,O.data);else if(E.isFramebufferTexture){if(Se)if(_e)t.texStorage2D(i.TEXTURE_2D,tt,ue,O.width,O.height);else{let Me=O.width,ze=O.height;for(let Je=0;Je<tt;Je++)t.texImage2D(i.TEXTURE_2D,Je,ue,Me,ze,0,ae,we,null),Me>>=1,ze>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let Me=i.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),O.parentNode!==Me)return Me.appendChild(O),h.add(E),Me.onpaint=ze=>{let Je=ze.changedElements;for(let k of h)Je.includes(k.image)&&(k.needsUpdate=!0)},void Me.requestPaint();if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,O);else{let Je=i.RGBA,k=i.RGBA,X=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Je,k,X,O)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ke.length>0){if(_e&&Se){let Me=Z(Ke[0]);t.texStorage2D(i.TEXTURE_2D,tt,ue,Me.width,Me.height)}for(let Me=0,ze=Ke.length;Me<ze;Me++)Ie=Ke[Me],_e?ut&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ae,we,Ie):t.texImage2D(i.TEXTURE_2D,Me,ue,ae,we,Ie);E.generateMipmaps=!1}else if(_e){if(Se){let Me=Z(O);t.texStorage2D(i.TEXTURE_2D,tt,ue,Me.width,Me.height)}ut&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,we,O)}else t.texImage2D(i.TEXTURE_2D,0,ue,ae,we,O);_(E)&&E.mipmapsAutoUpdate===!0&&x(W),ie.__version=K.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function Ae(A,E,D,W,z,K){let ie=a.convert(D.format,D.colorSpace),O=a.convert(D.type),ae=M(D.internalFormat,ie,O,D.normalized,D.colorSpace),we=n.get(E),Ie=n.get(D);if(Ie.__renderTarget=E,!we.__hasExternalTextures){let ue=Math.max(1,E.width>>K),Ke=Math.max(1,E.height>>K);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?t.texImage3D(z,K,ae,ue,Ke,E.depth,0,ie,O,null):t.texImage2D(z,K,ae,ue,Ke,0,ie,O,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),fe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,z,Ie.__webglTexture,0,ne(E)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,z,Ie.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(A,E,D){if(i.bindRenderbuffer(i.RENDERBUFFER,A),E.depthBuffer){let W=E.depthTexture,z=W&&W.isDepthTexture?W.type:null,K=y(E.stencilBuffer,z),ie=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(E),K,E.width,E.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(E),K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,A)}else{let W=E.textures;for(let z=0;z<W.length;z++){let K=W[z],ie=a.convert(K.format,K.colorSpace),O=a.convert(K.type),ae=M(K.internalFormat,ie,O,K.normalized,K.colorSpace);fe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(E),ae,E.width,E.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(E),ae,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ae,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(A,E,D){let W=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!E.depthTexture||!E.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=n.get(E.depthTexture);z.__renderTarget=E;let K=W?E.depthTexture.image[0]:E.depthTexture.image;z.__webglTexture&&K.width===E.width&&K.height===E.height||(K.width=E.width,K.height=E.height,E.depthTexture.needsUpdate=!0),W?V(E.depthTexture,0):U(E.depthTexture,0);let ie=z.__webglTexture,O=ne(E),ae=W?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,we=E.depthTexture.format===jr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===xs)fe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,ae,ie,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,we,ae,ie,0);else{if(E.depthTexture.format!==jr)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");fe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,ae,ie,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,we,ae,ie,0)}}function pe(A){let E=n.get(A),D=A.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==A.depthTexture){let W=A.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),W){let z=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,W.removeEventListener("dispose",z)};W.addEventListener("dispose",z),E.__depthDisposeCallback=z}E.__boundDepthTexture=W}if(A.depthTexture&&!E.__autoAllocateDepthBuffer)if(D)for(let W=0;W<6;W++)Le(E.__webglFramebuffer[W],A,W);else A.texture.mipmaps.length>0?Le(E.__webglFramebuffer[0],A,0):Le(E.__webglFramebuffer,A,0);else if(D){E.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[W]),E.__webglDepthbuffer[W]===void 0)E.__webglDepthbuffer[W]=i.createRenderbuffer(),be(E.__webglDepthbuffer[W],A,!1);else{let z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,K)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),be(E.__webglDepthbuffer,A,!1);else{let W=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,z)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let Ce=[];function ne(A){return Math.min(r.maxSamples,A.samples)}function fe(A){let E=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function I(A,E){let D=A.colorSpace,W=A.format,z=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||D!==Pn&&D!==_a&&(ht.getTransfer(D)===wt?W===Hi&&z===_i||Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",D)),E}function Z(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=function(){let A=q;return A>=r.maxTextures&&Ge("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,A},this.resetTextureUnits=function(){q=0},this.getTextureUnits=function(){return q},this.setTextureUnits=function(A){q=A},this.setTexture2D=U,this.setTexture2DArray=function(A,E){let D=n.get(A);A.isRenderTargetTexture===!1&&A.version>0&&D.__version!==A.version?ge(D,A,E):(A.isExternalTexture&&(D.__webglTexture=A.sourceTexture?A.sourceTexture:null),t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+E))},this.setTexture3D=function(A,E){let D=n.get(A);A.isRenderTargetTexture===!1&&A.version>0&&D.__version!==A.version?ge(D,A,E):t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+E)},this.setTextureCube=V,this.rebindTextures=function(A,E,D){let W=n.get(A);E!==void 0&&Ae(W.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&pe(A)},this.setupRenderTarget=function(A){let E=A.texture,D=n.get(A),W=n.get(E);A.addEventListener("dispose",N),P(A);let z=A.textures,K=A.isWebGLCubeRenderTarget===!0,ie=z.length>1;if(ie||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=E.version,s.memory.textures++),K){D.__webglFramebuffer=[];for(let O=0;O<6;O++)if(E.mipmaps.length>0){D.__webglFramebuffer[O]=[];for(let ae=0;ae<E.mipmaps.length;ae++)D.__webglFramebuffer[O][ae]=i.createFramebuffer()}else D.__webglFramebuffer[O]=i.createFramebuffer()}else{if(E.mipmaps.length>0){D.__webglFramebuffer=[];for(let O=0;O<E.mipmaps.length;O++)D.__webglFramebuffer[O]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(ie)for(let O=0,ae=z.length;O<ae;O++){let we=n.get(z[O]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),s.memory.textures++)}if(A.samples>0&&fe(A)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let O=0;O<z.length;O++){let ae=z[O];D.__webglColorRenderbuffer[O]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[O]);let we=a.convert(ae.format,ae.colorSpace),Ie=a.convert(ae.type),ue=M(ae.internalFormat,we,Ie,ae.normalized,ae.colorSpace,A.isXRRenderTarget===!0),Ke=ne(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke,ue,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,D.__webglColorRenderbuffer[O])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),be(D.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),J(i.TEXTURE_CUBE_MAP,E);for(let O=0;O<6;O++)if(E.mipmaps.length>0)for(let ae=0;ae<E.mipmaps.length;ae++)Ae(D.__webglFramebuffer[O][ae],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,ae);else Ae(D.__webglFramebuffer[O],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);_(E)?x(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ie){for(let O=0,ae=z.length;O<ae;O++){let we=z[O],Ie=n.get(we),ue=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ue=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,Ie.__webglTexture),J(ue,we),Ae(D.__webglFramebuffer,A,we,i.COLOR_ATTACHMENT0+O,ue,0),_(we)&&x(ue)}t.unbindTexture()}else{let O=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(O=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,W.__webglTexture),J(O,E),E.mipmaps.length>0)for(let ae=0;ae<E.mipmaps.length;ae++)Ae(D.__webglFramebuffer[ae],A,E,i.COLOR_ATTACHMENT0,O,ae);else Ae(D.__webglFramebuffer,A,E,i.COLOR_ATTACHMENT0,O,0);_(E)?x(O):E.mipmaps.length>0&&i.texParameteri(O,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&pe(A)},this.updateRenderTargetMipmap=function(A){let E=A.textures;for(let D=0,W=E.length;D<W;D++){let z=E[D];if(_(z)&&z.mipmapsAutoUpdate===!0){let K=S(A),ie=n.get(z).__webglTexture;t.bindTexture(K,ie),x(K),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(A){if(A.samples>0){if(fe(A)===!1){let E=A.textures,D=A.width,W=A.height,z=i.COLOR_BUFFER_BIT,K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(A),O=E.length>1;if(O)for(let ae=0;ae<E.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let ae=0;ae<E.length;ae++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),O){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[ae]);let we=n.get(E[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,D,W,0,0,D,W,z,i.NEAREST),l===!0&&(Ce.length=0,Ce.push(i.COLOR_ATTACHMENT0+ae),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ce.push(K),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),O)for(let ae=0;ae<E.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,ie.__webglColorRenderbuffer[ae]);let we=n.get(E[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let E=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=fe,this.dispose=function(){for(let A of p){let E=A.deref();E!==void 0&&(E.isRenderTarget===!0?j(E):B(E))}p.clear(),h.clear()}}function OS(i,e){return{convert:function(t,n=_a){let r,a=ht.getTransfer(n);if(t===_i)return i.UNSIGNED_BYTE;if(t===Kh)return i.UNSIGNED_SHORT_4_4_4_4;if(t===Jh)return i.UNSIGNED_SHORT_5_5_5_1;if(t===vg)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===bg)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===mg)return i.BYTE;if(t===gg)return i.SHORT;if(t===jo)return i.UNSIGNED_SHORT;if(t===Yh)return i.INT;if(t===Vr)return i.UNSIGNED_INT;if(t===br)return i.FLOAT;if(t===ki)return i.HALF_FLOAT;if(t===_g)return i.ALPHA;if(t===xg)return i.RGB;if(t===Hi)return i.RGBA;if(t===xs)return i.DEPTH_COMPONENT;if(t===jr)return i.DEPTH_STENCIL;if(t===yg)return i.RED;if(t===$h)return i.RED_INTEGER;if(t===ba)return i.RG;if(t===Zh)return i.RG_INTEGER;if(t===Qh)return i.RGBA_INTEGER;if(t===Gc||t===Vc||t===jc||t===Wc)if(a===wt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Gc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===jc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Gc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Vc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===jc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Wc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===ed||t===td||t===nd||t===id){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===ed)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===td)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===nd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===id)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===rd||t===ad||t===sd||t===od||t===ld||t===qc||t===cd){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===rd||t===ad)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===sd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(t===od)return r.COMPRESSED_R11_EAC;if(t===ld)return r.COMPRESSED_SIGNED_R11_EAC;if(t===qc)return r.COMPRESSED_RG11_EAC;if(t===cd)return r.COMPRESSED_SIGNED_RG11_EAC}if(t===ud||t===hd||t===dd||t===pd||t===fd||t===md||t===gd||t===vd||t===bd||t===_d||t===xd||t===yd||t===Md||t===Sd){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===ud)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===hd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===dd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===pd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===fd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===md)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===gd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===vd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===bd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===_d)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===xd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===yd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Md)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Sd)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Ed||t===Td||t===wd){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Ed)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Td)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===wd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Ad||t===Rd||t===Xc||t===Cd){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Ad)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Rd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Cd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===va?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var FS=`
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

}`,sp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Eo(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ht({vertexShader:FS,fragmentShader:US,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new Di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},op=class extends pi{constructor(e,t){super();let n=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new sp,m={},b=t.getContextAttributes(),_=null,x=null,S=[],M=[],y=new te,T=null,P=null,R=new kt;R.viewport=new St;let H=new kt;H.viewport=new St;let N=[R,H],B=new Oc,j=null,Y=null;function q(J){let he=M.indexOf(J.inputSource);if(he===-1)return;let me=S[he];me!==void 0&&(me.update(J.inputSource,J.frame,c||s),me.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",V);for(let J=0;J<S.length;J++){let he=M[J];he!==null&&(M[J]=null,S[J].disconnect(he))}j=null,Y=null,g.reset();for(let J in m)delete m[J];if(e.setRenderTarget(_),d=null,f=null,h=null,r=null,x=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(y.width,y.height,!1),P!==null){let J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}function V(J){for(let he=0;he<J.removed.length;he++){let me=J.removed[he],ge=M.indexOf(me);ge>=0&&(M[ge]=null,S[ge].disconnect(me))}for(let he=0;he<J.added.length;he++){let me=J.added[he],ge=M.indexOf(me);if(ge===-1){for(let be=0;be<S.length;be++){if(be>=M.length){M.push(me),ge=be;break}if(M[be]===null){M[be]=me,ge=be;break}}if(ge===-1)break}let Ae=S[ge];Ae&&Ae.connect(me)}}function oe(J,he){he===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(he.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let he=S[J];return he===void 0&&(he=new $a,S[J]=he),he.getTargetRaySpace()},this.getControllerGrip=function(J){let he=S[J];return he===void 0&&(he=new $a,S[J]=he),he.getGripSpace()},this.getHand=function(J){let he=S[J];return he===void 0&&(he=new $a,S[J]=he),he.getHandSpace()},this.setFramebufferScaleFactor=function(J){a=J,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",U),r.addEventListener("inputsourceschange",V),b.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,me=null,ge=null;b.depth&&(ge=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=b.stencil?jr:xs,me=b.stencil?va:Vr);let Ae={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:a};h=this.getBinding(),f=h.createProjectionLayer(Ae),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new gn(f.textureWidth,f.textureHeight,{format:Hi,type:_i,depthTexture:new fr(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let he={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,he),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new gn(d.framebufferWidth,d.framebufferHeight,{format:Hi,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),Te.setContext(r),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(J){if(r===null)return;let he=J.near,me=J.far;g.texture!==null&&(g.depthNear>0&&(he=g.depthNear),g.depthFar>0&&(me=g.depthFar)),B.near=H.near=R.near=he,B.far=H.far=R.far=me,j===B.near&&Y===B.far||(r.updateRenderState({depthNear:B.near,depthFar:B.far}),j=B.near,Y=B.far),B.layers.mask=6|J.layers.mask,R.layers.mask=-5&B.layers.mask,H.layers.mask=-3&B.layers.mask;let ge=J.parent,Ae=B.cameras;oe(B,ge);for(let be=0;be<Ae.length;be++)oe(Ae[be],ge);B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),(function(be,Le,pe){pe===null?be.matrix.copy(Le.matrixWorld):(be.matrix.copy(pe.matrixWorld),be.matrix.invert(),be.matrix.multiply(Le.matrixWorld)),be.matrix.decompose(be.position,be.quaternion,be.scale),be.updateMatrixWorld(!0),be.projectionMatrix.copy(Le.projectionMatrix),be.projectionMatrixInverse.copy(Le.projectionMatrixInverse),be.isPerspectiveCamera&&(be.fov=2*sa*Math.atan(1/be.projectionMatrix.elements[5]),be.zoom=1)})(J,B,ge)},this.getCamera=function(){return B},this.getFoveation=function(){if(f!==null||d!==null)return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(J){return m[J]};let de=null,Te=new s0;Te.setAnimationLoop(function(J,he){if(u=he.getViewerPose(c||s),p=he,u!==null){let me=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let ge=!1;me.length!==B.cameras.length&&(B.cameras.length=0,ge=!0);for(let be=0;be<me.length;be++){let Le=me[be],pe=null;if(d!==null)pe=d.getViewport(Le);else{let ne=h.getViewSubImage(f,Le);pe=ne.viewport,be===0&&(e.setRenderTargetTextures(x,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(x))}let Ce=N[be];Ce===void 0&&(Ce=new kt,Ce.layers.enable(be),Ce.viewport=new St,N[be]=Ce),Ce.matrix.fromArray(Le.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Le.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(pe.x,pe.y,pe.width,pe.height),be===0&&(B.matrix.copy(Ce.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ge===!0&&B.cameras.push(Ce)}let Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let be=h.getDepthInformation(me[0]);be&&be.isValid&&be.texture&&g.init(be,r.renderState)}if(Ae&&Ae.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let be=0;be<me.length;be++){let Le=me[be].camera;if(Le){let pe=m[Le];pe||(pe=new Eo,m[Le]=pe);let Ce=h.getCameraImage(Le);pe.sourceTexture=Ce}}}}for(let me=0;me<S.length;me++){let ge=M[me],Ae=S[me];ge!==null&&Ae!==void 0&&Ae.update(ge,he,c||s)}de&&de(J,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),p=null}),this.setAnimationLoop=function(J){de=J},this.dispose=function(){}}},BS=new He,f0=new Qe;function zS(i,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function n(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Zt&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Zt&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,r.envMapRotation.value.setFromMatrix4(BS.makeRotationFromEuler(l)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&r.envMapRotation.value.premultiply(f0),r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,jd(i)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isNodeMaterial?a.uniformsNeedUpdate=!1:a.isMeshBasicMaterial?n(r,a):a.isMeshLambertMaterial?(n(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshToonMaterial?(n(r,a),(function(c,u){u.gradientMap&&(c.gradientMap.value=u.gradientMap)})(r,a)):a.isMeshPhongMaterial?(n(r,a),(function(c,u){c.specular.value.copy(u.specular),c.shininess.value=Math.max(u.shininess,1e-4)})(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshStandardMaterial?(n(r,a),(function(c,u){c.metalness.value=u.metalness,u.metalnessMap&&(c.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,c.metalnessMapTransform)),c.roughness.value=u.roughness,u.roughnessMap&&(c.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,c.roughnessMapTransform)),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,u,h){c.ior.value=u.ior,u.diffuseRoughness>0&&(c.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),u.sheen>0&&(c.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),c.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(c.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,c.sheenColorMapTransform)),u.sheenRoughnessMap&&(c.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,c.sheenRoughnessMapTransform))),u.clearcoat>0&&(c.clearcoat.value=u.clearcoat,c.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(c.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,c.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(c.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Zt&&c.clearcoatNormalScale.value.negate())),u.dispersion>0&&(c.dispersion.value=u.dispersion),u.retroreflectivity>0&&(c.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(c.iridescence.value=u.iridescence,c.iridescenceIOR.value=u.iridescenceIOR,c.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(c.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,c.iridescenceMapTransform)),u.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),u.transmission>0&&(c.transmission.value=u.transmission,c.transmissionSamplerMap.value=h.texture,c.transmissionSamplerSize.value.set(h.width,h.height),u.transmissionMap&&(c.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,c.transmissionMapTransform)),c.thickness.value=u.thickness,u.thicknessMap&&(c.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=u.attenuationDistance,c.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(c.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(c.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=u.specularIntensity,c.specularColor.value.copy(u.specularColor),u.specularColorMap&&(c.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,c.specularColorMapTransform)),u.specularIntensityMap&&(c.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(n(r,a),(function(c,u){u.matcap&&(c.matcap.value=u.matcap)})(r,a)):a.isMeshDepthMaterial?n(r,a):a.isMeshDistanceMaterial?(n(r,a),(function(c,u){let h=e.get(u).light;c.referencePosition.value.setFromMatrixPosition(h.matrixWorld),c.nearDistance.value=h.shadow.camera.near,c.farDistance.value=h.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?n(r,a):a.isLineBasicMaterial?((function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,u){c.dashSize.value=u.dashSize,c.totalSize.value=u.dashSize+u.gapSize,c.scale.value=u.scale})(r,a)):a.isPointsMaterial?(function(c,u,h,f){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.size.value=u.size*h,c.scale.value=.5*f,u.map&&(c.map.value=u.map,t(u.map,c.uvTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.rotation.value=u.rotation,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function kS(i,e,t,n){let r={},a={};function s(h,f,d,p){if((function(v,g,m,b){let _=v.value,x=g+"_"+m;if(Array.isArray(_)){b[x]===void 0&&(b[x]=[]);let S=b[x],M=!1;for(let y=0;y<_.length;y++)l(_[y],S,y)===!0&&(M=!0);return M}return l(_,b,x)})(h,f,d,p)===!0){let v=h.__offset,g=h.value;if(Array.isArray(g)){let m=0;for(let b=0;b<g.length;b++){let _=g[b],x=c(_,!0);o(_,h.__data,m),m+=x.storage/Float32Array.BYTES_PER_ELEMENT}}else o(g,h.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,h.__data)}}function o(h,f,d){typeof h=="number"||typeof h=="boolean"?f[d]=h:h.isMatrix3?(f[d]=h.elements[0],f[d+1]=h.elements[1],f[d+2]=h.elements[2],f[d+3]=0,f[d+4]=h.elements[3],f[d+5]=h.elements[4],f[d+6]=h.elements[5],f[d+7]=0,f[d+8]=h.elements[6],f[d+9]=h.elements[7],f[d+10]=h.elements[8],f[d+11]=0):ArrayBuffer.isView(h)?f.set(h.subarray(0,f.length-d),d):h.toArray(f,d)}function l(h,f,d){if(f[d]===void 0)return typeof h=="number"||typeof h=="boolean"?f[d]=h:ArrayBuffer.isView(h)?f[d]=h.slice():f[d]=h.clone(),!0;{let p=f[d];if(typeof h=="number"||typeof h=="boolean"){if(p!==h)return f[d]=h,!0}else{if(ArrayBuffer.isView(h))return!0;if(p.equals(h)===!1)return p.copy(h),!0}}return!1}function c(h,f){let d={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(d.boundary=4,d.storage=4):h.isVector2?(d.boundary=8,d.storage=8):h.isVector3||h.isColor?(d.boundary=16,d.storage=12):h.isVector4?(d.boundary=16,d.storage=16):h.isMatrix3?(d.boundary=16,d.storage=48):h.isMatrix4?(d.boundary=16,d.storage=64):h.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(h)?(d.boundary=16,d.storage=h.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",h),f===!0&&(d.boundary=16,d.storage=16*Math.ceil(d.storage/16)),d}function u(h){let f=h.target;f.removeEventListener("dispose",u),i.deleteBuffer(r[f.id]),delete r[f.id],delete a[f.id]}return{bind:function(h,f){let d=f.program;n.uniformBlockBinding(h,d,r[h.id])},update:function(h,f){let d=r[h.id];d===void 0&&((function(g){let m=g.uniforms,b=0,_=16;for(let S=0,M=m.length;S<M;S++){let y=Array.isArray(m[S])?m[S]:[m[S]];for(let T=0,P=y.length;T<P;T++){let R=y[T],H=Array.isArray(R.value)?R.value:[R.value],N=Array.isArray(m[S])||Array.isArray(R.value),B=b;for(let Y=0,q=H.length;Y<q;Y++){let U=c(H[Y],N),V=b%_,oe=V%U.boundary,de=V+oe;b+=oe,de!==0&&_-de<U.storage&&(b+=_-de),Y===0&&(B=b),b+=U.storage}let j=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new j((b-B)/Float32Array.BYTES_PER_ELEMENT),R.__offset=B}}let x=b%_;x>0&&(b+=_-x),g.__size=b,g.__cache={}})(h),d=(function(g){let m=i.createBuffer(),b=g.__size,_=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,b,_),i.bindBuffer(i.UNIFORM_BUFFER,null),m})(h),r[h.id]=d,h.addEventListener("dispose",u));let p=f.program;n.updateUBOMapping(h,p);let v=e.render.frame;a[h.id]!==v&&((function(g){let m=r[g.id],b=g.uniforms,_=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let x=0,S=b.length;x<S;x++){let M=b[x];if(Array.isArray(M))for(let y=0,T=M.length;y<T;y++)s(M[y],x,y,_);else s(M,x,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)})(h),a[h.id]=v)},dispose:function(){for(let h in r)i.deleteBuffer(r[h]);r={},a={}}}}f0.set(-1,0,0,0,1,0,0,0,1);var HS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function GS(){return Gi===null&&(Gi=new Fr(HS,16,16,ba,ki),Gi.name="DFG_LUT",Gi.minFilter=bn,Gi.magFilter=bn,Gi.wrapS=bs,Gi.wrapT=bs,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var Qc=class{constructor(e={}){let{canvas:t=Rg(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=_i}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=s;let v=d,g=new Set([Qh,Zh,$h]),m=new Set([_i,Vr,jo,va,Kh,Jh]),b=new Uint32Array(4),_=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},S=null,M=null,y=[],T=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,H=!1,N=null,B=null,j=null,Y=null;this._outputColorSpace=un;let q=0,U=0,V=null,oe=-1,de=null,Te=new St,J=new St,he=null,me=new Fe(0),ge=0,Ae=t.width,be=t.height,Le=1,pe=null,Ce=null,ne=new St(0,0,Ae,be),fe=new St(0,0,Ae,be),I=!1,Z=new pr,A=new xo,E=!1,D=!1,W=new He,z=new w,K=new St,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},O=!1;function ae(){return V===null?Le:1}let we,Ie,ue,Ke,_e,Se,ut,tt,Me,ze,Je,k,X,ce,ve,se,ye,Ve,nt,rt,Q,Ee,xe,F=n;function $e(C,G){return t.getContext(C,G)}try{let C={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",qt,!1),t.addEventListener("webglcontextrestored",Dt,!1),t.addEventListener("webglcontextcreationerror",Nt,!1),F===null){let G="webgl2";if(F=$e(G,C),F===null)throw $e(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(C){throw t.removeEventListener("webglcontextlost",qt,!1),t.removeEventListener("webglcontextrestored",Dt,!1),t.removeEventListener("webglcontextcreationerror",Nt,!1),Ye("WebGLRenderer: "+C.message),C}function je(){we=new eM(F),we.init(),Q=new OS(F,we),Ie=new q1(F,we,e,Q),ue=new DS(F,we),Ie.reversedDepthBuffer&&f&&ue.buffers.depth.setReversed(!0),B=F.createFramebuffer(),j=F.createFramebuffer(),Y=F.createFramebuffer(),Ke=new iM(F),_e=new _S,Se=new NS(F,we,ue,_e,Ie,Q,Ke),ut=new Q1(R),tt=new lx(F),Ee=new j1(F,tt),Me=new tM(F,tt,Ke,Ee),ze=new aM(F,Me,tt,Ee,Ke),Ve=new rM(F,Ie,Se),ve=new X1(_e),Je=new bS(R,ut,we,Ie,Ee,ve),k=new zS(R,_e),X=new yS,ce=new AS(we),ye=new V1(R,ut,ue,ze,p,l),se=new IS(R,ze,Ie),xe=new kS(F,Ke,Ie,ue),nt=new W1(F,we,Ke),rt=new nM(F,we,Ke),Ke.programs=Je.programs,R.capabilities=Ie,R.extensions=we,R.properties=_e,R.renderLists=X,R.shadowMap=se,R.state=ue,R.info=Ke}v!==_i&&(P=new oM(v,t.width,t.height,o,r,a));let et=new op(R,F);function qt(C){C.preventDefault(),po("WebGLRenderer: Context Lost."),H=!0}function Dt(){po("WebGLRenderer: Context Restored."),H=!1;let C=Ke.autoReset,G=se.enabled,$=se.autoUpdate,le=se.needsUpdate,ee=se.type;je(),Ke.autoReset=C,se.enabled=G,se.autoUpdate=$,se.needsUpdate=le,se.type=ee}function Nt(C){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Qi(C){let G=C.target;G.removeEventListener("dispose",Qi),(function($){(function(le){let ee=_e.get(le).programs;ee!==void 0&&(ee.forEach(function(Pe){Je.releaseProgram(Pe)}),le.isShaderMaterial&&Je.releaseShaderCache(le))})($),_e.remove($)})(G)}function ai(C,G,$,le){N!==null&&C.isNodeMaterial&&N.setObject(le,C),E===!0&&ve.setState(C,$,!1),C.transparent===!0&&C.side===vn&&C.forceSinglePass===!1?(C.side=Zt,C.needsUpdate=!0,Xs(C,G,le),C.side=Ui,C.needsUpdate=!0,Xs(C,G,le),C.side=vn):Xs(C,G,le)}this.xr=et,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let C=we.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=we.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Le},this.setPixelRatio=function(C){C!==void 0&&(Le=C,this.setSize(Ae,be,!1))},this.getSize=function(C){return C.set(Ae,be)},this.setSize=function(C,G,$=!0){et.isPresenting?Ge("WebGLRenderer: Can't change size while VR device is presenting."):(Ae=C,be=G,t.width=Math.floor(C*Le),t.height=Math.floor(G*Le),$===!0&&(t.style.width=C+"px",t.style.height=G+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,C,G))},this.getDrawingBufferSize=function(C){return C.set(Ae*Le,be*Le).floor()},this.setDrawingBufferSize=function(C,G,$){Ae=C,be=G,Le=$,t.width=Math.floor(C*$),t.height=Math.floor(G*$),this.setViewport(0,0,C,G)},this.setEffects=function(C){if(v!==_i){if(C){for(let G=0;G<C.length;G++)if(C[G].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(C||[])}else Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(C){return C.copy(Te)},this.getViewport=function(C){return C.copy(ne)},this.setViewport=function(C,G,$,le){C.isVector4?ne.set(C.x,C.y,C.z,C.w):ne.set(C,G,$,le),ue.viewport(Te.copy(ne).multiplyScalar(ae()).round())},this.getScissor=function(C){return C.copy(fe)},this.setScissor=function(C,G,$,le){C.isVector4?fe.set(C.x,C.y,C.z,C.w):fe.set(C,G,$,le),ue.scissor(J.copy(fe).multiplyScalar(ae()).round())},this.getScissorTest=function(){return I},this.setScissorTest=function(C){ue.setScissorTest(I=C)},this.setOpaqueSort=function(C){pe=C},this.setTransparentSort=function(C){Ce=C},this.getClearColor=function(C){return C.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,$=!0){let le=0;if(C){let ee=!1;if(V!==null){let Pe=V.texture.format;ee=g.has(Pe)}if(ee){let Pe=V.texture.type,Ne=m.has(Pe),Oe=ye.getClearColor(),Be=ye.getClearAlpha(),We=Oe.r,gt=Oe.g,_t=Oe.b;Ne?(b[0]=We,b[1]=gt,b[2]=_t,b[3]=Be,F.clearBufferuiv(F.COLOR,0,b)):(_[0]=We,_[1]=gt,_[2]=_t,_[3]=Be,F.clearBufferiv(F.COLOR,0,_))}else le|=F.COLOR_BUFFER_BIT}G&&(le|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(le|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),le!==0&&F.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),N=C},this.dispose=function(){t.removeEventListener("webglcontextlost",qt,!1),t.removeEventListener("webglcontextrestored",Dt,!1),t.removeEventListener("webglcontextcreationerror",Nt,!1),ye.dispose(),X.dispose(),ce.dispose(),Se.dispose(),_e.dispose(),ut.dispose(),ze.dispose(),Me.dispose(),Ee.dispose(),xe.dispose(),Je.dispose(),et.dispose(),et.removeEventListener("sessionstart",si),et.removeEventListener("sessionend",Ws),Ti.stop()},this.renderBufferDirect=function(C,G,$,le,ee,Pe){G===null&&(G=ie);let Ne=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Oe=(function(ft,Lt,on,Ze,at){Lt.isScene!==!0&&(Lt=ie),Se.resetTextureUnits();let oi=Lt.fog,zu=Ze.isMeshStandardMaterial||Ze.isMeshLambertMaterial||Ze.isMeshPhongMaterial?Lt.environment:null,Ys=V===null?R.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ht.workingColorSpace,Ks=Ze.isMeshStandardMaterial||Ze.isMeshLambertMaterial&&!Ze.envMap||Ze.isMeshPhongMaterial&&!Ze.envMap,wi=ut.get(Ze.envMap||zu,Ks),La=Ze.vertexColors===!0&&!!on.attributes.color&&on.attributes.color.itemSize===4,er=!!on.attributes.tangent&&(!!Ze.normalMap||Ze.anisotropy>0),ku=!!on.morphAttributes.position,Ia=!!on.morphAttributes.normal,Tb=!!on.morphAttributes.color,Hu=zi;Ze.toneMapped&&(V!==null&&V.isXRRenderTarget!==!0||(Hu=R.toneMapping));let jf=on.morphAttributes.position||on.morphAttributes.normal||on.morphAttributes.color,wb=jf!==void 0?jf.length:0,ot=_e.get(Ze),tr=M.state.lights;if(E===!0&&(D===!0||ft!==de)){let At=ft===de&&Ze.id===oe;ve.setState(Ze,ft,At)}let li=!1,Gu=!1;Ze.version===ot.__version?ot.needsLights&&ot.lightsStateVersion!==tr.state.version||at.isBatchedMesh&&ot.batching===!1?li=!0:at.isBatchedMesh||ot.batching!==!0?at.isBatchedMesh&&ot.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&ot.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&ot.instancing===!1?li=!0:at.isInstancedMesh||ot.instancing!==!0?at.isSkinnedMesh&&ot.skinning===!1?li=!0:at.isSkinnedMesh||ot.skinning!==!0?at.isInstancedMesh&&ot.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&ot.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&ot.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&ot.instancingMorph===!1&&at.morphTexture!==null||ot.envMap!==wi||Ze.fog===!0&&ot.fog!==oi?li=!0:ot.numClippingPlanes===void 0||ot.numClippingPlanes===ve.numPlanes&&ot.numIntersection===ve.numIntersection?ot.vertexAlphas!==La||ot.vertexTangents!==er||ot.morphTargets!==ku||ot.morphNormals!==Ia||ot.morphColors!==Tb||ot.morphTargetsCount!==wb||ot.numLightProbeGrids!==kf(M.state.lightProbeGridArray)?li=!0:ot.outputColorSpace===Ys&&ot.toneMapping===Hu||(Gu=!0):li=!0:li=!0:li=!0:li=!0:(li=!0,ot.__version=Ze.version);let Rr=ot.currentProgram;li!==!0&&Gu!==!0||(Rr=Gu===!0?(function(At,Kn,ci,$s,qf){let ea=_e.get(At),Xf=ea.currentProgram.id+","+$s+","+qf,Zs=ea.programVariants.get(Xf);return Zs===void 0?(Zs=Xs(At,Kn,ci),ea.programVariants.set(Xf,Zs)):(ea.currentProgram=Zs,ea.uniformsList=null,ea.outputColorSpace=$s,ea.toneMapping=qf),Zs})(Ze,Lt,at,Ys,Hu):Xs(Ze,Lt,at),N&&Ze.isNodeMaterial&&N.onUpdateProgram(Ze,Rr,ot));let Wf=!1,Js=!1,Vu=!1,It=Rr.getUniforms(),Xn=ot.uniforms;if(ue.useProgram(Rr.program)&&(Wf=!0,Js=!0,Vu=!0),Ze.id!==oe&&(oe=Ze.id,Js=!0),Wf||de!==ft){ue.buffers.depth.getReversed()&&ft.reversedDepth!==!0&&(ft._reversedDepth=!0,ft.updateProjectionMatrix()),It.setValue(F,"projectionMatrix",ft.projectionMatrix),It.setValue(F,"viewMatrix",ft.matrixWorldInverse);let At=It.map.cameraPosition;At!==void 0&&At.setValue(F,z.setFromMatrixPosition(ft.matrixWorld)),Ie.logarithmicDepthBuffer&&It.setValue(F,"logDepthBufFC",2/(Math.log(ft.far+1)/Math.LN2)),(Ze.isMeshPhongMaterial||Ze.isMeshToonMaterial||Ze.isMeshLambertMaterial||Ze.isMeshBasicMaterial||Ze.isMeshStandardMaterial||Ze.isShaderMaterial)&&It.setValue(F,"isOrthographic",ft.isOrthographicCamera===!0),de!==ft&&(de=ft,Js=!0,Vu=!0)}if(ot.needsLights&&(tr.state.sunShadowMap.length>0&&It.setValue(F,"sunShadowMap",tr.state.sunShadowMap,Se),tr.state.directionalShadowMap.length>0&&It.setValue(F,"directionalShadowMap",tr.state.directionalShadowMap,Se),tr.state.spotShadowMap.length>0&&It.setValue(F,"spotShadowMap",tr.state.spotShadowMap,Se),tr.state.pointShadowMap.length>0&&It.setValue(F,"pointShadowMap",tr.state.pointShadowMap,Se)),at.isSkinnedMesh){It.setOptional(F,at,"bindMatrix"),It.setOptional(F,at,"bindMatrixInverse");let At=at.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),It.setValue(F,"boneTexture",At.boneTexture,Se))}at.isBatchedMesh&&(It.setOptional(F,at,"batchingTexture"),It.setValue(F,"batchingTexture",at._matricesTexture,Se),It.setOptional(F,at,"batchingIdTexture"),It.setValue(F,"batchingIdTexture",at._indirectTexture,Se),It.setOptional(F,at,"batchingColorTexture"),at._colorsTexture!==null&&It.setValue(F,"batchingColorTexture",at._colorsTexture,Se));let ju=on.morphAttributes;if(ju.position===void 0&&ju.normal===void 0&&ju.color===void 0||Ve.update(at,on,Rr),(Js||ot.receiveShadow!==at.receiveShadow)&&(ot.receiveShadow=at.receiveShadow,It.setValue(F,"receiveShadow",at.receiveShadow)),(Ze.isMeshStandardMaterial||Ze.isMeshLambertMaterial||Ze.isMeshPhongMaterial)&&Ze.envMap===null&&Lt.environment!==null&&(Xn.envMapIntensity.value=Lt.environmentIntensity),Xn.dfgLUT!==void 0&&(Xn.dfgLUT.value=GS()),Js){if(It.setValue(F,"toneMappingExposure",R.toneMappingExposure),ot.needsLights&&(kn=Vu,(Yn=Xn).ambientLightColor.needsUpdate=kn,Yn.lightProbe.needsUpdate=kn,Yn.sunLights.needsUpdate=kn,Yn.sunLightShadows.needsUpdate=kn,Yn.directionalLights.needsUpdate=kn,Yn.directionalLightShadows.needsUpdate=kn,Yn.pointLights.needsUpdate=kn,Yn.pointLightShadows.needsUpdate=kn,Yn.spotLights.needsUpdate=kn,Yn.spotLightShadows.needsUpdate=kn,Yn.rectAreaLights.needsUpdate=kn,Yn.hemisphereLights.needsUpdate=kn),oi&&Ze.fog===!0&&k.refreshFogUniforms(Xn,oi),k.refreshMaterialUniforms(Xn,Ze,Le,be,M.state.transmissionRenderTarget[ft.id]),ot.needsLights&&ot.numLightProbeGrids>0){let At=x,Kn=0;for(let ci of M.state.lightProbeGridArray)ci.texture!==null&&(At.textures[Kn]=ci.texture,At.min[Kn]=ci.boundingBox.min,At.max[Kn]=ci.boundingBox.max,At.resolution[Kn]=ci.resolution,Kn++);for(let ci in At)At[ci].length=Kn;Xn.probesSH.value=At.textures,Xn.probesMin.value=At.min,Xn.probesMax.value=At.max,Xn.probesResolution.value=At.resolution}Ms.upload(F,Hf(ot),Xn,Se)}var Yn,kn;if(Ze.isShaderMaterial&&Ze.uniformsNeedUpdate===!0&&(Ms.upload(F,Hf(ot),Xn,Se),Ze.uniformsNeedUpdate=!1),Ze.isSpriteMaterial&&It.setValue(F,"center",at.center),It.setValue(F,"modelViewMatrix",at.modelViewMatrix),It.setValue(F,"normalMatrix",at.normalMatrix),It.setValue(F,"modelMatrix",at.matrixWorld),Ze.uniformsGroups!==void 0){let At=Ze.uniformsGroups;for(let Kn=0,ci=At.length;Kn<ci;Kn++){let $s=At[Kn];xe.update($s,Rr),xe.bind($s,Rr)}}return Rr})(C,G,$,le,ee);ue.setMaterial(le,Ne);let Be=$.index,We=1;if(le.wireframe===!0){if(Be=Me.getWireframeAttribute($),Be===void 0)return;We=2}let gt=$.drawRange,_t=$.attributes.position,ke=gt.start*We,pt=(gt.start+gt.count)*We;Pe!==null&&(ke=Math.max(ke,Pe.start*We),pt=Math.min(pt,(Pe.start+Pe.count)*We)),Be!==null?(ke=Math.max(ke,0),pt=Math.min(pt,Be.count)):_t!=null&&(ke=Math.max(ke,0),pt=Math.min(pt,_t.count));let an=pt-ke;if(an<0||an===1/0)return;let Ot;Ee.setup(ee,le,Oe,$,Be);let Ft=nt;if(Be!==null&&(Ot=tt.get(Be),Ft=rt,Ft.setIndex(Ot)),ee.isMesh)le.wireframe===!0?(ue.setLineWidth(le.wireframeLinewidth*ae()),Ft.setMode(F.LINES)):Ft.setMode(F.TRIANGLES);else if(ee.isLine){let ft=le.linewidth;ft===void 0&&(ft=1),ue.setLineWidth(ft*ae()),ee.isLineSegments?Ft.setMode(F.LINES):ee.isLineLoop?Ft.setMode(F.LINE_LOOP):Ft.setMode(F.LINE_STRIP)}else ee.isPoints?Ft.setMode(F.POINTS):ee.isSprite&&Ft.setMode(F.TRIANGLES);if(ee.isBatchedMesh)if(we.get("WEBGL_multi_draw"))Ft.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let ft=ee._multiDrawStarts,Lt=ee._multiDrawCounts,on=ee._multiDrawCount,Ze=Be?tt.get(Be).bytesPerElement:1,at=_e.get(le).currentProgram.getUniforms();for(let oi=0;oi<on;oi++)at.setValue(F,"_gl_DrawID",oi),Ft.render(ft[oi]/Ze,Lt[oi])}else if(ee.isInstancedMesh)Ft.renderInstances(ke,an,ee.count);else if($.isInstancedBufferGeometry){let ft=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Lt=Math.min($.instanceCount,ft);Ft.renderInstances(ke,an,Lt)}else Ft.render(ke,an)},this.compile=function(C,G,$=null){$===null&&($=C),N!==null&&N.renderStart(C,G,$),M=ce.get($),M.init(G),T.push(M),$.traverseVisible(function(ee){ee.isLight&&ee.layers.test(G.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),C!==$&&C.traverseVisible(function(ee){ee.isLight&&ee.layers.test(G.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),D=this.localClippingEnabled,E=ve.init(this.clippingPlanes,D),E===!0&&ve.setGlobalState(this.clippingPlanes,G),N!==null&&se.render(M.state.shadowsArray,$,G);let le=new Set;return C.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Pe=ee.material;if(Pe)if(Array.isArray(Pe))for(let Ne=0;Ne<Pe.length;Ne++){let Oe=Pe[Ne];ai(Oe,$,G,ee),le.add(Oe)}else ai(Pe,$,G,ee),le.add(Pe)}),M=T.pop(),N!==null&&N.renderEnd(),le},this.compileAsync=function(C,G,$=null){let le=this.compile(C,G,$);return new Promise(ee=>{function Pe(){le.forEach(function(Ne){let Oe=_e.get(Ne).currentProgram;(Oe===void 0||Oe.isReady())&&le.delete(Ne)}),le.size!==0?setTimeout(Pe,10):ee(C)}we.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let qn=null;function si(){Ti.stop()}function Ws(){Ti.start()}let Ti=new s0;function qs(C,G,$,le){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let Pe=G.isArrayCamera?A:Z;if(!C.frustumCulled||C.intersectsFrustum(Pe)){le&&K.setFromMatrixPosition(C.matrixWorld).applyMatrix4(W);let Ne=ze.update(C),Oe=C.material;Oe.visible&&S.push(C,Ne,Oe,$,K.z,null,G)}}else if(C.isMesh||C.isLine||C.isPoints){let Pe=G.isArrayCamera?A:Z;if(!C.frustumCulled||C.intersectsFrustum(Pe)){let Ne=ze.update(C),Oe=C.material;if(le&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),K.copy(C.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),K.copy(Ne.boundingSphere.center)),K.applyMatrix4(C.matrixWorld).applyMatrix4(W)),Array.isArray(Oe)){let Be=Ne.groups;for(let We=0,gt=Be.length;We<gt;We++){let _t=Be[We],ke=Oe[_t.materialIndex];ke&&ke.visible&&S.push(C,Ne,ke,$,K.z,_t,G)}}else Oe.visible&&S.push(C,Ne,Oe,$,K.z,null,G)}}}let ee=C.children;for(let Pe=0,Ne=ee.length;Pe<Ne;Pe++)qs(ee[Pe],G,$,le)}function El(C,G,$,le){let{opaque:ee,transmissive:Pe,transparent:Ne}=C;M.setupLightsView($),E===!0&&ve.setGlobalState(R.clippingPlanes,$),le&&ue.viewport(Te.copy(le)),ee.length>0&&wl(ee,G,$),Pe.length>0&&wl(Pe,G,$),Ne.length>0&&wl(Ne,G,$),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Tl(C,G,$,le){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[le.id]===void 0){let _t=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[le.id]=new gn(1,1,{generateMipmaps:!0,type:_t?ki:_i,minFilter:bi,samples:Math.max(4,Ie.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let ee=M.state.transmissionRenderTarget[le.id],Pe=le.viewport||Te;ee.setSize(Pe.z*R.transmissionResolutionScale,Pe.w*R.transmissionResolutionScale);let Ne=R.getRenderTarget(),Oe=R.getActiveCubeFace(),Be=R.getActiveMipmapLevel();R.setRenderTarget(ee),R.getClearColor(me),ge=R.getClearAlpha(),ge<1&&R.setClearColor(16777215,.5),R.clear(),O&&ye.render($);let We=R.toneMapping;R.toneMapping=zi;let gt=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),M.setupLightsView(le),E===!0&&ve.setGlobalState(R.clippingPlanes,le),wl(C,$,le),Se.updateMultisampleRenderTarget(ee),Se.updateRenderTargetMipmap(ee),we.has("WEBGL_multisampled_render_to_texture")===!1){let _t=!1;for(let ke=0,pt=G.length;ke<pt;ke++){let an=G[ke],{object:Ot,geometry:Ft,material:ft,group:Lt}=an;if(ft.side===vn&&Ot.layers.test(le.layers)){let on=ft.side;ft.side=Zt,ft.needsUpdate=!0,zf(Ot,$,le,Ft,ft,Lt),ft.side=on,ft.needsUpdate=!0,_t=!0}}_t===!0&&(Se.updateMultisampleRenderTarget(ee),Se.updateRenderTargetMipmap(ee))}R.setRenderTarget(Ne,Oe,Be),R.setClearColor(me,ge),gt!==void 0&&(le.viewport=gt),R.toneMapping=We}function wl(C,G,$){let le=G.isScene===!0?G.overrideMaterial:null;for(let ee=0,Pe=C.length;ee<Pe;ee++){let Ne=C[ee],{object:Oe,geometry:Be,group:We}=Ne,gt=Ne.material;gt.allowOverride===!0&&le!==null&&(gt=le),Oe.layers.test($.layers)&&zf(Oe,G,$,Be,gt,We)}}function zf(C,G,$,le,ee,Pe){N!==null&&ee.isNodeMaterial&&N.setObject(C,ee),C.onBeforeRender(R,G,$,le,ee,Pe),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ee.onBeforeRender(R,G,$,le,C,Pe),ee.transparent===!0&&ee.side===vn&&ee.forceSinglePass===!1?(ee.side=Zt,ee.needsUpdate=!0,R.renderBufferDirect($,G,le,ee,C,Pe),ee.side=Ui,ee.needsUpdate=!0,R.renderBufferDirect($,G,le,ee,C,Pe),ee.side=vn):R.renderBufferDirect($,G,le,ee,C,Pe),C.onAfterRender(R,G,$,le,ee,Pe)}function kf(C){let G=0;for(let $ of C)$.texture!==null&&G++;return G}function Xs(C,G,$){G.isScene!==!0&&(G=ie);let le=_e.get(C),ee=M.state.lights,Pe=M.state.shadowsArray,Ne=ee.state.version,Oe=Je.getParameters(C,ee.state,Pe,G,$,M.state.lightProbeGridArray),Be=Je.getProgramCacheKey(Oe),We=le.programs;le.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?G.environment:null,le.fog=G.fog;let gt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;le.envMap=ut.get(C.envMap||le.environment,gt),le.envMapRotation=le.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,We===void 0&&(C.addEventListener("dispose",Qi),We=new Map,le.programs=We,le.programVariants=new Map);let _t=We.get(Be);if(_t!==void 0){if(le.currentProgram===_t&&le.lightsStateVersion===Ne)return Gf(C,Oe),_t}else Oe.uniforms=Je.getUniforms(C),N!==null&&C.isNodeMaterial&&N.build(C,$,Oe),C.onBeforeCompile(Oe,R),_t=Je.acquireProgram(Oe,Be),We.set(Be,_t),le.uniforms=Oe.uniforms;let ke=le.uniforms;return(C.isShaderMaterial||C.isRawShaderMaterial)&&C.clipping!==!0||(ke.clippingPlanes=ve.uniform),Gf(C,Oe),le.needsLights=(function(pt){return pt.isMeshLambertMaterial||pt.isMeshToonMaterial||pt.isMeshPhongMaterial||pt.isMeshStandardMaterial||pt.isShadowMaterial||pt.isShaderMaterial&&pt.lights===!0})(C),le.lightsStateVersion=Ne,le.needsLights&&(ke.ambientLightColor.value=ee.state.ambient,ke.lightProbe.value=ee.state.probe,ke.sunLights.value=ee.state.sun,ke.sunLightShadows.value=ee.state.sunShadow,ke.directionalLights.value=ee.state.directional,ke.directionalLightShadows.value=ee.state.directionalShadow,ke.spotLights.value=ee.state.spot,ke.spotLightShadows.value=ee.state.spotShadow,ke.rectAreaLights.value=ee.state.rectArea,ke.ltc_1.value=ee.state.rectAreaLTC1,ke.ltc_2.value=ee.state.rectAreaLTC2,ke.pointLights.value=ee.state.point,ke.pointLightShadows.value=ee.state.pointShadow,ke.hemisphereLights.value=ee.state.hemi,ke.sunShadowMatrix.value=ee.state.sunShadowMatrix,ke.sunShadowCascade.value=ee.state.sunShadowCascade,ke.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,ke.spotLightMatrix.value=ee.state.spotLightMatrix,ke.spotLightMap.value=ee.state.spotLightMap,ke.pointShadowMatrix.value=ee.state.pointShadowMatrix),le.numLightProbeGrids=kf(M.state.lightProbeGridArray),le.currentProgram=_t,le.uniformsList=null,_t}function Hf(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=Ms.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function Gf(C,G){let $=_e.get(C);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function Vf(C){let G=_e.get(C);return G.__readFormat===C.format&&G.__readType===C.type||(G.__readFormat=C.format,G.__readType=C.type,G.__formatReadable=Ie.textureFormatReadable(C.format),G.__typeReadable=Ie.textureTypeReadable(C.type)),G}Ti.setAnimationLoop(function(C){qn&&qn(C)}),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(C){qn=C,et.setAnimationLoop(C),C===null?Ti.stop():Ti.start()},et.addEventListener("sessionstart",si),et.addEventListener("sessionend",Ws),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0)return void Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(H===!0)return;N!==null&&N.renderStart(C,G);let $=et.enabled===!0&&et.isPresenting===!0,le=P!==null&&(V===null||$)&&P.begin(R,V);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),et.enabled!==!0||et.isPresenting!==!0||P!==null&&P.isCompositing()!==!1||(et.cameraAutoUpdate===!0&&et.updateCamera(G),G=et.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,G,V),M=ce.get(C,T.length),M.init(G),M.state.textureUnits=Se.getTextureUnits(),T.push(M),W.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?A.setFromArrayCamera(G):Z.setFromProjectionMatrix(W,Bd,G.reversedDepth),D=this.localClippingEnabled,E=ve.init(this.clippingPlanes,D),S=X.get(C,y.length),S.init(),y.push(S),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let Pe=R.xr.getDepthSensingMesh();Pe!==null&&qs(Pe,G,-1/0,R.sortObjects)}qs(C,G,0,R.sortObjects),S.finish(),N!==null&&N.updateLights(M.state.lightsArray),R.sortObjects===!0&&S.sort(pe,Ce),O=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,O&&ye.addToRenderList(S,C),this.info.autoReset===!0&&this.info.reset(),E===!0&&ve.beginShadows();let ee=M.state.shadowsArray;if(se.render(ee,C,G),E===!0&&ve.endShadows(),(le&&P.hasRenderPass())===!1){let Pe=S.opaque,Ne=S.transmissive;if(M.setupLights(),G.isArrayCamera){let Oe=G.cameras;if(Ne.length>0)for(let Be=0,We=Oe.length;Be<We;Be++)Tl(Pe,Ne,C,Oe[Be]);O&&ye.render(C);for(let Be=0,We=Oe.length;Be<We;Be++){let gt=Oe[Be];El(S,C,gt,gt.viewport)}}else Ne.length>0&&Tl(Pe,Ne,C,G),O&&ye.render(C),El(S,C,G)}V!==null&&U===0&&(Se.updateMultisampleRenderTarget(V),Se.updateRenderTargetMipmap(V)),le&&P.end(R),C.isScene===!0&&C.onAfterRender(R,C,G),Ee.resetDefaultState(),oe=-1,de=null,T.pop(),T.length>0?(M=T[T.length-1],Se.setTextureUnits(M.state.textureUnits),E===!0&&ve.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,y.pop(),S=y.length>0?y[y.length-1]:null,N!==null&&N.renderEnd()},this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(C,G,$){let le=_e.get(C);le.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),_e.get(C.texture).__webglTexture=G,_e.get(C.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:$,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){let $=_e.get(C);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,$=0){V=C,q=G,U=$;let le=null,ee=!1,Pe=!1;if(C){let Ne=_e.get(C);if(Ne.__useDefaultFramebuffer!==void 0)return ue.bindFramebuffer(F.FRAMEBUFFER,Ne.__webglFramebuffer),Te.copy(C.viewport),J.copy(C.scissor),he=C.scissorTest,ue.viewport(Te),ue.scissor(J),ue.setScissorTest(he),void(oe=-1);if(Ne.__webglFramebuffer===void 0)Se.setupRenderTarget(C);else if(Ne.__hasExternalTextures)Se.rebindTextures(C,_e.get(C.texture).__webglTexture,_e.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let We=C.depthTexture;if(Ne.__boundDepthTexture!==We){if(We!==null&&_e.has(We)&&(C.width!==We.image.width||C.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(C)}}let Oe=C.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Pe=!0);let Be=_e.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(le=Array.isArray(Be[G])?Be[G][$]:Be[G],ee=!0):le=C.samples>0&&Se.useMultisampledRTT(C)===!1?_e.get(C).__webglMultisampledFramebuffer:Array.isArray(Be)?Be[$]:Be,Te.copy(C.viewport),J.copy(C.scissor),he=C.scissorTest}else Te.copy(ne).multiplyScalar(Le).floor(),J.copy(fe).multiplyScalar(Le).floor(),he=I;if($!==0&&(le=B),ue.bindFramebuffer(F.FRAMEBUFFER,le)&&ue.drawBuffers(C,le),ue.viewport(Te),ue.scissor(J),ue.setScissorTest(he),ee){let Ne=_e.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ne.__webglTexture,$)}else if(Pe){let Ne=G;for(let Oe=0;Oe<C.textures.length;Oe++){let Be=_e.get(C.textures[Oe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Oe,Be.__webglTexture,$,Ne)}}else if(C!==null&&$!==0){let Ne=_e.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ne.__webglTexture,$)}oe=-1},this.readRenderTargetPixels=function(C,G,$,le,ee,Pe,Ne,Oe=0){if(!C||!C.isWebGLRenderTarget)return void Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=_e.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(Be=Be[Ne],Array.isArray(Be)&&(Be=Be[0])),Be){ue.bindFramebuffer(F.FRAMEBUFFER,Be);try{let We=C.textures[Oe],gt=We.format,_t=We.type;C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Oe);let ke=Vf(We);if(ke.__formatReadable===!1)return void Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)return void Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");G>=0&&G<=C.width-le&&$>=0&&$<=C.height-ee&&F.readPixels(G,$,le,ee,Q.convert(gt),Q.convert(_t),Pe)}finally{let We=V!==null?_e.get(V).__webglFramebuffer:null;ue.bindFramebuffer(F.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(C,G,$,le,ee,Pe,Ne,Oe=0){if(!C||!C.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=_e.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(Be=Be[Ne],Array.isArray(Be)&&(Be=Be[0])),Be){if(G>=0&&G<=C.width-le&&$>=0&&$<=C.height-ee){ue.bindFramebuffer(F.FRAMEBUFFER,Be);let We=C.textures[Oe],gt=We.format,_t=We.type;C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Oe);let ke=Vf(We);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,pt),F.bufferData(F.PIXEL_PACK_BUFFER,Pe.byteLength,F.STREAM_READ),F.readPixels(G,$,le,ee,Q.convert(gt),Q.convert(_t),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let an=V!==null?_e.get(V).__webglFramebuffer:null;ue.bindFramebuffer(F.FRAMEBUFFER,an);let Ot=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Pg(F,Ot,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,pt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Pe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(pt),F.deleteSync(Ot),Pe}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,G=null,$=0){let le=Math.pow(2,-$),ee=Math.floor(C.image.width*le),Pe=Math.floor(C.image.height*le),Ne=G!==null?G.x:0,Oe=G!==null?G.y:0;Se.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Ne,Oe,ee,Pe),ue.unbindTexture()},this.copyTextureToTexture=function(C,G,$=null,le=null,ee=0,Pe=0){let Ne,Oe,Be,We,gt,_t,ke,pt,an,Ot=C.isCompressedTexture?C.mipmaps[Pe]:C.image;if($!==null)Ne=$.max.x-$.min.x,Oe=$.max.y-$.min.y,Be=$.isBox3?$.max.z-$.min.z:1,We=$.min.x,gt=$.min.y,_t=$.isBox3?$.min.z:0;else{let wi=Math.pow(2,-ee);Ne=Math.floor(Ot.width*wi),Oe=Math.floor(Ot.height*wi),Be=C.isDataArrayTexture?Ot.depth:C.isData3DTexture?Math.floor(Ot.depth*wi):1,We=0,gt=0,_t=0}le!==null?(ke=le.x,pt=le.y,an=le.z):(ke=0,pt=0,an=0);let Ft=Q.convert(G.format),ft=Q.convert(G.type),Lt;G.isData3DTexture?(Se.setTexture3D(G,0),Lt=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Se.setTexture2DArray(G,0),Lt=F.TEXTURE_2D_ARRAY):(Se.setTexture2D(G,0),Lt=F.TEXTURE_2D),ue.activeTexture(F.TEXTURE0),ue.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),ue.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ue.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let on=ue.getParameter(F.UNPACK_ROW_LENGTH),Ze=ue.getParameter(F.UNPACK_IMAGE_HEIGHT),at=ue.getParameter(F.UNPACK_SKIP_PIXELS),oi=ue.getParameter(F.UNPACK_SKIP_ROWS),zu=ue.getParameter(F.UNPACK_SKIP_IMAGES);ue.pixelStorei(F.UNPACK_ROW_LENGTH,Ot.width),ue.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ot.height),ue.pixelStorei(F.UNPACK_SKIP_PIXELS,We),ue.pixelStorei(F.UNPACK_SKIP_ROWS,gt),ue.pixelStorei(F.UNPACK_SKIP_IMAGES,_t);let Ys=C.isDataArrayTexture||C.isData3DTexture,Ks=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let wi=_e.get(C),La=_e.get(G),er=_e.get(wi.__renderTarget),ku=_e.get(La.__renderTarget);ue.bindFramebuffer(F.READ_FRAMEBUFFER,er.__webglFramebuffer),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,ku.__webglFramebuffer);for(let Ia=0;Ia<Be;Ia++)Ys&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_e.get(C).__webglTexture,ee,_t+Ia),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_e.get(G).__webglTexture,Pe,an+Ia)),F.blitFramebuffer(We,gt,We+Ne,gt+Oe,ke,pt,ke+Ne,pt+Oe,F.DEPTH_BUFFER_BIT,F.NEAREST);ue.bindFramebuffer(F.READ_FRAMEBUFFER,null),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(ee!==0||C.isRenderTargetTexture||_e.has(C)){let wi=_e.get(C),La=_e.get(G);ue.bindFramebuffer(F.READ_FRAMEBUFFER,j),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,Y);for(let er=0;er<Be;er++)Ys?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,wi.__webglTexture,ee,_t+er):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,wi.__webglTexture,ee),Ks?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,La.__webglTexture,Pe,an+er):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,La.__webglTexture,Pe),ee!==0?F.blitFramebuffer(We,gt,We+Ne,gt+Oe,ke,pt,ke+Ne,pt+Oe,F.COLOR_BUFFER_BIT,F.NEAREST):Ks?F.copyTexSubImage3D(Lt,Pe,ke,pt,an+er,We,gt,Ne,Oe):F.copyTexSubImage2D(Lt,Pe,ke,pt,We,gt,Ne,Oe);ue.bindFramebuffer(F.READ_FRAMEBUFFER,null),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ks?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(Lt,Pe,ke,pt,an,Ne,Oe,Be,Ft,ft,Ot.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(Lt,Pe,ke,pt,an,Ne,Oe,Be,Ft,Ot.data):F.texSubImage3D(Lt,Pe,ke,pt,an,Ne,Oe,Be,Ft,ft,Ot):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Pe,ke,pt,Ne,Oe,Ft,ft,Ot.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Pe,ke,pt,Ot.width,Ot.height,Ft,Ot.data):F.texSubImage2D(F.TEXTURE_2D,Pe,ke,pt,Ne,Oe,Ft,ft,Ot);ue.pixelStorei(F.UNPACK_ROW_LENGTH,on),ue.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ze),ue.pixelStorei(F.UNPACK_SKIP_PIXELS,at),ue.pixelStorei(F.UNPACK_SKIP_ROWS,oi),ue.pixelStorei(F.UNPACK_SKIP_IMAGES,zu),Pe===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&F.generateMipmap(Lt),ue.unbindTexture()},this.initRenderTarget=function(C){_e.get(C).__webglFramebuffer===void 0&&Se.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Se.setTextureCube(C,0):C.isData3DTexture?Se.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Se.setTexture2DArray(C,0):Se.setTexture2D(C,0),ue.unbindTexture()},this.resetState=function(){q=0,U=0,V=null,ue.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bd}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};function lp(i,e){if(e===Ld)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ys||e===Wo){let t=i.getIndex();if(t===null){let a=[],s=i.getAttribute("position");if(s!==void 0){for(let o=0;o<s.count;o++)a.push(o);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===ys)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function m0(i){let e=new Map,t=new Map,n=i.clone();return g0(i,n,function(r,a){e.set(a,r),t.set(r,a)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let a=r,s=e.get(r),o=s.skeleton.bones;a.skeleton=s.skeleton.clone(),a.bindMatrix.copy(s.bindMatrix),a.skeleton.bones=o.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),n}function g0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)g0(i.children[n],e.children[n],t)}var $o=class extends Fi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new mp(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new Rp(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new dp(t)}),this.register(function(t){return new nu(t,dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new nu(t,dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Cp(t)})}load(e,t,n,r){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=vr.extractUrlBase(e);s=vr.resolveURL(c,this.path)}else s=vr.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new cs(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,s,function(u){t(u),a.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let a,s={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===y0){try{s[dt.KHR_BINARY_GLTF]=new Pp(e)}catch(h){r&&r(h);return}a=JSON.parse(s[dt.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Up(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,s[h.name]=!0}if(a.extensionsUsed)for(let u=0;u<a.extensionsUsed.length;++u){let h=a.extensionsUsed[u],f=a.extensionsRequired||[];switch(h){case dt.KHR_MATERIALS_UNLIT:s[h]=new pp;break;case dt.KHR_DRACO_MESH_COMPRESSION:s[h]=new Lp(a,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:s[h]=new Ip;break;case dt.KHR_MESH_QUANTIZATION:s[h]=new Dp;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(s),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,a){n.parse(e,t,r,a)})}};function VS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function zt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},dp=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,u=new Fe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Pn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new zo(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Bo(u),c.distance=h;break;case"spot":c=new Uo(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ji(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},pp=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return $t}extendParams(e,t,n){let r=[];e.color=new Fe(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],Pn),e.opacity=s[3]}a.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",a.baseColorTexture,un))}return Promise.all(r)}},fp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},mp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return zt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let a=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new te(a,a)}return Promise.all(r)}},gp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return zt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},vp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return zt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},bp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return zt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},_p=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return zt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let a=n.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Pn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,un)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},xp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return zt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},yp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return zt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let a=n.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(a[0],a[1],a[2],Pn),Promise.all(r)}},Mp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){return zt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Sp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return zt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let a=n.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(a[0],a[1],a[2],Pn),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,un)),Promise.all(r)}},Ep=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){return zt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},Tp=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return zt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let n=zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},wp=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let a=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,s)}},Ap=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,s.source,l)}},Rp=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,s.source,l)}},nu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,f=new Uint8Array(o,l,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(u,h,f,r.mode,r.filter).then(function(d){return d.buffer}):s.ready.then(function(){let d=new ArrayBuffer(u*h);return s.decodeGltfBuffer(new Uint8Array(d),u,h,f,r.mode,r.filter),d})})}else return null}},Cp=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==$n.TRIANGLES&&c.mode!==$n.TRIANGLE_STRIP&&c.mode!==$n.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=n.extensions[this.name].attributes,o=[],l={};for(let c in s)o.push(this.parser.getDependency("accessor",s[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let p of h){let v=new He,g=new w,m=new Mt,b=new w(1,1,1),_=new _o(p.geometry,p.material,f);for(let S=0;S<f;S++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,S),l.SCALE&&b.fromBufferAttribute(l.SCALE,S),_.setMatrixAt(S,v.compose(g,m,b));let x=null;for(let S in l)if(S==="_COLOR_0"){let M=l[S];_.instanceColor=new dr(M.array,M.itemSize,M.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(x===null){let y=_.geometry;x=new vt,x.name=y.name;for(let T in y.attributes)x.setAttribute(T,y.attributes[T]);for(let T in y.morphAttributes)x.morphAttributes[T]=y.morphAttributes[T];y.index!==null&&x.setIndex(y.index),x.morphTargetsRelative=y.morphTargetsRelative;for(let T of y.groups)x.addGroup(T.start,T.count,T.materialIndex);y.boundingBox!==null&&(x.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(x.boundingSphere=y.boundingSphere.clone()),x.drawRange.start=y.drawRange.start,x.drawRange.count=y.drawRange.count,x.userData=Object.assign({},y.userData),_.geometry=x}let M=l[S];x.setAttribute(S,new dr(M.array,M.itemSize,M.normalized))}Bt.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),d.push(_)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},y0="glTF",Jo=12,v0={JSON:1313821514,BIN:5130562},Pp=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Jo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==y0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Jo,a=new DataView(e,Jo),s=0;for(;s<r;){let o=a.getUint32(s,!0);s+=4;let l=a.getUint32(s,!0);if(s+=4,l===v0.JSON){let c=new Uint8Array(e,Jo+s,o);this.content=n.decode(c)}else if(l===v0.BIN){let c=Jo+s;this.body=e.slice(c,c+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Lp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,o={},l={},c={};for(let u in s){let h=Op[u]||u.toLowerCase();o[h]=s[u]}for(let u in e.attributes){let h=Op[u]||u.toLowerCase();if(s[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Es[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",a).then(function(u){return new Promise(function(h,f){r.decodeDracoFile(u,function(d){for(let p in d.attributes){let v=d.attributes[p],g=l[p];g!==void 0&&(v.normalized=g)}h(d)},o,c,Pn,f)})})}},Ip=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Dp=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},iu=class extends Ni{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r*3+r;for(let s=0;s!==r;s++)t[s]=n[a+s];return t}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=r-t,h=(n-t)/u,f=h*h,d=f*h,p=e*c,v=p-c,g=-2*d+3*f,m=d-f,b=1-g,_=m-f+h;for(let x=0;x!==o;x++){let S=s[v+x+o],M=s[v+x+l]*u,y=s[p+x+o],T=s[p+x]*u;a[x]=b*S+_*M+g*y+m*T}return a}},jS=new Mt,Np=class extends iu{interpolate_(e,t,n,r){let a=super.interpolate_(e,t,n,r);return jS.fromArray(a).normalize().toArray(a),a}},$n={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Es={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},b0={9728:vi,9729:bn,9984:Hc,9985:_s,9986:ga,9987:bi},_0={33071:bs,33648:kc,10497:ma},cp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Op={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Wr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},WS={CUBICSPLINE:void 0,LINEAR:Yc,STEP:Pd},up={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function qS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new da({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ui})),i.DefaultMaterial}function ya(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ji(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function XS(i,e,t){let n=!1,r=!1,a=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(a=!0),n&&r&&a)break}if(!n&&!r&&!a)return Promise.resolve(i);let s=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;s.push(f)}if(r){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(a){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),a&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function YS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function KS(i){let e,t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hp(t.attributes):e=i.indices+":"+hp(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+hp(i.targets[n]);return e}function hp(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Fp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function JS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var $S=new He,Up=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new VS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,a=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,s=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||a&&s<98?(this.textureLoader=new Fo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ko(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new cs(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let o={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:n,userData:{}};return ya(a,o,r),ji(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){let s=t[r].joints;for(let o=0,l=s.length;o<l;o++)e[s[o]].isBone=!0}for(let r=0,a=e.length;r<a;r++){let s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),a=(s,o)=>{let l=this.associations.get(s);l!=null&&this.associations.set(o,l);for(let[c,u]of s.children.entries())a(u,o.children[c])};return a(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let a=e(t[r]);a&&n.push(a)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(a,s){n.load(vr.resolveURL(t.uri,r.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let s=cp[r.type],o=Es[r.componentType],l=r.normalized===!0,c=new o(r.count*s);return Promise.resolve(new Vt(c,s,l))}let a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(s){let o=s[0],l=cp[r.type],c=Es[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,p=r.normalized===!0,v,g;if(d&&d!==h){let m=Math.floor(f/d),b="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,_=t.cache.get(b);_||(v=new c(o,m*d,r.count*d/u),_=new Za(v,d/u),t.cache.add(b,_)),g=new Qa(_,l,f%d/u,p)}else o===null?v=new c(r.count*l):v=new c(o,f,r.count*l),g=new Vt(v,l,p);if(r.sparse!==void 0){let m=cp.SCALAR,b=Es[r.sparse.indices.componentType],_=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,S=new b(s[1],_,r.sparse.count*m),M=new c(s[2],x,r.sparse.count*l);o!==null&&(g=new Vt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let y=0,T=S.length;y<T;y++){let P=S[y];if(g.setX(P,M[y*l]),l>=2&&g.setY(P,M[y*l+1]),l>=3&&g.setZ(P,M[y*l+2]),l>=4&&g.setW(P,M[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,a=t.textures[e].source,s=t.images[a],o=this.textureLoader;if(s.uri){let l=n.manager.getHandler(s.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){let r=this,a=this.json,s=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=s.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(a.samplers||{})[s.sampler]||{};return u.magFilter=b0[f.magFilter]||bn,u.minFilter=b0[f.minFilter]||bi,u.wrapS=_0[f.wrapS]||ma,u.wrapT=_0[f.wrapT]||ma,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==vi&&u.minFilter!==bn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let s=r.images[e],o=self.URL||self.webkitURL,l=s.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&s.bufferView!==void 0)u=n.getDependency("bufferView",s.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(s.bufferView!==void 0)l=n.getDependency("bufferView",s.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:s.mimeType});return l=o.createObjectURL(d),l});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let v=d;t.isImageBitmapLoader===!0&&(v=function(g){let m=new Jt(g);m.needsUpdate=!0,d(m)}),t.load(vr.resolveURL(f,a.path),v,void 0,p)})})}let h=u.then(function(f){return c===!0&&o.revokeObjectURL(l),ji(f,s),f.userData.mimeType=s.mimeType||JS(s.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let a=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),a.extensions[dt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=a.associations.get(s);s=a.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),a.associations.set(s,l)}}return r!==void 0&&(s.colorSpace=r),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Br,Cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ur,Cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||a||s){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),a&&(l.vertexColors=!0),s&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return da}loadMaterial(e){let t=this,n=this.json,r=this.extensions,a=n.materials[e],s,o={},l=a.extensions||{},c=[];if(l[dt.KHR_MATERIALS_UNLIT]){let h=r[dt.KHR_MATERIALS_UNLIT];s=h.getMaterialType(),c.push(h.extendParams(o,a,t))}else{let h=a.pbrMetallicRoughness||{};if(o.color=new Fe(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Pn),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,un)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),s=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=vn);let u=a.alphaMode||up.OPAQUE;if(u===up.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===up.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==$t&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new te(1,1),a.normalTexture.scale!==void 0)){let h=a.normalTexture.scale;o.normalScale.set(h,h)}if(a.occlusionTexture!==void 0&&s!==$t&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==$t){let h=a.emissiveFactor;o.emissive=new Fe().setRGB(h[0],h[1],h[2],Pn)}return a.emissiveTexture!==void 0&&s!==$t&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,un)),Promise.all(c).then(function(){let h=new s(o);return a.name&&(h.name=a.name),ji(h,a),t.associations.set(h,{materials:e}),a.extensions&&ya(r,h,a),h})}createUniqueName(e){let t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function a(o){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return x0(l,o,t)})}let s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=KS(c),h=r[u];if(h)s.push(h.promise);else{let f;c.extensions&&c.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?f=a(c):f=x0(new vt,c,t),c.mode===$n.TRIANGLE_STRIP?f=f.then(d=>lp(d,Wo)):c.mode===$n.TRIANGLE_FAN&&(f=f.then(d=>lp(d,ys))),r[u]={primitive:c,promise:f},s.push(f)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,r=this.extensions,a=n.meshes[e],s=a.primitives,o=[];for(let l=0,c=s.length;l<c;l++){let u=s[l].material===void 0?qS(this.cache):this.getDependency("material",s[l].material);o.push(u)}return o.push(t.loadGeometries(s)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let v=u[d],g=s[d],m,b=c[d];if(g.mode===$n.TRIANGLES||g.mode===$n.TRIANGLE_STRIP||g.mode===$n.TRIANGLE_FAN||g.mode===void 0){let _=a.isSkinnedMesh===!0,x=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");_&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=_&&x?new vo(v,b):new mt(v,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===$n.LINES)m=new la(v,b);else if(g.mode===$n.LINE_STRIP)m=new oa(v,b);else if(g.mode===$n.LINE_LOOP)m=new yo(v,b);else if(g.mode===$n.POINTS)m=new zr(v,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&YS(m,a),m.name=t.createUniqueName(a.name||"mesh_"+e),ji(m,a),g.extensions&&ya(r,m,g),t.assignFinalMaterial(m),h.push(m)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return a.extensions&&ya(r,h[0],a),h[0];let f=new Yt;a.extensions&&ya(r,f,a),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new kt(Ln.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new pa(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ji(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,a=t.joints.length;r<a;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let a=r.pop(),s=r,o=[],l=[];for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h){o.push(h);let f=new He;a!==null&&f.fromArray(a.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new bo(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],a=r.name?r.name:"animation_"+e,s=[],o=[],l=[],c=[],u=[];for(let h=0,f=r.channels.length;h<f;h++){let d=r.channels[h],p=r.samplers[d.sampler],v=d.target,g=v.node,m=r.parameters!==void 0?r.parameters[p.input]:p.input,b=r.parameters!==void 0?r.parameters[p.output]:p.output;v.node!==void 0&&(s.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",b)),c.push(p),u.push(v))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],v=h[3],g=h[4],m=[];for(let _=0,x=f.length;_<x;_++){let S=f[_],M=d[_],y=p[_],T=v[_],P=g[_];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let R=n._createAnimationTracks(S,M,y,T,P);if(R)for(let H=0;H<R.length;H++)m.push(R[H])}let b=new ls(a,void 0,m);return ji(b,r),b})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(a){let s=n._getNodeRef(n.meshCache,r.mesh,a);return r.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),s})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],a=n._loadNodeShallow(e),s=[],o=r.children||[];for(let c=0,u=o.length;c<u;c++)s.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([a,Promise.all(s),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,$S)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,p=h[0];u.pivot=new w().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],s=a.name?r.createUniqueName(a.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(r.getDependency("camera",a.camera).then(function(c){return r._getNodeRef(r.cameraCache,a.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(a.isBone===!0?u=new es:c.length>1?u=new Yt:c.length===1?u=c[0]:u=new Bt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(a.name&&(u.userData.name=a.name,u.name=s),ji(u,a),a.extensions&&ya(n,u,a),a.matrix!==void 0){let h=new He;h.fromArray(a.matrix),u.applyMatrix4(h)}else a.translation!==void 0&&u.position.fromArray(a.translation),a.rotation!==void 0&&u.quaternion.fromArray(a.rotation),a.scale!==void 0&&u.scale.fromArray(a.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,a=new Yt;n.name&&(a.name=r.createUniqueName(n.name)),ji(a,n),n.extensions&&ya(t,a,n);let s=n.nodes||[],o=[];for(let l=0,c=s.length;l<c;l++)o.push(r.getDependency("node",s[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?a.add(m0(f)):a.add(f)}let c=u=>{let h=new Map;for(let[f,d]of r.associations)(f instanceof Cn||f instanceof Jt)&&h.set(f,d);return u.traverse(f=>{let d=r.associations.get(f);d!=null&&h.set(f,d)}),h};return r.associations=c(a),a})}_createAnimationTracks(e,t,n,r,a){let s=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Wr[a.path]===Wr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Wr[a.path]){case Wr.weights:u=mr;break;case Wr.rotation:u=Oi;break;case Wr.translation:case Wr.scale:u=gr;break;default:n.itemSize===1?u=mr:u=gr;break}let h=r.interpolation!==void 0?WS[r.interpolation]:Yc,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let v=new u(l[d]+"."+Wr[a.path],t.array,f,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),s.push(v)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Fp(t.constructor),r=new Float32Array(t.length);for(let a=0,s=t.length;a<s;a++)r[a]=t[a]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Oi?Np:iu;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ZS(i,e,t){let n=e.attributes,r=new xt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new w(l[0],l[1],l[2]),new w(c[0],c[1],c[2])),o.normalized){let u=Fp(Es[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let o=new w,l=new w;for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let v=Fp(Es[f.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let s=new cn;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=s}function x0(i,e,t){let n=e.attributes,r=[];function a(s,o){return t.getDependency("accessor",s).then(function(l){i.setAttribute(o,l)})}for(let s in n){let o=Op[s]||s.toLowerCase();o in i.attributes||r.push(a(n[s],o))}if(e.indices!==void 0&&!i.index){let s=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(s)}return ht.workingColorSpace!==Pn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),ji(i,e),ZS(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?XS(i,e.targets,t):i})}var M0={type:"change"},zp={type:"start"},E0={type:"end"},ru=new Li,S0=new ln,QS=Math.cos(70*Ln.DEG2RAD),tn=new w,In=2*Math.PI,yt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bp=1e-6,au=class extends Ho{constructor(e,t=null){super(e,t),this.state=yt.NONE,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hr.ROTATE,MIDDLE:Hr.DOLLY,RIGHT:Hr.PAN},this.touches={ONE:Gr.ROTATE,TWO:Gr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new Mt,this._lastTargetPosition=new w,this._quat=new Mt().setFromUnitVectors(e.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fs,this._sphericalDelta=new fs,this._scale=1,this._panOffset=new w,this._rotateStart=new te,this._rotateEnd=new te,this._rotateDelta=new te,this._panStart=new te,this._panEnd=new te,this._panDelta=new te,this._dollyStart=new te,this._dollyEnd=new te,this._dollyDelta=new te,this._dollyDirection=new w,this._mouse=new te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=tE.bind(this),this._onPointerDown=eE.bind(this),this._onPointerUp=nE.bind(this),this._onContextMenu=cE.bind(this),this._onMouseWheel=aE.bind(this),this._onKeyDown=sE.bind(this),this._onTouchStart=oE.bind(this),this._onTouchMove=lE.bind(this),this._onMouseDown=iE.bind(this),this._onMouseMove=rE.bind(this),this._interceptControlDown=uE.bind(this),this._interceptControlUp=hE.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=yt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(M0),this.update(),this.state=yt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;tn.copy(t).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===yt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=In:n>Math.PI&&(n-=In),r<-Math.PI?r+=In:r>Math.PI&&(r-=In),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=s!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),t.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let o=tn.length();s=this._clampDistance(o*this._scale);let l=o-s;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){let o=new w(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;let c=new w(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),s=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(ru.origin.copy(this.object.position),ru.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ru.direction))<QS?this.object.lookAt(this.target):(S0.setFromNormalAndCoplanarPoint(this.object.up,this.target),ru.intersectPlane(S0,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Bp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bp||this._lastTargetPosition.distanceToSquared(this.target)>Bp?(this.dispatchEvent(M0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?In/60*this.autoRotateSpeed*e:In/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){tn.setFromMatrixColumn(t,0),tn.multiplyScalar(-e),this._panOffset.add(tn)}_panUp(e,t){this.screenSpacePanning===!0?tn.setFromMatrixColumn(t,1):(tn.setFromMatrixColumn(t,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(e),this._panOffset.add(tn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;tn.copy(r).sub(this.target);let a=tn.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/n.clientHeight,this.object.matrix),this._panUp(2*t*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,a=t-n.top,s=n.width,o=n.height;this._mouse.x=r/s*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(s,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new te,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function eE(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function tE(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function nE(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(E0),this.state=yt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function iE(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Hr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=yt.DOLLY;break;case Hr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=yt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=yt.ROTATE}break;case Hr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=yt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=yt.PAN}break;default:this.state=yt.NONE}this.state!==yt.NONE&&this.dispatchEvent(zp)}function rE(i){switch(this.state){case yt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case yt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case yt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function aE(i){this.enabled===!1||this.enableZoom===!1||this.state!==yt.NONE||(i.preventDefault(),this.dispatchEvent(zp),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(E0))}function sE(i){this.enabled!==!1&&this._handleKeyDown(i)}function oE(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Gr.ROTATE:if(this.enableRotate===!1){this.state=yt.NONE;break}this._handleTouchStartRotate(i),this.state=yt.TOUCH_ROTATE;break;case Gr.PAN:if(this.enablePan===!1){this.state=yt.NONE;break}this._handleTouchStartPan(i),this.state=yt.TOUCH_PAN;break;default:this.state=yt.NONE}break;case 2:switch(this.touches.TWO){case Gr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=yt.TOUCH_DOLLY_PAN;break;case Gr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=yt.TOUCH_DOLLY_ROTATE;break;default:this.state=yt.NONE}break;default:this.state=yt.NONE}this.state!==yt.NONE&&this.dispatchEvent(zp)}function lE(i){switch(this._trackPointer(i),this.state){case yt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case yt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case yt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case yt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=yt.NONE}}function cE(i){this.enabled!==!1&&i.preventDefault()}function uE(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function hE(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var dE=`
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
}`,w0=`
uniform float uGrosor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.xyz += normalize(normalMatrix * normal) * uGrosor;
  gl_Position = projectionMatrix * mv;
}`,A0=`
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
}`,gE={value:0},Zo={value:new w},Hp={value:0},kp=new Map,A2=new Fe("#fff3c4"),vE=new Fe("#c9c2ae"),bE={led:null};function _E(i){let e=new Fe("#"+i),t={};return e.getHSL(t,un),new Fe().setHSL(t.h,Math.min(1,t.s*.9+.08),t.l*.24,un)}var T0=!1;var xE={FFF4D6:.35,FFFAEE:.25,"2B2D33":.6,"4A4D55":.5,"1F2024":.5};function Ts(i){let e=i.userData||{},t=e.cv_tipo||"toon",n=e.cv_hex||"888888";if(kp.has(i.name))return kp.get(i.name);let r;if(t==="flama"||t==="luz")r=new Ht({vertexShader:fE,fragmentShader:mE,transparent:!0,depthWrite:!1,blending:gi,side:vn,uniforms:{uColor:{value:new Fe("#"+n)},uOpacidad:{value:e.cv_opacidad??(t==="flama"?.8:.9)},uTiempo:gE,uOndula:{value:t==="flama"?1:0}}});else if(t==="plano"||t==="led")r=new $t({color:"#"+n}),t==="led"&&(bE.led=r,r.color.copy(vE));else{let a=n==="2B2D33",s=n==="FFF4D6";r=new Ht({vertexShader:dE,fragmentShader:pE,uniforms:{uColor:{value:new Fe("#"+n)},uSol:Zo,uSombra:{value:new w(...t==="coral"?[.78,.78,.78]:s?[.7,.66,.74]:a?[.62,.64,.82]:[.5,.53,.72])},uLuz:{value:a?1.45:s?1:1.12},uMetal:{value:t==="metal"?1:0},uGris:{value:e.cv_gris||0},uOpacidad:{value:t==="vidrio"?.32:t==="liquido"?e.cv_opacidad??.55:1},uAtenuar:Hp,...T0?{uPapel:{value:t==="toon"?xE[n]??.2:0}}:{}},...T0?{defines:{GRANO:1}}:{},transparent:t==="vidrio"||t==="liquido",depthWrite:t!=="vidrio"&&t!=="liquido",side:vn})}return t==="liquido"&&(r.userData.renderOrder=-1),r.userData.tipo=t,r.userData.hex=n,kp.set(i.name,r),r}function Wi(i,e,t=null){let n=new mt(i.geometry,t||new Ht({vertexShader:w0,fragmentShader:A0,side:Zt,uniforms:{uGrosor:{value:e},uColor:{value:_E(i.material.userData.hex)}}}));return n.raycast=()=>{},t||(n.userData.cvContorno=!0),i.add(n),n}function ws(i="#a8323e"){return new Ht({vertexShader:w0,fragmentShader:A0,side:Zt,depthWrite:!1,uniforms:{uGrosor:{value:.0018},uColor:{value:new Fe(i)}}})}var yE=[new w(0,1,0),new w(1,.35,0).normalize(),new w(-.3,.4,1).normalize()],ME=["#vistas",".barra","#pasos","#b-sonido"],SE=[".acciones","#pista",".zona-conocer","#reto-reloj","#kit-reto-campo","#pasos"],R0=["#pasos"];function C0({camara:i,controles:e,lienzo:t,mallas:n,lejos:r,volver:a,activo:s=()=>!0,libre:o=()=>!0,margen:l=1.25,pegado:c=.028,marco:u=!1,cambio:h=()=>{}}){let f={a:0,b:0,ta:0,tb:0,t:-1e9,puesto:!1,aspecto:0};function d(){let k=t.getBoundingClientRect();if(!k.width||!k.height)return null;let X=Ve=>{let nt=document.querySelector(Ve);if(!nt||nt.hidden||nt.closest("[hidden]"))return null;let rt=nt.getBoundingClientRect(),Q=k.left+k.width*.3,Ee=k.right-k.width*.3;return rt.width&&rt.height&&rt.right>Q&&rt.left<Ee&&rt.bottom>k.top&&rt.top<k.bottom?rt:null},ce=k.top+k.height*.5,ve=Ve=>(Ve.top+Ve.bottom)/2,se=Ve=>{let nt=0,rt=k.height;for(let Q of ME){let Ee=R0.includes(Q);if(Ee&&!Ve)continue;let xe=X(Q);xe&&(Ee?ve(xe)<ce:xe.top-k.top<k.height*.5)&&(nt=Math.max(nt,xe.bottom-k.top+6))}for(let Q of SE){let Ee=R0.includes(Q);if(Ee&&!Ve)continue;let xe=X(Q);xe&&(Ee?ve(xe)>=ce:xe.bottom-k.top>k.height*.5)&&(rt=Math.min(rt,xe.top-k.top-6))}return{a:nt,b:rt}},ye=se(!0);return ye.b-ye.a<k.height*.3&&(ye=se(!1)),ye.b-ye.a<k.height*.3?{a:0,b:k.height}:ye}function p(){let k=t.clientWidth,X=t.clientHeight;if(!(!k||!X)){if(f.a<=.5&&Math.abs(f.b-X)<=.5)i.clearViewOffset(),i.aspect=k/X,f.puesto=!1;else{let ce=Math.max(1,f.b-f.a);i.aspect=k/ce,i.setViewOffset(k,ce,0,-f.a,k,X),f.puesto=!0}f.aspecto=i.aspect,i.updateProjectionMatrix(),h()}}function v(k){if(k-f.t>160){f.t=k;let se=d();se&&(f.b||(f.a=se.a,f.b=se.b),f.ta=se.a,f.tb=se.b)}let X=(se,ye)=>Math.abs(se-ye)<.5,ce=X(f.a,f.ta)?f.ta:f.a+(f.ta-f.a)*.22,ve=X(f.b,f.tb)?f.tb:f.b+(f.tb-f.b)*.22;(ce!==f.a||ve!==f.b||Math.abs(i.aspect-f.aspecto)>1e-6)&&(f.a=ce,f.b=ve,p())}function g(){f.a=0,f.b=0,f.t=-1e9,f.puesto&&(i.clearViewOffset(),f.puesto=!1)}let m=new mi,b=new w,_=new w,x=new xt,S={rescates:0,dobles:0,encuadres:0,agarres:0,selecciones:0},M=!1,y=0,T=0,P=-1e9,R=null;e.zoomToCursor=!0,t.addEventListener("pointerdown",k=>{e.enablePan=k.pointerType==="mouse"},{capture:!0});let H=new w(1e9,0,0);function N(){e.maxDistance=Math.max(e.minDistance*2,r()*l)}function B(k,X,ce){_.subVectors(X,k);let ve=_.length();return m.set(k,_.divideScalar(ve)),m.near=0,m.far=ve,m.intersectObjects(ce,!1).length}function j(k=n(),X=i.position){if(!k.length)return!1;for(let ce of yE)if(b.copy(X).addScaledVector(ce,4),B(b,X,k)<=B(X,b,k))return!1;return!0}function Y(k=n()){return k.length?(i.getWorldDirection(_),m.set(i.position,_),m.near=0,m.far=c,m.intersectObjects(k,!1).length>0):!1}function q(){let k=n(),X=new xt,ce=new w,ve=new mi,se={dentro:null,pegada:null};for(let ye of k){if(X.setFromObject(ye),X.isEmpty())continue;let Ve=X.max.x-X.min.x>.03&&X.max.z-X.min.z>.03;X.getCenter(ce),ve.set(ce.clone().setY(X.max.y+.05),new w(0,-1,0));let nt=ve.intersectObject(ye,!1)[0];ve.set(ce.clone().setY(X.min.y-.05),new w(0,1,0));let rt=ve.intersectObject(ye,!1)[0];if(nt){if(!se.pegada&&Ve&&(se.pegada={p:[nt.point.x+5e-4,nt.point.y+.012,nt.point.z],t:[nt.point.x,nt.point.y-.2,nt.point.z]}),!se.dentro&&rt&&nt.point.y-rt.point.y>.004){let Q=nt.point.clone().lerp(rt.point,.5);j(k,Q)&&(se.dentro={p:Q.toArray(),t:[Q.x+.1,Q.y-.08,Q.z+.08]})}if(se.dentro&&se.pegada)break}}return se}let U=(k,X)=>!!o({clientX:k,clientY:X}),V=()=>i.position.distanceTo(e.target);function oe(k){if(u&&v(k),R){we(k);return}if(k-P>2e3){P=k,x.makeEmpty();for(let ce of n())x.expandByObject(ce);x.isEmpty()||x.expandByScalar(x.getSize(b).length()*.1)}if(x.isEmpty()||e.target.clamp(x.min,x.max),M||!s()||k-y<220||(y=k,H.distanceToSquared(i.position)<1e-10&&!T))return;H.copy(i.position);let X=n();j(X)||Y(X)?++T>=2&&(T=0,S.rescates++,a()):T=0}e.addEventListener("start",()=>{M=!0,R=null}),e.addEventListener("end",()=>{M=!1,H.set(1e9,0,0)});let de=new Set,Te=null,J=null;t.addEventListener("pointerdown",k=>{de.add(k.pointerId),Te=de.size===1?{x:k.clientX,y:k.clientY,t:performance.now(),id:k.pointerId}:null,de.size>1&&(J=null)});let he=k=>{de.delete(k.pointerId),Te?.id===k.pointerId&&(Te=null)};t.addEventListener("pointercancel",he),t.addEventListener("pointerup",k=>{let X=Te;he(k);let ce=performance.now();if(!X||X.id!==k.pointerId||ce-X.t>300||Math.hypot(k.clientX-X.x,k.clientY-X.y)>10){J=null;return}let ve=k.pointerType==="mouse";if(J&&ce-J.t<380&&Math.hypot(k.clientX-J.x,k.clientY-J.y)<36){if(J=null,!ve&&Ce){E();return}if(!ve&&Le(k.clientX,k.clientY)){D(k.clientX,k.clientY);return}let se=ve?ae(k.clientX,k.clientY):null;(se||o(k))&&setTimeout(()=>{s()!==!1&&(se?Ie(se):(S.dobles++,a()))},0);return}J={x:k.clientX,y:k.clientY,t:ce}});let me=20,ge=ws("#2f7fd0"),Ae=()=>document.getElementById("b-conocer")?.getAttribute("aria-pressed")==="true",be=(k,X)=>document.elementFromPoint(k,X)===t,Le=(k,X)=>!Ae()&&!U(k,X),pe=null,Ce=null,ne=new Set;function fe(k,X){for(let ce=5;ce<=me;ce+=5)for(let ve=0;ve<12;ve++){let se=k+ce*Math.cos(ve*Math.PI/6),ye=X+ce*Math.sin(ve*Math.PI/6);if(be(se,ye)&&Le(se,ye))return[se,ye]}return null}function I(k,X,ce,ve,se=X.timeStamp){let ye=new PointerEvent(k,{pointerId:X.pointerId,pointerType:X.pointerType,isPrimary:X.isPrimary,clientX:ce,clientY:ve,button:X.button,buttons:k==="pointerup"||k==="pointercancel"?0:1,pressure:X.pressure,width:X.width,height:X.height,bubbles:!0,cancelable:!0,composed:!0});Object.defineProperty(ye,"timeStamp",{value:se}),t.dispatchEvent(ye)}let Z=k=>{k.stopImmediatePropagation(),k.cancelable&&k.preventDefault()},A=k=>k.isTrusted&&k.pointerType!=="mouse";function E(){if(Ce){for(let k of Ce.hulls)k.removeFromParent();Ce=null,h()}}function D(k,X){let ce=t.getBoundingClientRect();m.near=0,m.far=1/0,m.setFromCamera(new te((k-ce.left)/ce.width*2-1,-(X-ce.top)/ce.height*2+1),i);let ve=m.intersectObjects(n(),!1)[0];if(!ve)return;E();let se=O(ve.object);Ce={o:se,malla:ve.object,local:ve.object.worldToLocal(ve.point.clone()),hulls:[]},se.traverse(ye=>{ye.isMesh&&ye.visible&&ye.material?.visible!==!1&&ye.raycast===mt.prototype.raycast&&Ce.hulls.push(Wi(ye,.0018,ge))});for(let ye of Ce.hulls)ye.renderOrder=3;S.selecciones++,h()}function W(){let k=Ce.malla.localToWorld(Ce.local.clone()).project(i),X=t.getBoundingClientRect();return k.z>1?null:[X.left+(k.x+1)/2*X.width,X.top+(1-k.y)/2*X.height]}addEventListener("pointerdown",k=>{if(!A(k)||(ne.add(k.pointerId),k.target!==t))return;if(ne.size>1){if(pe&&!pe.espera&&!pe.movio&&I("pointercancel",pe.ev0,pe.ev0.clientX+pe.dx,pe.ev0.clientY+pe.dy),pe&&(pe.espera||!pe.movio)){let se=pe;pe=null,I("pointerdown",se.ev0,se.ev0.clientX,se.ev0.clientY)}return}let X=k.clientX,ce=k.clientY;if(Le(X,ce))return;let ve=fe(X,ce);if(ve){Z(k),S.agarres++,pe={ev0:k,dx:ve[0]-X,dy:ve[1]-ce,espera:!1},I("pointerdown",k,ve[0],ve[1]);return}Ce&&(Z(k),pe={ev0:k,dx:0,dy:0,espera:!0})},!0),addEventListener("pointermove",k=>{if(!(!pe||!A(k)||k.pointerId!==pe.ev0.pointerId)){if(Z(k),!pe.movio&&Math.hypot(k.clientX-pe.ev0.clientX,k.clientY-pe.ev0.clientY)>6&&(pe.movio=!0),pe.espera){if(Math.hypot(k.clientX-pe.ev0.clientX,k.clientY-pe.ev0.clientY)<=6)return;let X=Ce&&W();if(!X){pe=null;return}pe.espera=!1,pe.dx=X[0]-pe.ev0.clientX,pe.dy=X[1]-pe.ev0.clientY,S.agarres++,I("pointerdown",pe.ev0,X[0],X[1],k.timeStamp)}I("pointermove",k,k.clientX+pe.dx,k.clientY+pe.dy)}},!0);let z=k=>{if(!A(k)||(ne.delete(k.pointerId),!pe||k.pointerId!==pe.ev0.pointerId))return;Z(k);let X=pe;if(pe=null,X.espera){k.type==="pointerup"&&E();return}I(k.type,k,k.clientX+X.dx,k.clientY+X.dy)};addEventListener("pointerup",z,!0),addEventListener("pointercancel",z,!0);let K=new xt,ie=k=>K.setFromObject(k).isEmpty()?0:K.getSize(b).length();function O(k){K.makeEmpty();for(let ve of n())K.expandByObject(ve);let X=K.isEmpty()?0:K.getSize(b).length(),ce=k;for(;ce.parent&&!ce.parent.isScene;)ce=ce.parent;if(X&&ie(ce)>X*.6)for(ce=k;ce.parent&&!ce.parent.isScene&&ie(ce.parent)<X*.3;)ce=ce.parent;return ce}function ae(k,X){let ce=t.getBoundingClientRect();m.near=0,m.far=1/0,m.setFromCamera(new te((k-ce.left)/ce.width*2-1,-(X-ce.top)/ce.height*2+1),i);let ve=m.intersectObjects(n(),!1)[0];return ve?O(ve.object):null}function we(k){let X=R;X.inicio==null&&(X.inicio=k);let ce=X.dur?Math.min(1,(k-X.inicio)/X.dur):1,ve=1-Math.pow(1-ce,3);i.position.lerpVectors(X.p0,X.p,ve),e.target.lerpVectors(X.t0,X.t,ve),i.lookAt(e.target),ce>=1&&(R=null,Gp(e)),h()}function Ie(k){let X=ze({objetos:[k],margen:.8});if(!X)return;let ce=Math.max(X.d,e.minDistance*1.02),ve=i.position.clone().sub(e.target).normalize();S.encuadres++,ue({p:X.t.clone().addScaledVector(ve,ce),t:X.t})}function ue(k,X=450){e.dispatchEvent({type:"start"}),e.dispatchEvent({type:"end"}),R={p0:i.position.clone(),t0:e.target.clone(),p:k.p.clone(),t:k.t.clone(),inicio:null,dur:X},h()}function Ke(k){let X=t.getBoundingClientRect(),ce=1/0,ve=1/0,se=-1/0,ye=-1/0;i.updateMatrixWorld();for(let Ve of Me([k])){Se.copy(Ve).project(i);let nt=X.left+(Se.x+1)/2*X.width,rt=X.top+(1-Se.y)/2*X.height;ce=Math.min(ce,nt),se=Math.max(se,nt),ve=Math.min(ve,rt),ye=Math.max(ye,rt)}return[ce,ve,se,ye]}let _e=new kt,Se=new w,ut=new xt;function tt(k=[]){let X=t.getBoundingClientRect(),ce=d()||{a:0,b:X.height};for(let ve of k)for(let se of document.querySelectorAll(ve)){if(se.hidden||se.closest("[hidden]"))continue;let ye=se.getBoundingClientRect();!ye.width||!ye.height||ye.bottom<=X.top||ye.top>=X.bottom||((ye.top+ye.bottom)/2<X.top+X.height/2?ce.a=Math.max(ce.a,ye.bottom-X.top+6):ce.b=Math.min(ce.b,ye.top-X.top-6))}return ce.b-ce.a<X.height*.3?{a:0,b:X.height}:ce}let Me=k=>{let X=[];for(let ce of k)if(ce&&(ut.setFromObject(ce),!ut.isEmpty()))for(let ve=0;ve<8;ve++)X.push(new w(ve&1?ut.max.x:ut.min.x,ve&2?ut.max.y:ut.min.y,ve&4?ut.max.z:ut.min.z));return X};function ze({objetos:k=n(),dir:X=null,margen:ce=.92,evitar:ve=[]}={}){let se=Me(k);if(!se.length)return null;let ye=new xt().setFromPoints(se),Ve=ye.getCenter(new w),nt=X?new w(...X).normalize():i.position.clone().sub(e.target).normalize(),rt=t.clientWidth,Q=t.clientHeight,Ee=tt(ve),xe=Math.max(1,Ee.b-Ee.a);_e.fov=i.fov,_e.aspect=rt/xe,_e.near=.005,_e.far=50,_e.updateProjectionMatrix();let F=Dt=>{let Nt=qn=>(_e.position.copy(Dt).addScaledVector(nt,qn),_e.lookAt(Dt),_e.updateMatrixWorld(),se.every(si=>(Se.copy(si).project(_e),Se.z<1&&Math.abs(Se.x)<=ce&&Math.abs(Se.y)<=ce))),Qi=.02,ai=20;for(let qn=0;qn<36;qn++){let si=(Qi+ai)/2;Nt(si)?ai=si:Qi=si}return Nt(ai),ai},$e=Ve.clone(),je=F($e);for(let Dt=0;Dt<4;Dt++){let Nt=1/0,Qi=-1/0,ai=1/0,qn=-1/0;for(let Tl of se)Se.copy(Tl).project(_e),Nt=Math.min(Nt,Se.x),Qi=Math.max(Qi,Se.x),ai=Math.min(ai,Se.y),qn=Math.max(qn,Se.y);let si=(Nt+Qi)/2,Ws=(ai+qn)/2;if(Math.abs(si)<.01&&Math.abs(Ws)<.01)break;let Ti=2*Math.tan(Ln.degToRad(_e.fov)/2)*je,qs=new w().setFromMatrixColumn(_e.matrixWorld,0),El=new w().setFromMatrixColumn(_e.matrixWorld,1);$e.addScaledVector(qs,si*Ti*_e.aspect/2).addScaledVector(El,Ws*Ti/2),je=F($e)}let et=u?d()||{a:0,b:Q}:{a:0,b:Q},qt=Math.max(1,et.b-et.a);if(Math.abs(Ee.a-et.a)>.5||Math.abs(Ee.b-et.b)>.5){je=je*qt/xe;let Dt=new w().setFromMatrixColumn(_e.matrixWorld,1),Nt=2*Math.tan(Ln.degToRad(i.fov)/2)*je;$e.addScaledVector(Dt,((Ee.a+Ee.b)/2-(et.a+et.b)/2)/qt*Nt)}return je*1.02>e.maxDistance&&(e.maxDistance=je*1.05),{p:$e.clone().addScaledVector(nt,je),t:$e,d:je}}function Je({objetos:k=n(),evitar:X=[],holgura:ce=2}={}){let ve=t.getBoundingClientRect(),se=tt(X),ye=[];i.updateMatrixWorld();for(let Ve of k)if(Ve)for(let nt of Me([Ve])){Se.copy(nt).project(i);let rt=(Se.x+1)/2*ve.width,Q=(1-Se.y)/2*ve.height;if(Se.z>1||rt<-ce||rt>ve.width+ce||Q<se.a-ce||Q>se.b+ce){ye.push(Ve.name||"(sin nombre)");break}}return ye}return N(),Object.assign(S,{limites:N,revisar:oe,sinMarco:g,dentro:j,pegada:Y,posesDePrueba:q,libreEn:U,distancia:V,marco:()=>({a:f.a,b:f.b}),medirMarco:d,verTodo:ze,cortadas:Je,mallas:n,objetoDe:O,objetoEn:ae,pantallaDe:Ke,ir:ue,viajando:()=>!!R,seleccion:()=>Ce?.o.name??null,soltarSeleccion:E})}function Gp(i){let e=i.object,t=e.position.clone(),n=i.target.clone(),r=i.enableDamping;i.enableDamping=!1,i.update(),e.position.copy(t),i.target.copy(n),i.update(),e.lookAt(n),i.enableDamping=r}var P2=new kt;function P0({contenedor:i,camara:e,lienzo:t}){let n=document.createElement("div");n.className="kit-senal",n.hidden=!0,n.setAttribute("aria-hidden","true"),n.innerHTML='<svg viewBox="0 0 40 48"><path d="M20 4v30M8 24l12 14 12-14"/></svg>',i.appendChild(n);let r=new w,a=[],s=[],o=null,l=null,c=0;function u(v){l=null,cancelAnimationFrame(c),delete n.dataset.viaja,o=v&&v.length?v:null,o||(n.hidden=!0)}function h(v){let g=typeof v=="function"?v():v;if(!g)return null;if(g.getBoundingClientRect){if(g.hidden||g.closest?.("[hidden]"))return null;let m=g.getBoundingClientRect();return m.width||m.height?{x:m.left+m.width/2,y:m.top}:null}return Number.isFinite(g.x)&&Number.isFinite(g.y)?g:null}function f(v,{hacia:g=null,ciclo:m=1700}={}){if(o=null,cancelAnimationFrame(c),l=v?{que:v,hacia:g,ciclo:m,t0:performance.now()}:null,!l){n.hidden=!0,delete n.dataset.viaja;return}n.dataset.viaja=g?"1":"0";let b=()=>{l&&(d(),c=requestAnimationFrame(b))};b()}function d(v=performance.now()){let g=h(l.que),m=l.hacia?h(l.hacia):null;if(!g){n.hidden=!0;return}let b=g.x,_=g.y-6;if(m){let M=(v-l.t0)%l.ciclo/l.ciclo,y=Math.min(1,Math.max(0,(M-.15)/.6)),T=y*y*(3-2*y);b=g.x+(m.x-g.x)*T,_=g.y-6+(m.y-g.y)*T}let x=(n.parentElement||i).getBoundingClientRect(),S=22;b=Math.min(x.right-S,Math.max(x.left+S,b)),_=Math.min(x.bottom-4,Math.max(x.top+50,_)),n.hidden=!1,n.style.left=`${b-x.left}px`,n.style.top=`${_-x.top}px`,n.style.setProperty("--giro","0deg")}function p(){if(l){d();return}if(!o||!e||!t){n.hidden=!0;return}a.length=0;for(let R of o)R.traverse(H=>{var j;let N=H.geometry;if(!N?.attributes?.position)return;N.boundingBox||N.computeBoundingBox();let B=N.boundingBox;if(!B.isEmpty()){H.updateWorldMatrix(!0,!1);for(let Y=0;Y<8;Y++){let q=s[j=a.length]||(s[j]=new w);a.push(q.set(Y&1?B.max.x:B.min.x,Y&2?B.max.y:B.min.y,Y&4?B.max.z:B.min.z).applyMatrix4(H.matrixWorld))}}});if(!a.length){n.hidden=!0;return}let v=t.getBoundingClientRect(),g=(n.parentElement||i).getBoundingClientRect();if(!v.width||!v.height){n.hidden=!0;return}let m=1/0,b=-1/0,_=1/0,x=-1/0,S=0;for(let R of a){if(r.copy(R).project(e),r.z>1){S++;continue}let H=(r.x+1)/2*v.width,N=(1-r.y)/2*v.height;m=Math.min(m,H),b=Math.max(b,H),_=Math.min(_,N),x=Math.max(x,N)}if(S===a.length){n.hidden=!0;return}let M=(m+b)/2,y=Math.max(_-10,(_+x)/2-24),T=0,P=30;if(M<P||M>v.width-P||y<P+26||y>v.height-P){let R=v.width/2,H=v.height/2,N=Math.min(v.width-P,Math.max(P,M)),B=Math.min(v.height-P,Math.max(P+26,y));(N!==M||B!==y+0)&&(T=Math.atan2(y-H,M-R)*180/Math.PI-90),M=N,y=B}n.hidden=!1,n.style.left=`${v.left-g.left+M}px`,n.style.top=`${v.top-g.top+y}px`,n.style.setProperty("--giro",`${T}deg`)}return{apuntar:u,apuntar2D:f,colocar:p,el:n,en2D:()=>!!l}}var EE={girar:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><ellipse class="tenue" cx="120" cy="52" rx="62" ry="20"/><rect class="tenue" x="104" y="20" width="32" height="44" rx="6"/><path d="M52 40c-10 8-10 20 2 28M48 62l6 7 8-5"/><path d="M188 40c10 8 10 20-2 28M192 62l-6 7-8-5"/></svg>',mover:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><circle class="tenue" cx="120" cy="48" r="30"/><path class="tenue" d="M120 18v12M120 66v12M90 48h12M138 48h12"/><path d="M160 20a44 44 0 0 1 0 56M166 68l-7 9-9-6"/><path d="M118 52v-16a5 5 0 0 1 10 0v14l10 3c4 1 6 4 5 8l-3 13h-20l-9-14c-2-4 3-8 7-5z"/></svg>',guia:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><rect class="tenue" x="40" y="14" width="160" height="44" rx="10"/><path class="tenue" d="M56 30h90M56 42h60"/><path d="M120 62v14M112 70l8 9 8-9"/><circle cx="120" cy="88" r="4"/></svg>'};function L0({clave:i,tarjetas:e,pieza:t="una perilla",alCerrar:n}={}){let r=new URLSearchParams(location.search);if(!(r.get("bienvenida")==="1")){if(r.has("captura")||r.get("bienvenida")==="0")return n?.(!1),null;try{if(localStorage.getItem(i))return n?.(!1),null}catch{}}let s=e||[{dibujo:"girar",titulo:"Gíralo y acércate",texto:"Arrastra con un dedo para darle la vuelta. Con dos dedos lo acercas o lo alejas. Si te pierdes, toca dos veces o «Ver todo»."},{dibujo:"mover",titulo:"Se mueve con tu mano",texto:`Pon el dedo sobre ${t} y arrástralo: se mueve como en el de verdad.`},{dibujo:"guia",titulo:"¿Primera vez? Toca «Guíame»",texto:"Te dice qué pieza tocar, paso a paso, y una flecha te la señala."}],o=document.createElement("section");o.className="kit-bienvenida",o.id="bienvenida",o.setAttribute("role","dialog"),o.setAttribute("aria-modal","true"),o.setAttribute("aria-labelledby","bienvenida-titulo"),o.innerHTML=`<div class="kit-bienvenida-panel"><div id="bienvenida-dibujo"></div><p class="kit-bienvenida-num" id="bienvenida-num"></p>
    <h2 id="bienvenida-titulo"></h2><p class="kit-bienvenida-texto" id="bienvenida-texto"></p>
    <div class="kit-bienvenida-botones"><button type="button" class="boton" id="bienvenida-saltar">Saltar</button>
    <button type="button" class="boton principal" id="bienvenida-sig">Siguiente</button></div></div>`,document.body.appendChild(o);let l=f=>o.querySelector("#"+f),c=0,u=()=>{let f=s[c];l("bienvenida-dibujo").innerHTML=EE[f.dibujo]||"",l("bienvenida-num").textContent=`${c+1} de ${s.length}`,l("bienvenida-titulo").textContent=f.titulo,l("bienvenida-texto").textContent=f.texto,l("bienvenida-sig").textContent=c===s.length-1?"Empezar":"Siguiente",l("bienvenida-saltar").hidden=c===s.length-1},h=f=>{o.remove();try{localStorage.setItem(i,"1")}catch{}n?.(f)};return l("bienvenida-sig").addEventListener("click",()=>{c===s.length-1?h(!0):(c++,u())}),l("bienvenida-saltar").addEventListener("click",()=>h(!1)),o.addEventListener("keydown",f=>{f.key==="Escape"&&h(!1)}),u(),l("bienvenida-sig").focus(),{cerrar:h,el:o}}var Vp=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(i),a,s=WebAssembly.instantiate(r,{}).then(function(m){a=m.instance,a.exports.__wasm_call_ctors()});function o(m){for(var b=new Uint8Array(m.length),_=0;_<m.length;++_){var x=m.charCodeAt(_);b[_]=x>96?x-97:x>64?x-39:x+4}for(var S=0,_=0;_<m.length;++_)b[S++]=b[_]<60?n[b[_]]:(b[_]-60)*64+b[++_];return b.buffer.slice(0,S)}function l(m,b,_,x,S,M,y){var T=m.exports.sbrk,P=x+3&-4,R=T(P*S),H=T(M.length),N=new Uint8Array(m.exports.memory.buffer);N.set(M,H);var B=b(R,x,S,H,M.length);if(B==0&&y&&y(R,P,S),_.set(N.subarray(R,R+x*S)),T(R-T(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(m){var b={object:new Worker(m),pending:0,requests:{}};return b.object.onmessage=function(_){var x=_.data;b.pending-=x.count,b.requests[x.id][x.action](x.value),delete b.requests[x.id]},b}function p(m){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),_=new Blob([b],{type:"text/javascript"}),x=URL.createObjectURL(_),S=h.length;S<m;++S)h[S]=d(x);for(var S=m;S<h.length;++S)h[S].object.postMessage({});h.length=m,URL.revokeObjectURL(x)}function v(m,b,_,x,S){for(var M=h[0],y=1;y<h.length;++y)h[y].pending<M.pending&&(M=h[y]);return new Promise(function(T,P){var R=new Uint8Array(_),H=++f;M.pending+=m,M.requests[H]={resolve:T,reject:P},M.object.postMessage({id:H,count:m,size:b,source:R,mode:x,filter:S},[R.buffer])})}function g(m){var b=m.data;self.ready.then(function(_){if(!b.id)return self.close();try{var x=new Uint8Array(b.count*b.size);l(_,_.exports[b.mode],x,b.count,b.size,b.source,_.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:x},[x.buffer])}catch(S){self.postMessage({id:b.id,count:b.count,action:"reject",value:S})}})}return{ready:s,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,b,_,x,S){l(a,a.exports.meshopt_decodeVertexBuffer,m,b,_,x,a.exports[c[S]])},decodeIndexBuffer:function(m,b,_,x){l(a,a.exports.meshopt_decodeIndexBuffer,m,b,_,x)},decodeIndexSequence:function(m,b,_,x){l(a,a.exports.meshopt_decodeIndexSequence,m,b,_,x)},decodeGltfBuffer:function(m,b,_,x,S,M){l(a,a.exports[u[S]],m,b,_,x,a.exports[c[M]])},decodeGltfBufferAsync:function(m,b,_,x,S){return h.length>0?v(m,b,_,u[x],c[S]):s.then(function(){var M=new Uint8Array(m*b);return l(a,a.exports[u[x]],M,m,b,_,a.exports[c[S]]),M})}}})();var Ue=null,Zn=null,tl=null,Jp=null,Qo=null,Tn=!1,TE=!1,F0="codice-volumen",Ea=(()=>{try{let i=parseFloat(localStorage.getItem(F0));return i>=0&&i<=1?i:.6}catch{return .6}})();var U0=i=>i*i*1.1;function wE(i){Ea=Math.min(1,Math.max(0,i));try{localStorage.setItem(F0,String(Ea))}catch{}tl&&tl.gain.setTargetAtTime(U0(Ea),Ue.currentTime,.03);let e=document.getElementById("volumen");e&&+e.value!==Math.round(Ea*100)&&(e.value=Math.round(Ea*100))}var B0=()=>Tn;function z0(){if(!Ue){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;Ue=new i,Zn=Ue.createGain(),Zn.gain.value=0;let e=Ue.createBiquadFilter(),t=Ue.createBiquadFilter(),n=Ue.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,tl=Ue.createGain(),tl.gain.value=U0(Ea),Zn.connect(e).connect(t).connect(n).connect(tl).connect(Ue.destination);let r=Ue.sampleRate,a=Ue.createBuffer(1,r,r),s=a.getChannelData(0);for(let o=0;o<r;o++)s[o]=Math.random()*2-1;Jp=a}Tn=!Tn,Tn&&(Ue.resume?.(),FE()),Zn.gain.setTargetAtTime(Tn?1:0,Ue.currentTime,.015),kE();for(let i of Object.keys($p))j0(i);return Tn}var k0=new URL("./sonidos/",new URL("../../kit/sonido.js",import.meta.url).href),AE=["perilla","interruptor","clic","vidrio","agua","flama","hervor"],Rs={},$p={},il={},RE=.2;function CE(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,RE/n):1}var H0={},el={};function PE(i){let e=i.getChannelData(0),t=i.sampleRate,n=Math.max(1,Math.round(t*.005)),r=Math.floor(e.length/n),a=new Float32Array(r),s=0;for(let f=0;f<r;f++){let d=0;for(let p=f*n;p<(f+1)*n;p++)d+=e[p]*e[p];a[f]=Math.sqrt(d/n),s=Math.max(s,a[f])}let o=s*.02,l=18,c=[],u=-1,h=0;for(let f=0;f<=r;f++)if(f<r&&a[f]>o)u<0&&(u=f),h=0;else if(u>=0&&(++h>=l||f===r)){let p=f-h+1;(p-u)*.005>=.012&&c.push([Math.max(0,u-1)*.005,(p-u+3)*.005]),u=-1,h=0}return c.length>1?c:null}function LE(i){let e=H0[i];if(!e)return null;let t=Math.floor(Math.random()*(e.length-1));return t>=(el[i]??-1)&&el[i]!==void 0&&t++,el[i]=t%e.length,e[el[i]]}var IE=new URL("../",new URL("../../kit/sonido.js",import.meta.url).href),DE="codice-sonidos-elegidos",G0={},NE=i=>i.includes("/")?new URL(i+".mp3",IE):new URL(i+".mp3",k0),ou=i=>G0[i]||al[i]?.archivo;function OE(){let i={};try{i=JSON.parse(localStorage.getItem(DE)||"{}")||{}}catch{}return fetch(new URL("elecciones.json",k0)).then(e=>e.ok?e.json():{}).catch(()=>({})).then(e=>{G0={...e.elecciones||{},...i}})}var qp=!1,V0=null;function Xp(i){return!i||Rs[i]||jp[i]?jp[i]:jp[i]=fetch(NE(i)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>Ue.decodeAudioData(e,t,n))).then(e=>{Rs[i]=e,il[i]=CE(e);let t=PE(e);t&&(H0[i]=t),(window.__sonidosReales||(window.__sonidosReales=[])).push(i);for(let n of Object.keys($p))j0(n)}).catch(()=>{})}var jp={};function FE(){if(!(qp||!Ue)){qp=!0;for(let i of AE)Xp(i);(V0=OE()).then(()=>{for(let i of Object.keys(al))Xp(ou(i))})}}var al={};function lu(i,e){for(let[t,n]of Object.entries(e))al[`${i}/${t}`]={gan:.7,cada:70,varia:.06,...n},qp&&Ue&&(V0||Promise.resolve()).then(()=>Xp(ou(`${i}/${t}`)))}var I0=1;function Dn(i,e=1){let t=al[i];if(!t)return;if(t.continuo){Zp(i,e);return}if(!En(i,t.cada))return;hn(i);let n=Math.min(1,Math.max(0,e)),r=1-t.varia/2+Math.random()*t.varia;t.varia&&Math.abs(r-I0)<t.varia*.15&&(r+=(r<1?1:-1)*t.varia*.3),I0=r,!qi(ou(i),{gan:t.gan*(.45+.55*n)*(t.varia?.88+Math.random()*.24:1),tono:r,toma:!0})&&t.respaldo&&rl[t.respaldo]&&(Yp[t.respaldo]=-1e9,rl[t.respaldo](n))}var nl={},Wp={},su=0;function UE(i){if(Wp[i])return Wp[i];let e=Rs[i];if(!e||e.duration<.6)return null;let t=e.sampleRate,n=e.getChannelData(0),r=Math.round(t*.06),a=n.length-2*r,s=Math.min(Math.round(t*.25),a>>2),o=a-s,l=Ue.createBuffer(1,o,t),c=l.getChannelData(0);for(let u=0;u<o;u++)c[u]=n[r+u];for(let u=0;u<s;u++){let h=u/s;c[u]=n[r+u]*Math.sin(h*Math.PI/2)+n[r+o+u]*Math.cos(h*Math.PI/2)}return Wp[i]=l}function Zp(i,e=.5){let t=al[i];if(!t||!Tn||!Ue||Ue.state==="closed")return;let n=Math.min(1,Math.max(0,e)),r=Ue.currentTime,a=nl[i];if(!a){let s=ou(i),o=UE(s),l=Ue.createBufferSource(),c=Ue.createGain();if(l.loop=!0,o)l.buffer=o,l.connect(c),a={f:l,g:c,real:!0,k:il[s]||1};else{let u=Ue.createBiquadFilter();l.buffer=Jp,u.type="bandpass",u.frequency.value=t.tono||900,u.Q.value=1.1,l.connect(u).connect(c),a={f:l,g:c,real:!1,k:.35}}c.gain.setValueAtTime(1e-4,r),c.connect(Zn),l.start(r,Math.random()*(a.real?l.buffer.duration*.9:.5)),nl[i]=a,hn("roce:"+i)}a.t=performance.now(),a.v=n,a.g.gain.setTargetAtTime(t.gan*a.k*(.12+.88*Math.pow(n,.7)),r,.04),a.f.playbackRate.setTargetAtTime(.78+.5*n,r,.06),su||(su=setInterval(BE,50))}function BE(){let i=performance.now();for(let[e,t]of Object.entries(nl)){let n=i-t.t;if(n>110&&!t.baja?(t.baja=!0,t.g.gain.setTargetAtTime(1e-4,Ue.currentTime,.05)):n<=110&&(t.baja=!1),n>600||!Tn){try{t.f.stop()}catch{}t.g.disconnect(),delete nl[e]}}Object.keys(nl).length||(clearInterval(su),su=0)}var D0={};function cu(i,e,t){let n=performance.now(),r=Math.min(.12,Math.max(.008,(n-(D0[i]??n-16))/1e3));D0[i]=n,e&&Zp(i,Math.abs(e)/r/t)}function qi(i,{gan:e=1,tono:t=1,desde:n=0,dur:r=0,cuando:a=0,toma:s=!1}={}){let o=Rs[i];if(!o)return!1;if(qr>=W0)return!0;e*=il[i]||1;let l=Ue.currentTime+a,c=Ue.createBufferSource(),u=Ue.createGain();c.buffer=o,c.playbackRate.value=t,qr++,c.onended=()=>{qr--};let h=s?LE(i):null;if(h){let f=h[1]/t;return u.gain.setValueAtTime(e,l),u.gain.setValueAtTime(e,l+Math.max(0,f-.012)),u.gain.linearRampToValueAtTime(1e-4,l+f),c.connect(u).connect(Zn),c.start(l,h[0],h[1]+.01),(window.__tomas||(window.__tomas=[])).push(`${i}#${el[i]}`),!0}return r?(u.gain.setValueAtTime(1e-4,l),u.gain.linearRampToValueAtTime(e,l+.04),u.gain.setValueAtTime(e,l+r-.08),u.gain.linearRampToValueAtTime(1e-4,l+r)):u.gain.value=e,c.connect(u).connect(Zn),r?c.start(l,n,r+.02):c.start(l,n),!0}function j0(i){let e=$p[i];if(!e||!Ue)return;let t=Tn&&e.on&&Rs[i];if(t&&!e.nodo){let n=Ue.createBufferSource(),r=Ue.createGain(),a=Rs[i];n.buffer=a,n.loop=!0,n.loopStart=.15,n.loopEnd=Math.max(.3,a.duration-.15),r.gain.setValueAtTime(1e-4,Ue.currentTime),r.gain.setTargetAtTime(e.vol*.6*(il[i]||1),Ue.currentTime,.12),n.connect(r).connect(Zn),n.start(0,.15),e.nodo={f:n,g:r},hn("bucle:"+i)}else if(t&&e.nodo)e.nodo.g.gain.setTargetAtTime(e.vol*.6*(il[i]||1),Ue.currentTime,.12);else if(!t&&e.nodo){let{f:n,g:r}=e.nodo;e.nodo=null,r.gain.setTargetAtTime(1e-4,Ue.currentTime,.08),n.stop(Ue.currentTime+.5)}}function hn(i){(window.__sonidos||(window.__sonidos=[])).push(i)}var W0=8,Yp={},qr=0;function zE(i,e){let t=performance.now();return t-(Yp[i]??-1e9)<e?!1:(Yp[i]=t,!0)}function xn(i,{f:e=2e3,q:t=3,dur:n=.03,gan:r=.4,tipo:a="bandpass"}={}){let s=Ue.createBufferSource(),o=Ue.createBiquadFilter(),l=Ue.createGain();s.buffer=Jp,o.type=a,o.frequency.value=e,o.Q.value=t,l.gain.setValueAtTime(r,i),l.gain.exponentialRampToValueAtTime(1e-4,i+n),s.connect(o).connect(l).connect(Zn),qr++,s.onended=()=>{qr--},s.start(i,Math.random()*.5,n+.02)}function Ma(i,{f:e=800,dur:t=.06,gan:n=.2,forma:r="sine"}={}){let a=Ue.createOscillator(),s=Ue.createGain();a.type=r,a.frequency.value=e,s.gain.setValueAtTime(n,i),s.gain.exponentialRampToValueAtTime(1e-4,i+t),a.connect(s).connect(Zn),qr++,a.onended=()=>{qr--},a.start(i),a.stop(i+t+.02)}var En=(i,e=90)=>Tn&&Ue&&Ue.state!=="closed"&&qr<W0&&zE(i,e),rl={revolver(){if(!En("revolver",150)||(hn("revolver"),qi("clic",{gan:.8,tono:.8})))return;let i=Ue.currentTime;xn(i,{f:2600,q:5,dur:.025,gan:.55}),Ma(i,{f:950,dur:.045,gan:.18,forma:"triangle"}),xn(i+.035,{f:3400,q:6,dur:.015,gan:.2})},trinquete(i=.5){if(!En("trinquete",45)||(hn("trinquete"),qi("perilla",{gan:.2+.25*Math.min(1,i),tono:.92+Math.random()*.16})))return;let e=Ue.currentTime;xn(e,{f:3200+Math.random()*600,q:7,dur:.012,gan:.06+.14*Math.min(1,i)})},interruptor(){if(!En("interruptor",90)||(hn("interruptor"),qi("interruptor",{gan:.8})))return;let i=Ue.currentTime;xn(i,{f:1800,q:2,dur:.02,gan:.5}),Ma(i,{f:180,dur:.05,gan:.25}),xn(i+.012,{f:4200,q:4,dur:.012,gan:.2})},pinza(){if(!En("pinza",120)||(hn("pinza"),qi("clic",{gan:.6,tono:1.15})))return;let i=Ue.currentTime;xn(i,{f:3e3,q:4,dur:.02,gan:.5}),Ma(i,{f:1250,dur:.07,gan:.12,forma:"triangle"}),xn(i+.02,{f:5200,q:5,dur:.01,gan:.15})},vidrio(){if(!En("vidrio",200)||(hn("vidrio"),qi("vidrio",{gan:.6})))return;let i=Ue.currentTime;xn(i,{f:3200,q:3,dur:.02,gan:.15,tipo:"bandpass"});for(let[e,t,n]of[[2390,.06,.35],[3710,.035,.25]])Ma(i+.003,{f:e,dur:n,gan:t});xn(i+.06,{f:3e3,q:6,dur:.012,gan:.05})},crujido(){if(!En("crujido",500))return;hn("crujido");let i=Ue.currentTime;for(let e=0;e<14;e++){let t=.02*e+Math.random()*.025;xn(i+t,{f:1600+Math.random()*1800,q:1.5,dur:.01+Math.random()*.02,gan:.1+Math.random()*.15,tipo:"bandpass"})}Ma(i,{f:2400,dur:.18,gan:.03})},pesa(){if(!En("pesa",90)||(hn("pesa"),qi("clic",{gan:.7,tono:.95+Math.random()*.1})))return;let i=Ue.currentTime;xn(i,{f:1500,q:4,dur:.018,gan:.45}),Ma(i,{f:620,dur:.05,gan:.14,forma:"triangle"})},tope(i=.6){if(!En("tope",120))return;hn("tope");let e=Ue.currentTime;xn(e,{f:700,q:1.2,dur:.04,gan:.25+.35*Math.min(1,i),tipo:"lowpass"}),Ma(e,{f:140,dur:.07,gan:.2*Math.min(1,i)})},gota(i=.5){if(!En("gota",70))return;hn("gota");let e=Ue.currentTime,t=Ue.createOscillator(),n=Ue.createGain(),r=900+900*i;t.type="sine",t.frequency.setValueAtTime(r,e),t.frequency.exponentialRampToValueAtTime(r*2.2,e+.05),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.18,e+.005),n.gain.exponentialRampToValueAtTime(1e-4,e+.07),t.connect(n).connect(Zn),t.start(e),t.stop(e+.09)},verter(i=.5){if(!En("verter",100)||(hn("verter"),qi("agua",{gan:.25+.35*Math.min(1,i),desde:.3+Math.random()*1.6,dur:.32})))return;let e=Ue.currentTime,t=Math.min(1,i);xn(e,{f:600+500*t,q:.8,dur:.16,gan:.05+.12*t,tipo:"bandpass"}),Math.random()<.35&&this.gota(.2+Math.random()*.5)},hervor(){if(!En("hervor",250))return;hn("hervor");let i=Ue.currentTime;for(let e=0;e<3;e++)xn(i+Math.random()*.25,{f:300+Math.random()*500,q:3,dur:.03,gan:.12,tipo:"bandpass"})},servir(){if(En("servir",1200)&&(hn("servir"),!qi("agua",{gan:.6,desde:.25,dur:1.4})))for(let i=0;i<6;i++)xn(Ue.currentTime+i*.12,{f:700+Math.random()*500,q:.8,dur:.16,gan:.12,tipo:"bandpass"})},vertido(){if(!En("vertido",400))return;hn("vertido");let i=Ue.currentTime;xn(i,{f:1200,q:.7,dur:.25,gan:.2,tipo:"bandpass"})}};function kE(){if(!Ue)return;let i=Tn&&TE;if(i&&!Qo){let e=Ue.createOscillator(),t=Ue.createOscillator(),n=Ue.createBiquadFilter(),r=Ue.createGain();e.type="sawtooth",e.frequency.value=120,t.type="sine",t.frequency.value=240,n.type="lowpass",n.frequency.value=420,r.gain.setValueAtTime(0,Ue.currentTime),r.gain.linearRampToValueAtTime(.012,Ue.currentTime+.3),e.connect(n),t.connect(n),n.connect(r).connect(Zn),e.start(),t.start(),Qo={o:e,o2:t,g:r},hn("zumbido")}else if(!i&&Qo){let e=Qo,t=Ue.currentTime;Qo=null,e.g.gain.setTargetAtTime(0,t,.05),e.o.stop(t+.3),e.o2.stop(t+.3)}}function Kt(i=10){(window.__vibraciones||(window.__vibraciones=[])).push(i);try{navigator.vibrate?.(i)}catch{}}var As=!1,N0=0;function Sa(i){As=i,clearTimeout(N0),i&&(N0=setTimeout(()=>Sa(!1),6e3)),Kp()}function Kp(){let i=document.getElementById("b-sonido"),e=document.getElementById("volumen")?.parentElement;if(!i||!e)return;let t=Tn&&As&&!i.hidden;if(e.hidden=!t,!t)return;let n=i.getBoundingClientRect(),r=e.offsetWidth||220;e.style.top=`${Math.round(n.bottom+6)}px`,e.style.left=`${Math.round(Math.max(8,Math.min(innerWidth-r-8,n.right-r)))}px`}function O0(){let i=document.getElementById("b-sonido");if(!i||document.getElementById("volumen"))return;let e=document.createElement("div"),t=document.createElement("label"),n=document.createElement("input"),r=document.createElement("button");e.className="volumen",e.hidden=!0,e.setAttribute("role","group"),e.setAttribute("aria-label","Sonido"),t.textContent="Volumen",t.htmlFor="volumen",n.type="range",n.id="volumen",n.min="0",n.max="100",n.step="5",n.value=String(Math.round(Ea*100)),n.setAttribute("aria-label","Volumen del sonido"),n.addEventListener("input",()=>{wE(+n.value/100),Sa(!0)}),n.addEventListener("change",()=>{En("prueba-volumen",250)&&qi("clic",{gan:.7})}),r.type="button",r.id="volumen-silenciar",r.textContent="Silenciar",r.addEventListener("click",()=>i.click()),e.append(t,n,r),i.after(e),i.addEventListener("click",a=>{if(Tn&&!As){a.stopImmediatePropagation(),a.preventDefault(),Sa(!0);return}if(Tn&&As){Sa(!1);return}setTimeout(()=>Sa(Tn),0)},!0),addEventListener("pointerdown",a=>{As&&!e.contains(a.target)&&!i.contains(a.target)&&Sa(!1)},!0),addEventListener("keydown",a=>{a.key==="Escape"&&As&&Sa(!1)}),new MutationObserver(Kp).observe(i,{attributes:!0,attributeFilter:["hidden","data-activo"]}),addEventListener("resize",Kp)}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",O0):O0());var q0={abs:Math.abs,min:Math.min,max:Math.max,piso:(i,e=1)=>Math.floor(i/e+1e-9)*e,limitar:(i,e,t)=>Math.min(t,Math.max(e,i))},HE=new Set(["y","o","no"]),X0="A-Za-z_áéíóúñÁÉÍÓÚÑ",Qp=`\\w${X0.slice(7)}`,GE=new RegExp(`\\s*(?:(\\d+(?:\\.\\d+)?)(?:\\s*(?:°C|mL|mm|cm|mg|kg|g|L|N)(?![${Qp}])|(?![${Qp}.]))|([${X0}\\d][${Qp}]*)|(==|!=|<=|>=|[<>+\\-−*×/(),±]))`,"y");function VE(i){let e=[],t=GE,n,r=0;for(i=i.trim();r<i.length;){if(t.lastIndex=r,n=t.exec(i),!n||n[0].length===0)return null;for(n[1]!==void 0?e.push({n:+n[1]}):n[2]!==void 0?e.push(HE.has(n[2])?{p:n[2]}:{id:n[2]}):e.push({op:n[3]==="−"?"-":n[3]==="×"?"*":n[3]}),r=t.lastIndex;r<i.length&&/\s/.test(i[r]);)r++}return e}function Cs(i){if(typeof i!="string")return null;let e=VE(i);if(!e||!e.length)return null;let t=0,n=!1,r=()=>e[t],a=(g,m)=>e[t]&&e[t][g]===m;function s(){let g=o();for(;a("p","o");){t++;let m=o(),b=g;g=_=>b(_)||m(_)}return g}function o(){let g=l();for(;a("p","y");){t++;let m=l(),b=g;g=_=>b(_)&&m(_)}return g}function l(){let g=c();if(!a("id","durante"))return g;t++;let m=e[t++],b=m?.id&&/^(\d+(?:\.\d+)?)s$/.exec(m.id);if(b)m={n:+b[1]};else{if(!m||m.n===void 0||!a("id","s"))throw 0;t++}n=!0;let _=null;return x=>{let S=x.__t??globalThis.performance.now();return g(x)?(_??(_=S),S-_>=m.n*1e3):(_=null,!1)}}function c(){if(a("p","no")){t++;let g=c();return m=>!g(m)}return u()}function u(){let g=f(),m=r();if(a("id","entre")){t++;let b=f();if(!a("p","y"))throw 0;t++;let _=f();return x=>{let S=g(x);return S>=b(x)-1e-9&&S<=_(x)+1e-9}}if(m&&["==","!=","<",">","<=",">="].includes(m.op)){t++;let b=f(),_=m.op,x=h();if(x&&(_==="=="||_==="!="))return _==="=="?M=>Math.abs(g(M)-b(M))<=x(M)+1e-9:M=>Math.abs(g(M)-b(M))>x(M)+1e-9;if(x)throw 0;let S=(M,y)=>typeof M=="number"&&typeof y=="number"?Math.abs(M-y)<1e-9:M===y;return{"==":M=>S(g(M),b(M)),"!=":M=>!S(g(M),b(M)),"<":M=>g(M)<b(M)-1e-9,">":M=>g(M)>b(M)+1e-9,"<=":M=>g(M)<=b(M)+1e-9,">=":M=>g(M)>=b(M)-1e-9}[_]}return g}function h(){if(a("op","±"))return t++,f();if(a("op","(")&&e[t+1]?.op==="±"){t+=2;let g=f();if(!a("op",")"))throw 0;return t++,g}return null}function f(){let g=d();for(;a("op","+")||a("op","-");){let m=e[t++].op,b=d(),_=g;g=m==="+"?x=>_(x)+b(x):x=>_(x)-b(x)}return g}function d(){let g=p();for(;a("op","*")||a("op","/");){let m=e[t++].op,b=p(),_=g;g=m==="*"?x=>_(x)*b(x):x=>_(x)/b(x)}return g}function p(){if(a("op","-")){t++;let g=p();return m=>-g(m)}return v()}function v(){let g=e[t++];if(!g)throw 0;if(g.n!==void 0)return()=>g.n;if(g.op==="("){let m=s();if(!a("op",")"))throw 0;return t++,m}if(g.id!==void 0){if(a("op","(")&&q0[g.id]){let b=q0[g.id];t++;let _=[];if(!a("op",")"))for(_.push(s());a("op",",");)t++,_.push(s());if(!a("op",")"))throw 0;return t++,x=>b(..._.map(S=>S(x)))}let m=g.id;return m==="verdadero"||m==="true"?()=>!0:m==="falso"||m==="false"?()=>!1:m==="null"||m==="nulo"?()=>null:b=>m in b?b[m]:m}throw 0}try{let g=s();return t!==e.length?null:(g.durante=n,g)}catch{return null}}var ef=["secundaria","prepa","examen"],jE=["id","nombre","modelo","variables","partes","controles","guia","cuidado","errores","resultado","prueba"];async function K0(i,e){let t=await fetch(i);if(!t.ok)throw new Error(`No se pudo leer ${i} (${t.status})`);return tf(await t.json(),e)}function Y0(i){let e=i.split(/[.:;]/)[0].trim().split(/\s+/);return e.length>5?`${e.slice(0,5).join(" ")}…`:e.join(" ")}var WE=(i="")=>/±\s*[\d.]+\s*(°C|mL|mm|cm|mg|kg|g|L|N)(?![\wáéíóúñ])/.exec(i)?.[1]||"";function qE(){let i=typeof location<"u"?new URLSearchParams(location.search).get("nivel"):null;return ef.includes(i)?i:"secundaria"}function tf(i,{hechos:e={},formulas:t={},cuando:n={},nivel:r=qE()}={}){let a=jE.filter(y=>!(y in i)),s=[],o=ef.indexOf(r),l=y=>ef.indexOf(y.nivel||"secundaria")<=o,c=Object.fromEntries((i.variables||[]).map(y=>[y.id,y.inicial])),u=(i.derivadas||[]).map(y=>{let T=t[y.id]||Cs(y.formula);return!T&&y.la_calcula!=="pagina"&&s.push(`derivada ${y.id}: ${y.formula}`),[y.id,T]});function h(y){let T={...y};for(let[P,R]of u)R&&(T[P]=R(T));return T}let f=(y,T,P,R)=>{if(P)return P;let H=Cs(T);if(!H)return s.push(`${R} ${y}: ${T}`),null;let N=B=>!!H(h(B));return N.durante=H.durante,N},d=Object.fromEntries((i.controles||[]).map(y=>[y.nodo,y.id])),p=(y,T,P)=>{let R=y.id||`${P}${T+1}`,H=f(R,y.se_cumple,e[R],"paso"),N=(y.textos||[]).map((q,U)=>({f:f(`${R}.textos${U+1}`,q.si,null,"texto"),texto:q.texto})).filter(q=>q.f),B=y.pide_respuesta,j=typeof B=="object"&&B?B:{},Y=B?{variable:j.variable||"respuesta",unidad:j.unidad??WE(y.se_cumple),etiqueta:j.etiqueta||y.titulo||Y0(y.texto),opciones:j.opciones||y.opciones||null,boton:j.boton||null}:null;return{id:R,titulo:y.titulo||Y0(y.texto),corto:y.corto,apunta:y.apunta||null,texto:N.length?q=>N.find(U=>U.f(q))?.texto??y.texto:y.texto,control:y.control||(y.apunta?d[y.apunta]||y.apunta:null),hecho:H||(()=>!1),manual:!H,cadaCuadro:!!H?.durante,pide:Y}},v=(i.errores||[]).map(y=>({...y,cuenta:y.cuenta_como_error!==!1,f:y.en_esta_pagina===!1?null:f(y.id,y.cuando,n[y.id],"error")})),g=(i.prueba?.retos||[]).filter(l).map(y=>({...y,arranque:y.arranque||{},condiciones:(y.condiciones||[]).map((T,P)=>{let R=typeof T=="string",H=R?T:T.texto,N=!R&&T.se_cumple?f(`${y.id}.${P+1}`,T.se_cumple,null,"reto"):null;return{...R?{}:T,texto:H,f:N,manual:!N}})})),m=(i.guia||[]).map((y,T)=>p(y,T,"paso")),b={antes:(i.cuidado?.antes||[]).map((y,T)=>p(y,T,"antes")),despues:(i.cuidado?.despues||[]).map((y,T)=>p(y,T,"despues")),seguridad:i.cuidado?.seguridad||[]},_=Object.fromEntries([...b.antes,...m,...b.despues].map(y=>[y.id,y])),x=i.orden_guiame||null;for(let y of x||[])_[y]||a.push(`orden_guiame: ${y}`);let{nota:S,...M}=i.arranque_guia||{};return{datos:i,faltan:a,sinEntender:s,id:i.id,nombre:i.nombre,corto:i.nombre_corto||i.nombre,inicial:c,derivar:h,fichas:Object.fromEntries((i.partes||[]).map(y=>[y.nodo,[y.nombre,y.para_que,y.como,y.error]])),orden:(i.partes||[]).map(y=>y.nodo),alias:Object.fromEntries((i.partes||[]).flatMap(y=>(y.otros_nodos||[]).map(T=>[T,y.nodo]))),controles:i.controles||[],controlDe:d,pasos:m,cuidado:b,guiame:x?x.filter(y=>_[y]).map(y=>_[y]):m,arranqueGuia:M,errores:v,resumenErrores:v.filter(y=>y.cuenta).map(y=>[y.id,y.etiqueta||y.id]),preguntas:(i.prueba?.preguntas||[]).filter(l).map(y=>[y.pregunta,y.opciones,y.correcta,y.porque]),retos:g,resultado:i.resultado||{},niveles:i.niveles||{}}}var Qn=i=>document.getElementById(i),rf=()=>innerWidth<600,Xr=i=>!!i&&!i.hidden&&i.getClientRects().length>0,sl={guia:0,conocer:0,avisos:0},uu=()=>{let i=Qn("pasos");return Xr(i)&&!i.classList.contains("minimizada")},hu=()=>Xr(Qn("conocer-banda"))||Qn("b-conocer")?.getAttribute("aria-pressed")==="true";function J0(){let i=Qn("pasos");!rf()||!uu()||!Qn("pasos-pastilla")||(i.classList.add("minimizada"),sl.guia++)}function XE(){if(!rf()||!hu())return;let i=Qn("b-conocer");i?.getAttribute("aria-pressed")==="true"?(i.click(),sl.conocer++):Xr(Qn("ficha"))&&(Qn("ficha").hidden=!0,sl.conocer++)}var YE="button, summary, input, select, output, [role=status], [role=slider], [role=toolbar], .lectura, .estado, .barra-estado";function nf(i){if(!rf()||!Xr(i)||i.closest(".portada, dialog, .cajon"))return;let e=i.offsetParent;if(!e)return;i.style.top="";let t=e.getBoundingClientRect(),n=i.getBoundingClientRect(),r=[...e.querySelectorAll(YE)].filter(o=>!i.contains(o)&&!o.closest(".aviso")&&Xr(o)&&!o.closest("[hidden]")).map(o=>o.getBoundingClientRect()).filter(o=>o.width>0&&o.height>0&&o.right>n.left&&o.left<n.right),a=o=>r.some(l=>l.bottom>o-4&&l.top<o+n.height+4);if(!a(n.top))return;let s=t.bottom-n.height-8;for(let o=8;o<=t.height;o+=8)for(let l of[n.top+o,n.top-o])if(!(l<t.top+4||l>s||a(l))){i.style.top=`${Math.round(l-t.top)}px`,sl.avisos++;return}}var $0=!1;function KE(){if($0||typeof document>"u"||/[?&]paneles=no\b/.test(location.search))return;$0=!0,window.__paneles=sl,document.addEventListener("scroll",e=>{let t=e.target;if(!t||!t.classList||!t.classList.contains("cajon-panel"))return;let n=t.querySelector(":scope > .cerrar");n&&(n.style.top=`${t.scrollTop+12}px`)},!0);let i=()=>{let e=Qn("pasos"),t=Qn("conocer-banda"),n=Qn("ficha"),r={guia:uu(),conocer:hu(),ficha:Xr(n)},a=()=>{let l={guia:uu(),conocer:hu(),ficha:Xr(n)};l.guia&&!r.guia?XE():(l.conocer&&!r.conocer||l.ficha&&!r.ficha||l.guia&&(l.conocer||l.ficha))&&J0(),r={guia:uu(),conocer:hu(),ficha:Xr(n)}},s=new MutationObserver(a);for(let l of[e,t,n,Qn("b-conocer")])l&&s.observe(l,{attributes:!0,attributeFilter:["hidden","class","aria-pressed"]});let o=l=>{l.__paneles||(l.__paneles=!0,new MutationObserver(()=>nf(l)).observe(l,{attributes:!0,attributeFilter:["hidden"],childList:!0,characterData:!0,subtree:!0}),nf(l))};document.querySelectorAll(".aviso").forEach(o),new MutationObserver(l=>{for(let c of l)for(let u of c.addedNodes)u.nodeType===1&&(u.matches?.(".aviso")&&o(u),u.querySelectorAll?.(".aviso").forEach(o))}).observe(document.body,{childList:!0,subtree:!0}),addEventListener("resize",()=>{a(),document.querySelectorAll(".aviso").forEach(nf)}),a()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i,{once:!0}):i()}KE();var JE=(i,e,t)=>i.x0<e.x1+t&&i.x1>e.x0-t&&i.y0<e.y1+t&&i.y1>e.y0-t;function Z0(i,{zona:e,primero:t=[],sep:n=4,margen:r=3,lugares:a=null}={}){let s=e||{x0:-1/0,y0:-1/0,x1:1/0,y1:1/0},o=p=>t.includes(p.id),l=[...i].sort((p,v)=>o(v)-o(p)||p.x-v.x||p.y-v.y),c=p=>[p.y+n,p.y-n-p.h,p.y+n+p.h+2,p.y-n-2*p.h-2].map(v=>({x:p.x-p.w/2,y:v})),u=p=>(a||c)(p).map((v,g)=>{let m=Math.min(Math.max(v.x,s.x0),Math.max(s.x0,s.x1-p.w));return{x:m,y:v.y,lugar:g,x0:m,y0:v.y,x1:m+p.w,y1:v.y+p.h}}),h=[],f={},d=!1;for(let p of l){let v=u(p),g=v.filter(b=>b.y0>=s.y0&&b.y1<=s.y1),m=(g.length?g:v).find(b=>h.every(_=>!JE(b,_,r)));if(m)h.push(m),f[p.id]={x:m.x,y:m.y,lugar:m.lugar};else if(o(p)){let b=g[0]||v[0];h.push(b),f[p.id]={x:b.x,y:b.y,lugar:b.lugar},d=!0}else f[p.id]=null,d=!0}if(d)for(let p of i)o(p)||(f[p.id]=null);return f}var Q0=!1;function $E({cada:i=120}={}){if(Q0||typeof document>"u"||/[?&]rotulos=no\b/.test(location.search))return;Q0=!0;let e=document.createElement("style");e.textContent=".rotulo.kit-encimado { visibility: hidden !important; }",document.head.append(e);let t=null,n=0;addEventListener("pointerdown",s=>{t={x:s.clientX,y:s.clientY,t:performance.now()}},!0);let r=window.__rotulos={vistos:0,corridos:0,escondidos:0};function a(s){if(requestAnimationFrame(a),s-n<i)return;n=s;let o=document.getElementById("rotulos");if(!o||o.hidden||!o.getClientRects().length)return;let l=o.getBoundingClientRect(),c=[],u=new Map,h=0;for(let p of o.querySelectorAll(".rotulo")){if(p.hidden||p.style.display==="none"){p.classList.remove("kit-encimado");continue}let v=p.getBoundingClientRect();if(!v.width||!v.height)continue;let g=p.__kx||0,m=p.__ky||0,b="r"+h++;c.push({id:b,x:v.left-g+v.width/2,y:v.top-m,w:v.width,h:v.height}),u.set(b,p)}if(r.vistos=c.length,r.corridos=0,r.escondidos=0,!c.length)return;let f=[];for(let p of c)u.get(p.id).matches(".elegida, .del-paso, [data-elegida]")&&f.push(p.id);if(t&&s-t.t<4e3){let p=null,v=90;for(let g of c){let m=Math.hypot(g.x-t.x,g.y-20-t.y);m<v&&(v=m,p=g.id)}p&&!f.includes(p)&&f.push(p)}let d=Z0(c,{zona:{x0:l.left+2,y0:l.top,x1:l.right-2,y1:l.bottom},primero:f,margen:2,lugares:p=>[0,1,2,3].map(v=>({x:p.x-p.w/2,y:p.y+v*(p.h+3)}))});for(let p of c){let v=u.get(p.id),g=d[p.id];if(v.classList.toggle("kit-encimado",!g),!g){r.escondidos++;continue}let m=Math.round(g.x-(p.x-p.w/2)),b=Math.round(g.y-p.y);(m||b)&&r.corridos++,(m!==(v.__kx||0)||b!==(v.__ky||0))&&(v.__kx=m,v.__ky=b,v.style.translate=m||b?`${m}px ${b}px`:"")}}requestAnimationFrame(a)}$E();var Xi=i=>document.getElementById(i),ev=(i,e,t)=>Math.min(t,Math.max(e,i));function tv(i){Xi("ficha-titulo").textContent=i[0],Xi("ficha-sirve").textContent=i[1],Xi("ficha-uso").textContent=i[2],Xi("ficha-error").textContent=i[3],Xi("ficha").hidden=!1}function nv({partes:i,parteDe:e,parteEn:t,camara:n,lienzo:r,escena:a,zonaLibre:s,titulo:o,activo:l=()=>!0,cambio:c=()=>{},grosor:u=.0015}){let h=ws(),f=new Ur({color:h.uniforms.uColor.value}),d=null,p={nombre:null,t:0,i:0,f:.4};function v(x){if(d?.nombre===x)return;g();let S=i[x];if(!S)return;let M=[];S.traverse(R=>{R.isMesh&&R.material.userData?.tipo&&e(R)===x&&M.push(R)});let y=[],T=new Map;for(let R of M){if(R.material.userData.tipo==="vidrio"){let H=new la(new ns(R.geometry,30),f);H.renderOrder=3,R.add(H),y.push(H)}else{let H=Wi(R,u,h);H.renderOrder=3,y.push(H)}if(R.material.isShaderMaterial){if(!T.has(R.material)){let H=R.material.clone();H.uniforms.uSol=Zo,H.uniforms.uAtenuar={value:0},T.set(R.material,H)}R.userData.materialOriginal=R.material,R.material=T.get(R.material)}}let P=[];S.traverse(R=>{R.userData?.cvJunta&&R.material.uniforms?.uElegida&&e(R)===x&&(R.material.uniforms.uElegida.value=1,P.push(R))}),d={nombre:x,base:M,extras:y,juntas:P},Xi("etiqueta").textContent=o(x),c()}function g(){if(d){for(let x of d.extras)x.parent?.remove(x),x.isLineSegments&&x.geometry.dispose();for(let x of d.juntas)x.material.uniforms.uElegida.value=0;for(let x of d.base)x.userData.materialOriginal&&(x.material.dispose(),x.material=x.userData.materialOriginal,delete x.userData.materialOriginal);d=null,Xi("etiqueta").hidden=!0,Xi("etiqueta-linea").toggleAttribute("hidden",!0)}}function m(x,S){let M=1/0,y=1/0,T=-1/0,P=-1/0;for(let R=0;R<8;R++){let H=new w(R&1?x.max.x:x.min.x,R&2?x.max.y:x.min.y,R&4?x.max.z:x.min.z).project(n),N=(H.x+1)/2*S.width,B=(1-H.y)/2*S.height;M=Math.min(M,N),T=Math.max(T,N),y=Math.min(y,B),P=Math.max(P,B)}return{x0:M,y0:y,x1:T,y1:P}}function b(){let x=new xt;for(let S of d.base)x.expandByObject(S);return x}function _(){let x=Xi("etiqueta"),S=Xi("etiqueta-linea");if(!d||!l()){x.hidden=!0,S.toggleAttribute("hidden",!0);return}let M=b(),y=M.getCenter(new w).project(n),{r:T,arriba:P,abajo:R}=s(),H=a.getBoundingClientRect(),N=(y.x+1)/2*T.width,B=(1-y.y)/2*T.height;if(y.z>1||N<0||N>T.width||B<0||B>T.height){x.hidden=!0,S.toggleAttribute("hidden",!0);return}x.hidden=!1,S.toggleAttribute("hidden",!1);let j=x.offsetWidth,Y=x.offsetHeight,q=8,U=26,V=m(M,T),oe=(Ce,ne)=>Ce+p.f*(ne-Ce),de=[{lx:V.x1+U+j/2,ly:B,aire:T.width-q-(V.x1+U+j),dx:oe(N,V.x1),dy:B},{lx:V.x0-U-j/2,ly:B,aire:V.x0-U-j-q,dx:oe(N,V.x0),dy:B},{lx:N,ly:V.y0-U-Y/2,aire:V.y0-U-Y-P,dx:N,dy:oe(B,V.y0)},{lx:N,ly:V.y1+U+Y/2,aire:R-(V.y1+U+Y),dx:N,dy:oe(B,V.y1)}],Te=Ce=>[ev(Ce.lx,j/2+q,T.width-j/2-q),ev(Ce.ly,P+Y/2,Math.max(P+Y/2,R-Y/2))],J=performance.now();if(p.nombre!==d.nombre||J-p.t>250){let Ce=z=>{let[K,ie]=Te(z);return[-.4,0,.4].every(O=>!t({clientX:T.left+K+O*j,clientY:T.top+ie}))},ne=(z,K)=>K.aire>z.aire?K:z,fe=de.map((z,K)=>({q:z,i:K})).filter(z=>z.q.aire>=0),I=fe.filter(z=>Ce(z.q)),Z=z=>z.find(K=>K.i<2)||(z.length?z.reduce((K,ie)=>ne(K.q,ie.q)===ie.q?ie:K):null),A=Z(I)||Z(fe);p.i=A?A.i:de.indexOf(ne(ne(de[0],de[1]),ne(de[2],de[3])));let E=de[p.i],D=p.i===0?V.x1:p.i===1?V.x0:N,W=p.i<2?B:p.i===2?V.y0:V.y1;p.f=[.4,.6,.2,0,.8].find(z=>t({clientX:T.left+N+z*(D-N),clientY:T.top+B+z*(W-B)})===d.nombre)??.4,p.nombre=d.nombre,p.t=J,de[p.i]={...E,dx:N+p.f*(D-N),dy:B+p.f*(W-B)}}let he=de[p.i],[me,ge]=Te(he);x.dataset.lado=String(de.indexOf(he));let Ae=T.left-H.left,be=T.top-H.top;x.style.left=`${Ae+me}px`,x.style.top=`${be+ge}px`;let Le=S.querySelector("line"),pe=S.querySelector("circle");Le.setAttribute("x1",me),Le.setAttribute("y1",ge),Le.setAttribute("x2",he.dx),Le.setAttribute("y2",he.dy),pe.setAttribute("cx",he.dx),pe.setAttribute("cy",he.dy)}return{seleccionar:v,quitar:g,colocar:_,caja:b,rectPantalla:m,material:h,actual:()=>d}}function ZE(i){let e=/-?\d+(?:[.,]\d+)?|-?[.,]\d+/.exec(String(i).replace(/\s+/g,""));return e?parseFloat(e[0].replace(",",".")):NaN}function du(i,e){let t=document.createElement("form");t.className="kit-respuesta",t.noValidate=!0;let n=document.createElement("p");n.className="kit-respuesta-nota",n.setAttribute("role","alert"),n.hidden=!0;let r=h=>{n.textContent=h||"",n.hidden=!h},a=h=>{let f=e(h);return typeof f=="string"?r(f):f!==!1&&(r(""),t.reset()),f};if(i.opciones?.length){let h=document.createElement("div");h.className="kit-respuesta-ops",h.setAttribute("role","group"),h.setAttribute("aria-label",i.etiqueta);for(let f of i.opciones){let d=document.createElement("button");d.type="button",d.className="boton",d.textContent=String(f),d.dataset.valor=String(f),d.addEventListener("click",()=>a(f)),h.append(d)}return t.append(h,n),t.addEventListener("submit",f=>f.preventDefault()),t}let s=document.createElement("label");s.className="kit-respuesta-campo";let o=document.createElement("span");o.className="kit-respuesta-etiqueta",o.textContent=i.etiqueta;let l=document.createElement("input");l.type="text",l.inputMode="decimal",l.autocomplete="off",l.placeholder="0.0",l.setAttribute("aria-label",i.unidad?`${i.etiqueta} en ${i.unidad}`:i.etiqueta),l.className="kit-respuesta-valor";let c=document.createElement("span");c.className="kit-respuesta-unidad",c.textContent=i.unidad||"",s.append(o,l,c);let u=document.createElement("button");return u.type="submit",u.className="boton principal",u.textContent=i.boton||"Responder",t.append(s,u,n),t.addEventListener("submit",h=>{h.preventDefault();let f=ZE(l.value);if(!Number.isFinite(f)){r(`Escribe el número${i.unidad?` en ${i.unidad}`:""}, por ejemplo 12.4`),l.focus();return}a(f)}),t}var Yr=i=>document.getElementById(i),iv=(i,e)=>typeof i?.texto=="function"?i.texto(e):i?.texto??"";function rv({pasos:i,sesion:e,listo:t,alListo:n,alCambiarPaso:r,responder:a,arranque:s,aplicar:o}){let l={activa:!1,paso:0,marcados:0,usado:{}};function c(d){l.activa=d,l.paso=0,l.marcados=0,l.usado={};let p=Yr("paso-acciones");p&&(p.dataset.paso=""),d&&o&&o({...s||{}})}function u(d){if(!l.activa)return;for(;l.paso<i.length&&i[l.paso].hecho(d);)l.paso++;let p=Math.min(l.paso+1,i.length),v=l.paso>=i.length;Yr("paso-num").textContent=v?"¡Listo!":`Paso ${p} de ${i.length}`,v&&n?.(),Yr("paso-texto").textContent=v?t:iv(i[l.paso],d);let g=v?null:i[l.paso],m=g?.acciones,b=Yr("paso-acciones");if(b.dataset.paso!==String(v?-1:l.paso)){b.dataset.paso=String(v?-1:l.paso);let _=(m||[]).map(([x,S])=>{let M=document.createElement("button");return M.type="button",M.className="boton",M.textContent=x,M.addEventListener("click",S),M});g?.pide&&a&&_.push(du(g.pide,x=>a(g.pide.variable,x,g))),b.replaceChildren(..._),b.hidden=!_.length}l.paso>l.marcados&&(e?.pasos(l.paso-l.marcados),l.marcados=l.paso),Yr("pasos-barra-txt").textContent=`${p}/${i.length}`,Yr("pasos-relleno").style.width=`${Math.min(l.paso,i.length)/i.length*100}%`,Yr("pasos-pastilla").textContent=v?"¡Listo!":`Paso ${p} · ${i[l.paso].titulo}`,r?.(l.paso),document.querySelectorAll("#pasos-lista li").forEach((_,x)=>{_.dataset.estado=x<l.paso?"hecho":x===l.paso?"actual":"",_.setAttribute("aria-label",`${x+1}. ${i[x].titulo}${x<l.paso?" (hecho)":""}`)})}function h(d){let p=i[l.paso];return p?{paso:p,n:l.paso+1,de:i.length,texto:iv(p,d),control:typeof p.control=="function"?p.control(d):p.control,sentido:p.sentido?.(d)??0,cadaCuadro:!!p.cadaCuadro}:null}function f(d=Yr("pasos-lista")){d.replaceChildren(...i.map((p,v)=>{let g=document.createElement("li");return g.textContent=p.titulo,g.dataset.corto=p.corto||p.titulo,g.dataset.k=String(v),g}))}return{G:l,reiniciar:c,evaluar:u,actual:h,llenarLista:f,pasos:i}}var pu=i=>{let e=Math.ceil(i/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function av(i,e=[]){let t=()=>({inicio:Date.now(),pasos:0,errores:Object.fromEntries(e.map(a=>[a,0])),preguntas:{bien:0,total:0},examenes:[],retos:[]}),n=null;try{n=JSON.parse(localStorage.getItem(i))}catch{}(!n||typeof n!="object"||!n.errores)&&(n=t());let r=()=>{try{localStorage.setItem(i,JSON.stringify(n))}catch{}};return{datos:()=>n,pasos(a){n.pasos+=a,r()},error(a){n.errores[a]=(n.errores[a]||0)+1,r()},pregunta(a){n.preguntas.total++,a&&n.preguntas.bien++,r()},examen(a,s){n.examenes.push({bien:a,de:s}),r()},reto(a){n.retos.push(a),r()},anotar(a,s){(n[a]||(n[a]=[])).push(s),r()},guardar:r,reiniciar(){n=t(),r()}}}function sv(i,e,t){let n=Math.max(0,Math.round((Date.now()-i.inicio)/6e4)),r=i.retos.filter(o=>o.ok),a=r.length?Math.min(...r.map(o=>o.ms)):null,s=i.examenes[i.examenes.length-1];return[["Tiempo de la sesión",n<1?"menos de 1 min":`${n} min`],["Pasos de Guíame completados",String(i.pasos)],...e.map(([o,l])=>[l,String(i.errores[o]||0)]),["Preguntas contestadas bien",`${i.preguntas.bien} de ${i.preguntas.total}`],[`Último examen (${t} preguntas)`,s?`${s.bien} de ${s.de}`:"—"],["Retos: intentos / logrados",`${i.retos.length} / ${r.length}`],["Mejor tiempo del reto",a===null?"—":pu(a)]]}function ov(i,e){i.replaceChildren(...e.map(([t,n])=>{let r=document.createElement("div"),a=document.createElement("dt"),s=document.createElement("dd");return a.textContent=t,s.textContent=n,r.append(a,s),r}))}var Mi=i=>document.getElementById(i);function ei(i,e,t=!1){let n=document.createElement("button");return n.type="button",n.className="boton"+(t?" principal":""),n.textContent=i,n.addEventListener("click",e),n}function lv({preguntas:i,reto:e,retos:t,sesion:n,abrirResumen:r,perfecto:a,repaso:s,vibrar:o=()=>{},aplicar:l,barajar:c=!1,campo:u=null}){let h={i:0,aciertos:0},f={activo:!1,t0:0,reloj:0,i:0},d=t?.length?t:e?[e]:[],p=()=>d[f.i],v=new Proxy({},{get:(B,j)=>p()?.[j]});function g(B=!0,j="preguntas"){Mi("prueba").hidden=!B,B&&(j==="preguntas"&&(h.i=0,h.aciertos=0,m()),Mi("prueba-cerrar").focus())}function m(){let[B,j,Y,q]=i[h.i],U=Mi("prueba-cuerpo"),V=document.createElement("p");V.className="prueba-num",V.textContent=`Pregunta ${h.i+1} de ${i.length}`;let oe=document.createElement("p");oe.className="prueba-pregunta",oe.textContent=B,oe.id="prueba-q";let de=document.createElement("div");de.className="prueba-ops",de.setAttribute("role","group"),de.setAttribute("aria-labelledby","prueba-q");let Te=document.createElement("p");Te.className="prueba-explica",Te.hidden=!0;let J=document.createElement("div");J.className="prueba-botones";let he=j.map((me,ge)=>ge);if(c)for(let me=he.length-1;me>0;me--){let ge=Math.floor(Math.random()*(me+1));[he[me],he[ge]]=[he[ge],he[me]]}he.forEach(me=>{let ge=j[me],Ae=document.createElement("button");Ae.type="button",Ae.className="prueba-op",Ae.textContent=ge,Ae.dataset.k=String(me),Ae.addEventListener("click",()=>{let be=me===Y;be&&h.aciertos++,n?.pregunta(be),de.querySelectorAll("button").forEach(pe=>{pe.disabled=!0,+pe.dataset.k===Y&&(pe.dataset.estado="bien")}),be||(Ae.dataset.estado="mal"),Te.textContent=(be?"¡Correcto! ":`No: es «${j[Y]}». `)+q,Te.hidden=!1;let Le=h.i===i.length-1;J.replaceChildren(ei(Le?"Ver resultado":"Siguiente",()=>{Le?b():(h.i++,m())},!0)),J.querySelector("button").focus()}),de.appendChild(Ae)}),J.append(ei("Saltar al reto",_)),h.i===0&&r&&J.append(ei("Resumen de la sesión",()=>{g(!1),r(!0)})),U.replaceChildren(V,oe,de,Te,J)}function b(){n?.examen(h.aciertos,i.length);let B=document.createElement("p");B.className="prueba-resultado",B.textContent=`${h.aciertos} de ${i.length} bien`;let j=document.createElement("p");j.className="prueba-explica",j.textContent=h.aciertos===i.length?a:s;let Y=document.createElement("div");Y.className="prueba-botones",Y.append(ei("Reto práctico",_,!0),ei("Repetir preguntas",()=>g(!0))),Mi("prueba-cuerpo").replaceChildren(B,j,Y)}function _(){let B=document.createElement("p");B.className="prueba-pregunta",B.textContent=v.titulo;let j=document.createElement("p");j.className="prueba-explica",j.textContent=v.texto;let Y=document.createElement("div");Y.className="prueba-botones",Y.append(ei(v.boton,R,!0));let q=[B,j,Y];if(d.length>1){let U=document.createElement("p");U.className="prueba-num",U.textContent=`Reto ${f.i+1} de ${d.length}`,q.unshift(U),Y.append(ei("Otro reto",()=>{P(f.i+1),_()}))}Mi("prueba-cuerpo").replaceChildren(...q)}let x=null,S=null,M=document.documentElement;function y(){S?.disconnect(),S=null,x?.remove(),x=null,M.style.removeProperty("--reto-alto")}function T(){y();let B=p(),j=B?.pide;if(!u||!j)return;x=document.createElement("section"),x.id="kit-reto-campo",x.className="kit-reto-campo",x.setAttribute("aria-label","Respuesta del reto");let Y=document.createElement("p");Y.className="paso-texto",Y.textContent=B.datos?.texto||B.texto;let q=document.createElement("div");q.className="kit-reto-respuesta",q.append(du({etiqueta:j.etiqueta,unidad:j.unidad,opciones:j.opciones,boton:j.boton||"Listo"},V=>u.alResponder(j.variable,V,B))),x.append(Y,q),(u.contenedor||document.querySelector(".acciones")||document.body).prepend(x);let U=()=>{x&&M.style.setProperty("--reto-alto",`${x.offsetHeight+10}px`)};U(),typeof ResizeObserver=="function"&&(S=new ResizeObserver(U),S.observe(x))}function P(B){return!f.activo&&d.length&&(f.i=(B%d.length+d.length)%d.length),p()}function R(){g(!1),l&&p().arranque&&l({...p().arranque}),p().empezar?.(p()),Object.assign(f,{activo:!0,t0:performance.now()}),Mi("reto-reloj").hidden=!1,clearInterval(f.reloj),f.reloj=setInterval(()=>{let B=v.limite-(performance.now()-f.t0);Mi("reto-reloj").textContent=`Reto · ${pu(Math.max(0,B))}`,Mi("reto-reloj").classList.toggle("poco",B<2e4),B<=0&&N(!1,v.fueraDeTiempo,"tiempo")},250),T(),p().alEmpezar?.(p())}function H(B,{final:j=!1}={}){if(!f.activo)return null;let Y=(p().condiciones||[]).find(q=>q.f&&!q.f(B));return Y?j?(N(!1,`Faltó: ${Y.texto.charAt(0).toLowerCase()}${Y.texto.slice(1)}.`,"condicion"),!1):null:(N(!0),!0)}function N(B,j="",Y=B?"logrado":"tiempo"){if(!f.activo)return;let q=performance.now()-f.t0;f.activo=!1,clearInterval(f.reloj),Mi("reto-reloj").hidden=!0,y();let U=p();n?.reto({ok:B,ms:Math.round(q),motivo:Y,...U.id?{reto:U.id}:{}});let V=document.createElement("p");V.className="prueba-resultado",V.textContent=B?`¡Lo lograste en ${pu(q)}!`:"Esta vez no";let oe=document.createElement("p");oe.className="prueba-explica",oe.textContent=B?typeof U.bien=="function"?U.bien(q):U.bien:j;let de=document.createElement("div");de.className="prueba-botones",B&&d.length>1?de.append(ei("Siguiente reto",()=>{P(f.i+1),_()},!0),ei("Repetir reto",R)):de.append(ei("Repetir reto",R,!0)),de.append(ei("Cerrar",()=>g(!1))),n&&r&&de.append(ei("Resumen de la sesión",()=>{g(!1),r(!0)})),Mi("prueba-cuerpo").replaceChildren(V,oe,de),Mi("prueba").hidden=!1,de.querySelector("button").focus(),B&&o(30)}return{abrir:g,mostrarReto:_,empezarReto:R,terminarReto:N,revisar:H,irReto:P,actual:p,retos:d,reto:f,estado:h,campo:()=>x}}var QE=(i,e,t)=>Math.min(t,Math.max(e,i));function cv(i,e,t){let n=(o,l,c)=>{let u=o*Math.PI/180,h=d=>(50+d*Math.sin(u)).toFixed(2),f=d=>(50-d*Math.cos(u)).toFixed(2);return`<line x1="${h(l)}" y1="${f(l)}" x2="${h(c)}" y2="${f(c)}"/>`},r="",a="";if(e.continua)for(let o=0;o<24;o++)r+=n(o*15,42.5,o%6?45.5:48);else for(let o=0;o<=10;o++)r+=n(-135+27*o,42.5,o%5?45.5:48.5);for(let o=0;o<20;o++)a+=n(o*18,31,35.5);let s=document.createElement("div");return s.className="perilla",s.dataset.control=e.id,s.tabIndex=0,s.setAttribute("role","slider"),s.setAttribute("aria-label",e.aria),s.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="aro" cx="50" cy="50" r="48"/><g class="marca">${r}</g>
      <g class="giro"><circle class="cuerpo" cx="50" cy="50" r="38"/><g class="moleteado">${a}</g><line class="indice" x1="50" y1="16" x2="50" y2="28"/></g>
      <circle class="centro" cx="50" cy="50" r="7"/></svg><span class="perilla-nombre">${e.nombre}</span><span class="perilla-valor"></span>`,i.appendChild(s),eT(s,e.id,t),s}function eT(i,e,t){let n=null,r=()=>{n=null,i.classList.remove("activa")};i.addEventListener("pointerdown",a=>{if(n||!t.activo())return;a.preventDefault();let s=i.querySelector("svg").getBoundingClientRect(),o=s.left+s.width/2,l=s.top+s.height/2,c=performance.now();n={id:a.pointerId,cx:o,cy:l,x0:a.clientX,y0:a.clientY,uy:a.clientY,a:Math.atan2(a.clientY-l,a.clientX-o),t:c,tu:c,v:0,circulo:!1,movio:!1},t.empezar?.(e,"mano"),i.classList.add("activa");try{i.setPointerCapture(a.pointerId)}catch{}}),i.addEventListener("pointermove",a=>{if(!n||a.pointerId!==n.id||!t.activo())return;let s=performance.now(),o=Math.max(1,s-n.tu),l=Math.atan2(a.clientY-n.cy,a.clientX-n.cx);if(!n.movio&&Math.hypot(a.clientX-n.x0,a.clientY-n.y0)>6){n.movio=!0;let c=n.x0-n.cx,u=n.y0-n.cy,h=Math.hypot(c,u),f=a.clientX-n.x0,d=a.clientY-n.y0;n.circulo=h>20&&Math.abs(-u*f+c*d)>1.2*Math.abs(c*f+u*d)}if(n.movio){let c;if(n.circulo){let u=l-n.a;u>Math.PI&&(u-=2*Math.PI),u<-Math.PI&&(u+=2*Math.PI),c=u*45}else c=n.uy-a.clientY;t.mover(e,c),n.v=n.v*.6+c/o*.4}n.a=l,n.uy=a.clientY,n.tu=s}),i.addEventListener("pointerup",a=>{if(!n||a.pointerId!==n.id)return;let s=n;if(r(),!s.movio){t.tocar&&performance.now()-s.t<700&&t.tocar(e);return}performance.now()-s.tu<80&&Math.abs(s.v)>.05&&t.soltar?.(e,s.v)}),i.addEventListener("pointercancel",a=>{n&&a.pointerId===n.id&&r()}),i.addEventListener("lostpointercapture",a=>{n&&a.pointerId===n.id&&setTimeout(()=>{n&&n.id===a.pointerId&&r()},0)}),i.addEventListener("wheel",a=>{t.activo()&&(a.preventDefault(),t.empezar?.(e,"rueda"),t.mover(e,QE(-a.deltaY*(a.deltaMode===1?8:.25),-40,40)))},{passive:!1}),i.addEventListener("keydown",a=>{let s={ArrowUp:6,ArrowRight:6,ArrowDown:-6,ArrowLeft:-6}[a.key];s?(a.preventDefault(),t.empezar?.(e,"tecla"),t.mover(e,s)):t.tocar&&(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),t.tocar(e))})}function af(i,e,t,n){i.querySelector(".giro").setAttribute("transform",`rotate(${e.toFixed(1)} 50 50)`),i.querySelector(".perilla-valor").textContent=t,i.setAttribute("aria-valuetext",n)}var _r=(i,e,t,n=0)=>Ts({name:`muestra_${i}`,userData:{cv_tipo:e,cv_hex:t,cv_gris:n}}),Si={oro:()=>_r("oro","toon","D8B25C"),plata:()=>_r("plata","toon","C9CBD0"),piedra:()=>_r("piedra","toon","8D8A84"),sal:()=>_r("sal","toon","F6F5F0"),porcelana:()=>_r("porcelana","toon","F3F1EA"),brasa:()=>_r("brasa","coral","D9694F"),vidrio:()=>_r("vidrio","vidrio","D6EAF7"),agua:()=>_r("agua","toon","9CC8E8"),tapa:()=>_r("tapa","toon","2F6FB0")};function xr(i,e,t=6e-4){let n=new mt(i,e);return t&&e.userData.tipo!=="vidrio"&&Wi(n,t),n}var Ps=(i,e=40)=>new ss(i.map(([t,n])=>new te(t,n)),e);function ol(i,e,t){let n=new Yt,r=i/2e3,a=.002,s=xr(Ps([[r*.62,0],[r,0],[r,a],[r*.62,a]]),Si[t]()),o=xr(new Ii(r*.62,r*.62,a*1.12,32),Si[e](),0);return o.position.y=a/2,n.add(s,o),n}function tT(){let i=new as(.02,1),e=i.attributes.position;for(let r=0;r<e.count;r++){let a=e.getX(r),s=e.getY(r),o=e.getZ(r),l=1+.12*Math.sin(a*310+s*170)+.08*Math.cos(o*260);e.setXYZ(r,a*1.25*l,s*.62*l,o*.95*l)}i.computeVertexNormals();let t=xr(i,Si.piedra());t.position.y=.0125;let n=new Yt;return n.add(t),n}var Yi={R:.0375,f:.008};Yi.rc=(Yi.R*Yi.R+Yi.f*Yi.f)/(2*Yi.f);var sf=i=>Yi.rc-Math.sqrt(Yi.rc*Yi.rc-i*i);function nT(){let i=new Yt,e=[[0,.011],[.006,.0095],[.014,.005],[.02,.0012],[.022,0]],t=xr(Ps(e,28),Si.sal(),5e-4),n=e.map(([a,s])=>[a,s+sf(a)]);for(let a of[.018,.013,.008,.004,0])n.push([a,sf(a)]);let r=xr(Ps(n,28),Si.sal(),5e-4);return r.visible=!1,i.add(t,r),i.userData.formas={plano:t,enVidrio:r},i}function iT(){let i=new Yt;i.add(xr(Ps([[.011,0],[.012,.001],[.019,.03],[.0195,.031],[.0175,.031],[.0105,.004],[0,.0035]],32),Si.porcelana()));let e=xr(new Ii(.0118,.0105,.004,28),Si.brasa(),0);return e.position.y=.0055,i.add(e),i}function rT(){let i=new Yt;i.add(xr(Ps([[0,0],[.038,0],[.04,.004],[.04,.17],[.034,.2],[.015,.226],[.014,.24],[0,.24]],36),Si.agua()));let e=xr(new Ii(.0158,.0158,.016,24),Si.tapa());return e.position.y=.246,i.add(e),i}function aT(){let{R:i,f:e}=Yi,t=[];for(let s=0;s<=14;s++){let o=i*s/14;t.push([o,sf(o)])}let n=new Yt,r=new mt(Ps(t,40),Si.vidrio());r.renderOrder=2;let a=new mt(new os(i-7e-4,7e-4,6,48),Si.plata());return a.rotation.x=Math.PI/2,a.position.y=e,n.add(r,a),n.userData.fondo=3e-4,n}var Ki={vidrio_reloj:{hacer:aT,casa:[-.215,.165],casaCel:[-.165,.165],corto:"Vidrio de reloj"},sal:{hacer:nT,casa:[-.15,.17],casaCel:[-.105,.17],corto:"Sal"},moneda_10:{hacer:()=>ol(28,"plata","oro"),casa:[-.092,.172],casaCel:[-.055,.172],corto:"$10"},moneda_5:{hacer:()=>ol(25.5,"oro","plata"),casa:[-.052,.172],casaCel:[-.02,.172],corto:"$5"},moneda_2:{hacer:()=>ol(23,"oro","plata"),casa:[-.016,.172],casaCel:[.012,.172],corto:"$2"},moneda_1:{hacer:()=>ol(21,"oro","plata"),casa:[.016,.172],casaCel:[.042,.172],corto:"$1"},moneda_50c:{hacer:()=>ol(17,"plata","plata"),casa:[.044,.172],casaCel:[.068,.172],corto:"50¢"},piedra:{hacer:tT,casa:[.092,.168],casaCel:[-.04,.262],corto:"Piedra"},crisol_caliente:{hacer:iT,casa:[.15,.168],casaCel:[.06,.262],corto:"Crisol caliente"},botella_1l:{hacer:rT,casa:[.31,-.12],casaCel:[.3,-.12],corto:"Botella de 1 L"}};function of(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=7,r=()=>(n=n*16807%2147483647)/2147483647;for(let s=0;s<(i?520:150);s++){let o=r()*Math.PI*2,l=Math.sqrt(r())*(i?56:50);t.fillStyle=i?`rgba(250,250,246,${.55+r()*.4})`:`rgba(120,112,98,${.25+r()*.3})`,t.beginPath(),t.arc(64+l*Math.cos(o),64+l*Math.sin(o),.7+r()*(i?1.8:1.2),0,Math.PI*2),t.fill()}let a=new ca(e);return a.colorSpace=un,a}var uv=new Set,hv=window.__avisosError||(window.__avisosError=[]),lf="",yr=null,Ls=null,sT=/ResizeObserver loop|^Script error\.?$|AbortError|The play\(\) request was interrupted|NotAllowedError/,oT=i=>i==null?"error desconocido":typeof i=="string"?i:`${i.name&&i.name!=="Error"?`${i.name}: `:""}${i.message||String(i)}`;function ti(i,e=""){let t=oT(i),n=`${e?`${e}: `:""}${t}`.slice(0,160);return(window.__errores||(window.__errores=[])).push(t),uv.has(n)||(uv.add(n),console.error(`[${lf||"kit"}] ${e}`,i),sT.test(t))?!1:(hv.push(n),pv(),!0)}function dv(i=""){if(lf=i,window.__avisosInstalados)return;window.__avisosInstalados=!0,addEventListener("error",t=>{let n=t.target;if(n&&n!==window&&n.nodeType===1){let r=n.currentSrc||n.src||n.href||"";r&&ti(`no cargó ${String(r).split("/").pop().split("?")[0]}`,"carga");return}ti(t.error||t.message||"error","página")},!0),addEventListener("unhandledrejection",t=>ti(t.reason,"promesa"));let e=0;addEventListener("webglcontextlost",()=>{clearTimeout(e),e=setTimeout(()=>ti("la vista 3D se apagó y no volvió (contexto WebGL perdido)","3D"),4e3)},!0),addEventListener("webglcontextrestored",()=>clearTimeout(e),!0)}function pv(){if(!document.body){addEventListener("DOMContentLoaded",pv,{once:!0});return}if(!yr){document.getElementById("aviso-error")?.remove(),yr=document.createElement("div"),yr.id="aviso-error",yr.setAttribute("role","alert"),yr.style.cssText="position:fixed;left:8px;right:8px;top:8px;z-index:2147483000;max-width:560px;margin:0 auto;padding:10px 12px;background:#fff8e6;color:#3a2a10;border:2px solid #b3541e;border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.35);font:14px/1.35 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;";let e=document.createElement("strong");e.textContent="Algo falló en este dispositivo. Toma captura de pantalla y mándala.",e.style.cssText="display:block;margin:0 34px 6px 0;",Ls=document.createElement("div"),Ls.style.cssText="font:12px/1.35 ui-monospace,Menlo,Consolas,monospace;word-break:break-word;max-height:30vh;overflow:auto;";let t=document.createElement("button");t.type="button",t.textContent="✕",t.setAttribute("aria-label","Cerrar el aviso"),t.style.cssText="position:absolute;top:4px;right:4px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:18px;cursor:pointer;",t.addEventListener("click",()=>{yr.hidden=!0}),yr.append(e,Ls,t),document.body.append(yr)}Ls.textContent="";for(let e of hv.slice(-4)){let t=document.createElement("div");t.textContent=`• ${e}`,Ls.append(t)}let i=document.createElement("div");i.style.opacity=".75",i.textContent=`${lf||"instrumento"} · ${lT()}`,Ls.append(i),yr.hidden=!1}function lT(){let i=navigator.userAgent||"",e=/(?:iPhone OS|CPU OS) ([\d_]+)/.exec(i),t=/Android [\d.]+/.exec(i)?.[0]||(e?`iOS ${e[1].replace(/_/g,".")}`:/Windows|Mac OS X|Linux|CrOS/.exec(i)?.[0]||"?"),n=/(CriOS|FxiOS|EdgA?|SamsungBrowser|Firefox|Chrome)\/[\d]+/.exec(i)?.[0]||/Version\/[\d.]+.*Safari/.exec(i)?.[0]?.replace(/Version\/([\d.]+).*/,"Safari/$1")||"?";return`${t} · ${n} · ${innerWidth}×${innerHeight} @${+(devicePixelRatio||1).toFixed(2)}`}var mv="codice-lienzo-seguro",cT=4096,uT=()=>{try{return localStorage.getItem(mv)==="1"}catch{return!1}},uf=new URLSearchParams(location.search).get("seguro");if(uf==="0")try{localStorage.removeItem(mv)}catch{}var hT={activo:uf==="1"||uf!=="0"&&uT(),porVigia:!1};function fu(i,e=hT.activo){return i.getContext("2d",e?{willReadFrequently:!0}:void 0)}var fv=i=>Math.max(1,Math.min(cT,Math.round(i)));function dT(i,e=i){let t=document.createElement("canvas");return t.width=fv(i),t.height=fv(e),fu(t,!0),t}var cf=null;function pT(i,e=.6){try{if(!i||!i.width||!i.height)return null;cf||(cf=dT(16,16));let t=fu(cf,!0),n=Math.min(i.width,i.height)*e;t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",t.globalAlpha=1,t.imageSmoothingEnabled=!0,t.fillStyle="#000",t.fillRect(0,0,16,16),t.drawImage(i,(i.width-n)/2,(i.height-n)/2,n,n,0,0,16,16);let r=t.getImageData(0,0,16,16).data,a=0,s=0,o=255;for(let l=0;l<r.length;l+=4){let c=(r[l]+r[l+1]+r[l+2])/3;a+=c,c>s&&(s=c),c<o&&(o=c)}return{media:a/256,max:s,min:o}}catch{return null}}var fT=(i,e=14)=>!!i&&i.max<=e;function gv({nombre:i,lienzo:e,debeVerse:t,detalle:n,alFallar:r,espera:a=450}){let s=0,o=0,l=!0,c={fallas:0,ultima:null},u=()=>{s=0;let f=!1;try{f=!!t()}catch{return}if(!f||!l)return;let d=e(),p=pT(d);if(c.ultima=p,!fT(p)||(c.fallas=++o,o>2))return;let v="";try{v=n?.()||""}catch{}ti(`${i} quedó en negro${o>1?" también en modo seguro":""}${v?` (${v})`:""}`,o>1?"campo, 2.ª vez":"campo");try{r?.(o)}catch(g){ti(g,"modo seguro")}},h=()=>{clearTimeout(s);try{l=!!t()}catch{l=!1}s=setTimeout(u,a)};return h.ahora=()=>{l=!0,u()},h.estado=c,h.debe=()=>{try{return!!t()}catch{return!1}},h}function vv({nombre:i,lienzo:e,debeVerse:t=()=>!0,detalle:n}){let r=0,a=0,s=0,o=!1,l={revisiones:0,planas:0,ultima:null},c=(u=performance.now(),h=!1)=>{if(r||(r=u),o||!h&&(a>=3||u-r<[2e3,4e3,14e3][a]))return l;r=u;try{if(!t())return l;let f=e();if(!f||!f.width||f.getBoundingClientRect().width<2)return l;let d=f.getContext("webgl2")||f.getContext("webgl");if(!d||d.isContextLost())return l;let p=[255,255,255,255],v=[0,0,0,0],g=d.drawingBufferWidth,m=d.drawingBufferHeight,b=new Uint8Array(Math.max(g,m)*4),_=S=>{for(let M=0;M<S*4;M++){let y=M&3;b[M]<p[y]&&(p[y]=b[M]),b[M]>v[y]&&(v[y]=b[M])}};for(let S=0;S<12;S++)d.readPixels(0,Math.floor(m*(S+.5)/12),g,1,d.RGBA,d.UNSIGNED_BYTE,b),_(g),d.readPixels(Math.floor(g*(S+.5)/12),0,1,m,d.RGBA,d.UNSIGNED_BYTE,b),_(m);let x=v.every((S,M)=>S-p[M]<=4);if(a++,l.revisiones=a,l.ultima={plano:x,alfa:v[3]},!x)return s=0,l;if(l.planas++,++s>=2){o=!0;let S="";try{S=n?.()||""}catch{}ti(`${i} quedó vacía${S?` (${S})`:""}`,"3D")}}catch{}return l};return c.estado=l,c}var mT=1.25,gT=160;function bv({holgura:i=1.25,cuadros:e=160}={}){mT=Math.max(1,i),gT=Math.max(8,e|0)}var mu=["ligera","media","alta"],gu={ligera:{dpr:1,antialias:!1,contornoMin:.006,dprCampo:1,grano:!1,sombras:!1,lejos:.6,texturas:512,holgura:2,cuadros:24},media:{dpr:1.5,antialias:!0,contornoMin:0,dprCampo:1.5,grano:!0,sombras:!1,lejos:1.5,texturas:1024,holgura:1.5,cuadros:80},alta:{dpr:2,antialias:!0,contornoMin:0,dprCampo:2,grano:!0,sombras:!0,lejos:1/0,texturas:2048,holgura:1.25,cuadros:160}},vT=1e3/24,bT=1e3/12,_T=45,xT=250,yT=3e3;function MT(i){try{let e=i?.getExtension("WEBGL_debug_renderer_info");return String(e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):i?.getParameter(i.RENDERER)||"")}catch{return""}}var ST=/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i,ET=/mali-(4|t[6-8])|adreno \(tm\) (3\d\d|4[0-2]\d|50\d)|powervr (sgx|rogue ge8)|intel.*hd graphics( [2-5]\d{2,3})?\b/i;function TT(){try{let i=document.createElement("canvas");i.width=i.height=1;let e=i.getContext("webgl2")||i.getContext("webgl");return e&&queueMicrotask(()=>e.getExtension("WEBGL_lose_context")?.loseContext()),e}catch{return null}}function wT({gl:i,nav:e=globalThis.navigator||{}}={}){let t=MT(i),n=e.deviceMemory,r=e.hardwareConcurrency||4,a=!!e.connection?.saveData,s="alta",o="equipo con memoria y tarjeta suficientes";return ST.test(t)?(s="ligera",o=`dibujo por software (${t})`):n&&n<=2?(s="ligera",o=`memoria de ${n} GB`):ET.test(t)?(s="ligera",o=`tarjeta de gama baja (${t})`):(n&&n<=4||r<=4||a)&&(s="media",o=a?"ahorro de datos":n&&n<=4?`memoria de ${n} GB`:`${r} núcleos`),{nivel:s,razon:o,gpu:t,mem:n??null,nucleos:r}}function _v({renderer:i,alCambiar:e,buscar:t=globalThis.location?.search||""}={}){let n=new URLSearchParams(t).get("calidad"),r=mu.includes(n)?n:null,a=wT({gl:i?.getContext?.()||TT()}),s={nivel:r||a.nivel,forzada:!!r,deteccion:a,historia:[{nivel:r||a.nivel,razon:r?"?calidad= en el enlace":a.razon,t:0}],get p(){return gu[s.nivel]},dpr(p=globalThis.devicePixelRatio||1){return Math.min(p,gu[s.nivel].dpr)},dprCampo(p=globalThis.devicePixelRatio||1){return Math.min(p,gu[s.nivel].dprCampo)},poner:h,bajar:f,cuadro:d,cps:0},o=0,l=[],c=0;function u(p=!1){let v=gu[s.nivel];if(bv({holgura:v.holgura,cuadros:v.cuadros}),!p)try{e?.(v,s)}catch(g){console.warn("calidad:",g)}}function h(p,v=""){return!mu.includes(p)||p===s.nivel?!1:(s.nivel=p,s.historia.push({nivel:p,razon:v,t:Math.round(performance.now())}),u(),!0)}function f(p="cuadros lentos"){let v=mu.indexOf(s.nivel);return v>0?h(mu[v-1],p):!1}function d(p=performance.now()){let v=p-o;if(o=p,!(v>0)||v>xT||(l.push(v),l.length<_T))return;let g=[...l].sort((b,_)=>b-_),m=g[g.length>>1];s.cps=Math.round(1e3/m),l=[],!(s.forzada||p-c<yT)&&(m>bT&&s.nivel!=="ligera"?(c=p,h("ligera",`${s.cps} cuadros por segundo`)):m>vT&&(c=p,f(`${s.cps} cuadros por segundo`)))}return u(!0),globalThis.__calidad=s,s}function xv(i,e){let t=0;return i?.traverse?.(n=>{for(let r of[].concat(n.material||[]))for(let a of["map","normalMap","roughnessMap","emissiveMap","aoMap"]){let s=r[a],o=s?.image,l=o?.width||0,c=o?.height||0;if(!l||Math.max(l,c)<=e||s.userData?.cvLimitada)continue;let u=e/Math.max(l,c),h=document.createElement("canvas");h.width=Math.max(1,Math.round(l*u)),h.height=Math.max(1,Math.round(c*u)),h.getContext("2d").drawImage(o,0,0,h.width,h.height),s.image=h,s.userData={...s.userData,cvLimitada:!0},s.needsUpdate=!0,t++}}),t}function hf(i,e){let t=0;return i?.traverse?.(n=>{if(n.userData?.cvContornoJunto){n.material.uniforms.uMinRadio.value=e>0?e:0;return}if(!n.userData?.cvContorno)return;let r=n.geometry;if(!r)return;r.boundingSphere||r.computeBoundingSphere();let a=n.scale.clone();n.getWorldScale(a);let s=r.boundingSphere.radius*Math.max(a.x,a.y,a.z),o=!(e>0&&s<e);n.visible!==o&&(n.visible=o),o||t++}),t}var vu=(i,e,t)=>Math.min(t,Math.max(e,i)),Mv=()=>performance.now(),yv=i=>i?.timeStamp>0?i.timeStamp:Mv(),AT=i=>{let e=i.getCoalescedEvents?.();return e&&e.length>1?e:[i]},Sv=(i,...e)=>{try{return i?.(...e)}catch(t){console.warn("gestos:",t);return}};function Ev({centro:i,angulo:e=null,min:t=0,max:n=90,ganancia:r=1,sentido:a=1,valor:s,poner:o,muesca:l=15,zonaMuerta:c=14,alTope:u}={}){let h={tope:null,girado:0,activo:!1,tomar:p,mover:v,soltar:g},f=null;function d(m){if(e)return e(m);let b=i(),_=m.clientX-b.x,x=m.clientY-b.y;return Math.hypot(_,x)<c?null:Math.atan2(x,_)*180/Math.PI}function p(m){h.activo=!0,h.girado=0,f=d(m);let b=s();h.tope=b<=t?"min":b>=n?"max":null}function v(m){if(!h.activo)return;let b=d(m);if(b===null){f=null;return}if(f===null){f=b;return}let _=(b-f+540)%360-180;if(f=b,!_||Math.abs(_)>90)return;_=vu(_,-30,30),h.girado+=Math.abs(_);let x=s(),S=vu(x+_*r*a,t,n),M=S<=t?"min":S>=n?"max":null;S!==x&&(o(S),!M&&l&&Math.floor(x/l)!==Math.floor(S/l)&&Kt(4)),M&&M!==h.tope&&(Kt(18),Sv(u,M)),h.tope=M}function g(){h.activo=!1,f=null}return h}function Tv({minimo:i=14,alPasar:e}={}){let t={activo:!1,pasadas:0,recorrido:0,vel:0,get quieto(){return t.activo?Mv()-o:0},tomar:c,mover:u,soltar:f},n=null,r=null,a=0,s=0,o=0,l=[];function c(d){t.activo=!0,t.pasadas=0,t.recorrido=0,t.vel=0,n={x:d.clientX,y:d.clientY},r=null,a=0,s=0,o=yv(d),l=[[o,d.clientX,d.clientY]]}function u(d){for(let p of AT(d))h(p)}function h(d){if(!t.activo)return;let p=d.clientX-n.x,v=d.clientY-n.y,g=Math.hypot(p,v),m=yv(d);if(g<3)return;for(o=m,t.recorrido+=g,n={x:d.clientX,y:d.clientY},l.push([m,d.clientX,d.clientY]);l.length>2&&m-l[0][0]>300;)l.shift();let b=l[0];if(t.vel=Math.hypot(d.clientX-b[1],d.clientY-b[2])/Math.max(16,m-b[0]),!r){r={x:p/g,y:v/g},a=1,s=g;return}let _=p*r.x+v*r.y,x=Math.sign(_)||a;if(x===a){s+=Math.abs(_);let S=a*.15;r={x:r.x+p/g*S,y:r.y+v/g*S};let M=Math.hypot(r.x,r.y);r.x/=M,r.y/=M;return}s>=i&&(t.pasadas++,Kt(6),Sv(e,t.pasadas)),a=x,s=Math.abs(_)}function f(){t.activo=!1}return t}function wv({contenedor:i,marcas:e=[],radio:t=5,factor:n=.2,menor:r=1,mayor:a=10,unidad:s="",vertical:o=!0,valor:l,etiqueta:c="Lupa de la escala",tam:u=108,ventana:h=t*2.2,colores:f={papel:"#fbf8f1",tinta:"#1c2333",marca:"#d9694f",liquido:"rgba(110, 178, 232, .55)",menisco:"#3f7fb8"}}={}){let d=document.createElement("canvas");d.className="kit-fino",d.hidden=!0,d.setAttribute("role","img"),d.setAttribute("aria-label",c),Object.assign(d.style,{position:"absolute",width:`${u}px`,height:`${u}px`,borderRadius:"50%",pointerEvents:"none",zIndex:"6",boxShadow:"0 6px 18px rgba(20, 26, 40, .35)",border:`3px solid ${f.tinta}`,boxSizing:"border-box",background:f.papel}),i?.appendChild(d);let p=Math.max(0,-Math.floor(Math.log10(r)+1e-9)),v={cerca:!1,marca:null,el:d,factor:_,arrastre:M=>M*_(),ver:x,visible:()=>!d.hidden,pintar:S,quitar:()=>d.remove()},g=0,m=null;function b(M){let y=null;for(let T of e)(y===null||Math.abs(T-M)<Math.abs(y-M))&&(y=T);return y}function _(M=l()){let y=b(M);if(y===null)return 1;let T=Math.abs(M-y);return T>=t?1:n+(1-n)*Math.max(0,(T/t-.6)/.4)}function x(M,y=null){let T=l(),P=b(T),R=P!==null&&Math.abs(T-P)<t;R&&!v.cerca&&M&&Kt(6),M&&R&&m!==null&&P!==null&&(m-P)*(T-P)<=0&&m!==T&&Kt(14),m=T,v.cerca=R,v.marca=P;let H=!!M&&R;if(d.hidden===H&&(d.hidden=!H),!!H){if(y&&i){let N=i.getBoundingClientRect(),B=vu(y.x-N.left-u/2,6,N.width-u-6),j=vu(y.y-N.top-u/2,6,N.height-u-6);d.style.left=`${Math.round(B)}px`,d.style.top=`${Math.round(j)}px`}S()}}function S(){if(d.hidden)return;let M=Math.min(devicePixelRatio||1,2),y=Math.round(u*M);g!==y&&(d.width=d.height=g=y);let T=fu(d),P=y/108,R=l(),H=b(R);T.setTransform(1,0,0,1,0,0),T.clearRect(0,0,y,y),T.save(),T.beginPath(),T.arc(y/2,y/2,y/2,0,Math.PI*2),T.clip(),T.fillStyle=f.papel,T.fillRect(0,0,y,y);let N=H??R,B=y/h,j=U=>o?y/2-(U-N)*B:y/2+(U-N)*B;if(o){let U=j(R);T.fillStyle=f.liquido,T.beginPath(),T.moveTo(0,y),T.lineTo(0,U-5*P),T.quadraticCurveTo(y/2,U+5*P,y,U-5*P),T.lineTo(y,y),T.closePath(),T.fill(),T.strokeStyle=f.menisco,T.lineWidth=2*P,T.beginPath(),T.moveTo(0,U-5*P),T.quadraticCurveTo(y/2,U+5*P,y,U-5*P),T.stroke()}T.strokeStyle=f.tinta,T.fillStyle=f.tinta,T.textBaseline="middle",T.textAlign=o?"left":"center",T.font=`700 ${Math.round(15*P)}px system-ui, sans-serif`;let Y=Math.ceil((N-h/2)/r-1e-9),q=Math.floor((N+h/2)/r+1e-9);for(let U=Y;U<=q;U++){let V=+(U*r).toFixed(p+2),oe=j(V),de=Math.abs(V/a-Math.round(V/a))<1e-6,Te=Math.abs(V/(a/2)-Math.round(V/(a/2)))<1e-6,J=(de?34:Te?26:18)*P,he=e.some(me=>Math.abs(me-V)<1e-6);T.strokeStyle=he?f.marca:f.tinta,T.lineWidth=(he?3.4:de?2.4:1.4)*P,T.beginPath(),o?(T.moveTo(10*P,oe),T.lineTo(10*P+J,oe)):(T.moveTo(oe,y-10*P),T.lineTo(oe,y-10*P-J)),T.stroke(),(de||he)&&(T.fillStyle=he?f.marca:f.tinta,o?T.fillText(V.toFixed(p),50*P,oe):T.fillText(V.toFixed(p),oe,y-56*P))}if(!o){let U=j(R);T.strokeStyle=f.menisco,T.lineWidth=3*P,T.beginPath(),T.moveTo(U,12*P),T.lineTo(U,y-12*P),T.stroke()}T.restore(),d.setAttribute("aria-label",`${c}: ${R.toFixed(p)}${s?` ${s}`:""}`)}return v}var RT=40,bu=new mi,Av=new te,Kr=new w,ll=new xt,Is=new cn,df=i=>{for(let e=i;e;e=e.parent)if(!e.visible)return!1;return!0},pf=new w,Rv=new w;function CT(i,e,t){if(i.updateMatrixWorld(),Kr.copy(t).applyMatrix4(i.matrixWorldInverse).z>=0)return 0;let n=e.getBoundingClientRect();return Rv.setFromMatrixColumn(i.matrixWorld,0).normalize().multiplyScalar(.01),Kr.copy(t).project(i),pf.copy(t).add(Rv).project(i),Math.hypot((pf.x-Kr.x)/2*n.width,(pf.y-Kr.y)/2*n.height)/.01}function PT(i,e,t){let n=e.getBoundingClientRect();return Kr.copy(t).project(i),Kr.z>1?null:{x:n.left+(Kr.x+1)/2*n.width,y:n.top+(1-Kr.y)/2*n.height}}function LT(i,e=null){if(!i.length)return null;let t=n=>e!=null&&(Array.isArray(e)?e.includes(n.id):n.id===e)?0:1;return[...i].sort((n,r)=>{if(t(n)!==t(r))return t(n)-t(r);if(!!n.directo!=!!r.directo)return n.directo?-1:1;if(n.directo){let a=n.tamPx||0,s=r.tamPx||0;return Math.abs(a-s)>.15*Math.max(a,s)?a-s:(n.dist??0)-(r.dist??0)}return(n.distPx??0)-(r.distPx??0)})[0]}function IT({camara:i,lienzo:e,x:t,y:n,piezas:r,tapan:a=[],minPx:s=RT}){let o=e.getBoundingClientRect();Av.set((t-o.left)/o.width*2-1,-((n-o.top)/o.height)*2+1),i.updateMatrixWorld(),bu.setFromCamera(Av,i);let l=a.length?bu.intersectObjects(a,!1).find(u=>df(u.object))?.distance??1/0:1/0,c=[];for(let u of r){if(u.activa===!1)continue;let h=(u.nodos||[]).filter(df);if(!h.length&&!(u.zonas||[]).length)continue;ll.makeEmpty();for(let b of h)ll.expandByObject(b);for(let b of u.zonas||[])ll.expandByObject(b);if(ll.isEmpty())continue;ll.getBoundingSphere(Is);let f=PT(i,e,Is.center);if(!f)continue;let d=Is.radius*CT(i,e,Is.center),p=Math.hypot(t-f.x,n-f.y),v=h.length?bu.intersectObjects(h,!0).find(b=>df(b.object)):null,g=(u.zonas||[]).length?bu.intersectObjects(u.zonas,!1)[0]:null,m=v&&a.includes(v.object);v?c.push({id:u.id,directo:m||v.distance<=l+1e-5,tamPx:d,dist:v.distance,distPx:p,punto:v.point}):g?c.push({id:u.id,directo:!1,tamPx:d,dist:g.distance,distPx:p,punto:g.point}):p<=Math.max(s/2,0)&&d<s/2&&c.push({id:u.id,directo:!1,tamPx:d,dist:Is.center.distanceTo(i.position),distPx:p,punto:Is.center.clone()})}return c}function Cv(i){return LT(IT(i),i.paso??null)}var Iv="cv-manos",Dv="cv-manos-estilo",DT=()=>{try{let i=localStorage.getItem(Dv);return Jr[i]?i:"holograma"}catch{return"holograma"}},Jr={suave:{azul:"#cfe4ff",claro:"#ffffff",fresP:.9,fres:.35,base:.13,inter:0,halo:.1,esc:0,escV:0,resp:.35,gan:.9,aditiva:!0,dibuja:!1,desvanece:.6,chispas:0,chispasV:1,chispasVida:.9},cristal:{azul:"#dbe7ef",claro:"#ffffff",fresP:5,fres:.55,base:.2,inter:0,halo:0,esc:0,escV:0,resp:0,gan:.85,aditiva:!1,dibuja:!1,desvanece:.3,chispas:12,chispasV:.35,chispasVida:1.6},holograma:{azul:"#3fb6ff",claro:"#d6f3ff",fresP:3,fres:1.5,base:.02,inter:.12,halo:.25,esc:.9,escV:6,resp:0,gan:.5,aditiva:!0,dibuja:!0,desvanece:.25,chispas:1,chispasV:1,chispasVida:.9}},NT=()=>{try{return/[?&]manos=0\b/.test(location.search)?!1:localStorage.getItem(Iv)!=="0"}catch{return!0}},Pv=`
#include <common>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
varying vec3 vN; varying vec3 vPV; varying vec3 vLoc;
void main() {
  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <morphtarget_vertex>
  #include <skinning_vertex>
  vLoc = (uMano * vec4(transformed, 1.0)).xyz;
  vN = normalize(normalMatrix * objectNormal);
  vec4 mv = modelViewMatrix * vec4(transformed, 1.0);
  #ifdef HALO
  mv.xyz += vN * 0.0022;   // el halo: la piel inflada 2.2 mm (en metros del mundo)
  #endif
  vPV = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`.replace("#include <common>",`#include <common>
uniform mat4 uMano;`),Lv=`
uniform float uT, uInt, uAparece, uDestello, uVida, uParpadeo, uHueco, uFresP, uFres, uBase, uInter, uHalo, uEsc, uEscV, uResp, uGan;
uniform vec2 uDedo; uniform vec3 uAzul, uClaro;
varying vec3 vN; varying vec3 vPV; varying vec3 vLoc;
void main() {
  float ndv = abs(dot(normalize(vN), normalize(-vPV)));
  #ifdef SIMPLE
  // mano 1 (calidad ligera): el shader de la ronda 2, más barato (sin interior, sin antialias del borde, escáner con seno)
  float f = pow(1.0 - ndv, uFresP), aa = 1.0, inter = 0.0;
  float esc = uEsc * smoothstep(0.9, 1.0, 0.5 + 0.5 * sin(vLoc.y * 260.0 + uT * uEscV * 0.25));
  #else
  float f = pow(1.0 - ndv, uFresP);
  // escáner: líneas finas (≈1 px, con antialias) cada 6 mm que bajan a uEscV mm/s; se apagan si quedarían más juntas que los pixeles
  float yl = vLoc.y * 160.0 + uT * uEscV * 0.16, ph = fract(yl), lw = max(fwidth(yl), 1e-4);
  float esc = uEsc * (1.0 - smoothstep(0.0, lw * 1.2, min(ph, 1.0 - ph))) * (1.0 - smoothstep(0.15, 0.4, lw));
  // borde sin pixelado: el último pixel de la silueta se desvanece (ancho según la densidad de pixeles, por fwidth)
  float aa = smoothstep(0.0, 0.06, ndv);   // (fwidth(ndv) apagaba los pliegues interiores)
  // interior: transparencia degradada (más hacia los bordes de cada dedo y hacia las puntas) que deja ver la forma
  float inter = uInter * (0.35 + 0.65 * smoothstep(-0.02, 0.17, vLoc.y)) * (0.25 + 0.75 * pow(1.0 - ndv, 0.7));
  #endif
  float resp = 1.0 - uResp * (0.5 + 0.5 * sin(uT * 2.0944));                            // respira: un ciclo cada 3 s
  float frente = uAparece * 0.30 - 0.07;                                              // se dibuja de la muñeca a las puntas
  float dib = smoothstep(frente, frente - 0.015, vLoc.y);
  float borde = smoothstep(0.012, 0.0, abs(vLoc.y - frente)) * (1.0 - step(0.999, uAparece));
  float k = (0.45 + 0.55 * uInt + uDestello) * mix(1.0, 0.25 + 0.75 * step(0.5, fract(uT * 14.0)), uParpadeo);
  #ifdef HALO
  float a = uHalo * pow(ndv, 2.5) * k * dib * uVida * uGan * resp;                      // brillo suave alrededor (cara de atrás de la cáscara)
  #else
  float a = (uBase + inter + uFres * f + 0.22 * esc + borde) * k * dib * uVida * uGan * resp * aa;
  #endif
  a *= smoothstep(uHueco * 0.6, uHueco, distance(gl_FragCoord.xy, uDedo));         // nunca tapa el dedo
  vec3 c = mix(uAzul, uClaro, clamp(f * 0.6 + uDestello + borde, 0.0, 1.0)) * (0.7 + 0.8 * uInt);
  gl_FragColor = vec4(min(c, vec3(1.0)), clamp(a, 0.0, 1.0));                         // aditiva: el alfa también suma (lienzo transparente)
}`;function Nv({escena:i,renderer:e,cargador:t,url:n,particulas:r=120,escala:a=1,lado:s="der"}={}){let o={uT:{value:0},uInt:{value:.5},uAparece:{value:0},uDestello:{value:0},uVida:{value:1},uParpadeo:{value:0},uHueco:{value:0},uFresP:{value:2},uFres:{value:.9},uBase:{value:.03},uInter:{value:0},uHalo:{value:0},uEsc:{value:1},uEscV:{value:1.5},uResp:{value:0},uGan:{value:1},uDedo:{value:new te(-1e4,-1e4)},uMano:{value:new He},uAzul:{value:new Fe("#3fb6ff")},uClaro:{value:new Fe("#d6f3ff")}},l=new Ht({uniforms:o,vertexShader:Pv,fragmentShader:Lv,transparent:!0,depthWrite:!1,blending:gi,side:Ui}),c=new Ht({uniforms:o,vertexShader:Pv,fragmentShader:Lv,transparent:!0,depthWrite:!1,blending:gi,side:Zt,defines:{HALO:""}}),u=new Yt;u.name="mano_holograma",u.visible=!1,u.scale.set(s==="izq"?-a:a,a,a);let h={lista:!1,visible:!1,encendida:NT(),poseActual:null,cargar:oe,mostrar:me,pose:he,colocar:be,intensidad:ue,destello:_e,parpadeo:Se,dedo:ut,soltar:se,demo:ye,cortarDemo:Ve,paso:rt,encender:nt,agarre:Ae,orientar:I,orientarDesde:Z,orientarEje:O,peligro:Ie,raiz:u,enDemo:()=>!!y,estilo:DT(),ponerEstilo:j,puntoAgarre:()=>h.lista?Ae().clone().multiply(u.scale).applyQuaternion(u.quaternion).add(u.position):null,puntos:(Q=25)=>{if(!d)return[];d.updateMatrixWorld(!0);let Ee=d.geometry.attributes.position,xe=[];for(let F=0;F<Ee.count;F+=Q)xe.push(d.getVertexPosition(F,new w).applyMatrix4(d.matrixWorld));return xe},huesos:()=>({...g?Object.fromEntries(g.huesos.map(Q=>[Q.nombre,Q.b.getWorldPosition(new w).toArray().map(Ee=>+Ee.toFixed(4))])):{},ejes:[[1,0,0],[0,1,0],[0,0,1]].map(Q=>new w(...Q).applyQuaternion(u.quaternion).toArray().map(Ee=>+Ee.toFixed(2))),eje:q[h.poseActual]?.toArray()}),estado:()=>({lista:h.lista,visible:h.visible,encendida:h.encendida,pose:h.poseActual,peso:+(V[h.poseActual]||0).toFixed(2),fase:_,demo:!!y,int:+o.uInt.value.toFixed(2),meta:S,destello:+o.uDestello.value.toFixed(2),destellos:Ke,parpadeo:o.uParpadeo.value,chispas:X.visible,dedo:o.uDedo.value.toArray(),hueco:o.uHueco.value,pos:u.position.toArray(),estilo:h.estilo,lado:s,uVida:+o.uVida.value.toFixed(2),chispasN:R,largo:h.lista?+B().toFixed(3):0,peligro:f>0,color:"#"+o.uAzul.value.getHexString()})},f=0,d=null,p=null,v=null,g=null,m=null,b=null,_="oculta",x=0,S=.5,M=0,y=null,T=-1,P=!0,R=0,H=new w,N=new Mt,B=()=>{u.updateMatrixWorld(!0);let Q=new He().copy(u.matrixWorld).invert().multiply(d.matrixWorld),Ee=d.geometry.attributes.position,xe=new w,F=0;for(let $e=0;$e<Ee.count;$e++)F=Math.max(F,(d.isSkinnedMesh?d.getVertexPosition($e,xe):xe.fromBufferAttribute(Ee,$e)).applyMatrix4(Q).y);return F*Math.abs(u.scale.y)};function j(Q){let Ee=Jr[Q]||Jr.holograma;h.estilo=Jr[Q]?Q:"holograma";try{localStorage.setItem(Dv,h.estilo)}catch{}o.uAzul.value.set(Ee.azul),o.uClaro.value.set(Ee.claro);for(let[xe,F]of[["uFresP","fresP"],["uFres","fres"],["uBase","base"],["uInter","inter"],["uHalo","halo"],["uEsc","esc"],["uEscV","escV"],["uResp","resp"],["uGan","gan"]])o[xe].value=Ee[F];l.blending=Ee.aditiva?gi:fa,l.needsUpdate=!0,v&&(v.visible=Ee.halo>0),k.color.set(Ee.aditiva?"#7fd4ff":"#eef6ff")}let Y={},q={},U={},V={};function oe(){return m||(m=new Promise(Q=>t.load(n,Ee=>{if(Ee.scene.traverse(xe=>{xe.isMesh&&(d=xe),xe.name==="mano"&&(p=xe)}),!d){Q(!1);return}for(let[xe,F]of Object.entries(p?.userData||{}))xe.startsWith("cv_")&&((xe.endsWith("_eje")?q:Y)[xe.slice(3).replace(/_eje$/,"")]=new w(...F));d.material=l,d.frustumCulled=!1,d.renderOrder=20;for(let xe of Object.keys(d.morphTargetDictionary||{}))U[xe]=0,V[xe]=0;if(d.isSkinnedMesh&&p?.userData?.poses?de(Ee.scene,p.userData.poses):(l.defines={SIMPLE:""},l.needsUpdate=!0),u.add(Ee.scene),i.add(u),i.add(X),h.lista=!0,b){let xe=b;b=null,me(xe.pose,xe.peso)}Q(!0)},void 0,()=>Q(!1))),m)}function de(Q,Ee){Q.updateMatrixWorld(!0);let xe=je=>{let et=0;for(;je.parent;)et++,je=je.parent;return et},F=[...d.skeleton.bones].sort((je,et)=>xe(je)-xe(et)).map(je=>({b:je,nombre:je.name,reposo:je.getWorldQuaternion(new Mt),padreW:je.parent.getWorldQuaternion(new Mt),w:new Mt,padre:null}));for(let je of F)je.padre=F.find(et=>et.b===je.b.parent)||null;let $e={};for(let[je,et]of Object.entries(Ee)){$e[je]={};for(let[qt,Dt]of Object.entries(et))$e[je][qt]=new Mt(...Dt);U[je]=0,V[je]=0}g={huesos:F,tabla:$e},v=d.clone(),v.material=c,v.renderOrder=19,v.frustumCulled=!1,v.visible=Jr[h.estilo].halo>0,d.parent.add(v)}let Te=new Mt;function J(){for(let Q of g.huesos){let Ee=0,xe=0,F=0,$e=0,je=0;for(let[et,qt]of Object.entries(g.tabla)){let Dt=U[et],Nt=qt[Q.nombre];Dt>1e-4&&(je+=Dt,Nt?(Ee+=Dt*Nt.x,xe+=Dt*Nt.y,F+=Dt*Nt.z,$e+=Dt*Nt.w):$e+=Dt)}$e+=Math.max(0,1-je),Te.set(Ee,xe,F,$e).normalize(),Q.w.copy(Te).multiply(Q.reposo),Q.b.quaternion.copy(Q.padre?Q.padre.w:Q.padreW).invert().multiply(Q.w)}}function he(Q,Ee=1){h.lista&&!(Q in V)&&(Q={aros:"pellizcar",cerillo:"pellizcar",mango:"apretar"}[Q]||Q),h.poseActual=Q;for(let xe of Object.keys(V))V[xe]=xe===Q?Ee:0}function me(Q,Ee=1){if(h.encendida){if(!h.lista){b={pose:Q,peso:Ee},oe();return}if(he(Q,Ee),_==="oculta"||_==="deshace"){for(let xe of Object.keys(V))U[xe]=V[xe];_="aparece",x=0,o.uAparece.value=0,o.uVida.value=1,o.uDestello.value=0,T=-1,P=!0}u.visible=!0,h.visible=!0}}let ge=new w;function Ae(Q=h.poseActual){return Y[Q]||ge.set(0,.1,-.05)}function be(Q,Ee){h.lista&&(Ee?N.copy(Ee):N.copy(u.quaternion),H.copy(Q).sub(Ae().clone().multiply(u.scale).applyQuaternion(N)),(P||y)&&(u.quaternion.copy(N),u.position.copy(H),P=!1))}let Le=new Mt,pe=new He,Ce=new w,ne=new w,fe=new w;function I(Q,Ee=0){Q.updateMatrixWorld(),pe.extractRotation(Q.matrixWorld),pe.extractBasis(Ce,ne,fe);let xe=.6+Ee,F=ne.clone().multiplyScalar(Math.cos(xe)).addScaledVector(Ce,-Math.sin(xe)),$e=F.clone().cross(fe);return Le.setFromRotationMatrix(pe.makeBasis($e,F,fe))}function Z(Q,Ee,xe=0){Q.updateMatrixWorld(),pe.extractRotation(Q.matrixWorld),pe.extractBasis(Ce,ne,fe);let F=Ee.clone().normalize().negate(),$e=fe.clone().addScaledVector(F,-fe.dot(F));return $e.lengthSq()<1e-6&&$e.set(0,1,0).addScaledVector(F,-F.y),$e.normalize(),xe&&$e.applyAxisAngle(F,xe),Le.setFromRotationMatrix(pe.makeBasis(F.clone().cross($e),F,$e))}let A=new He,E=new He,D=new w(0,-1,0),W=new Mt,z=(Q,Ee,xe)=>(Ce.copy(Ee).normalize(),ne.copy(xe).addScaledVector(Ce,-xe.dot(Ce)).normalize(),Q.makeBasis(Ce,ne,fe.crossVectors(Ce,ne))),K=new w(1,0,0),ie=new w;function O(Q,Ee,xe,F,$e=null){let je=q[h.poseActual];if(!je||!xe)return Z(Q,xe||Ee);z(A,je,$e?K:D).transpose();let et=-2;for(let qt of[1,-1])for(let Dt of $e?[1,-1]:[qt]){W.setFromRotationMatrix(z(E,ie.copy(Ee).multiplyScalar(Dt),$e?ge.copy($e).multiplyScalar(qt):xe).multiply(A));let Nt=fe.set(0,0,1).applyQuaternion(W).dot(F||ne.setFromMatrixColumn(Q.matrixWorld,2));$e&&(Nt=Nt*.1+fe.copy(D).applyQuaternion(W).dot(xe)),Nt>et&&(et=Nt,Le.copy(W))}return Le}let ae=new Fe("#ff3b30"),we=new Fe("#ffd2cc");function Ie(Q=1500){f=Q/1e3,o.uAzul.value.copy(ae),o.uClaro.value.copy(we)}function ue(Q){S=Math.min(1,Math.max(0,Q))}let Ke=0;function _e(){T=0,Ke++}function Se(Q=450){M=Q/1e3}function ut(Q,Ee){if(Q==null){o.uDedo.value.set(-1e4,-1e4);return}let xe=e.domElement.getBoundingClientRect(),F=e.domElement.width/(xe.width||1);o.uDedo.value.set((Q-xe.left)*F,(xe.bottom-Ee)*F),o.uHueco.value=36*F}let tt=r,Me=new Float32Array(tt*3),ze=new Float32Array(tt*3),Je=new vt;Je.setAttribute("position",new Vt(Me,3));let k=new Br({color:"#7fd4ff",size:3,sizeAttenuation:!1,transparent:!0,depthWrite:!1,blending:gi}),X=new zr(Je,k);X.visible=!1,X.frustumCulled=!1,X.renderOrder=21;let ce=0,ve=.9;function se(){if(y&&(y=null),!h.visible||_==="deshace")return;_="deshace",x=0;let Q=Jr[h.estilo];if(R=Q.chispas===1?tt:Math.min(tt,Q.chispas),!R)return;d.updateMatrixWorld(!0);let Ee=d.geometry.attributes.position,xe=new w;for(let F=0;F<tt;F++){if(F>=R){Me.set([0,-1e3,0],F*3),ze.set([0,0,0],F*3);continue}d.getVertexPosition(Math.floor(Math.random()*Ee.count),xe).applyMatrix4(d.matrixWorld),Me.set([xe.x,xe.y,xe.z],F*3);let $e=Q.chispasV;ze.set([(Math.random()-.5)*.03*$e,(.04+Math.random()*.06)*$e,(Math.random()-.5)*.03*$e],F*3)}Je.attributes.position.needsUpdate=!0,ce=ve=Q.chispasVida,X.visible=!0,k.opacity=1}function ye({pose:Q,ms:Ee=1800,cuadro:xe}){h.encendida&&(y={t:0,ms:Ee,cuadro:xe},me(Q))}function Ve(){y&&(y=null,se())}function nt(Q){h.encendida=!!Q;try{localStorage.setItem(Iv,Q?"1":"0")}catch{}Q||(y=null,_="oculta",u.visible=!1,h.visible=!1,X.visible=!1,ce=0)}function rt(Q){let Ee=!1;if(f>0&&(f-=Q)<=0){Ee=!0;let je=Jr[h.estilo];o.uAzul.value.set(je.azul),o.uClaro.value.set(je.claro)}if(ce>0){ce-=Q;for(let je=0;je<tt*3;je+=3)Me[je]+=ze[je]*Q,Me[je+1]+=ze[je+1]*Q,Me[je+2]+=ze[je+2]*Q,ze[je+1]+=.02*Q;Je.attributes.position.needsUpdate=!0,k.opacity=Math.max(0,ce/ve),ce<=0&&(X.visible=!1),Ee=!0}if(!h.visible)return Ee;if(x+=Q,o.uT.value+=Q,y){y.t+=Q*1e3;let je=Math.min(1,y.t/y.ms);try{y.cuadro(je)}catch(et){console.warn("manos:",et)}je>=1&&(y=null,se())}let xe=Jr[h.estilo],F=xe.desvanece;_==="aparece"&&(xe.dibuja?o.uAparece.value=Math.min(1,x/.25):(o.uAparece.value=1,o.uVida.value=Math.min(1,x/F)),x>=(xe.dibuja?.25:F)&&(_="activa",o.uVida.value=1)),_==="deshace"&&(o.uVida.value=Math.max(0,1-x/F),x>=F&&(_="oculta",u.visible=!1,h.visible=!1));let $e=1-Math.exp(-Q*25);if(u.position.lerp(H,$e),u.quaternion.slerp(N,$e),o.uInt.value+=(S-o.uInt.value)*Math.min(1,Q*8),T>=0&&(T+=Q,o.uDestello.value=T<.9?.35*Math.sin(Math.PI*T/.9):0,T>=.9&&(T=-1)),M=Math.max(0,M-Q),o.uParpadeo.value=M>0?1:0,d){let je=d.morphTargetInfluences,et=d.morphTargetDictionary;for(let qt of Object.keys(V))U[qt]+=(V[qt]-U[qt])*Math.min(1,Q*12),je&&qt in et&&(je[et[qt]]=U[qt]);g&&J(),u.updateMatrixWorld(!0),o.uMano.value.copy(u.matrixWorld).invert().multiply(d.matrixWorld)}return!0}return j(h.estilo),h}lu("mechero",{cerillo:{archivo:"mechero/sonidos/cerillo",gan:.8},encendido:{archivo:"mechero/sonidos/encendido",gan:1.2,cada:400},collarin:{archivo:"mechero/sonidos/collarin",continuo:!0,gan:.45},"llave-gas":{continuo:!0,gan:.35,tono:700},gas:{archivo:"mechero/sonidos/gas",continuo:!0,gan:.6},flama:{archivo:"flama",continuo:!0,gan:1.44},rugido:{continuo:!0,gan:.9,tono:170}});var Ta={quema:49,aviso:44},Ov="Todavía se siente caliente: espera a que se enfríe un poco más.";var MP=new Fe,SP=new Fe;var OT=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,FT=`
uniform sampler2D uTex, uFirme; uniform vec2 uRes; uniform float uT, uFuerza;
varying vec2 vUv;
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float lado = sin(3.14159 * vUv.x);
  float alto = smoothstep(0.0, 0.18, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y));
  float a = uFuerza * lado * lado * alto;
  float y = vUv.y * 9.0 - uT * 5.5;
  vec2 d = vec2(sin(y * 2.3 + vUv.x * 7.0) + 0.6 * sin(y * 5.1 - vUv.x * 3.0), 0.5 * cos(y * 3.7 + vUv.x * 5.0));
  // 18 dic (Gato: «demasiado fuerte, el tubo se ve doblado»): ≈ 1.1 px en un cel de 900 px de alto (antes 2.5), y lo que se
  // sostiene no se deforma: ni sus pixeles se corren ni se traen pixeles suyos a los de junto (uFirme: su silueta)
  vec2 o = d * a * 1.1 * (uRes.y / 900.0) / uRes;
  float firme = max(texture2D(uFirme, uv).r, texture2D(uFirme, uv + o).r);
  gl_FragColor = texture2D(uTex, uv + o * (1.0 - smoothstep(0.0, 0.5, firme)));
}`,UT=`
uniform sampler2D uTex; varying vec2 vUv;
void main() { gl_FragColor = texture2D(uTex, vUv); }`;function Fv(i){let e=new Or,t=new Map,n=new te,r=new w,a=null,s=null,o=performance.now(),l=1,c=new $t({color:16777215}),u=new Fr(new Uint8Array([0,0,0,255]),1,1);u.needsUpdate=!0;let h=!1,f=new Di(1,1).translate(0,.5,0),d=new mt(new Di(2,2),new Ht({vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:UT,depthTest:!1,depthWrite:!1,blending:Bi,uniforms:{uTex:{value:null}}}));d.frustumCulled=!1;let p=new Or;p.add(d);let v={activo:!0,fuente(g){if(t.has(g))return t.get(g);let m=new Ht({vertexShader:OT,fragmentShader:FT,depthTest:!1,depthWrite:!1,blending:Bi,uniforms:{uTex:{value:null},uFirme:{value:u},uRes:{value:new te(1,1)},uT:{value:0},uFuerza:{value:0}}}),b=new mt(f,m);b.visible=!1,b.frustumCulled=!1,b.name="temblor_"+g,e.add(b);let _={malla:b,poner({base:x,alto:S,ancho:M,fuerza:y}){b.visible=y>.01,b.visible&&(b.position.copy(x),b.scale.set(M,S,1),m.uniforms.uFuerza.value=Math.min(1,y))},apagar(){b.visible=!1},get fuerza(){return b.visible?m.uniforms.uFuerza.value:0}};return t.set(g,_),_},firme(g){g?.traverse(m=>{m.isMesh&&m.material?.visible!==!1&&(m.layers.enable(l),h=!0)})},hay(){if(!v.activo)return!1;for(let g of t.values())if(g.malla.visible)return!0;return!1},pintar(g,m,b=!1){if(!v.hay()&&!b)return i.render(g,m),!1;i.getDrawingBufferSize(n),(!a||a.width!==n.x||a.height!==n.y)&&(a?.dispose(),a=new gn(n.x,n.y,{samples:i.getContext().getContextAttributes().antialias?4:0}),a.isXRRenderTarget=!0,a.texture.colorSpace=un,a.texture.internalFormat="RGBA8"),i.setRenderTarget(a),i.render(g,m),i.setRenderTarget(null);let _=a.texture;if(d.material.uniforms.uTex.value=_,i.render(p,m),!v.hay())return!1;let x=u;if(h){let y=Math.ceil(n.x/2),T=Math.ceil(n.y/2);(!s||s.width!==y||s.height!==T)&&(s?.dispose(),s=new gn(y,T));let P=g.background,R=g.overrideMaterial,H=m.layers.mask;g.background=null,g.overrideMaterial=c,m.layers.set(l),i.setRenderTarget(s),i.clear(),i.render(g,m),i.setRenderTarget(null),g.background=P,g.overrideMaterial=R,m.layers.mask=H,x=s.texture}let S=(performance.now()-o)/1e3;m.getWorldPosition(r);for(let y of t.values()){if(!y.malla.visible)continue;let T=y.malla.material.uniforms;T.uTex.value=_,T.uFirme.value=x,T.uRes.value.copy(n),T.uT.value=S,y.malla.rotation.set(0,Math.atan2(r.x-y.malla.position.x,r.z-y.malla.position.z),0)}let M=i.autoClear;return i.autoClear=!1,i.render(e,m),i.autoClear=M,!0}};return v}lu("balanza",{"pesa-muesca":{respaldo:"revolver"},"pesa-desliza":{continuo:!0,gan:.3,tono:1800},"tornillo-cero":{continuo:!0,gan:.3,tono:2400},muestra:{respaldo:"interruptor"},recipiente:{respaldo:"vidrio"},"fiel-tope":{respaldo:"pinza"},base:{respaldo:"interruptor"}});var Uv=new xt,_u=new w;function BT(i,e){for(let t=i;t;t=t.parent)if(t.name&&e[t.name])return e[t.name];return Uv.setFromObject(i),Uv.getSize(_u),Math.max(_u.x,_u.y,_u.z)<.02?6e-4:8e-4}dv("balanza");var re=i=>document.getElementById(i),Wn=(i,e,t)=>Math.min(t,Math.max(e,i)),Fs=i=>i*i*(3-2*i),Au=(i,e)=>Math.round(i/e)*e,Us=new URLSearchParams(location.search).get("captura"),zT=fetch("balanza.glb").then(i=>{if(!i.ok)throw new Error("modelo");return i.arrayBuffer()}),kT=K0("balanza.json"),mf=.035,Ru=.18,HT=.65,Sr=1.3,GT=.075,Bs=.3,Du=-.36,rn={mover_500:{nodo:"balanza_jinete_500g",v:"jinete_500",max:500,paso:100,muesca:!0},mover_100:{nodo:"balanza_jinete_100g",v:"jinete_100",max:100,paso:10,muesca:!0},mover_10:{nodo:"balanza_jinete_10g",v:"jinete_10",max:10,paso:.05,muesca:!1}},L={jinete_500:0,jinete_100:0,jinete_10:0,cero:0,cargada:"en_mesa",muestra:"ninguna",recipiente:!1,platillo_limpio:!0,cero_al_cargar:0,respondio:!1,respuesta:0,errores_de_cuidado:0,agarrado:"nada",fiel_quieto:!0,ang:0,vel:0,encaje:!0,lugar:0,mancha_fuerte:!1,modo:"normal",conocer:!1,suma:!1,crisol_c:600,crisol_enfria:!1,toco_caliente:!1,orden_mal:!1,recargado:!1},$v={...L},bt=null,$r={},Nu=null;function Zi(){let i=$r[L.muestra],e=i?i.masa_g:0,t={jinete_500:L.jinete_500,jinete_100:L.jinete_100,jinete_10:L.jinete_10,cero:L.cero,carga:e+(L.recipiente?Nu.masa_g:0),cargada:L.cargada,muestra:L.muestra,masa_muestra:e,recipiente:L.recipiente,requiere_recipiente:!!i?.requiere_recipiente,caliente:!!i?.caliente&&L.crisol_c>=Ta.aviso,crisol_c:L.crisol_c,crisol_frio:L.crisol_c<Ta.aviso,toco_caliente:L.toco_caliente,a_la_altura:Zv(),orden_mal:L.orden_mal,recargado:L.recargado,platillo_limpio:L.platillo_limpio,cero_al_cargar:L.cero_al_cargar,fiel_quieto:L.fiel_quieto,agarrado:L.agarrado,respondio:L.respondio,respuesta:L.respuesta,errores_de_cuidado:L.errores_de_cuidado,de_cerca:L.modo==="ocular"};return bt?bt.derivar(t):t}var Mu=new w(.203,.108,.02),VT=15;function Zv(){if(L.modo==="ocular")return!0;let i=Xe.position.x-Mu.x,e=Xe.position.y-Mu.y,t=Xe.position.z-Mu.z;return t>0&&Math.abs(Math.atan2(e,Math.hypot(i,t)))*180/Math.PI<=VT}var Bv=(i,e)=>Math.floor(i/e+1e-9)*e;function hl(i=Zi()){return L.jinete_500!==Bv(i.carga,100)?"mover_500":L.jinete_100!==Bv(i.carga-L.jinete_500,10)?"mover_100":"mover_10"}function wf(i){let e=Zi(),t=hl(e);L.orden_mal=i!=="mover_500"&&e.carga>0&&e.carga<=610&&L[rn[i].v]>0&&(t==="mover_500"||i==="mover_10"&&t==="mover_100"),ct()}var Ji=_v({alCambiar:(i,e)=>{Et.setPixelRatio(e.dpr()),xl.activo=e.nivel!=="ligera",i.contornoMin>0&&zn.children.length&&hf(zn,i.contornoMin),vl(),ct()}}),Et=new Qc({antialias:Ji.p.antialias,alpha:!0,preserveDrawingBuffer:Us==="portada"});Et.setPixelRatio(Ji.dpr());Et.setClearColor(0,0);var zn=new Or,xl=Fv(Et);xl.activo=Ji.nivel!=="ligera";var Qv=i=>Nv({escena:zn,renderer:Et,cargador:new $o().setMeshoptDecoder(Vp),url:Ji.nivel==="ligera"?"../manos/mano.glb":"../manos/mano2.glb",particulas:Ji.nivel==="ligera"?50:120,lado:i}),it=Qv("der"),Ei=Qv("izq"),Xe=new kt(30,1,.005,10),jT=new w(-.5,.78,.55).normalize(),pn,Ar=null,Os=null,Nn=null,gl="completa",zs=!1,wn=!0,ct=()=>{wn=!0},gf={completa:{t:[.01,.07,.05],d:[.3,.62,1],tam:.275,cel:.27},brazos:{t:[.06,.115,.012],d:[.06,.42,1],tam:.118},fiel:{t:[.203,.108,.02],d:[.25,.2,1],tam:.05},platillo:{t:[-.14,.15,.01],d:[-.2,.85,1],tam:.105},cero:{t:[-.176,.108,0],d:[-.35,.4,1],tam:.05},guardada:{t:[.01,.06,-.14],d:[.3,.7,1],tam:.4}};Us==="portada"&&Object.assign(gf.completa,{tam:.26,t:[.01,.075,.03]});function eb(i){let e=Ln.degToRad(Xe.fov),t=2*Math.atan(Math.tan(e/2)*Xe.aspect);return i/Math.sin(Math.min(e,t)/2)*(Xe.aspect<1?.72:1.04)}var Ds=null;function vf(i){if(i==="completa"&&Ar&&Us!=="portada"&&Ra.length&&Et.domElement.clientWidth&&Et.domElement.clientHeight){Ds||(Ds=new mt(new fi(.17,.26,.17),new $t({visible:!1})),Ds.position.y=.13,Ds.raycast=()=>{},Ct.balanza_platillo.add(Ds));let n=Ar.verTodo({objetos:[...Ra,...Object.values(Rt),Ds],dir:gf.completa.d,evitar:["#b-laminilla","#aviso"]});if(n)return n}let e=gf[i],t=new w(...e.t);return{p:t.clone().addScaledVector(new w(...e.d).normalize(),eb(Xe.aspect<1&&e.cel||e.tam)),t}}function tb(i){Xe.position.copy(i.p),pn&&(pn.target.copy(i.t),pn.update()),Xe.lookAt(i.t)}function nb(i,e){if(!e){tb(i),Nn=null;return}Nn={t0:performance.now(),dur:e,p0:Xe.position.clone(),p1:i.p,q0:pn.target.clone(),q1:i.t}}function ri(i,e=!1){vl(),zs=!1,gl=i,Ar?.limites(),document.querySelectorAll("#vistas button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.vista===i))),nb(vf(i),e?0:850)}function vl(){let i=re("lienzo"),e=i.clientWidth||innerWidth,t=i.clientHeight||innerHeight;Et.setSize(e,t,!1),Et.domElement.style.width=`${e}px`,Et.domElement.style.height=`${t}px`,Xe.aspect=e/t,Xe.updateProjectionMatrix(),ct()}var Ct={},Ra=[],ib=[],dl={},Su={},Er={balanza_jinete_500g:"mover_500",balanza_jinete_100g:"mover_100",balanza_jinete_10g:"mover_10",balanza_tornillo_cero:"girar_cero",balanza_platillo:"poner_muestra",balanza_soporte_platillo:"poner_muestra",balanza_base:"cargar",balanza_brazo:"balanza_brazo"},WT=[["balanza_jinete_500g",.011],["balanza_jinete_100g",.011],["balanza_jinete_10g",.011],["balanza_tornillo_cero",.017]],ul=null,On=null,Fn=null,Rt={};function Af(i){for(;i;){let e=bt.alias[i.name]||i.name;if(bt.fichas[e])return e;i=i.parent}return null}function bf(i){for(;i;){if(Er[i.name])return i.name;i=i.parent}return null}function qT(i){i.traverse(r=>{r.name.startsWith("balanza")&&(Ct[r.name]=r)}),ul=Ct.balanza;for(let r of new Set(Object.values(Er)))dl[r]={material:ws(),mallas:[]};let e=[];i.traverse(r=>{r.isMesh&&e.push(r)});for(let r of e){let a=Af(r),s=bf(r);r.material=Ts(r.material),Ra.push(r);let o=r.material.userData.tipo;if(a&&(o==="toon"||o==="metal"||o==="coral")){Wi(r,BT(r,{balanza_base:.0011,balanza_platillo:.001}));let l=s&&Er[s];if(l){let c=Wi(r,.0017,dl[l].material);c.visible=!1,c.renderOrder=2,dl[l].mallas.push(c)}}}let t=new $t({visible:!1});for(let[r,a]of WT){let s=new mt(new ha(a,12,8),t);s.userData.nodo=r,Ct[r].add(s),ib.push(s)}for(let r of Object.keys(Ct))Su[r]={p:Ct[r].position.clone(),q:Ct[r].quaternion.clone()};let n=new mt(new fi(.5,.002,.2),Ts({name:"tapete",userData:{cv_tipo:"toon",cv_hex:"C9CFD8"}}));n.position.set(.01,-.0011,Du),zn.add(n),On=new mt(new ts(.07,40),new $t({map:of(!1),transparent:!0,depthWrite:!1})),On.rotation.x=-Math.PI/2,On.renderOrder=1,On.visible=!1,On.userData.fuerte=!1,zn.add(On),Fn=new mt(new fi(.07,.004,.05),Ts({name:"pano",userData:{cv_tipo:"toon",cv_hex:"E8C9A0"}})),Wi(Fn,6e-4),Fn.visible=!1,zn.add(Fn);for(let[r,a]of Object.entries(Ki)){if(r!=="vidrio_reloj"&&!$r[r])continue;let s=a.hacer();s.userData.muestra=r,s.userData.bajo=new xt().setFromObject(s).min.y;let o=new mt(new ha(r==="botella_1l"?.05:.02,10,8),t);o.position.y=r==="botella_1l"?.12:.008,s.add(o),zn.add(s),Rt[r]=s}}var XT=new w;function Tr(){return Ct.balanza_platillo.getWorldPosition(XT)}function YT(i){if(!ul)return;let e=Pt?Math.min(1,(i-Pt.t0)/Pt.dur):1,t=Pt?Math.sin(e*Math.PI):ks?.6*Math.sin(L.lugar*Math.PI):0;ul.position.set(0,.06*t,Du*L.lugar),ul.rotation.z=Pt?.mal?.21*t:0;let n=Ln.degToRad(L.ang);Ct.balanza_brazo.rotation.z=n,Ct.balanza_soporte_platillo.position.y=Su.balanza_soporte_platillo.p.y-GT*Math.sin(n);for(let o of Object.values(rn)){let l=Ct[o.nodo],c=L[o.v],u=c/o.paso%1;l.position.x=mf+Ru*(c/o.max);let h=o.muesca&&Math.min(u,1-u)>1e-6;l.position.y=Su[o.nodo].p.y+(h?.0013*Math.sin(u*Math.PI)**.5:0),l.rotation.z=h&&L.agarrado==="nada"?.1:0}Ct.balanza_tornillo_cero.position.x=Su.balanza_tornillo_cero.p.x-L.cero/Bs*.001,Ct.balanza_tornillo_cero.rotation.x=L.cero/Bs*Math.PI*2,ul.updateMatrixWorld(!0);let r=Tr(),a=r.y;On.visible=!L.platillo_limpio,On.material.opacity=Re?.frota?Math.max(.2,1-wa.pasadas/Ou):1,On.visible&&(On.userData.fuerte!==L.mancha_fuerte&&(On.material.map.dispose(),On.material.map=of(L.mancha_fuerte),On.userData.fuerte=L.mancha_fuerte),On.position.set(r.x,a+2e-4,r.z));for(let[o,l]of Object.entries(Rt)){if(jn?.id===o)continue;let c=o==="vidrio_reloj"?L.recipiente:L.muestra===o,u=o==="sal"&&c&&!L.recipiente,h=c&&o!=="vidrio_reloj"&&L.recipiente;if(l.userData.formas&&(l.userData.formas.enVidrio.visible=h,l.userData.formas.plano.visible=!h),c)l.position.set(r.x,a-l.userData.bajo+(h?Rt.vidrio_reloj.userData.fondo:0),r.z);else{let f=Xe.aspect<1&&Ki[o].casaCel||Ki[o].casa;l.position.set(f[0],-l.userData.bajo,f[1])}l.scale.set(u?1.9:1,u?.35:1,u?1.9:1)}if(pl){let o=Math.min(1,(i-pl)/650);Fn.visible=o<1,Fn.position.set(r.x+.05*Math.cos(o*Math.PI*3),a+.003,r.z+.03*Math.sin(o*Math.PI*2)),Fn.rotation.y=o*2,o>=1&&(pl=0)}else Fn.visible=!!(Re?.frota&&Re.pf),Fn.visible&&(Fn.position.set(Re.pf.x,a+.003,Re.pf.z),Fn.rotation.y=.4);let s=Rt.crisol_caliente;s&&(s.children[1].visible=L.crisol_c>525,xl.fuente("crisol").poner({base:s.position.clone().setY(s.position.y+.025),alto:.09,ancho:.06,fuerza:Wn((L.crisol_c-Ta.aviso)/300,0,1)*.8}))}var rb=4500,zv=0;function Wt(i,e=rb){let t=L.modo==="ocular"?re("o-aviso"):re("aviso");L.modo==="ocular"?t.textContent=i:re("aviso-texto").textContent=i,t.hidden=!1,clearTimeout(zv),zv=setTimeout(Gs,e)}function Gs(){re("aviso").hidden=!0,re("o-aviso").hidden=!0}var Cu=[],KT={sin_cero:i=>`Pusiste el objeto sin ajustar el cero: la medida saldrá corrida ${Math.abs(i.cero_al_cargar).toFixed(1)} g. Vacía el platillo, pesas en cero y gira la perilla.`,entre_muescas:()=>"La pesa quedó entre dos muescas: está chueca y la lectura no vale. Asiéntala en una muesca.",sobrecarga:()=>"Pesa más de 610 g: el platillo baja hasta el tope y el fiel se queda arriba. Quítalo.",directo_al_platillo:()=>"La sal se regó en el platillo. Quítala, limpia con el paño y pésala en el vidrio de reloj.",caliente:()=>"El crisol está caliente: el aire mueve el brazo y el fiel no se detiene. Déjalo enfriar.",leer_moviendose:()=>"El fiel todavía se mueve: espera a que se detenga para leer.",mal_cargada:()=>"¡Así no! Del platillo o del brazo se ladea, las pesas se corren y el cero se desajusta. Cárgala de la base.",orden_pesas:()=>"Vas al revés: primero queda la pesa grande en su muesca y hasta el final la chica. Regresa esta a cero y empieza por la de 500 g.",recargarse:()=>"No te recargues en la mesa: la balanza siente el empujón y el fiel no se detiene. Quita la mano.",paralaje:()=>"Desde arriba el fiel se ve corrido de la raya. Baja la vista a su altura y vuelve a leer.",tocar_caliente:()=>"¡Quema! El crisol sigue muy caliente aunque ya no se vea rojo. No lo toques: espera a que el aire deje de temblar encima."};function ab(i){for(let e of Cu){let t=!!e.f(i);t&&!e.activo&&(e.cuenta&&($i.error(e.id),L.errores_de_cuidado++),e.id==="se_paso"?L.agarrado!=="nada"&&Dn("balanza/fiel-tope"):(Wt(KT[e.id]?.(i)||e.consecuencia),Kt(30)),e.id==="directo_al_platillo"&&(L.platillo_limpio=!1,L.mancha_fuerte=!0),(e.id==="entre_muescas"||e.id==="sobrecarga")&&Dn("balanza/fiel-tope"),ct()),e.activo=t}}var nn=()=>L.cargada==="en_mesa";function Ca(){L.respondio=!1,L.fiel_quieto=!1,Eu=performance.now(),ct()}function Zr(i,e,t=!1){let n=rn[i];if(!nn())return;let r=Wn(e,0,n.max);if(!n.muesca)r=Au(r,n.paso);else if(t){let a=Au(r,n.paso);(L.encaje||Math.abs(r-a)<=n.paso*.3)&&(r=a,Dn("balanza/pesa-muesca"),Kt(10))}r=+r.toFixed(4),r!==L[n.v]&&(n.muesca&&!t&&Math.round(r/n.paso)!==Math.round(L[n.v]/n.paso)&&(Dn("balanza/pesa-muesca",.4),Kt(6)),t||cu("balanza/pesa-desliza",r-L[n.v],n.max/2),L[n.v]=r,Ca())}function JT(i,e){let t=rn[i];Zr(i,Au(L[t.v],t.paso)+e*(t.muesca?t.paso:.1),!0),wf(i)}function Rf(i){if(!nn())return;let e=+Wn(Au(L.cero+i,.01),-1.5,1.5).toFixed(2);e!==L.cero&&(cu("balanza/tornillo-cero",e-L.cero,.6),Math.floor(e*10)!==Math.floor(L.cero*10)&&Kt(3),L.cero=e,Ca())}function Cf(i){if($r[i]){if(!nn()){Wt("Primero lleva la balanza a la mesa, tomada de la base.");return}L.muestra!==i&&(L.muestra=i,L.cero_al_cargar=L.cero,L.vel+=2.5,L.orden_mal=!1,i==="crisol_caliente"&&(L.crisol_enfria=!0),!L.recipiente&&$r[i].requiere_recipiente,Dn("balanza/muestra"),Kt(12),Ca())}}function Pf(){L.muestra!=="ninguna"&&(L.muestra="ninguna",L.cero_al_cargar=0,L.orden_mal=!1,L.recipiente||(L.platillo_limpio=!1),Dn("balanza/muestra",.6),Ca())}function Pu(i=!L.recipiente){if(i!==L.recipiente){if(!nn()){Wt("Primero lleva la balanza a la mesa, tomada de la base.");return}L.recipiente=i,Dn("balanza/recipiente"),Ca()}}var kv=0;function sb(i){return i!=="crisol_caliente"?!0:(L.crisol_enfria=!0,L.crisol_c>=Ta.quema?(L.toco_caliente=!0,clearTimeout(kv),kv=setTimeout(()=>{L.toco_caliente=!1,ct()},1500),Kt(40),it.encendida&&(it.mostrar("pellizcar"),it.colocar(Rt[i].position.clone().add(new w(0,.035,0)),it.orientarDesde(Xe,bl)),it.peligro(1200),setTimeout(()=>{Re||it.soltar()},1400)),ct(),!1):(L.crisol_c>=Ta.aviso&&Wt(Ov,3200),!0))}var Ou=3,wa=Tv({minimo:14,alPasar:i=>{ct(),i===Ou&&Re?.frota&&Lf(!1)}}),pl=0;function Lf(i=!0){if(nn()){if(L.muestra!=="ninguna"||L.recipiente){Wt("Vacía el platillo antes de pasar el paño.");return}L.platillo_limpio=!0,L.mancha_fuerte=!1,i&&(pl=performance.now()),Wt("Platillo limpio y seco.",2200),ct()}}var Pt=null,ks=null,ob=0;function $T(i){let e=t=>An(new w(0,.02,Du*t));ks={de:e(1),a:e(0),muestras:[]},i.base=!0}function ZT(i){let{de:e,a:t,muestras:n}=ks,r=t.x-e.x,a=t.y-e.y,s=Math.hypot(r,a)||1,o=s*Math.max(s,60),l=Wn(((i.clientX-Re.x0)*r+(i.clientY-Re.y0)*a)/o,0,1);for(L.lugar=1-l,L.cargada="bien",n.push([i.timeStamp||performance.now(),i.clientX,i.clientY]);n.length>2&&n.at(-1)[0]-n[0][0]>90;)n.shift();ct()}function QT(i){let{muestras:e}=ks;if(ks=null,!i.movio){Wt("Llévala tomada de la base: arrástrala hasta la mesa.",3e3);return}if(L.lugar>.12){Pt={t0:performance.now(),dur:500,de:L.lugar,a:1},L.cargada="bien",Wt("Llévala hasta la mesa, al frente, y bájala ahí.",2600);return}let[t,n,r]=e[0],[a,s,o]=e.at(-1),l=Math.hypot(s-n,o-r)/Math.max(16,a-t);L.lugar=0,L.cargada="en_mesa",ri("completa"),ob=+l.toFixed(2),l>.8?(L.vel+=6,Dn("balanza/base",1),Kt(30),Wt("Bájala despacio: el golpe hace brincar el fiel y puede desajustarla.",3200)):(Dn("balanza/base",.4),Kt(12)),ct()}function _f(i=!0){if(Pt)return;let e=Zi();if(nn()){if(!i)return;if(e.carga>0||e.lectura>0){Wt("Antes de guardarla quita lo del platillo y regresa las tres pesas a cero.");return}Pt={t0:performance.now(),dur:1500,de:0,a:1},L.cargada="bien",ri("guardada")}else i?(Pt={t0:performance.now(),dur:1500,de:1,a:0},L.cargada="bien"):(Pt={t0:performance.now(),dur:1300,de:1,a:1,mal:!0},L.cargada="mal",L.jinete_10=+Wn(L.jinete_10+2.5,0,10).toFixed(2),L.jinete_100=Wn(L.jinete_100+10,0,100),L.cero=L.cero>0?-.8:.8,rl.crujido?.());Kt(15),ct()}function ew(){let i=Pt;Pt=null,L.lugar=i.a,L.cargada=i.a===0?"en_mesa":"guardada",Dn("balanza/base"),i.a===0&&ri("completa"),ct()}function Pa(i=!0){re("respuesta").hidden=!i,i&&(re("respuesta-nota").hidden=!0,re("respuesta-valor").value="",Us||re("respuesta-valor").focus())}function lb(i){var r;let e=parseFloat(String(i).replace(",",".").replace(/[^\d.\-]/g,"")),t=a=>{re("respuesta-nota").textContent=a,re("respuesta-nota").hidden=!1};if(!Number.isFinite(e))return t("Escribe la masa con números, por ejemplo 12.4"),!1;L.respuesta=e,L.respondio=!0;let n=Zi();return ab(n),n.fiel_quieto?n.a_la_altura?(((r=$i.datos()).respuestas||(r.respuestas=[])).push({dif:+(e-n.masa_muestra).toFixed(2),reto:wr?.reto.activo?yn.id:null}),$i.pasos(0),Pa(!1),wr?.reto.activo?(cw(n,!0),ct(),!0):(jt?.id==="restar"?Math.abs(e-(n.lectura-Nu.masa_g))>.1+1e-9?(Wt("No coincide: a lo que marcan los brazos réstale la masa del vidrio vacío."),L.respondio=!1):Wt(`¡Bien! Hay ${e.toFixed(1)} g de sal.`):Math.abs(e-n.lectura)>.1+1e-9?(Wt("No coincide con los tres brazos: vuelve a sumar 500 g + 100 g + 10 g."),L.respondio=!1):n.en_cero?Wt(`¡Bien! La masa es ${e.toFixed(1)} g.`):Wt(`Sumaste bien (${e.toFixed(1)} g), pero el fiel no está en cero: todavía no es la masa.`),ct(),!0)):(L.respondio=!1,t("Desde arriba el fiel se ve corrido: cierra, baja la vista a su altura y vuelve a leer."),ct(),!1):(L.respondio=!1,t("El fiel todavía se mueve: espera a que se detenga y vuelve a leer."),ct(),!1)}var Eu=0;function tw(i,e,t){if(!nn())return L.ang=0,L.vel=0,L.fiel_quieto=!1,Eu=e,!0;let n=Wn(t.desequilibrio*HT,-Sr,Sr);t.carga>0&&t.caliente&&(n=Wn(n+.22*Math.sin(e/90)+.14*Math.sin(e/37),-Sr,Sr)),L.recargado&&(n=Wn(n+.5*Math.sin(e/70)+.3*Math.sin(e/31),-Sr,Sr));let r=Math.min(i,120)/1e3,a=Math.max(2,Math.ceil(r/.008));for(let l=0;l<a;l++)L.vel+=(-70*(L.ang-n)-6*L.vel)*(r/a),L.ang+=L.vel*(r/a);Math.abs(L.ang)>=Sr&&(Math.abs(L.vel)>1.2&&(Dn("balanza/fiel-tope",Math.min(1,Math.abs(L.vel)/4)),Kt(8)),L.ang=Math.sign(L.ang)*Sr,L.vel=0);let s=Math.abs(L.vel)<.06&&Math.abs(L.ang-n)<.012&&!(t.carga>0&&t.caliente)&&!L.recargado;s?Math.abs(L.vel)<.01&&(L.ang=n,L.vel=0):Eu=e;let o=L.fiel_quieto;return L.fiel_quieto=s&&e-Eu>=1e3,!L.fiel_quieto||o!==L.fiel_quieto}var dn=re("campo"),nw=dn.getContext("2d"),iw=[["mover_100","100 g"],["mover_500","500 g"],["mover_10","10 g"]],ni="#1c2333",Hv="#d9d7d0",rw="#b9b7b0",Gv="#d9694f";function cb(i,e,t,n,{suma:r=!1,lupa:a=!0}={}){i.setTransform(1,0,0,1,0,0),i.fillStyle="#f4f1e8",i.fillRect(0,0,e,t);let s=e*.09,o=e*.8,l=t*(a?.115:.15),c=e/640,u={x0:s,x1:o,filas:[]};i.textAlign="center",i.textBaseline="middle",iw.forEach(([v,g],m)=>{let b=rn[v],_=t*(a?.12:.16)+m*t*(a?.215:.27),x=n[b.v];u.filas.push({c:v,y0:_-l*.9,y1:_+l*1.1}),i.fillStyle=Hv,i.strokeStyle=ni,i.lineWidth=1.2*c,i.beginPath(),i.roundRect(s-14*c,_-l/2,o-s+28*c,l,5*c),i.fill(),i.stroke();let S=b.muesca?b.max/b.paso:100;i.strokeStyle=ni,i.fillStyle=ni,i.font=`600 ${Math.round(11*c)}px system-ui, sans-serif`;for(let T=0;T<=S;T++){let P=s+(o-s)*T/S,R=b.muesca||T%10===0?.5:T%5===0?.36:.22;i.lineWidth=(b.muesca||T%10===0?1.4:.8)*c,i.beginPath(),i.moveTo(P,_+l/2),i.lineTo(P,_+l/2-l*R),i.stroke(),(b.muesca||T%10===0)&&i.fillText(String(b.muesca?T*b.paso:T/10),P,_-l*.2),b.muesca&&(i.fillStyle=rw,i.beginPath(),i.moveTo(P-4*c,_-l/2),i.lineTo(P,_-l/2+5*c),i.lineTo(P+4*c,_-l/2),i.fill(),i.fillStyle=ni)}i.textAlign="left",i.fillText((g.replace(" g","")==="10","g"),o+20*c,_-l*.2),i.textAlign="center";let M=s+(o-s)*x/b.max,y=15*c;i.fillStyle=v==="mover_10"?Gv:"#8e9096",i.strokeStyle=ni,i.lineWidth=1.2*c,i.beginPath(),i.roundRect(M-y/2,_-l*.78,y,l*1.36,3*c),i.fill(),i.stroke(),i.fillStyle="#f1f0ea",i.beginPath(),i.moveTo(M-4.5*c,_+l*.02),i.lineTo(M+4.5*c,_+l*.02),i.lineTo(M,_+l*.42),i.closePath(),i.fill(),i.stroke(),r&&(i.fillStyle=ni,i.font=`700 ${Math.round(13*c)}px system-ui, sans-serif`,i.textAlign="left",i.fillText(b.muesca?String(x):x.toFixed(1),o+34*c,_+l*.12),i.textAlign="center")});let h=e*.93,f=t*(a?.335:.43),d=t*.2;i.fillStyle="#fff4d6",i.strokeStyle=ni,i.lineWidth=1.2*c,i.beginPath(),i.roundRect(h-4*c,f-d,22*c,d*2,4*c),i.fill(),i.stroke();for(let v=-2;v<=2;v++)i.lineWidth=(v?.8:2)*c,i.beginPath(),i.moveTo(h+4*c,f+v*d*.36),i.lineTo(h+(v?11:16)*c,f+v*d*.36),i.stroke();i.font=`700 ${Math.round(11*c)}px system-ui, sans-serif`,i.fillStyle=ni,i.fillText("0",h+10*c,f-d-9*c);let p=f-n.ang/Sr*d*.72;if(i.fillStyle=ni,i.beginPath(),i.moveTo(h-30*c,p-5*c),i.lineTo(h+3*c,p),i.lineTo(h-30*c,p+5*c),i.closePath(),i.fill(),r){i.font=`700 ${Math.round(15*c)}px system-ui, sans-serif`,i.fillStyle=ni;let v=n.jinete_500+n.jinete_100+n.jinete_10;i.fillText(`${n.jinete_500} + ${n.jinete_100} + ${n.jinete_10.toFixed(1)} = ${v.toFixed(1)} g`,e*.45,t*(a?.71:.92))}if(a){let v=t*.87,g=t*.17,m=e*.09,b=e*.91,_=Wn(n.jinete_10,.6,9.4),x=(b-m)/1.2;u.lupa={y0:v-g/2,y1:v+g/2,ppg:x},i.save(),i.beginPath(),i.roundRect(m,v-g/2,b-m,g,10*c),i.fillStyle=Hv,i.fill(),i.strokeStyle=ni,i.lineWidth=1.6*c,i.stroke(),i.clip(),i.fillStyle=ni,i.font=`700 ${Math.round(14*c)}px system-ui, sans-serif`;for(let M=Math.ceil((_-.6)*10);M<=Math.floor((_+.6)*10+1e-9);M++){let y=m+(M/10-(_-.6))*x,T=M%10===0,P=M%5===0;i.lineWidth=(T?2.2:1.2)*c,i.beginPath(),i.moveTo(y,v+g/2),i.lineTo(y,v+g/2-g*(T?.5:P?.38:.26)),i.stroke(),(T||P)&&i.fillText(T?String(M/10):(M/10).toFixed(1),y,v-g*.22)}let S=m+(n.jinete_10-(_-.6))*x;i.fillStyle=Gv,i.beginPath(),i.moveTo(S-7*c,v-g/2),i.lineTo(S+7*c,v-g/2),i.lineTo(S,v-g/2+13*c),i.closePath(),i.fill(),i.stroke(),i.restore(),i.font=`600 ${Math.round(11*c)}px system-ui, sans-serif`,i.fillStyle="#525a6b",i.textAlign="left",i.fillText("Brazo de 10 g, de cerca: cada raya es 0.1 g",m,v-g/2-9*c),i.textAlign="center"}return u}var ii=null,ub=gv({nombre:"la lectura de cerca de la balanza",lienzo:()=>dn,debeVerse:()=>L.modo==="ocular"&&dn.getBoundingClientRect().width>0,detalle:()=>`lado ${dn.width}×${dn.height}`}),hb=vv({nombre:"la vista 3D de la balanza",lienzo:()=>Et.domElement,debeVerse:()=>re("cargando").hidden});function db(){let i=dn.getBoundingClientRect(),e=Ji.dprCampo(),t=Math.round((i.width||640)*e),n=Math.round((i.height||440)*e);(dn.width!==t||dn.height!==n)&&(dn.width=t,dn.height=n),ii=cb(nw,t,n,L,{suma:L.suma}),ii.dpr=t/(i.width||640);let r=Zi();re("ocular-info").textContent=`Pesa de 500 g en ${L.jinete_500}; pesa de 100 g en ${L.jinete_100}; pesa de 10 g en ${L.jinete_10.toFixed(1)}. ${pb(r)}.`}function pb(i){return nn()?i.en_cero?L.fiel_quieto?"fiel en cero":"fiel llegando al cero":i.desequilibrio>0?"fiel arriba: falta masa en las pesas":"fiel abajo: te pasaste":"balanza guardada"}function aw(){let i=null;dn.addEventListener("pointerdown",t=>{if(!ii||!nn())return;let n=dn.getBoundingClientRect(),r=(t.clientY-n.top)*ii.dpr,a=ii.lupa&&r>=ii.lupa.y0-10,s=a?{c:"mover_10"}:ii.filas.find(l=>r>=l.y0&&r<=l.y1);if(!s)return;let o=rn[s.c];i={id:t.pointerId,c:s.c,x:t.clientX,val:L[o.v],gpp:a?ii.dpr/ii.lupa.ppg:o.max*ii.dpr/(ii.x1-ii.x0)},L.agarrado=s.c,L.orden_mal=!1,ct();try{dn.setPointerCapture(t.pointerId)}catch{}}),dn.addEventListener("pointermove",t=>{!i||t.pointerId!==i.id||(i.val=Wn(i.val+(t.clientX-i.x)*i.gpp,0,rn[i.c].max),i.x=t.clientX,Zr(i.c,i.val))});let e=t=>{!i||t.pointerId!==i.id||(Zr(i.c,i.val,!0),wf(i.c),i=null,L.agarrado="nada",ct())};dn.addEventListener("pointerup",e),dn.addEventListener("pointercancel",e)}var Gt=null,Un=null,wr=null,$i=null,fl=[],yn=null,xf=null,sw={mover_500:".b-campo",mover_100:".b-campo",mover_10:".b-campo",girar_cero:"#o-volver",poner_muestra:"#o-laminilla",balanza_brazo:"#o-responder"},jt=null,Aa=0,ml=[],Fu="solido",If={},yf="",ow="Pesaste como en el laboratorio: cero ajustado, de la pesa grande a la chica, el fiel leído a su altura, y la balanza limpia y guardada.";function fb(){let i=bt.datos.practicas?.[Fu],e=i?tf({...bt.datos,guia:i.guia,orden_guiame:void 0,cuidado:{antes:[],despues:[],seguridad:[]},arranque_guia:i.arranque}):bt,t=i?i.guia:[...bt.datos.guia,...bt.datos.cuidado.antes,...bt.datos.cuidado.despues];If=e.arranqueGuia||{},ml=e.guiame.map(n=>({...n,control:n.id==="ceros"||n.id==="guardar"?()=>Tu():["pv","ps","pc"].includes(n.id)?r=>hl(r):n.control,acciones:n.pide?[["Escribir la masa",()=>Pa()]]:null,cadaCuadro:/durante/.test(t.find(r=>r.id===n.id).se_cumple)})),Gt=rv({pasos:ml,sesion:$i,listo:i?.listo||ow,alListo:()=>{Aa||(Aa=setTimeout(()=>{Aa=0,Gt.G.paso>=ml.length&&Vs(!1)},rb))}}),Gt.llenarLista(),Mf="",yf=""}function mb(i){Pt=null,Object.assign(L,{...$v,...i,modo:L.modo,lugar:i.cargada==="guardada"?1:0,suma:!1,crisol_enfria:Fu==="caliente"});for(let e of Cu)e.activo=!1}function gb(i){if(!Gt||!(i==="solido"||bt.datos.practicas?.[i]))return;let e=Gt.G.activa;Fu=i,re("practica").value=i,clearTimeout(Aa),Aa=0,fb(),re("pista").textContent=bt.datos.practicas?.[i]?.pista||vb,e?Vs(!0):(Gt.reiniciar(!1),Gs(),mb(i==="solido"?{}:If),L.modo==="normal"&&ri("completa")),ct()}var vb="";function lw(){$i=av("balanza-sesion-v2",bt.resumenErrores.map(([i])=>i)),window.__sesion=$i,Cu=bt.errores.map(i=>({...i,f:Cs(i.cuando)||(()=>!1),activo:!1})),vb=re("pista").textContent,fb(),Un=nv({partes:Ct,parteDe:Af,parteEn:Of,camara:Xe,lienzo:Et.domElement,escena:re("escena"),zonaLibre:pw,titulo:i=>bt.fichas[i][0],activo:()=>L.modo==="normal",cambio:ct,grosor:.0011}),fl=bt.retos.filter(i=>!i.usa).map(i=>({...i,cond:i.condiciones.map(e=>({texto:e.texto,f:Cs(e.se_cumple)||(()=>!1)}))})),xf={empezar(){Gt.G.activa&&Vs(!1),Pt=null,Object.assign(L,{...$v,...yn.arranque,modo:L.modo,conocer:!1,encaje:!1,suma:!1,crisol_enfria:yn.id==="crisol"});for(let i of Cu)i.activo=!1;L.modo==="normal"&&ri("completa")},alEmpezar(){Wt(`¡Reto! ${yn.texto} Aquí las pesas no caen solas a la muesca: asiéntalas.`),ct()}},Df(0),wr=lv({preguntas:bt.preguntas,sesion:$i,abrirResumen:yl,vibrar:Kt,reto:xf,perfecto:"¡Perfecto! Ahora demuéstralo con la balanza.",repaso:"Repasa con «Conocer las partes» o sigue con el reto práctico."})}function Df(i){yn=fl[i%fl.length],yn.i=i%fl.length;let e=$r[{moneda:"moneda_10",sal:"sal",crisol:"crisol_caliente"}[yn.id]||"piedra"];Object.assign(xf,{titulo:yn.titulo,texto:`${yn.texto} Debes cumplir: ${yn.condiciones.map(t=>t.texto.toLowerCase()).join("; ")}.`,boton:`Empezar reto (${yn.tiempo_s} s)`,limite:yn.tiempo_s*1e3,fueraDeTiempo:"Se acabó el tiempo. Recuerda: cero ajustado, primero la pesa de 500 g, luego la de 100 g y al final la de 10 g.",bien:yn.id==="sal"?`${e.nombre}: ${e.masa_g.toFixed(1)} g, pesada en el vidrio de reloj y restando su masa. Así se pesa un polvo.`:`${e.nombre}: ${e.masa_g.toFixed(1)} g, con el fiel en cero. Así se pesa.`})}function cw(i,e=!1){if(!wr?.reto.activo||!e)return;L.encaje=!0;let t=yn.cond.find(n=>!n.f(i));t?wr.terminarReto(!1,`Faltó: ${t.texto.toLowerCase()}.`,"condicion"):(wr.terminarReto(!0),Df(yn.i+1))}function yl(i=!0){if(re("resumen").hidden=!i,!i)return;let e=$i.datos(),t=e.respuestas||[],n=sv(e,bt.resumenErrores,bt.preguntas.length);n.push(["Respuestas escritas / diferencia media con la masa real",t.length?`${t.length} / ${(t.reduce((r,a)=>r+Math.abs(a.dif),0)/t.length).toFixed(1)} g`:"—"]),ov(re("resumen-lista"),n),re("resumen-ok").focus()}function Vs(i=!0){clearTimeout(Aa),Aa=0,Gs(),Gt.reiniciar(i),re("pasos").hidden=!i,re("b-guia").setAttribute("aria-pressed",String(i)),i?(mb(If),re("ficha").hidden=!0,re("pista").hidden=!0,Un.quitar(),L.modo==="normal"&&ri(L.lugar?"guardada":"completa")):re("pista").hidden=!1,ct()}function uw(i){let e=Gt.actual(i);return e?{id:e.paso.id,control:e.control,texto:`Paso ${e.n} de ${e.de} · ${e.texto}`,cadaCuadro:e.paso.cadaCuadro}:null}function Tu(){return["mover_500","mover_100","mover_10"].find(i=>L[rn[i].v]>0)||"mover_10"}var hw={mesa:"completa",limpio:"platillo",ceros:"brazos",ajustar:"completa",poner:"completa",p500:"brazos",p100:"brazos",p10:"brazos",cerca:"brazos",leer:"brazos",quitar:"completa",guardar:"brazos",pesas:"brazos",limpiar:"platillo",guardarla:"completa",altura:"completa",vidrio:"completa",pv:"brazos",leer_v:"brazos",sal:"completa",ps:"brazos",restar:"brazos",esperar:"completa",crisol:"completa",pc:"brazos"},wu={poner:"piedra",vidrio:"vidrio_reloj",sal:"sal",crisol:"crisol_caliente",esperar:"crisol_caliente"},Mf="";function dw(){let i=jt?`${L.modo}:${Gt.G.paso}`:"";if(i===Mf||(Mf=i,jt?.pide&&Zv()))return;let e=jt&&hw[jt.id];e&&L.modo==="normal"&&nn()&&!Bn.activo&&!Pt&&(e!==gl||zs)&&ri(e)}function bb(i){if(wu[i.id])return Rt[wu[i.id]]?[Rt[wu[i.id]]]:null;if(i.id==="quitar"){let e=Rt[L.muestra]||L.recipiente&&Rt.vidrio_reloj;return e?[e]:null}return i.id==="altura"?[Ct.balanza_fiel]:dl[i.control]?.mallas||null}function Nf(i){L.modo!=="normal"||!bt.fichas[i]||(tv(bt.fichas[i]),re("pista").hidden=!0,Un.seleccionar(i))}function Ml(i=!L.conocer){L.conocer=i,re("b-conocer").setAttribute("aria-pressed",String(i)),re("conocer-banda").hidden=!i,re("pista").hidden=i||Gt.G.activa,i||(xb(!1),re("ficha").hidden=!0,Un.quitar())}var Bn={activo:!1,i:0};function Uu(i){Bn.i=Wn(i,0,bt.orden.length-1);let e=bt.orden[Bn.i];Nf(e),re("rec-num").textContent=`${Bn.i+1} de ${bt.orden.length}`,re("rec-ant").disabled=Bn.i===0,re("rec-sig").disabled=Bn.i===bt.orden.length-1;let t=Un.caja(),n=t.getCenter(new w),r=t.getSize(new w).length();zs=!1,nb({p:n.clone().addScaledVector(new w(.45,.75,1.1).normalize(),Math.max(eb(Math.max(r*.55,.04))*1.35,.16)),t:n},900)}function _b(){L.modo==="normal"&&(L.conocer||Ml(!0),Bn.activo=!0,re("conocer-banda").hidden=!0,re("recorrido").hidden=!1,re("escena").classList.add("enfoque"),Uu(0))}function xb(i=!0){Bn.activo&&(Bn.activo=!1,re("recorrido").hidden=!0,re("escena").classList.remove("enfoque"),re("conocer-banda").hidden=!L.conocer,re("ficha").hidden=!0,Un.quitar(),i&&ri(L.lugar?"guardada":"completa"))}function pw(){let i=Et.domElement.getBoundingClientRect(),e=0;for(let r of[re("vistas"),document.querySelector(".barra"),re("b-sonido")]){let a=r.getBoundingClientRect();a.height&&a.bottom<i.top+i.height*.6&&(e=Math.max(e,a.bottom-i.top+8))}let t=document.querySelector(".zona-conocer").getBoundingClientRect(),n=t.left>i.left+i.width/2||t.height===0?i.height:Math.min(i.height,t.top-i.top-8);return{r:i,arriba:e>i.height*.6?0:e,abajo:Math.max(n,e+60)}}var Qr=new mi,Vv=new te;function Hs(i){let e=Et.domElement.getBoundingClientRect();Vv.set((i.clientX-e.left)/e.width*2-1,-((i.clientY-e.top)/e.height)*2+1),Qr.setFromCamera(Vv,Xe)}function Of(i){Hs(i);let e=Qr.intersectObjects(Ra,!1)[0];return e?Af(e.object):null}function jv(i){for(;i;){if(i.userData.muestra)return i.userData.muestra;i=i.parent}return null}var fw=new Set(["balanza_brazo","balanza_base"]);function Ns(i){var o;let e=jt?Object.keys(Er).filter(l=>Er[l]===jt.control):null;jt?.control==="poner_muestra"&&e.push(...Object.keys(Rt).map(l=>"m:"+l));let t={},n=[];for(let l of Ra){let c=bf(l);c&&(fw.has(c)&&!e?.includes(c)?n.push(l):(t[c]||(t[c]={id:c,nodos:[],zonas:[]})).nodos.push(l))}for(let l of ib)(t[o=l.userData.nodo]||(t[o]={id:l.userData.nodo,nodos:[],zonas:[]})).zonas.push(l);let r=[...Object.values(t),...Object.entries(Rt).map(([l,c])=>({id:"m:"+l,nodos:[c]}))],a=Cv({camara:Xe,lienzo:Et.domElement,x:i.clientX,y:i.clientY,piezas:r,tapan:n,paso:e})?.id;if(a)return a.startsWith("m:")?{muestra:a.slice(2)}:{nodo:a};Hs(i);let s=Qr.intersectObjects(n,!1)[0];return s?{nodo:bf(s.object)}:null}function An(i){let e=Et.domElement.getBoundingClientRect(),t=i.clone().project(Xe);return{x:e.left+(t.x+1)/2*e.width,y:e.top+(1-t.y)/2*e.height}}function mw(i){let e=Ct[rn[i].nodo],t=Ct.balanza_brazo;t.updateMatrixWorld(!0);let n=An(new w(mf,e.position.y,e.position.z).applyMatrix4(t.matrixWorld)),r=An(new w(mf+Ru,e.position.y,e.position.z).applyMatrix4(t.matrixWorld)),a=r.x-n.x,s=r.y-n.y,o=a*a+s*s||1;return{ux:a/o,uy:s/o}}var Re=null,jn=null,xu=new ln,ff=new w,yu=Ev({centro:()=>An(Ct.balanza_tornillo_cero.getWorldPosition(new w)),min:-1.5,max:1.5,ganancia:Bs/360,valor:()=>Sf,poner:i=>{Sf=i,Rf(i-L.cero)},muesca:0}),Sf=0,Bu={};for(let[i,e,t]of[["mover_500",100,100],["mover_100",10,10],["mover_10",1,.1]]){let n=rn[i];Bu[i]=wv({contenedor:re("escena"),marcas:Array.from({length:n.max/e+1},(r,a)=>a*e),radio:e*.15,factor:.35,menor:t,mayor:e,unidad:"g",vertical:!1,ventana:e*1.2,valor:()=>Re?.control===i?Re.val:L[n.v],etiqueta:`Lupa del brazo de ${n.max} g`})}function gw(){let i=Et.domElement;i.addEventListener("pointerdown",t=>{if(L.modo!=="normal"||Re)return;it.cortarDemo(),Ei.cortarDemo(),it.dedo(t.clientX,t.clientY);let n=L.conocer?null:Ns(t);if(!n){Re={conocer:!0,x0:t.clientX,y0:t.clientY,x:t.clientX,y:t.clientY,id:t.pointerId},!L.conocer&&nn()&&bw(t);return}Re={...n,control:n.nodo?Er[n.nodo]:"muestra",x0:t.clientX,y0:t.clientY,x:t.clientX,y:t.clientY,id:t.pointerId,movio:!1},rn[Re.control]&&nn()?(Re.eje=mw(Re.control),Re.val=L[rn[Re.control].v],L.agarrado=Re.control,L.orden_mal=!1):Re.control==="poner_muestra"&&nn()&&L.muestra==="ninguna"&&!L.recipiente?(Re.frota=!0,wa.tomar(t)):Re.control==="girar_cero"&&nn()?(L.agarrado="girar_cero",Sf=L.cero,yu.tomar(t)):Re.control==="cargar"&&L.cargada==="guardada"&&!Pt&&$T(Re),pn.enabled=!1;try{i.setPointerCapture(t.pointerId)}catch{}ct()}),i.addEventListener("pointermove",t=>{if(Re&&t.pointerId===Re.id&&it.dedo(t.clientX,t.clientY),Re?.conocer&&t.pointerId===Re.id&&(Re.x=t.clientX,Re.y=t.clientY),!Re||Re.conocer||t.pointerId!==Re.id)return;let n=t.clientX-Re.x,r=t.clientY-Re.y;if(Re.x=t.clientX,Re.y=t.clientY,!Re.movio&&Math.hypot(t.clientX-Re.x0,t.clientY-Re.y0)>6&&(Re.movio=!0,Re.muestra&&nn()&&sb(Re.muestra))){let a=Rt[Re.muestra];xu.setFromNormalAndCoplanarPoint(Xe.getWorldDirection(new w).negate(),a.position.clone().setY(a.position.y+.02)),jn={id:Re.muestra},L.agarrado="poner_muestra"}Re.movio&&(Re.eje?(Re.val=Wn(Re.val+Bu[Re.control].arrastre((n*Re.eje.ux+r*Re.eje.uy)*rn[Re.control].max),0,rn[Re.control].max),Zr(Re.control,Re.val)):Re.control==="girar_cero"?yu.mover(t):Re.base?ZT(t):Re.frota?(wa.mover(t),Hs(t),xu.setFromNormalAndCoplanarPoint(yb,Tr()),Re.pf=Qr.ray.intersectPlane(xu,new w),ct()):jn&&(Hs(t),Qr.ray.intersectPlane(xu,ff)&&(Rt[jn.id].position.copy(ff).setY(Math.max(.004,ff.y)),ct())))});let e=t=>{if(!Re||t.pointerId!==Re.id)return;let n=Re;if(Re=null,pn.enabled=!0,L.agarrado="nada",ct(),it.dedo(null),clearTimeout(n.tRec),L.recargado&&(L.recargado=!1,Ca()),yu.soltar(),n.frota&&(wa.soltar(),n.movio)){L.platillo_limpio||Wt("Sigue frotando de ida y vuelta hasta que no quede polvo.",2600);return}if(n.eje&&(Zr(n.control,n.val,!0),n.movio)){wf(n.control);return}if(n.base){QT(n);return}if(jn){let r=jn.id;jn=null;let a=An(Tr()),s=An(Tr().clone().add(new w(.085,0,0))),o=Math.hypot(t.clientX-a.x,(t.clientY-a.y)*1.6)<Math.hypot(s.x-a.x,s.y-a.y)*1.25;r==="vidrio_reloj"?Pu(o):o?Cf(r):L.muestra===r&&Pf();return}if(!(Math.hypot(t.clientX-n.x0,t.clientY-n.y0)>6)){if(n.conocer){let r=Of(t);r&&L.conocer&&Nf(r);return}Sw(n)}};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",t=>{it.dedo(null),Re&&t.pointerId===Re.id&&(clearTimeout(Re.tRec),L.recargado=!1,wa.soltar(),yu.soltar(),Re.base&&(ks=null,L.lugar=1,L.cargada="guardada"),Re=null,jn=null,pn.enabled=!0,L.agarrado="nada",ct())})}var yb=new w(0,1,0),vw=new ln(yb,0),bl=new w(.15,.8,.6);function bw(i){Hs(i);let e=Qr.ray.intersectPlane(vw,new w),t=Re;!e||Math.abs(e.x)>.42||e.z<-.1||e.z>.32||(t.tRec=setTimeout(()=>{Re!==t||Math.hypot(t.x-t.x0,t.y-t.y0)>6||(t.mesa=e,L.recargado=!0,L.vel+=4,Dn("balanza/base",.5),Kt(25),Ca())},700))}var Lu=i=>Ct[i].getWorldPosition(new w),Mb={piedra:"apretar",botella_1l:"apretar"},Ff=i=>i==="botella_1l"?.13:i==="crisol_caliente"?.03:i==="piedra"?.02:.006,Ef=i=>{let e=new xt().setFromObject(Ct.balanza_base);return new w(i<0?e.min.x+.02:e.max.x-.02,e.min.y+.03,e.max.z-.01)};function _w(){if(it.enDemo())return;let i=Re,e=null,t=null,n=null,r=.7;if(L.modo==="normal")if(i?.eje&&i.movio)e="pellizcar",t=Lu(rn[i.control].nodo).add(new w(0,.012,0)),n=it.orientarDesde(Xe,bl),r=Zi().en_cero?1:.6;else if(i?.control==="girar_cero"&&L.agarrado==="girar_cero")e="girar",t=Lu("balanza_tornillo_cero"),n=it.orientar(Xe,L.cero/Bs*Math.PI*2),r=Zi().en_cero?1:.6;else if(jn){let s=Rt[jn.id];e=Mb[jn.id]||"pellizcar",t=s.position.clone().add(new w(jn.id==="vidrio_reloj"?.03:0,Ff(jn.id),0)),n=it.orientarDesde(Xe,bl)}else i?.frota&&i.pf?(e="recorrer",t=Fn.position.clone().setY(Fn.position.y+.004),n=it.orientar(Xe),r=.5+.5*Math.min(1,wa.pasadas/Ou)):i?.base&&i.movio?(e="apretar",t=Ef(1),n=it.orientar(Xe)):L.recargado&&i?.mesa&&(e="recorrer",t=i.mesa,n=it.orientar(Xe));if(e==="apretar"&&i?.base?(Ei.mostrar("apretar"),Ei.colocar(Ef(-1),Ei.orientar(Xe))):Ei.visible&&Ei.soltar(),!e){it.visible&&!it.estado().peligro&&it.soltar();return}it.mostrar(e),it.intensidad(r),it.colocar(t,n)}var xw=i=>{let e=Xe.aspect<1&&Ki[i].casaCel||Ki[i].casa;return new w(e[0],Ff(i),e[1])};function cl(i,e=!1){if(!Rt[i])return null;let t=xw(i),n=Tr().clone().add(new w(0,Ff(i)+.01,0)),r=e?n:t,a=e?t:n;return{pose:Mb[i]||"pellizcar",ms:1800,cuadro:s=>it.colocar(r.clone().lerp(a,Fs(s)).add(new w(0,.05*Math.sin(s*Math.PI),0)),it.orientarDesde(Xe,bl))}}function Mr(i,e=!1){let t=rn[i],n=Lu(t.nodo).add(new w(0,.012,0)),r=new w(1,0,0).transformDirection(Ct.balanza_brazo.matrixWorld),a=e?-Ru*L[t.v]/t.max:Ru*(t.muesca?t.paso/t.max:.3);return{pose:"pellizcar",ms:1600,cuadro:s=>it.colocar(n.clone().addScaledVector(r,a*Fs(s)),it.orientarDesde(Xe,bl))}}var Wv=()=>{let i=Tr().clone();return{pose:"recorrer",ms:1900,cuadro:e=>it.colocar(new w(i.x+.04*Math.sin(e*Math.PI*Ou),i.y+.008,i.z),it.orientar(Xe))}},qv=()=>({pose:"girar",ms:1600,cuadro:i=>it.colocar(Lu("balanza_tornillo_cero"),it.orientar(Xe,Fs(i)*Math.PI))}),Xv=()=>({pose:"apretar",ms:1900,cuadro:i=>it.colocar(Ef(1).add(new w(0,0,-Du*L.lugar*Fs(i))),it.orientar(Xe))}),yw={cargar:Xv,mesa:Xv,limpio:Wv,limpiar:Wv,ajustar:qv,cero:qv,ceros:()=>Mr(Tu(),!0),guardar:()=>Mr(Tu(),!0),pesas:()=>Mr(Tu(),!0),p500:()=>Mr("mover_500"),p100:()=>Mr("mover_100"),p10:()=>Mr("mover_10"),pv:()=>Mr(hl()),ps:()=>Mr(hl()),pc:()=>Mr(hl()),poner:()=>cl("piedra"),vidrio:()=>cl("vidrio_reloj"),sal:()=>cl("sal"),crisol:()=>cl("crisol_caliente"),quitar:()=>cl(L.muestra!=="ninguna"?L.muestra:"vidrio_reloj",!0)},Sb=[];function Mw(){let i=jt&&L.modo==="normal"?jt.id:"";if(i===yf||Re||Bn.activo||Pt)return;yf=i;let e=it.encendida&&nn()!==(i==="cargar"||i==="mesa")&&yw[i]?.();e&&(it.demo(e),Sb.push(i))}function Sw(i){if(i.muestra){if(!sb(i.muestra)||i.muestra==="crisol_caliente"&&L.crisol_c>=Ta.aviso)return;let e=i.muestra==="vidrio_reloj"?L.recipiente:L.muestra===i.muestra;Wt(e?"Arrástrala del platillo de regreso a la mesa.":"Llévala con el dedo hasta el centro del platillo y suéltala.",3e3);return}if(!nn()){Pt||_f(i.control==="cargar");return}i.control==="cargar"?_f(!0):i.control==="poner_muestra"?L.muestra!=="ninguna"||L.recipiente?Wt("Arrastra lo que está en el platillo de regreso a la mesa.",3e3):Wt("Frota el platillo con el paño: desliza el dedo de ida y vuelta sobre él.",3200):i.control==="balanza_brazo"&&Uf()}var Ew=[{id:"mover_10",nombre:"Pesa de 10 g",aria:"Pesa de 10 gramos: gira para deslizarla",continua:!0},{id:"girar_cero",nombre:"Cero",aria:"Perilla de ajuste a cero",continua:!1}],_l={};function Tf(){for(let i of Ew)_l[i.id]=cv(re("consola"),i,{activo:()=>L.modo==="ocular"&&nn(),empezar:e=>{L.agarrado=e,clearTimeout(Tf.t),Tf.t=setTimeout(()=>{L.agarrado="nada",ct()},600)},mover:(e,t)=>e==="mover_10"?Zr("mover_10",L.jinete_10+(Math.abs(t)<1.5?Math.sign(t):t)*.05):Rf(t*.01)});document.querySelectorAll(".b-paso button").forEach(i=>i.addEventListener("click",()=>JT(i.parentElement.dataset.control,+i.dataset.d)))}function Tw(){af(_l.mover_10,L.jinete_10*72,`${L.jinete_10.toFixed(2)} g`,`Pesa de 10 gramos en ${L.jinete_10.toFixed(2)}`),af(_l.girar_cero,L.cero/1.5*135,L.cero===0?"centrada":`${L.cero>0?"+":"−"}${(Math.abs(L.cero)/Bs).toFixed(1)} vueltas`,`Perilla de cero a ${(L.cero/Bs).toFixed(1)} vueltas del centro`),re("v-500").textContent=String(L.jinete_500),re("v-100").textContent=String(L.jinete_100)}function Uf(){L.modo!=="ocular"&&(L.modo="ocular",Gs(),L.conocer&&Ml(!1),Un?.quitar(),re("escena").hidden=!0,re("ocular").hidden=!1,ct())}function Bf(){L.modo==="ocular"&&(L.modo="normal",Gs(),re("ocular").hidden=!0,re("escena").hidden=!1,vl(),ct())}function js(i=!0){if(re("cajon").hidden=!i,!i)return;let e=(n,r,a,s,o)=>{let l=document.createElement("button");l.type="button",l.className="laminilla",l.dataset.muestra=n,l.setAttribute("aria-pressed",String(s));let c=document.createElement("strong");c.textContent=r;let u=document.createElement("span");return u.className="laminilla-ve",u.textContent=a,l.append(c,u),l.addEventListener("click",()=>{o(),js(!1)}),l},t=n=>n.requiere_recipiente?"Es polvo: se pesa dentro del vidrio de reloj.":n.caliente?"Recién calentado: ¿se puede pesar así?":n.masa_g>610?"Muy pesada: ¿la aguanta esta balanza?":"Sólido limpio y frío: va directo al platillo.";re("cajon-lista").replaceChildren(e("ninguna","Platillo vacío","Quita lo que haya en el platillo.",L.muestra==="ninguna"&&!L.recipiente,()=>{Pf(),Pu(!1)}),e("vidrio_reloj",`${Nu.nombre}${L.recipiente?" (puesto)":""}`,"Recipiente para polvos: pésalo vacío y luego resta su masa.",L.recipiente,()=>Pu()),...Object.values($r).map(n=>e(n.id,n.nombre,t(n),n.id===L.muestra,()=>Cf(n.id)))),re("cajon-cerrar").focus()}var Iu={i:0};function Sl(i=!0){if(re("foto-tarjeta").hidden=!i,!i)return;let e=bt.resultado.lecturas_reales,t=e[Iu.i%e.length],n=re("foto-lectura");cb(n.getContext("2d"),n.width,n.height,{jinete_500:t.pesas[0],jinete_100:t.pesas[1],jinete_10:t.pesas[2],ang:0},{suma:!0,lupa:!1}),re("foto-pie").textContent=`${t.pesas[0]} g + ${t.pesas[1]} g + ${t.pesas[2]} g = ${t.lectura_g} g`,re("foto-nota").textContent=t.nota?t.nota.charAt(0).toUpperCase()+t.nota.slice(1)+".":bt.resultado.lectura.como_se_lee,re("foto-otra").textContent=`Otra lectura (${Iu.i%e.length+1}/${e.length})`}function ww(i){let e=$r[L.muestra],t=e?Ki[e.id].corto+(L.recipiente?" en vidrio de reloj":""):L.recipiente?"Vidrio de reloj":"Platillo vacío";re("estado").textContent=`${t} · ${pb(i)}`,re("b-laminilla").textContent=`Muestra: ${e?Ki[e.id].corto:"ninguna"}`,re("o-laminilla-txt").textContent=e?Ki[e.id].corto:"Muestra",re("o-suma").setAttribute("aria-pressed",String(L.suma)),_l.mover_10&&Tw()}var Yv=0;function Aw(i){let e=Math.min(50,i-(Yv||i));if(Yv=i,Ar&&L.modo==="normal"&&Ar.revisar(i),Nn){let r=Math.min(1,(i-Nn.t0)/Nn.dur),a=Fs(r);Xe.position.lerpVectors(Nn.p0,Nn.p1,a);let s=new w().lerpVectors(Nn.q0,Nn.q1,a);pn.target.copy(s),Xe.lookAt(s),r>=1&&(Nn=null,Gp(pn)),wn=!0}else L.modo==="normal"&&pn?.update()&&(wn=!0);if(Pt){let r=Math.min(1,(i-Pt.t0)/Pt.dur);L.lugar=Pt.de+(Pt.a-Pt.de)*Fs(r),r>=1&&ew(),wn=!0}if(pl&&(wn=!0),L.crisol_enfria&&L.crisol_c>20.5&&(L.crisol_c+=(20-L.crisol_c)*(1-Math.exp(-e/8e3)),wn=!0),bt&&tw(e,i,Zi())&&(wn=!0),Gt&&(_w(),Mw()),it.paso(e/1e3)&&(wn=!0),Ei.paso(e/1e3)&&(wn=!0),jt?.cadaCuadro&&(wn=!0),!wn)return;wn=!1;let t=Zi();Gt&&(ab(t),Gt.evaluar(t),jt=Gt.G.activa?uw(t):null,dw()),ww(t),YT(i);for(let[r,a]of Object.entries(dl)){let s=L.modo==="normal"&&jt?.control===r;for(let o of a.mallas)o.visible=s}Os?.apuntar(L.modo==="normal"&&jt&&!Bn.activo?bb(jt):null);let n=L.modo==="ocular"&&jt?sw[jt.control]:null;if(document.querySelectorAll("#ocular .guiada").forEach(r=>r.classList.remove("guiada")),n&&(n.startsWith("perilla:")?_l[n.slice(8)]:document.querySelector(n))?.classList.add("guiada"),re("o-pista-guia").textContent=jt?jt.texto:Rw(t),Un?.actual()&&(Un.material.uniforms.uGrosor.value=.0011+6e-4*(.5+.5*Math.sin(i/260))),Hp.value=Un?.actual()&&L.modo==="normal"?1:0,L.modo==="ocular"){try{db()}catch(r){ti(r,"pintar la lectura")}ub()}else Xe.updateMatrixWorld(),Zo.value.copy(jT).transformDirection(Xe.matrixWorldInverse),xl.pintar(zn,Xe)&&(wn=!0),Ji.cuadro(i),hb(i),Os?.colocar(),Un?.colocar(),Un?.actual()&&(wn=!0);for(let[r,a]of Object.entries(Bu)){let s=L.modo==="normal"&&!!Re?.eje&&Re.movio&&Re.control===r,o=s?An(Ct[rn[r].nodo].getWorldPosition(new w)):null;a.ver(s,o&&{x:o.x,y:o.y-80})}}function Rw(i){return nn()?i.carga===0?i.lectura===0&&i.en_cero?"Lista: platillo vacío, pesas en cero y fiel en la raya. Pon una muestra.":i.lectura>0?"Sin nada en el platillo, regresa las pesas a cero.":"El fiel no marca cero: gira la perilla del cero hasta dejarlo en la raya.":i.en_cero?"Equilibrio: suma los tres brazos y escribe la masa.":i.desequilibrio>0?"El fiel está arriba: falta masa. Empieza por la pesa de 500 g.":"El fiel cayó: te pasaste. Regresa la última pesa que moviste.":"La balanza está guardada: vuelve y tócala de la base para ponerla en la mesa."}var Kv=!1;function Eb(){if(Kv)return;Kv=!0,re("b-sonido").hidden=!1,re("portada").hidden=!0,re("escena").hidden=!1,re("lienzo").appendChild(Et.domElement),vl(),new ResizeObserver(()=>{vl(),Ar?.limites(),L.modo==="normal"&&!zs&&!Nn&&tb(vf(gl))}).observe(re("lienzo")),new ResizeObserver(ct).observe(dn),pn=new au(Xe,Et.domElement),Object.assign(pn,{enableDamping:!0,enablePan:!1,minDistance:.12,maxDistance:2.2,maxPolarAngle:1.5,rotateSpeed:.8}),pn.addEventListener("start",()=>{zs=!0}),Os=P0({contenedor:re("escena"),camara:Xe,lienzo:Et.domElement}),Ar=C0({camara:Xe,controles:pn,lienzo:Et.domElement,mallas:()=>Ra,volver:()=>ri(L.lugar?"guardada":"completa"),lejos:()=>{let e=vf(L.lugar||gl==="guardada"?"guardada":"completa");return e.p.distanceTo(e.t)},marco:!0,cambio:ct,activo:()=>L.modo==="normal"&&!Nn&&!Re,libre:e=>!Ns(e)&&!(L.conocer&&Of(e))}),ri("completa",!0),gw(),aw(),Tf();let i=e=>{re("cargando").textContent="No se pudo cargar la balanza.",Jv(e)};Promise.all([zT,kT]).then(([e,t])=>{bt=t,$r=Object.fromEntries(bt.resultado.muestras.filter(n=>n.masa_g!=null&&Ki[n.id]).map(n=>[n.id,n])),Nu=bt.resultado.recipiente,window.__balanza.L=bt,new $o().setMeshoptDecoder(Vp).parse(e,"",n=>{zn.add(n.scene),qT(n.scene),lw(),re("cargando").hidden=!0,ct(),xv(zn,Ji.p.texturas),Ji.p.contornoMin>0&&hf(zn,Ji.p.contornoMin),it.encendida&&setTimeout(()=>{it.cargar(),Ei.cargar()},800),document.dispatchEvent(new Event("balanza-listo")),L0({clave:"balanza-bienvenida-v1",pieza:"una pesa, la perilla del cero o una muestra"})},i)}).catch(i),Et.setAnimationLoop(e=>{try{Aw(e)}catch(t){Jv(t),wn=!0}})}function Jv(i){ti(i,"balanza")}re("empezar").addEventListener("click",Eb);document.querySelectorAll("#vistas button").forEach(i=>i.addEventListener("click",()=>ri(i.dataset.vista)));re("b-ocular").addEventListener("click",Uf);re("o-volver").addEventListener("click",Bf);re("o-limpiar").addEventListener("click",()=>{for(let i of Object.keys(rn))Zr(i,0,!0)});re("o-pano").addEventListener("click",()=>Lf());re("practica").addEventListener("change",i=>gb(i.target.value));re("a-manos").checked=it.encendida;re("a-manos").addEventListener("change",i=>{for(let e of[it,Ei])e.encender(i.target.checked),i.target.checked&&e.cargar();ct()});re("a-manos-estilo").value=it.estilo;re("a-manos-estilo").addEventListener("change",i=>{it.ponerEstilo(i.target.value),Ei.ponerEstilo(i.target.value),ct()});re("o-suma").addEventListener("click",()=>{L.suma=!L.suma,ct()});re("o-laminilla").addEventListener("click",()=>js());re("b-laminilla").addEventListener("click",()=>js());re("cajon-cerrar").addEventListener("click",()=>js(!1));re("o-verfoto").addEventListener("click",()=>{Iu.i=0,Sl()});re("foto-otra").addEventListener("click",()=>{Iu.i++,Sl()});re("foto-cerrar").addEventListener("click",()=>Sl(!1));re("b-responder").addEventListener("click",()=>Pa());re("o-responder").addEventListener("click",()=>Pa());re("respuesta-cerrar").addEventListener("click",()=>Pa(!1));re("respuesta-forma").addEventListener("submit",i=>{i.preventDefault(),lb(re("respuesta-valor").value)});re("b-guia").addEventListener("click",()=>Vs(!Gt.G.activa));re("pasos-cerrar").addEventListener("click",()=>Vs(!1));re("pasos-barra").addEventListener("click",()=>{let i=!re("pasos").classList.contains("desplegada");re("pasos").classList.toggle("desplegada",i),re("pasos-barra").setAttribute("aria-expanded",String(i))});re("pasos-min").addEventListener("click",()=>re("pasos").classList.add("minimizada"));re("pasos-pastilla").addEventListener("click",()=>re("pasos").classList.remove("minimizada"));re("b-conocer").addEventListener("click",()=>Ml());re("b-usar").addEventListener("click",()=>Ml(!1));re("b-recorrido").addEventListener("click",_b);re("rec-ant").addEventListener("click",()=>Uu(Bn.i-1));re("rec-sig").addEventListener("click",()=>Uu(Bn.i+1));re("ficha-cerrar").addEventListener("click",()=>{Bn.activo?xb():(re("ficha").hidden=!0,Un.quitar())});re("b-prueba").addEventListener("click",()=>wr?.abrir(!0));re("prueba-cerrar").addEventListener("click",()=>wr?.abrir(!1));re("resumen-ok").addEventListener("click",()=>yl(!1));re("resumen-cerrar").addEventListener("click",()=>yl(!1));re("resumen-nueva").addEventListener("click",()=>{$i.reiniciar(),yl(!0)});re("aviso-cerrar").addEventListener("click",Gs);re("b-sonido").addEventListener("click",()=>{let i=z0();re("b-sonido").dataset.activo=String(i),re("b-sonido").setAttribute("aria-label",i?"Silenciar":"Activar sonido")});addEventListener("keydown",i=>{i.key==="Escape"&&(re("respuesta").hidden?re("cajon").hidden?re("foto-tarjeta").hidden?L.modo==="ocular"&&Bf():Sl(!1):js(!1):Pa(!1))});window.__balanza={sonda3d:()=>(Et.render(zn,Xe),hb(performance.now(),!0).ultima),campoDebe:()=>ub.debe(),E:L,estado:Zi,abrirOcular:Uf,cerrarOcular:Bf,ponerMuestra:Cf,quitarMuestra:Pf,ponerRecipiente:Pu,moverPesa:Zr,moverCero:Rf,cargar:_f,limpiarPlatillo:Lf,responder:lb,abrirGuia:Vs,abrirCajon:js,abrirFoto:Sl,abrirRespuesta:Pa,modoConocer:Ml,ficha:Nf,abrirRecorrido:_b,irA:ri,irParte:Uu,abrirResumen:yl,aviso:Wt,guia:()=>({activa:Gt?.G.activa,paso:Gt?.G.paso,de:ml.length,id:ml[Gt?.G.paso]?.id||null,control:jt?.control||null}),irPaso(i){Gt.G.paso=i,Gt.G.marcados=i,ct()},prueba:()=>wr,reto:()=>yn?.id,ponerReto:i=>Df(fl.findIndex(e=>e.id===i)),sesion:()=>JSON.parse(JSON.stringify($i.datos())),seleccion:()=>Un?.actual()?.nombre||null,puntoQue(i,e){for(let t=0;t<=70;t+=5)for(let n=0;n<(t?12:1);n++){let r=Math.round(i.x+t*Math.cos(n*Math.PI/6)),a=Math.round(i.y+t*Math.sin(n*Math.PI/6));if(document.elementFromPoint(r,a)!==Et.domElement)continue;let s=Ns({clientX:r,clientY:a});if(s&&e(s))return{x:r,y:a}}return i},pantallaControl(i){let e=Object.entries(Er).find(([,r])=>r===i)?.[0];if(!e||!Ct[e])return null;if(Xe.updateMatrixWorld(),rn[i]||i==="girar_cero")return An(Ct[e].getWorldPosition(new w));let t=new xt().setFromObject(Ct[e]),n=t.getCenter(new w);return i==="cargar"&&n.set(n.x+.12,t.min.y+.012,t.max.z-.002),i==="poner_muestra"&&n.copy(Tr()).add(new w(.05,0,.03)),this.puntoQue(An(n),r=>r.nodo&&Er[r.nodo]===i)},aLaVista(){let i=jt;if(!i||L.modo!=="normal")return null;let e=bb(i);if(!e)return null;let t=wu[i.id]||(i.id==="quitar"?L.muestra!=="ninguna"?L.muestra:"vidrio_reloj":null),n=t?this.pantallaMuestra(t):this.pantallaControl(i.control);if(!n)return null;let r=Et.domElement.getBoundingClientRect(),a=Ns({clientX:n.x,clientY:n.y}),s=n.x>=r.left&&n.x<=r.right&&n.y>=r.top&&n.y<=r.bottom,o=!!a&&(t?a.muestra===t:Er[a.nodo]===i.control),l=document.elementFromPoint(n.x,n.y)===Et.domElement,c=1/0,u=-1/0,h=1/0,f=-1/0,d=new w;Xe.updateMatrixWorld();for(let m of e)m.traverse(b=>{let _=b.geometry;if(!_?.attributes?.position)return;_.boundingBox||_.computeBoundingBox();let x=_.boundingBox;if(!x.isEmpty()){b.updateWorldMatrix(!0,!1);for(let S=0;S<8;S++){d.set(S&1?x.max.x:x.min.x,S&2?x.max.y:x.min.y,S&4?x.max.z:x.min.z).applyMatrix4(b.matrixWorld).project(Xe);let M=r.left+(d.x+1)/2*r.width,y=r.top+(1-d.y)/2*r.height;c=Math.min(c,M),u=Math.max(u,M),h=Math.min(h,y),f=Math.max(f,y)}}});let p=Os?.el&&!Os.el.hidden?Os.el.getBoundingClientRect():null,v=p&&{x:p.left+p.width/2,y:p.bottom},g=v?v.x>=c-12&&v.x<=u+12&&v.y>=h-40&&v.y<=f:null;return{id:i.id,c:i.control,dentro:s,tocable:o,libre:l,flecha:g,punta:v&&[Math.round(v.x),Math.round(v.y)],pieza:[c,h,u,f].map(Math.round),x:Math.round(n.x),y:Math.round(n.y)}},viajando:()=>!!Nn||!!Pt,pantallaMuestra(i){return Xe.updateMatrixWorld(),Rt[i]?this.puntoQue(An(Rt[i].position.clone().setY(Rt[i].position.y+(i==="botella_1l"?.1:.004))),e=>e.muestra===i):null},pantallaPlatillo(){return Xe.updateMatrixWorld(),An(Tr())},bajada:()=>ob,pantallaMesa(){return Xe.updateMatrixWorld(),An(new w(0,.02,0))},muestras:()=>Object.keys(Rt),revisarMuestra(i){let e=Rt[i];if(!e)return null;Xe.updateMatrixWorld(),zn.updateMatrixWorld(!0);let t=x=>{for(;x;x=x.parent)if(!x.visible)return!1;return!0},n=x=>x.isMesh&&!(x.parent?.isMesh&&x.geometry===x.parent.geometry)&&x.material.visible!==!1&&t(x),r=[];e.traverse(x=>{n(x)&&r.push(x)});let a=new xt;for(let x of r)a.expandByObject(x);let s=Tr(),l=i!=="vidrio_reloj"&&L.recipiente?Rt.vidrio_reloj.position.y:s.y,c=1/0,u=-1/0,h=1/0,f=-1/0;for(let x=0;x<8;x++){let S=An(new w(x&1?a.max.x:a.min.x,x&2?a.max.y:a.min.y,x&4?a.max.z:a.min.z));c=Math.min(c,S.x),u=Math.max(u,S.x),h=Math.min(h,S.y),f=Math.max(f,S.y)}let d=Et.domElement.getBoundingClientRect(),p=2,v=0,g=0,m=0,b="";for(let x=Math.max(d.top,h);x<=Math.min(d.bottom-1,f);x+=p)for(let S=Math.max(d.left,c);S<=Math.min(d.right-1,u);S+=p){if(Hs({clientX:S,clientY:x}),!Qr.intersectObjects(r,!1).length)continue;v++;let M=document.elementFromPoint(S,x);if(M!==Et.domElement){m++,b||(b=M?.id||String(M?.className||M?.tagName));continue}let y=Qr.intersectObject(zn,!0).find(T=>n(T.object)&&(jv(T.object)===i||T.object.material.userData.tipo!=="vidrio"));y&&jv(y.object)===i&&g++}let _=e.getWorldScale(new w);return{apoyo_mm:+((a.min.y-l)*1e3).toFixed(2),centro_y:+s.y.toFixed(5),y:+e.position.y.toFixed(5),radio_mm:+(Math.max(s.x-a.min.x,a.max.x-s.x,s.z-a.min.z,a.max.z-s.z)*1e3).toFixed(1),tam_mm:[a.max.x-a.min.x,a.max.y-a.min.y,a.max.z-a.min.z].map(x=>+(x*1e3).toFixed(1)),escala:_.toArray().map(x=>+x.toFixed(3)),silueta_px2:v*p*p,vista_px2:g*p*p,bajo_botones_px2:m*p*p,tapa:b,vistos:+(g/Math.max(1,v)).toFixed(2)}},bajo:(i,e)=>Ns({clientX:i,clientY:e}),listo:()=>!!Gt,cambio:ct,sonido:B0,cam:()=>Xe.position.toArray().map(i=>+i.toFixed(5)),finos:()=>Object.fromEntries(Object.entries(Bu).map(([i,e])=>[i,{visible:e.visible(),cerca:e.cerca}])),cortadas:()=>Ar.cortadas({objetos:[...Ra,...Object.values(Rt)]}),camaraKit:()=>Ar,ponerCam(i,e){Xe.position.set(...i),e&&pn.target.set(...e),pn.update(),zs=!0,ct()},objetivo:()=>pn.target.toArray(),vista:()=>gl,nodoEn:(i,e)=>{let t=Ns({clientX:i,clientY:e});return t?t.nodo||t.muestra:null},pintarCampo:db,quieto:()=>L.fiel_quieto&&!Pt&&!Nn,elegirPractica:gb,practica:()=>Fu,mano:()=>it.estado(),manoIzq:()=>Ei.estado(),demos:()=>[...Sb],pasadas:()=>wa.pasadas,pantallaFiel(){return Xe.updateMatrixWorld(),An(Mu)},temblor:()=>xl.hay(),pano:()=>Fn.visible,brasa:()=>!!Rt.crisol_caliente?.children[1].visible,manoA:i=>{let e=new w(...i),t=it.puntos(2);return t.length?+Math.min(...t.map(n=>n.distanceTo(e))).toFixed(4):null},pantallaDe:i=>(Xe.updateMatrixWorld(),An(new w(...i))),mundoDe:i=>(Rt[i]?Rt[i].position:Ct[i].getWorldPosition(new w)).toArray()};Us&&Us!=="frio"&&Eb();
