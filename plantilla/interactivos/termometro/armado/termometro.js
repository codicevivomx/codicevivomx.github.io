var Dr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Nr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},jm=0,Bh=1,Wm=2;var zo=1,qm=2,ds=3,Or=0,an=1,sn=2,oa=0,Go=1,Fi=2,kh=3,zh=4,Xm=5;var ps=100,Km=101,Ym=102,Jm=103,$m=104,Zm=200,Qm=201,eg=202,tg=203,ng=204,ig=205,rg=206,ag=207,sg=208,og=209,lg=210,cg=211,ug=212,hg=213,dg=214,Gh=0,Hh=1,Vh=2,Xc=3,jh=4,Wh=5,qh=6,Xh=7,pg=0,fg=1,mg=2,Ui=0,Kh=1,Yh=2,Jh=3,$h=4,Zh=5,Qh=6,ed=7;var Ho=301,fs=302,Kc=303,Yc=304,ms=1e3,gs=1001,Jc=1002,pi=1003,$c=1004;var la=1005;var pn=1006,_s=1007;var fi=1008;var mi=1009,gg=1010,_g=1011,Vo=1012,td=1013,Fr=1014,fr=1015,Bi=1016,nd=1017,id=1018,ca=1020,bg=35902,vg=35899,xg=1021,yg=1022,mr=1023,bs=1026,Ur=1027,Mg=1028,rd=1029,ua=1030,ad=1031;var sd=1033,Zc=33776,Qc=33777,eu=33778,tu=33779,od=35840,ld=35841,cd=35842,ud=35843,hd=36196,dd=37492,pd=37496,fd=37488,md=37489,nu=37490,gd=37491,_d=37808,bd=37809,vd=37810,xd=37811,yd=37812,Md=37813,Sd=37814,Ed=37815,Td=37816,wd=37817,Ad=37818,Rd=37819,Cd=37820,Pd=37821,Ld=36492,Id=36494,Dd=36495,Nd=36283,Od=36284,iu=36285,Fd=36286;var Ud=2300,ru=2301;var Bd=0,jo=1,vs=2;var kd=0,Sg=1,ha="",Dn="srgb",Nn="srgb-linear",zd="linear",St="srgb";var Eg=512,Tg=513,wg=514,Gd=515,Ag=516,Rg=517,Hd=518,Vd=519;var jd="300 es",Wd=2e3;function Db(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Nb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cg(){let i=Wa("canvas");return i.style.display="block",i}var Xf={},qa=null;function lo(...i){let e="THREE."+i.shift();qa?qa("log",e,...i):console.log(e,...i)}function Pg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ue(...i){let e="THREE."+(i=Pg(i)).shift();if(qa)qa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){let e="THREE."+(i=Pg(i)).shift();if(qa)qa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Qr(...i){let e=i.join(" ");e in Xf||(Xf[e]=!0,Ue(...i))}function Lg(i,e,t){return new Promise(function(n,r){setTimeout(function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}},t)})}var Ig={[Gh]:0,[Vh]:6,[jh]:4,[Xc]:5,[Hh]:1,[qh]:2,[Xh]:7,[Wh]:3},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kf=1234567,Va=Math.PI/180,ea=180/Math.PI;function gi(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(hn[255&i]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[255&e]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[63&t|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[255&n]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function qd(i,e){return(i%e+e)%e}function Ob(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Fb(i,e,t){return i!==e?(t-i)/(e-i):0}function ao(i,e,t){return(1-t)*i+t*e}function Ub(i,e,t,n){return ao(i,e,1-Math.exp(-t*n))}function Bb(i,e=1){return e-Math.abs(qd(i,2*e)-e)}function kb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)}function zb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)}function Gb(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Hb(i,e){return i+Math.random()*(e-i)}function Vb(i){return i*(.5-Math.random())}function jb(i){i!==void 0&&(Kf=i);let e=Kf+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function Wb(i){return i*Va}function qb(i){return i*ea}function Xb(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Kb(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yb(i,e,t,n,r){let a=Math.cos,s=Math.sin,l=a(t/2),o=s(t/2),c=a((e+n)/2),u=s((e+n)/2),h=a((e-n)/2),p=s((e-n)/2),f=a((n-e)/2),d=s((n-e)/2);switch(r){case"XYX":i.set(l*u,o*h,o*p,l*c);break;case"YZY":i.set(o*p,l*u,o*h,l*c);break;case"ZXZ":i.set(o*h,o*p,l*u,l*c);break;case"XZX":i.set(l*u,o*d,o*f,l*c);break;case"YXY":i.set(o*f,l*u,o*d,l*c);break;case"ZYZ":i.set(o*d,o*f,l*u,l*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function au(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kd(i,e){if(e.constructor===Float32Array)return i;let t=au(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Yd(i,e){if(e.constructor===Float32Array)return i;let t=au(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Tn={DEG2RAD:Va,RAD2DEG:ea,generateUUID:gi,clamp:Je,euclideanModulo:qd,mapLinear:Ob,inverseLerp:Fb,lerp:ao,damp:Ub,pingpong:Bb,smoothstep:kb,smootherstep:zb,randInt:Gb,randFloat:Hb,randFloatSpread:Vb,seededRandom:jb,degToRad:Wb,radToDeg:qb,isPowerOfTwo:Xb,ceilPowerOfTwo:Kb,floorPowerOfTwo:Xd,setQuaternionFromProperEuler:Yb,normalize:Yd,denormalize:Kd},ep=class ep{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ep.prototype.isVector2=!0;var ie=ep,Pt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,l){let o=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],p=a[s+0],f=a[s+1],d=a[s+2],_=a[s+3];if(h!==_||o!==p||c!==f||u!==d){let g=o*p+c*f+u*d+h*_;g<0&&(p=-p,f=-f,d=-d,_=-_,g=-g);let m=1-l;if(g<.9995){let b=Math.acos(g),v=Math.sin(b);m=Math.sin(m*b)/v,o=o*m+p*(l=Math.sin(l*b)/v),c=c*m+f*l,u=u*m+d*l,h=h*m+_*l}else{o=o*m+p*l,c=c*m+f*l,u=u*m+d*l,h=h*m+_*l;let b=1/Math.sqrt(o*o+c*c+u*u+h*h);o*=b,c*=b,u*=b,h*=b}}e[t]=o,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,a,s){let l=n[r],o=n[r+1],c=n[r+2],u=n[r+3],h=a[s],p=a[s+1],f=a[s+2],d=a[s+3];return e[t]=l*d+u*h+o*f-c*p,e[t+1]=o*d+u*p+c*h-l*f,e[t+2]=c*d+u*f+l*p-o*h,e[t+3]=u*d-l*h-o*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,s=e._order,l=Math.cos,o=Math.sin,c=l(n/2),u=l(r/2),h=l(a/2),p=o(n/2),f=o(r/2),d=o(a/2);switch(s){case"XYZ":this._x=p*u*h+c*f*d,this._y=c*f*h-p*u*d,this._z=c*u*d+p*f*h,this._w=c*u*h-p*f*d;break;case"YXZ":this._x=p*u*h+c*f*d,this._y=c*f*h-p*u*d,this._z=c*u*d-p*f*h,this._w=c*u*h+p*f*d;break;case"ZXY":this._x=p*u*h-c*f*d,this._y=c*f*h+p*u*d,this._z=c*u*d+p*f*h,this._w=c*u*h-p*f*d;break;case"ZYX":this._x=p*u*h-c*f*d,this._y=c*f*h+p*u*d,this._z=c*u*d-p*f*h,this._w=c*u*h+p*f*d;break;case"YZX":this._x=p*u*h+c*f*d,this._y=c*f*h+p*u*d,this._z=c*u*d-p*f*h,this._w=c*u*h-p*f*d;break;case"XZY":this._x=p*u*h-c*f*d,this._y=c*f*h-p*u*d,this._z=c*u*d+p*f*h,this._w=c*u*h+p*f*d;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],l=t[5],o=t[9],c=t[2],u=t[6],h=t[10],p=n+l+h;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-o)*f,this._y=(a-c)*f,this._z=(s-r)*f}else if(n>l&&n>h){let f=2*Math.sqrt(1+n-l-h);this._w=(u-o)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(a+c)/f}else if(l>h){let f=2*Math.sqrt(1+l-n-h);this._w=(a-c)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(o+u)/f}else{let f=2*Math.sqrt(1+h-n-l);this._w=(s-r)/f,this._x=(a+c)/f,this._y=(o+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,l=t._x,o=t._y,c=t._z,u=t._w;return this._x=n*u+s*l+r*c-a*o,this._y=r*u+s*o+a*l-n*c,this._z=a*u+s*c+n*o-r*l,this._w=s*u-n*l-r*o-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,l=this.dot(e);l<0&&(n=-n,r=-r,a=-a,s=-s,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);o=Math.sin(o*c)/u,t=Math.sin(t*c)/u,this._x=this._x*o+n*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+s*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tp=class tp{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,l=e.z,o=e.w,c=2*(s*r-l*n),u=2*(l*t-a*r),h=2*(a*n-s*t);return this.x=t+o*c+s*h-l*u,this.y=n+o*u+l*c-a*h,this.z=r+o*h+a*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,s=t.x,l=t.y,o=t.z;return this.x=r*o-a*l,this.y=a*s-n*o,this.z=n*l-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $u.copy(this).projectOnVector(e),this.sub($u)}reflect(e){return this.sub($u.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tp.prototype.isVector3=!0;var w=tp,$u=new w,Yf=new Pt,np=class np{constructor(e,t,n,r,a,s,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,l,o,c)}set(e,t,n,r,a,s,l,o,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=l,u[3]=t,u[4]=a,u[5]=o,u[6]=n,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],l=n[3],o=n[6],c=n[1],u=n[4],h=n[7],p=n[2],f=n[5],d=n[8],_=r[0],g=r[3],m=r[6],b=r[1],v=r[4],x=r[7],y=r[2],M=r[5],S=r[8];return a[0]=s*_+l*b+o*y,a[3]=s*g+l*v+o*M,a[6]=s*m+l*x+o*S,a[1]=c*_+u*b+h*y,a[4]=c*g+u*v+h*M,a[7]=c*m+u*x+h*S,a[2]=p*_+f*b+d*y,a[5]=p*g+f*v+d*M,a[8]=p*m+f*x+d*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],l=e[5],o=e[6],c=e[7],u=e[8];return t*s*u-t*l*c-n*a*u+n*l*o+r*a*c-r*s*o}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],l=e[5],o=e[6],c=e[7],u=e[8],h=u*s-l*c,p=l*o-u*a,f=c*a-s*o,d=t*h+n*p+r*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return e[0]=h*_,e[1]=(r*c-u*n)*_,e[2]=(l*n-r*s)*_,e[3]=p*_,e[4]=(u*t-r*o)*_,e[5]=(r*a-l*t)*_,e[6]=f*_,e[7]=(n*o-c*t)*_,e[8]=(s*t-n*a)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,l){let o=Math.cos(a),c=Math.sin(a);return this.set(n*o,n*c,-n*(o*s+c*l)+s+e,-r*c,r*o,-r*(-c*s+o*l)+l+t,0,0,1),this}scale(e,t){return Qr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zu.makeScale(e,t)),this}rotate(e){return Qr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zu.makeRotation(-e)),this}translate(e,t){return Qr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};np.prototype.isMatrix3=!0;var Xe=np,Zu=new Xe,Jf=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$f=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jb(){let i={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer==="srgb"&&(r.r=ar(r.r),r.g=ar(r.g),r.b=ar(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(r.r=ja(r.r),r.g=ja(r.g),r.b=ja(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?"linear":this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Nn]:{primaries:e,whitePoint:n,transfer:"linear",toXYZ:Jf,fromXYZ:$f,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[Dn]:{primaries:e,whitePoint:n,transfer:"srgb",toXYZ:Jf,fromXYZ:$f,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),i}var nt=Jb();function ar(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function ja(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Aa,dc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Aa===void 0&&(Aa=Wa("canvas")),Aa.width=e.width,Aa.height=e.height;let r=Aa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Aa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*ar(a[s]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*ar(t[n]/255)):t[n]=ar(t[n]);return{data:t,width:e.width,height:e.height}}return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$b=0,Xa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$b++}),this.uuid=gi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,l=r.length;s<l;s++)r[s].isDataTexture?a.push(Qu(r[s].image)):a.push(Qu(r[s]))}else a=Qu(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function Qu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var Zb=0,eh=new w,qt=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,a=1006,s=1008,l=1023,o=1009,c=i.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zb++}),this.uuid=gi(),this.name="",this.source=new Xa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eh).x}get height(){return this.source.getSize(eh).y}get depth(){return this.source.getSize(eh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n:Ue(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null,qt.DEFAULT_MAPPING=300,qt.DEFAULT_ANISOTROPY=1;var ip=class ip{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,o=e.elements,c=o[0],u=o[4],h=o[8],p=o[1],f=o[5],d=o[9],_=o[2],g=o[6],m=o[10];if(Math.abs(u-p)<.01&&Math.abs(h-_)<.01&&Math.abs(d-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+_)<.1&&Math.abs(d+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(f+1)/2,y=(m+1)/2,M=(u+p)/4,S=(h+_)/4,L=(d+g)/4;return v>x&&v>y?v<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(v),r=M/n,a=S/n):x>y?x<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(x),n=M/r,a=L/r):y<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(y),n=S/a,r=L/a),this.set(n,r,a,t),this}let b=Math.sqrt((g-d)*(g-d)+(h-_)*(h-_)+(p-u)*(p-u));return Math.abs(b)<.001&&(b=1),this.x=(g-d)/b,this.y=(h-_)/b,this.z=(p-u)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ip.prototype.isVector4=!0;var bt=ip,pc=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=new qt({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Xa(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends pc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},co=class extends qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fc=class extends qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qc=class qc{constructor(e,t,n,r,a,s,l,o,c,u,h,p,f,d,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,l,o,c,u,h,p,f,d,_,g)}set(e,t,n,r,a,s,l,o,c,u,h,p,f,d,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=a,m[5]=s,m[9]=l,m[13]=o,m[2]=c,m[6]=u,m[10]=h,m[14]=p,m[3]=f,m[7]=d,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ra.setFromMatrixColumn(e,0).length(),a=1/Ra.setFromMatrixColumn(e,1).length(),s=1/Ra.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),l=Math.sin(n),o=Math.cos(r),c=Math.sin(r),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let p=s*u,f=s*h,d=l*u,_=l*h;t[0]=o*u,t[4]=-o*h,t[8]=c,t[1]=f+d*c,t[5]=p-_*c,t[9]=-l*o,t[2]=_-p*c,t[6]=d+f*c,t[10]=s*o}else if(e.order==="YXZ"){let p=o*u,f=o*h,d=c*u,_=c*h;t[0]=p+_*l,t[4]=d*l-f,t[8]=s*c,t[1]=s*h,t[5]=s*u,t[9]=-l,t[2]=f*l-d,t[6]=_+p*l,t[10]=s*o}else if(e.order==="ZXY"){let p=o*u,f=o*h,d=c*u,_=c*h;t[0]=p-_*l,t[4]=-s*h,t[8]=d+f*l,t[1]=f+d*l,t[5]=s*u,t[9]=_-p*l,t[2]=-s*c,t[6]=l,t[10]=s*o}else if(e.order==="ZYX"){let p=s*u,f=s*h,d=l*u,_=l*h;t[0]=o*u,t[4]=d*c-f,t[8]=p*c+_,t[1]=o*h,t[5]=_*c+p,t[9]=f*c-d,t[2]=-c,t[6]=l*o,t[10]=s*o}else if(e.order==="YZX"){let p=s*o,f=s*c,d=l*o,_=l*c;t[0]=o*u,t[4]=_-p*h,t[8]=d*h+f,t[1]=h,t[5]=s*u,t[9]=-l*u,t[2]=-c*u,t[6]=f*h+d,t[10]=p-_*h}else if(e.order==="XZY"){let p=s*o,f=s*c,d=l*o,_=l*c;t[0]=o*u,t[4]=-h,t[8]=c*u,t[1]=p*h+_,t[5]=s*u,t[9]=f*h-d,t[2]=d*h-f,t[6]=l*u,t[10]=_*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qb,e,ev)}lookAt(e,t,n){let r=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Mr.crossVectors(n,zn),Mr.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Mr.crossVectors(n,zn)),Mr.normalize(),Dl.crossVectors(zn,Mr),r[0]=Mr.x,r[4]=Dl.x,r[8]=zn.x,r[1]=Mr.y,r[5]=Dl.y,r[9]=zn.y,r[2]=Mr.z,r[6]=Dl.z,r[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],l=n[4],o=n[8],c=n[12],u=n[1],h=n[5],p=n[9],f=n[13],d=n[2],_=n[6],g=n[10],m=n[14],b=n[3],v=n[7],x=n[11],y=n[15],M=r[0],S=r[4],L=r[8],N=r[12],R=r[1],H=r[5],O=r[9],I=r[13],V=r[2],q=r[6],K=r[10],k=r[14],X=r[3],ae=r[7],ce=r[11],Se=r[15];return a[0]=s*M+l*R+o*V+c*X,a[4]=s*S+l*H+o*q+c*ae,a[8]=s*L+l*O+o*K+c*ce,a[12]=s*N+l*I+o*k+c*Se,a[1]=u*M+h*R+p*V+f*X,a[5]=u*S+h*H+p*q+f*ae,a[9]=u*L+h*O+p*K+f*ce,a[13]=u*N+h*I+p*k+f*Se,a[2]=d*M+_*R+g*V+m*X,a[6]=d*S+_*H+g*q+m*ae,a[10]=d*L+_*O+g*K+m*ce,a[14]=d*N+_*I+g*k+m*Se,a[3]=b*M+v*R+x*V+y*X,a[7]=b*S+v*H+x*q+y*ae,a[11]=b*L+v*O+x*K+y*ce,a[15]=b*N+v*I+x*k+y*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],l=e[5],o=e[9],c=e[13],u=e[2],h=e[6],p=e[10],f=e[14],d=e[3],_=e[7],g=e[11],m=e[15],b=o*f-c*p,v=l*f-c*h,x=l*p-o*h,y=s*f-c*u,M=s*p-o*u,S=s*h-l*u;return t*(_*b-g*v+m*x)-n*(d*b-g*y+m*M)+r*(d*v-_*y+m*S)-a*(d*x-_*M+g*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],s=e[5],l=e[9],o=e[2],c=e[6],u=e[10];return t*(s*u-l*c)-n*(a*u-l*o)+r*(a*c-s*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],l=e[5],o=e[6],c=e[7],u=e[8],h=e[9],p=e[10],f=e[11],d=e[12],_=e[13],g=e[14],m=e[15],b=t*l-n*s,v=t*o-r*s,x=t*c-a*s,y=n*o-r*l,M=n*c-a*l,S=r*c-a*o,L=u*_-h*d,N=u*g-p*d,R=u*m-f*d,H=h*g-p*_,O=h*m-f*_,I=p*m-f*g,V=b*I-v*O+x*H+y*R-M*N+S*L;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/V;return e[0]=(l*I-o*O+c*H)*q,e[1]=(r*O-n*I-a*H)*q,e[2]=(_*S-g*M+m*y)*q,e[3]=(p*M-h*S-f*y)*q,e[4]=(o*R-s*I-c*N)*q,e[5]=(t*I-r*R+a*N)*q,e[6]=(g*x-d*S-m*v)*q,e[7]=(u*S-p*x+f*v)*q,e[8]=(s*O-l*R+c*L)*q,e[9]=(n*R-t*O-a*L)*q,e[10]=(d*M-_*x+m*b)*q,e[11]=(h*x-u*M-f*b)*q,e[12]=(l*N-s*H-o*L)*q,e[13]=(t*H-n*N+r*L)*q,e[14]=(_*v-d*y-g*b)*q,e[15]=(u*y-h*v+p*b)*q,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,l=e.y,o=e.z,c=a*s,u=a*l;return this.set(c*s+n,c*l-r*o,c*o+r*l,0,c*l+r*o,u*l+n,u*o-r*s,0,c*o-r*l,u*o+r*s,a*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,s=t._y,l=t._z,o=t._w,c=a+a,u=s+s,h=l+l,p=a*c,f=a*u,d=a*h,_=s*u,g=s*h,m=l*h,b=o*c,v=o*u,x=o*h,y=n.x,M=n.y,S=n.z;return r[0]=(1-(_+m))*y,r[1]=(f+x)*y,r[2]=(d-v)*y,r[3]=0,r[4]=(f-x)*M,r[5]=(1-(p+m))*M,r[6]=(g+b)*M,r[7]=0,r[8]=(d+v)*S,r[9]=(g-b)*S,r[10]=(1-(p+_))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let s=Ra.set(r[0],r[1],r[2]).length(),l=Ra.set(r[4],r[5],r[6]).length(),o=Ra.set(r[8],r[9],r[10]).length();a<0&&(s=-s),oi.copy(this);let c=1/s,u=1/l,h=1/o;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=u,oi.elements[5]*=u,oi.elements[6]*=u,oi.elements[8]*=h,oi.elements[9]*=h,oi.elements[10]*=h,t.setFromRotationMatrix(oi),n.x=s,n.y=l,n.z=o,this}makePerspective(e,t,n,r,a,s,l=2e3,o=!1){let c=this.elements,u=2*a/(t-e),h=2*a/(n-r),p=(t+e)/(t-e),f=(n+r)/(n-r),d,_;if(o)d=a/(s-a),_=s*a/(s-a);else if(l===2e3)d=-(s+a)/(s-a),_=-2*s*a/(s-a);else{if(l!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);d=-s/(s-a),_=-s*a/(s-a)}return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,a,s,l=2e3,o=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),p=-(t+e)/(t-e),f=-(n+r)/(n-r),d,_;if(o)d=1/(s-a),_=s/(s-a);else if(l===2e3)d=-2/(s-a),_=-(s+a)/(s-a);else{if(l!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);d=-1/(s-a),_=-a/(s-a)}return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};qc.prototype.isMatrix4=!0;var Ge=qc,Ra=new w,oi=new Ge,Qb=new w(0,0,0),ev=new w(1,1,1),Mr=new w,Dl=new w,zn=new w,Zf=new Ge,Qf=new Pt,rn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],s=r[4],l=r[8],o=r[1],c=r[5],u=r[9],h=r[2],p=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Je(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(o,a));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(o,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-Je(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qf.setFromEuler(this),this.setFromQuaternion(Qf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var Ka=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},tv=0,em=new w,Ca=new Pt,$i=new Ge,Nl=new w,qs=new w,nv=new w,iv=new Pt,tm=new w(1,0,0),nm=new w(0,1,0),im=new w(0,0,1),rm={type:"added"},rv={type:"removed"},Pa={type:"childadded",child:null},th={type:"childremoved",child:null},Ct=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new w,t=new rn,n=new Pt,r=new w(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Xe}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ca.setFromAxisAngle(e,t),this.quaternion.multiply(Ca),this}rotateOnWorldAxis(e,t){return Ca.setFromAxisAngle(e,t),this.quaternion.premultiply(Ca),this}rotateX(e){return this.rotateOnAxis(tm,e)}rotateY(e){return this.rotateOnAxis(nm,e)}rotateZ(e){return this.rotateOnAxis(im,e)}translateOnAxis(e,t){return em.copy(e).applyQuaternion(this.quaternion),this.position.add(em.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tm,e)}translateY(e){return this.translateOnAxis(nm,e)}translateZ(e){return this.translateOnAxis(im,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Nl.copy(e):Nl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(qs,Nl,this.up):$i.lookAt(Nl,qs,this.up),this.quaternion.setFromRotationMatrix($i),r&&($i.extractRotation(r.matrixWorld),Ca.setFromRotationMatrix($i),this.quaternion.premultiply(Ca.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rm),Pa.child=e,this.dispatchEvent(Pa),Pa.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rv),th.child=e,this.dispatchEvent(th),th.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rm),Pa.child=e,this.dispatchEvent(Pa),Pa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,e,nv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,iv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let s=0,l=a.length;s<l;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){let h=o[c];a(e.shapes,h)}else a(e.shapes,o)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(a(e.materials,this.material[o]));r.material=l}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];r.animations.push(a(e.animations,o))}}if(t){let l=s(e.geometries),o=s(e.materials),c=s(e.textures),u=s(e.images),h=s(e.shapes),p=s(e.skeletons),f=s(e.animations),d=s(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=r,n;function s(l){let o=[];for(let c in l){let u=l[c];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ct.DEFAULT_UP=new w(0,1,0),Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},av={type:"move"},Ya=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=u.position.distanceTo(h.position),f=.02,d=.005;c.inputState.pinching&&p>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(av)))}return l!==null&&(l.visible=r!==null),o!==null&&(o.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Dg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},Ol={h:0,s:0,l:0};function nh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=qd(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=nh(s,a,e+1/3),this.g=nh(s,a,e),this.b=nh(s,a,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t="srgb"){function n(a){a!==void 0&&parseFloat(a)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],l=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Dg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}copyLinearToSRGB(e){return this.r=ja(e.r),this.g=ja(e.g),this.b=ja(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return nt.workingToColorSpace(dn.copy(this),e),65536*Math.round(Je(255*dn.r,0,255))+256*Math.round(Je(255*dn.g,0,255))+Math.round(Je(255*dn.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(dn.copy(this),t);let n=dn.r,r=dn.g,a=dn.b,s=Math.max(n,r,a),l=Math.min(n,r,a),o,c,u=(l+s)/2;if(l===s)o=0,c=0;else{let h=s-l;switch(c=u<=.5?h/(s+l):h/(2-s-l),s){case n:o=(r-a)/h+(r<a?6:0);break;case r:o=(a-n)/h+2;break;case a:o=(n-r)/h+4}o/=6}return e.h=o,e.s=c,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e="srgb"){nt.workingToColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,r=dn.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(Ol);let n=ao(Sr.h,Ol.h,t),r=ao(Sr.s,Ol.s,t),a=ao(Sr.l,Ol.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Ne;Ne.NAMES=Dg;var uo=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},li=new w,Zi=new w,ih=new w,Qi=new w,La=new w,Ia=new w,am=new w,rh=new w,ah=new w,sh=new w,oh=new bt,lh=new bt,ch=new bt,Ai=class i{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),li.subVectors(e,t),r.cross(li);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){li.subVectors(r,t),Zi.subVectors(n,t),ih.subVectors(e,t);let s=li.dot(li),l=li.dot(Zi),o=li.dot(ih),c=Zi.dot(Zi),u=Zi.dot(ih),h=s*c-l*l;if(h===0)return a.set(0,0,0),null;let p=1/h,f=(c*o-l*u)*p,d=(s*u-l*o)*p;return a.set(1-f-d,d,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Qi)!==null&&Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,r,a,s,l,o){return this.getBarycoord(e,t,n,r,Qi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(a,Qi.x),o.addScaledVector(s,Qi.y),o.addScaledVector(l,Qi.z),o)}static getInterpolatedAttribute(e,t,n,r,a,s){return oh.setScalar(0),lh.setScalar(0),ch.setScalar(0),oh.fromBufferAttribute(e,t),lh.fromBufferAttribute(e,n),ch.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(oh,a.x),s.addScaledVector(lh,a.y),s.addScaledVector(ch,a.z),s}static isFrontFacing(e,t,n,r){return li.subVectors(n,t),Zi.subVectors(e,t),li.cross(Zi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),.5*li.cross(Zi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,s,l;La.subVectors(r,n),Ia.subVectors(a,n),rh.subVectors(e,n);let o=La.dot(rh),c=Ia.dot(rh);if(o<=0&&c<=0)return t.copy(n);ah.subVectors(e,r);let u=La.dot(ah),h=Ia.dot(ah);if(u>=0&&h<=u)return t.copy(r);let p=o*h-u*c;if(p<=0&&o>=0&&u<=0&&o-u>0)return s=o/(o-u),t.copy(n).addScaledVector(La,s);sh.subVectors(e,a);let f=La.dot(sh),d=Ia.dot(sh);if(d>=0&&f<=d)return t.copy(a);let _=f*c-o*d;if(_<=0&&c>=0&&d<=0)return l=c/(c-d),t.copy(n).addScaledVector(Ia,l);let g=u*d-f*h;if(g<=0&&h-u>=0&&f-d>=0)return am.subVectors(a,r),l=(h-u)/(h-u+(f-d)),t.copy(r).addScaledVector(am,l);let m=1/(g+_+p);return s=_*m,l=p*m,t.copy(n).addScaledVector(La,s).addScaledVector(Ia,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vt=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,l=a.count;s<l;s++)e.isMesh===!0?e.getVertexPosition(s,ci):ci.fromBufferAttribute(a,s),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fl.copy(n.boundingBox)),Fl.applyMatrix4(e.matrixWorld),this.union(Fl)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xs),Ul.subVectors(this.max,Xs),Da.subVectors(e.a,Xs),Na.subVectors(e.b,Xs),Oa.subVectors(e.c,Xs),Er.subVectors(Na,Da),Tr.subVectors(Oa,Na),Yr.subVectors(Da,Oa);let t=[0,-Er.z,Er.y,0,-Tr.z,Tr.y,0,-Yr.z,Yr.y,Er.z,0,-Er.x,Tr.z,0,-Tr.x,Yr.z,0,-Yr.x,-Er.y,Er.x,0,-Tr.y,Tr.x,0,-Yr.y,Yr.x,0];return!!uh(t,Da,Na,Oa,Ul)&&(t=[1,0,0,0,1,0,0,0,1],!!uh(t,Da,Na,Oa,Ul)&&(Bl.crossVectors(Er,Tr),t=[Bl.x,Bl.y,Bl.z],uh(t,Da,Na,Oa,Ul)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(ci).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},er=[new w,new w,new w,new w,new w,new w,new w,new w],ci=new w,Fl=new vt,Da=new w,Na=new w,Oa=new w,Er=new w,Tr=new w,Yr=new w,Xs=new w,Ul=new w,Bl=new w,Jr=new w;function uh(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){Jr.fromArray(i,a);let l=r.x*Math.abs(Jr.x)+r.y*Math.abs(Jr.y)+r.z*Math.abs(Jr.z),o=e.dot(Jr),c=t.dot(Jr),u=n.dot(Jr);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}var Ow=sv();function sv(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[256|o]=32768,r[o]=24,r[256|o]=24):c<-14?(n[o]=1024>>-c-14,n[256|o]=1024>>-c-14|32768,r[o]=-c-1,r[256|o]=-c-1):c<=15?(n[o]=c+15<<10,n[256|o]=c+15<<10|32768,r[o]=13,r[256|o]=13):c<128?(n[o]=31744,n[256|o]=64512,r[o]=24,r[256|o]=24):(n[o]=31744,n[256|o]=64512,r[o]=13,r[256|o]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,u=0;for(;!(8388608&c);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,a[o]=c|u}for(let o=1024;o<2048;++o)a[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)s[o]=o<<23;s[31]=1199570944,s[32]=2147483648;for(let o=33;o<63;++o)s[o]=2147483648+(o-32<<23);s[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:l}}var jt=new w,kl=new ie,ov=0,tn=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ov++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?au(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)kl.fromBufferAttribute(this,t),kl.applyMatrix3(e),this.setXY(t,kl.x,kl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yd(e,this.array)}};var ho=class extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var po=class extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ve=class extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},lv=new vt,Ks=new w,hh=new w,yn=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):lv.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);let t=Ks.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(Ks,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(hh)),this.expandByPoint(Ks.copy(e.center).sub(hh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cv=0,$n=new Ge,dh=new Ct,Fa=new w,Gn=new vt,Ys=new vt,en=new w,pt=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Db(e)?po:ho)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Xe().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,n){return $n.makeTranslation(e,t,n),this.applyMatrix4($n),this}scale(e,t,n){return $n.makeScale(e,t,n),this.applyMatrix4($n),this}lookAt(e){return dh.lookAt(e),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fa).negate(),this.translate(Fa.x,Fa.y,Fa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];Gn.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new w,1/0);if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let l=t[a];Ys.setFromBufferAttribute(l),this.morphTargetsRelative?(en.addVectors(Gn.min,Ys.min),Gn.expandByPoint(en),en.addVectors(Gn.max,Ys.max),Gn.expandByPoint(en)):(Gn.expandByPoint(Ys.min),Gn.expandByPoint(Ys.max))}Gn.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)en.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(en));if(t)for(let a=0,s=t.length;a<s;a++){let l=t[a],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)en.fromBufferAttribute(l,c),o&&(Fa.fromBufferAttribute(e,c),en.add(Fa)),r=Math.max(r,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");s!==void 0&&s.count===n.count||(s=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));let l=[],o=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)l[N]=new w,o[N]=new w;let u=new w,h=new w,p=new w,f=new ie,d=new ie,_=new ie,g=new w,m=new w;function b(N,R,H){c[N]=c[R]=c[H]=1,u.fromBufferAttribute(n,N),h.fromBufferAttribute(n,R),p.fromBufferAttribute(n,H),f.fromBufferAttribute(a,N),d.fromBufferAttribute(a,R),_.fromBufferAttribute(a,H),h.sub(u),p.sub(u),d.sub(f),_.sub(f);let O=1/(d.x*_.y-_.x*d.y);isFinite(O)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(p,-d.y).multiplyScalar(O),m.copy(p).multiplyScalar(d.x).addScaledVector(h,-_.x).multiplyScalar(O),l[N].add(g),l[R].add(g),l[H].add(g),o[N].add(m),o[R].add(m),o[H].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let N=0,R=v.length;N<R;++N){let H=v[N],O=H.start;for(let I=O,V=O+H.count;I<V;I+=3)b(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let x=new w,y=new w,M=new w,S=new w;function L(N){M.fromBufferAttribute(r,N),S.copy(M);let R=l[N];x.copy(R),x.sub(M.multiplyScalar(M.dot(R))).normalize(),y.crossVectors(S,R);let H=y.dot(o[N])<0?-1:1;s.setXYZW(N,x.x,x.y,x.z,H)}for(let N=0,R=n.count;N<R;++N)c[N]&&L(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new tn(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let r=new w,a=new w,s=new w,l=new w,o=new w,c=new w,u=new w,h=new w;if(e)for(let p=0,f=e.count;p<f;p+=3){let d=e.getX(p+0),_=e.getX(p+1),g=e.getX(p+2);r.fromBufferAttribute(t,d),a.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),l.fromBufferAttribute(n,d),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.add(u),o.add(u),c.add(u),n.setXYZ(d,l.x,l.y,l.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)r.fromBufferAttribute(t,p+0),a.fromBufferAttribute(t,p+1),s.fromBufferAttribute(t,p+2),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(l,o){let c=l.array,u=l.itemSize,h=l.normalized,p=new c.constructor(o.length*u),f=0,d=0;for(let _=0,g=o.length;_<g;_++){f=l.isInterleavedBufferAttribute?o[_]*l.data.stride+l.offset:o[_]*u;for(let m=0;m<u;m++)p[d++]=c[f++]}return new tn(p,u,h)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let l in r){let o=e(r[l],n);t.setAttribute(l,o)}let a=this.morphAttributes;for(let l in a){let o=[],c=a[l];for(let u=0,h=c.length;u<h;u++){let p=e(c[u],n);o.push(p)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let l=0,o=s.length;l<o;l++){let c=s[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let r={},a=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],u=[];for(let h=0,p=c.length;h<p;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[o]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],h=a[c];for(let p=0,f=h.length;p<f;p++)u.push(h[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,u=s.length;c<u;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ta=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function sm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=gi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var vn=new w,Rr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?au(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){lo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){lo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yd(e,this.data.array)}},ph=new w,uv=new w,hv=new Xe,xn=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ph.subVectors(n,t).cross(uv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ph),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hv.getNormalMatrix(e),r=this.coplanarPoint(ph).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ua,dv=0,Mn=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=gi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:Ue(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let l in a){let o=a[l];delete o.metadata,s.push(o)}return s}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new xn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},sr=class extends Mn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Js=new w,Ba=new w,ka=new w,za=new ie,$s=new ie,Ng=new Ge,zl=new w,Zs=new w,Gl=new w,om=new ie,fh=new ie,lm=new ie,Cr=class extends Ct{constructor(e=new sr){if(super(),this.isSprite=!0,this.type="Sprite",Ua===void 0){Ua=new pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ta(t,5);Ua.setIndex([0,1,2,0,2,3]),Ua.setAttribute("position",new Rr(n,3,0,!1)),Ua.setAttribute("uv",new Rr(n,2,3,!1))}this.geometry=Ua,this.material=e,this.center=new ie(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ba.setFromMatrixScale(this.matrixWorld),Ng.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ka.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ba.multiplyScalar(-ka.z);let n=this.material.rotation,r,a;n!==0&&(a=Math.cos(n),r=Math.sin(n));let s=this.center;Hl(zl.set(-.5,-.5,0),ka,s,Ba,r,a),Hl(Zs.set(.5,-.5,0),ka,s,Ba,r,a),Hl(Gl.set(.5,.5,0),ka,s,Ba,r,a),om.set(0,0),fh.set(1,0),lm.set(1,1);let l=e.ray.intersectTriangle(zl,Zs,Gl,!1,Js);if(l===null&&(Hl(Zs.set(-.5,.5,0),ka,s,Ba,r,a),fh.set(0,1),l=e.ray.intersectTriangle(zl,Gl,Zs,!1,Js),l===null))return;let o=e.ray.origin.distanceTo(Js);o<e.near||o>e.far||t.push({distance:o,point:Js.clone(),uv:Ai.getInterpolation(Js,zl,Zs,Gl,om,fh,lm,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Hl(i,e,t,n,r,a){za.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?($s.x=a*za.x-r*za.y,$s.y=r*za.x+a*za.y):$s.copy(za),i.copy(e),i.x+=$s.x,i.y+=$s.y,i.applyMatrix4(Ng)}var Fw=new w,Uw=new w;var tr=new w,mh=new w,Vl=new w,jl=new w,Pi=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){mh.copy(e).add(t).multiplyScalar(.5),Vl.copy(t).sub(e).normalize(),jl.copy(this.origin).sub(mh);let a=.5*e.distanceTo(t),s=-this.direction.dot(Vl),l=jl.dot(this.direction),o=-jl.dot(Vl),c=jl.lengthSq(),u=Math.abs(1-s*s),h,p,f,d;if(u>0)if(h=s*o-l,p=s*l-o,d=a*u,h>=0)if(p>=-d)if(p<=d){let _=1/u;h*=_,p*=_,f=h*(h+s*p+2*l)+p*(s*h+p+2*o)+c}else p=a,h=Math.max(0,-(s*p+l)),f=-h*h+p*(p+2*o)+c;else p=-a,h=Math.max(0,-(s*p+l)),f=-h*h+p*(p+2*o)+c;else p<=-d?(h=Math.max(0,-(-s*a+l)),p=h>0?-a:Math.min(Math.max(-a,-o),a),f=-h*h+p*(p+2*o)+c):p<=d?(h=0,p=Math.min(Math.max(-a,-o),a),f=p*(p+2*o)+c):(h=Math.max(0,-(s*a+l)),p=h>0?a:Math.min(Math.max(-a,-o),a),f=-h*h+p*(p+2*o)+c);else p=s>0?-a:a,h=Math.max(0,-(s*p+l)),f=-h*h+p*(p+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(mh).addScaledVector(Vl,p),f}intersectSphere(e,t){if(e.radius<0)return null;tr.subVectors(e.center,this.origin);let n=tr.dot(this.direction),r=tr.dot(tr)-n*n,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),l=n-s,o=n+s;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,l,o,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),u>=0?(a=(e.min.y-p.y)*u,s=(e.max.y-p.y)*u):(a=(e.max.y-p.y)*u,s=(e.min.y-p.y)*u),n>s||a>r?null:((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),h>=0?(l=(e.min.z-p.z)*h,o=(e.max.z-p.z)*h):(l=(e.max.z-p.z)*h,o=(e.min.z-p.z)*h),n>o||l>r?null:((l>n||n!=n)&&(n=l),(o<r||r!=r)&&(r=o),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,n,r,a){let s=this.origin,l=this.direction,o=l.x,c=l.y,u=l.z,h=e.x-s.x,p=e.y-s.y,f=e.z-s.z,d=t.x-s.x,_=t.y-s.y,g=t.z-s.z,m=n.x-s.x,b=n.y-s.y,v=n.z-s.z,x=Math.abs(o),y=Math.abs(c),M=Math.abs(u),S,L,N,R,H,O,I,V,q,K,k,X;if(x>=y&&x>=M?(N=o,O=h,q=d,X=m,o>=0?(S=c,L=u,R=p,H=f,I=_,V=g,K=b,k=v):(S=u,L=c,R=f,H=p,I=g,V=_,K=v,k=b)):y>=M?(N=c,O=p,q=_,X=b,c>=0?(S=u,L=o,R=f,H=h,I=g,V=d,K=v,k=m):(S=o,L=u,R=h,H=f,I=d,V=g,K=m,k=v)):(N=u,O=f,q=g,X=v,u>=0?(S=o,L=c,R=h,H=p,I=d,V=_,K=m,k=b):(S=c,L=o,R=p,H=h,I=_,V=d,K=b,k=m)),N===0)return null;let ae=S/N,ce=L/N,Se=R-ae*O,J=H-ce*O,ue=I-ae*q,he=V-ce*q,de=K-ae*X,ge=k-ce*X,fe=de*he-ge*ue,be=Se*ge-J*de,Le=ue*J-he*Se;if(r){if(fe<0||be<0||Le<0)return null}else if((fe<0||be<0||Le<0)&&(fe>0||be>0||Le>0))return null;let Oe=fe+be+Le;if(Oe===0)return null;let se=1/N*(fe*O+be*q+Le*X);return(Oe>0?se<0:se>0)?null:this.at(se/Oe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class extends Mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cm=new Ge,$r=new Pi,Wl=new yn,um=new w,ql=new w,Xl=new w,Kl=new w,gh=new w,Yl=new w,hm=new w,Jl=new w,ot=class extends Ct{constructor(e=new pt,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Yl.set(0,0,0);for(let o=0,c=a.length;o<c;o++){let u=l[o],h=a[o];u!==0&&(gh.fromBufferAttribute(h,e),s?Yl.addScaledVector(gh,u):Yl.addScaledVector(gh.sub(t),u))}t.add(Yl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Wl.copy(n.boundingSphere),Wl.applyMatrix4(a),$r.copy(e.ray).recast(e.near),Wl.containsPoint($r.origin)===!1&&($r.intersectSphere(Wl,um)===null||$r.origin.distanceToSquared(um)>(e.far-e.near)**2))return;cm.copy(a).invert(),$r.copy(e.ray).applyMatrix4(cm),n.boundingBox!==null&&$r.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,$r)}}_computeIntersections(e,t,n){let r,a=this.geometry,s=this.material,l=a.index,o=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,p=a.groups,f=a.drawRange;if(l!==null)if(Array.isArray(s))for(let d=0,_=p.length;d<_;d++){let g=p[d],m=s[g.materialIndex];for(let b=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));b<v;b+=3)r=$l(this,m,e,n,c,u,h,l.getX(b),l.getX(b+1),l.getX(b+2)),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let d=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);d<_;d+=3)r=$l(this,s,e,n,c,u,h,l.getX(d),l.getX(d+1),l.getX(d+2)),r&&(r.faceIndex=Math.floor(d/3),t.push(r));else if(o!==void 0)if(Array.isArray(s))for(let d=0,_=p.length;d<_;d++){let g=p[d],m=s[g.materialIndex];for(let b=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));b<v;b+=3)r=$l(this,m,e,n,c,u,h,b,b+1,b+2),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let d=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);d<_;d+=3)r=$l(this,s,e,n,c,u,h,d,d+1,d+2),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}};function pv(i,e,t,n,r,a,s,l){let o;if(o=e.side===1?n.intersectTriangle(s,a,r,!0,l):n.intersectTriangle(r,a,s,e.side===0,l),o===null)return null;Jl.copy(l),Jl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Jl);return c<t.near||c>t.far?null:{distance:c,point:Jl.clone(),object:i}}function $l(i,e,t,n,r,a,s,l,o,c){i.getVertexPosition(l,ql),i.getVertexPosition(o,Xl),i.getVertexPosition(c,Kl);let u=pv(i,e,t,n,ql,Xl,Kl,hm);if(u){let h=new w;Ai.getBarycoord(hm,ql,Xl,Kl,h),r&&(u.uv=Ai.getInterpolatedAttribute(r,l,o,c,h,new ie)),a&&(u.uv1=Ai.getInterpolatedAttribute(a,l,o,c,h,new ie)),s&&(u.normal=Ai.getInterpolatedAttribute(s,l,o,c,h,new w),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a:l,b:o,c,normal:new w,materialIndex:0};Ai.getNormal(ql,Xl,Kl,p.normal),u.face=p,u.barycoord=h}return u}var Qs=new bt,dm=new bt,pm=new bt,fv=new bt,fm=new Ge,Zl=new w,_h=new yn,mm=new Ge,bh=new Pi,fo=class extends ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zl),this.boundingBox.expandByPoint(Zl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zl),this.boundingSphere.expandByPoint(Zl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_h.copy(this.boundingSphere),_h.applyMatrix4(r),e.ray.intersectsSphere(_h)!==!1&&(mm.copy(r).invert(),bh.copy(e.ray).applyMatrix4(mm),this.boundingBox!==null&&bh.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,bh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ue("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;dm.fromBufferAttribute(r.attributes.skinIndex,e),pm.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Qs.copy(t),t.set(0,0,0,0)):(Qs.set(t.x,t.y,t.z,1),t.set(0,0,0)),Qs.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let s=pm.getComponent(a);if(s!==0){let l=dm.getComponent(a);fm.multiplyMatrices(n.bones[l].matrixWorld,n.boneInverses[l]),t.addScaledVector(fv.copy(Qs).applyMatrix4(fm),s)}}return t.isVector4&&(t.w=Qs.w),t.applyMatrix4(this.bindMatrixInverse)}},Ja=class extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},$a=class extends qt{constructor(e=null,t=1,n=1,r,a,s,l,o,c=1003,u=1003,h,p){super(null,s,l,o,c,u,r,a,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gm=new Ge,mv=new Ge,mo=class i{constructor(e=[],t=[]){this.uuid=gi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ue("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let l=e[a]?e[a].matrixWorld:mv;gm.multiplyMatrices(l,t[a]),gm.toArray(n,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new $a(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let a=e.bones[n],s=t[a];s===void 0&&(Ue("Skeleton: No bone found with UUID:",a),s=new Ja),this.bones.push(s),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let l=n[r];e.boneInverses.push(l.toArray())}return e}},or=class extends tn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ga=new Ge,_m=new Ge,Ql=[],bm=new vt,gv=new Ge,eo=new ot,to=new yn,go=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new or(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,gv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ga),bm.copy(e.boundingBox).applyMatrix4(Ga),this.boundingBox.union(bm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ga),to.copy(e.boundingSphere).applyMatrix4(Ga),this.boundingSphere.union(to)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(n.length+1)+1;for(let s=0;s<n.length;s++)n[s]=r[a+s]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(n),e.ray.intersectsSphere(to)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Ga),_m.multiplyMatrices(n,Ga),eo.matrixWorld=_m,eo.raycast(e,Ql);for(let s=0,l=Ql.length;s<l;s++){let o=Ql[s];o.instanceId=a,o.object=this,t.push(o)}Ql.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new or(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new $a(new Float32Array(r*this.count),r,this.count,1028,1015));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<n.length;c++)s+=n[c];let l=this.geometry.morphTargetsRelative?1:1-s,o=r*e;return a[o]=l,a.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zr=new yn,_v=new ie(.5,.5),ec=new w,lr=class{constructor(e=new xn,t=new xn,n=new xn,r=new xn,a=new xn,s=new xn){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(r),l[4].copy(a),l[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,a=e.elements,s=a[0],l=a[1],o=a[2],c=a[3],u=a[4],h=a[5],p=a[6],f=a[7],d=a[8],_=a[9],g=a[10],m=a[11],b=a[12],v=a[13],x=a[14],y=a[15];if(r[0].setComponents(c-s,f-u,m-d,y-b).normalize(),r[1].setComponents(c+s,f+u,m+d,y+b).normalize(),r[2].setComponents(c+l,f+h,m+_,y+v).normalize(),r[3].setComponents(c-l,f-h,m-_,y-v).normalize(),n)r[4].setComponents(o,p,g,x).normalize(),r[5].setComponents(c-o,f-p,m-g,y-x).normalize();else if(r[4].setComponents(c-o,f-p,m-g,y-x).normalize(),t===2e3)r[5].setComponents(c+o,f+p,m+g,y+x).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(o,p,g,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){Zr.center.set(0,0,0);let t=_v.distanceTo(e.center);return Zr.radius=.7071067811865476+t,Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ec.x=r.normal.x>0?e.max.x:e.min.x,ec.y=r.normal.y>0?e.max.y:e.min.y,ec.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vm=new Ge,_o=class i{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];vm.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new lr),n[r].setFromProjectionMatrix(vm,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new lr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var wh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let l=a[this.index];s.push(l),this.index++,l.start=e,l.count=t,l.z=n,l.index=r}reset(){this.list.length=0,this.index=0}},Bw=new Ge,kw=new Ne(1,1,1),zw=new lr,Gw=new _o,Hw=new vt,Vw=new yn,jw=new w,Ww=new w,qw=new w,Xw=new w,Kw=new wh,Yw=new ot;var Li=class extends Mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},mc=new w,gc=new w,xm=new Ge,no=new Pi,tc=new yn,vh=new w,ym=new w,na=class extends Ct{constructor(e=new pt,t=new Li){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)mc.fromBufferAttribute(t,r-1),gc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=mc.distanceTo(gc);e.setAttribute("lineDistance",new Ve(n,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(r),tc.radius+=a,e.ray.intersectsSphere(tc)===!1)return;xm.copy(r).invert(),no.copy(e.ray).applyMatrix4(xm);let l=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,s.start),f=Math.min(u.count,s.start+s.count);for(let d=p,_=f-1;d<_;d+=c){let g=u.getX(d),m=u.getX(d+1),b=nc(this,e,no,o,g,m,d);b&&t.push(b)}if(this.isLineLoop){let d=u.getX(f-1),_=u.getX(p),g=nc(this,e,no,o,d,_,f-1);g&&t.push(g)}}else{let p=Math.max(0,s.start),f=Math.min(h.count,s.start+s.count);for(let d=p,_=f-1;d<_;d+=c){let g=nc(this,e,no,o,d,d+1,d);g&&t.push(g)}if(this.isLineLoop){let d=nc(this,e,no,o,f-1,p,f-1);d&&t.push(d)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function nc(i,e,t,n,r,a,s){let l=i.geometry.attributes.position;if(mc.fromBufferAttribute(l,r),gc.fromBufferAttribute(l,a),t.distanceSqToSegment(mc,gc,vh,ym)>n)return;vh.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(vh);return o<e.near||o>e.far?void 0:{distance:o,point:ym.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Mm=new w,Sm=new w,cr=class extends na{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)Mm.fromBufferAttribute(t,r),Sm.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Mm.distanceTo(Sm);e.setAttribute("lineDistance",new Ve(n,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},bo=class extends na{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Za=class extends Mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Em=new Ge,Ah=new Pi,ic=new yn,rc=new w,vo=class extends Ct{constructor(e=new pt,t=new Za){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(r),ic.radius+=a,e.ray.intersectsSphere(ic)===!1)return;Em.copy(r).invert(),Ah.copy(e.ray).applyMatrix4(Em);let l=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=n.index,u=n.attributes.position;if(c!==null)for(let h=Math.max(0,s.start),p=Math.min(c.count,s.start+s.count);h<p;h++){let f=c.getX(h);rc.fromBufferAttribute(u,f),Tm(rc,f,o,r,e,t,this)}else for(let h=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);h<p;h++)rc.fromBufferAttribute(u,h),Tm(rc,h,o,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Tm(i,e,t,n,r,a,s){let l=Ah.distanceSqToPoint(i);if(l<t){let o=new w;Ah.closestPointToPoint(i,o),o.applyMatrix4(n);let c=r.ray.origin.distanceTo(o);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var xo=class extends qt{constructor(e=[],t=301,n,r,a,s,l,o,c,u){super(e,t,n,r,a,s,l,o,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qa=class extends qt{constructor(e,t,n,r,a,s,l,o,c){super(e,t,n,r,a,s,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ur=class extends qt{constructor(e,t,n=1014,r,a,s,l=1003,o=1003,c,u=1026,h=1){if(u!==1026&&u!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:h},r,a,s,l,o,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yo=class extends ur{constructor(e,t=1014,n=301,r,a,s=1003,l=1003,o,c=1026){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,a,s,l,o,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Mo=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hi=class i extends pt{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let l=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let o=[],c=[],u=[],h=[],p=0,f=0;function d(_,g,m,b,v,x,y,M,S,L,N){let R=x/S,H=y/L,O=x/2,I=y/2,V=M/2,q=S+1,K=L+1,k=0,X=0,ae=new w;for(let ce=0;ce<K;ce++){let Se=ce*H-I;for(let J=0;J<q;J++){let ue=J*R-O;ae[_]=ue*b,ae[g]=Se*v,ae[m]=V,c.push(ae.x,ae.y,ae.z),ae[_]=0,ae[g]=0,ae[m]=M>0?1:-1,u.push(ae.x,ae.y,ae.z),h.push(J/S),h.push(1-ce/L),k+=1}}for(let ce=0;ce<L;ce++)for(let Se=0;Se<S;Se++){let J=p+Se+q*ce,ue=p+Se+q*(ce+1),he=p+(Se+1)+q*(ce+1),de=p+(Se+1)+q*ce;o.push(J,ue,de),o.push(ue,he,de),X+=6}l.addGroup(f,X,N),f+=X,p+=k}d("z","y","x",-1,-1,n,t,e,s,a,0),d("z","y","x",1,-1,n,t,-e,s,a,1),d("x","z","y",1,1,e,n,t,r,s,2),d("x","z","y",1,-1,e,n,-t,r,s,3),d("x","y","z",1,-1,e,t,n,r,a,4),d("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(o),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ia=class i extends pt{constructor(e=1,t=1,n=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let s=[],l=[],o=[],c=[],u=t/2,h=Math.PI/2*e,p=t,f=2*h+p,d=2*n+a,_=r+1,g=new w,m=new w;for(let b=0;b<=d;b++){let v=0,x=0,y=0,M=0;if(b<=n){let N=b/n,R=N*Math.PI/2;x=-u-e*Math.cos(R),y=e*Math.sin(R),M=-e*Math.cos(R),v=N*h}else if(b<=n+a){let N=(b-n)/a;x=N*t-u,y=e,M=0,v=h+N*p}else{let N=(b-n-a)/n,R=N*Math.PI/2;x=u+e*Math.sin(R),y=e*Math.cos(R),M=e*Math.sin(R),v=h+p+N*h}let S=Math.max(0,Math.min(1,v/f)),L=0;b===0?L=.5/r:b===d&&(L=-.5/r);for(let N=0;N<=r;N++){let R=N/r,H=R*Math.PI*2,O=Math.sin(H),I=Math.cos(H);m.x=-y*I,m.y=x,m.z=y*O,l.push(m.x,m.y,m.z),g.set(-y*I,M,y*O),g.normalize(),o.push(g.x,g.y,g.z),c.push(R+L,S)}if(b>0){let N=(b-1)*_;for(let R=0;R<r;R++){let H=N+R,O=N+R+1,I=b*_+R,V=b*_+R+1;s.push(H,O,I),s.push(O,V,I)}}}this.setIndex(s),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(o,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},es=class i extends pt{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let a=[],s=[],l=[],o=[],c=new w,u=new ie;s.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){let f=n+h/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),s.push(c.x,c.y,c.z),l.push(0,0,1),u.x=(s[p]/e+1)/2,u.y=(s[p+1]/e+1)/2,o.push(u.x,u.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},di=class i extends pt{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,l=0,o=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:l,thetaLength:o};let c=this;r=Math.floor(r),a=Math.floor(a);let u=[],h=[],p=[],f=[],d=0,_=[],g=n/2,m=0;function b(v){let x=d,y=new ie,M=new w,S=0,L=v===!0?e:t,N=v===!0?1:-1;for(let H=1;H<=r;H++)h.push(0,g*N,0),p.push(0,N,0),f.push(.5,.5),d++;let R=d;for(let H=0;H<=r;H++){let O=H/r*o+l,I=Math.cos(O),V=Math.sin(O);M.x=L*V,M.y=g*N,M.z=L*I,h.push(M.x,M.y,M.z),p.push(0,N,0),y.x=.5*I+.5,y.y=.5*V*N+.5,f.push(y.x,y.y),d++}for(let H=0;H<r;H++){let O=x+H,I=R+H;v===!0?u.push(I,I+1,O):u.push(I+1,I,O),S+=3}c.addGroup(m,S,v===!0?1:2),m+=S}(function(){let v=new w,x=new w,y=0,M=(t-e)/n;for(let S=0;S<=a;S++){let L=[],N=S/a,R=N*(t-e)+e;for(let H=0;H<=r;H++){let O=H/r,I=O*o+l,V=Math.sin(I),q=Math.cos(I);x.x=R*V,x.y=-N*n+g,x.z=R*q,h.push(x.x,x.y,x.z),v.set(V,M,q).normalize(),p.push(v.x,v.y,v.z),f.push(O,1-N),L.push(d++)}_.push(L)}for(let S=0;S<r;S++)for(let L=0;L<a;L++){let N=_[L][S],R=_[L+1][S],H=_[L+1][S+1],O=_[L][S+1];(e>0||L!==0)&&(u.push(N,R,O),y+=3),(t>0||L!==a-1)&&(u.push(R,H,O),y+=3)}c.addGroup(m,y,0),m+=y})(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(p,3)),this.setAttribute("uv",new Ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_c=class i extends di{constructor(e=1,t=1,n=32,r=1,a=!1,s=0,l=2*Math.PI){super(0,e,t,n,r,a,s,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pr=class i extends pt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let a=[],s=[];function l(f,d,_,g){let m=g+1,b=[];for(let v=0;v<=m;v++){b[v]=[];let x=f.clone().lerp(_,v/m),y=d.clone().lerp(_,v/m),M=m-v;for(let S=0;S<=M;S++)b[v][S]=S===0&&v===m?x:x.clone().lerp(y,S/M)}for(let v=0;v<m;v++)for(let x=0;x<2*(m-v)-1;x++){let y=Math.floor(x/2);x%2==0?(o(b[v][y+1]),o(b[v+1][y]),o(b[v][y])):(o(b[v][y+1]),o(b[v+1][y+1]),o(b[v+1][y]))}}function o(f){a.push(f.x,f.y,f.z)}function c(f,d){let _=3*f;d.x=e[_+0],d.y=e[_+1],d.z=e[_+2]}function u(f,d,_,g){g<0&&f.x===1&&(s[d]=f.x-1),_.x===0&&_.z===0&&(s[d]=g/2/Math.PI+.5)}function h(f){return Math.atan2(f.z,-f.x)}function p(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}(function(f){let d=new w,_=new w,g=new w;for(let m=0;m<t.length;m+=3)c(t[m+0],d),c(t[m+1],_),c(t[m+2],g),l(d,_,g,f)})(r),(function(f){let d=new w;for(let _=0;_<a.length;_+=3)d.x=a[_+0],d.y=a[_+1],d.z=a[_+2],d.normalize().multiplyScalar(f),a[_+0]=d.x,a[_+1]=d.y,a[_+2]=d.z})(n),(function(){let f=new w;for(let d=0;d<a.length;d+=3){f.x=a[d+0],f.y=a[d+1],f.z=a[d+2];let _=h(f)/2/Math.PI+.5,g=p(f)/Math.PI+.5;s.push(_,1-g)}(function(){let d=new w,_=new w,g=new w,m=new w,b=new ie,v=new ie,x=new ie;for(let y=0,M=0;y<a.length;y+=9,M+=6){d.set(a[y+0],a[y+1],a[y+2]),_.set(a[y+3],a[y+4],a[y+5]),g.set(a[y+6],a[y+7],a[y+8]),b.set(s[M+0],s[M+1]),v.set(s[M+2],s[M+3]),x.set(s[M+4],s[M+5]),m.copy(d).add(_).add(g).divideScalar(3);let S=h(m);u(b,M+0,d,S),u(v,M+2,_,S),u(x,M+4,g,S)}})(),(function(){for(let d=0;d<s.length;d+=6){let _=s[d+0],g=s[d+2],m=s[d+4],b=Math.max(_,g,m),v=Math.min(_,g,m);b>.9&&v<.1&&(_<.2&&(s[d+0]+=1),g<.2&&(s[d+2]+=1),m<.2&&(s[d+4]+=1))}})()})(),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(a.slice(),3)),this.setAttribute("uv",new Ve(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},bc=class i extends Pr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ac=new w,sc=new w,xh=new w,oc=new Ai,ts=class extends pt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Va*t),s=e.getIndex(),l=e.getAttribute("position"),o=s?s.count:l.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),p=new Map,f=[];for(let d=0;d<o;d+=3){s?(c[0]=s.getX(d),c[1]=s.getX(d+1),c[2]=s.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:_,b:g,c:m}=oc;if(_.fromBufferAttribute(l,c[0]),g.fromBufferAttribute(l,c[1]),m.fromBufferAttribute(l,c[2]),oc.getNormal(xh),h[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,h[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let b=0;b<3;b++){let v=(b+1)%3,x=h[b],y=h[v],M=oc[u[b]],S=oc[u[v]],L=`${x}_${y}`,N=`${y}_${x}`,R=p.get(N);R?(xh.dot(R.normal)<=a&&(f.push(M.x,M.y,M.z),f.push(S.x,S.y,S.z)),p.set(N,null)):p.has(L)||p.set(L,{index0:c[b],index1:c[v],normal:xh.clone()})}}for(let d of p.values())if(d){let{index0:_,index1:g}=d;ac.fromBufferAttribute(l,_),sc.fromBufferAttribute(l,g),f.push(ac.x,ac.y,ac.z),f.push(sc.x,sc.y,sc.z)}this.setAttribute("position",new Ve(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ue("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,a=n.length,s;s=t||e*n[a-1];let l,o=0,c=a-1;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=n[r]-s,l<0)o=r+1;else{if(!(l>0)){c=r;break}c=r-1}if(r=c,n[r]===s)return r/(a-1);let u=n[r];return(r+(s-u)/(n[r+1]-u))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),l=this.getPoint(a),o=t||(s.isVector2?new ie:new w);return o.copy(l).sub(s).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new w,r=[],a=[],s=[],l=new w,o=new Ge;for(let f=0;f<=e;f++){let d=f/e;r[f]=this.getTangentAt(d,new w)}a[0]=new w,s[0]=new w;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),p<=c&&n.set(0,0,1),l.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],l),s[0].crossVectors(r[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),s[f]=s[f-1].clone(),l.crossVectors(r[f-1],r[f]),l.length()>Number.EPSILON){l.normalize();let d=Math.acos(Je(r[f-1].dot(r[f]),-1,1));a[f].applyMatrix4(o.makeRotationAxis(l,d))}s[f].crossVectors(r[f],a[f])}if(t===!0){let f=Math.acos(Je(a[0].dot(a[e]),-1,1));f/=e,r[0].dot(l.crossVectors(a[0],a[e]))>0&&(f=-f);for(let d=1;d<=e;d++)a[d].applyMatrix4(o.makeRotationAxis(r[d],f*d)),s[d].crossVectors(r[d],a[d])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ns=class extends Vn{constructor(e=0,t=0,n=1,r=1,a=0,s=2*Math.PI,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new ie){let n=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let l=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=o-this.aX,f=c-this.aY;o=p*u-f*h+this.aX,c=p*h+f*u+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vc=class extends ns{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Jd(){let i=0,e=0,t=0,n=0;function r(a,s,l,o){i=a,e=l,t=-3*a+3*s-2*l-o,n=2*a-2*s+l+o}return{initCatmullRom:function(a,s,l,o,c){r(s,l,c*(l-a),c*(o-s))},initNonuniformCatmullRom:function(a,s,l,o,c,u,h){let p=(s-a)/c-(l-a)/(c+u)+(l-s)/u,f=(l-s)/u-(o-s)/(u+h)+(o-l)/h;p*=u,f*=u,r(s,l,p,f)},calc:function(a){let s=a*a;return i+e*a+t*s+n*(s*a)}}}var wm=new w,Am=new w,yh=new Jd,Mh=new Jd,Sh=new Jd,xc=class extends Vn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new w){let n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,l,o,c=Math.floor(s),u=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:u===0&&c===a-1&&(c=a-2,u=1),this.closed||c>0?l=r[(c-1)%a]:(Am.subVectors(r[0],r[1]).add(r[0]),l=Am);let h=r[c%a],p=r[(c+1)%a];if(this.closed||c+2<a?o=r[(c+2)%a]:(wm.subVectors(r[a-1],r[a-2]).add(r[a-1]),o=wm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(l.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(o),f);_<1e-4&&(_=1),d<1e-4&&(d=_),g<1e-4&&(g=_),yh.initNonuniformCatmullRom(l.x,h.x,p.x,o.x,d,_,g),Mh.initNonuniformCatmullRom(l.y,h.y,p.y,o.y,d,_,g),Sh.initNonuniformCatmullRom(l.z,h.z,p.z,o.z,d,_,g)}else this.curveType==="catmullrom"&&(yh.initCatmullRom(l.x,h.x,p.x,o.x,this.tension),Mh.initCatmullRom(l.y,h.y,p.y,o.y,this.tension),Sh.initCatmullRom(l.z,h.z,p.z,o.z,this.tension));return n.set(yh.calc(u),Mh.calc(u),Sh.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new w().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rm(i,e,t,n,r){let a=.5*(n-e),s=.5*(r-t),l=i*i;return(2*t-2*n+a+s)*(i*l)+(-3*t+3*n-2*a-s)*l+a*i+t}function bv(i,e){let t=1-i;return t*t*e}function vv(i,e){return 2*(1-i)*i*e}function xv(i,e){return i*i*e}function so(i,e,t,n){return bv(i,e)+vv(i,t)+xv(i,n)}function yv(i,e){let t=1-i;return t*t*t*e}function Mv(i,e){let t=1-i;return 3*t*t*i*e}function Sv(i,e){return 3*(1-i)*i*i*e}function Ev(i,e){return i*i*i*e}function oo(i,e,t,n,r){return yv(i,e)+Mv(i,t)+Sv(i,n)+Ev(i,r)}var So=class extends Vn{constructor(e=new ie,t=new ie,n=new ie,r=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ie){let n=t,r=this.v0,a=this.v1,s=this.v2,l=this.v3;return n.set(oo(e,r.x,a.x,s.x,l.x),oo(e,r.y,a.y,s.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yc=class extends Vn{constructor(e=new w,t=new w,n=new w,r=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new w){let n=t,r=this.v0,a=this.v1,s=this.v2,l=this.v3;return n.set(oo(e,r.x,a.x,s.x,l.x),oo(e,r.y,a.y,s.y,l.y),oo(e,r.z,a.z,s.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eo=class extends Vn{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mc=class extends Vn{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends Vn{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(so(e,r.x,a.x,s.x),so(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends Vn{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(so(e,r.x,a.x,s.x),so(e,r.y,a.y,s.y),so(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ao=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),l=a-s,o=r[s===0?s:s-1],c=r[s],u=r[s>r.length-2?r.length-1:s+1],h=r[s>r.length-3?r.length-1:s+2];return n.set(Rm(l,o.x,c.x,u.x,h.x),Rm(l,o.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ie().fromArray(r))}return this}},Sc=Object.freeze({__proto__:null,ArcCurve:vc,CatmullRomCurve3:xc,CubicBezierCurve:So,CubicBezierCurve3:yc,EllipseCurve:ns,LineCurve:Eo,LineCurve3:Mc,QuadraticBezierCurve:To,QuadraticBezierCurve3:wo,SplineCurve:Ao}),Ec=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let s=r[a]-n,l=this.curves[a],o=l.getLength(),c=o===0?0:1-s/o;return l.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],l=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,o=s.getPoints(l);for(let c=0;c<o.length;c++){let u=o[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Sc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Ro=class extends Ec{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Eo(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new To(this.currentPoint.clone(),new ie(e,t),new ie(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){let l=new So(this.currentPoint.clone(),new ie(e,t),new ie(n,r),new ie(a,s));return this.curves.push(l),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ao(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,l,o){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,a,s,l,o),this}absellipse(e,t,n,r,a,s,l,o){let c=new ns(e,t,n,r,a,s,l,o);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Co=class extends Ro{constructor(e){super(e),this.uuid=gi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ro().fromJSON(r))}return this}};function Tv(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=Og(i,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let l,o,c;if(n&&(a=Pv(i,e,a,t)),i.length>80*t){l=i[0],o=i[1];let u=l,h=o;for(let p=t;p<r;p+=t){let f=i[p],d=i[p+1];f<l&&(l=f),d<o&&(o=d),f>u&&(u=f),d>h&&(h=d)}c=Math.max(u-l,h-o),c=c!==0?32767/c:0}return Po(a,s,t,l,o,c,0),s}function Og(i,e,t,n,r){let a;if(r===Gv(i,e,t,n)>0)for(let s=e;s<t;s+=n)a=Cm(s/n|0,i[s],i[s+1],a);else for(let s=t-n;s>=e;s-=n)a=Cm(s/n|0,i[s],i[s+1],a);return a&&is(a,a.next)&&(Io(a),a=a.next),a}function ra(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!is(n,n.next)&&Dt(n.prev,n,n.next)!==0)n=n.next;else{if(Io(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Po(i,e,t,n,r,a,s){if(!i)return;!s&&a&&Ov(i,n,r,a);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(a?Av(i,n,r,a):wv(i))e.push(o.i,i.i,c.i),Io(i),i=c.next,l=c.next;else if((i=c)===l){s?s===1?Po(i=Rv(ra(i),e),e,t,n,r,a,2):s===2&&Cv(i,e,t,n,r,a):Po(ra(i),e,t,n,r,a,1);break}}}function wv(i){let e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;let r=e.x,a=t.x,s=n.x,l=e.y,o=t.y,c=n.y,u=Math.min(r,a,s),h=Math.min(l,o,c),p=Math.max(r,a,s),f=Math.max(l,o,c),d=n.next;for(;d!==e;){if(d.x>=u&&d.x<=p&&d.y>=h&&d.y<=f&&io(r,l,a,o,s,c,d.x,d.y)&&Dt(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Av(i,e,t,n){let r=i.prev,a=i,s=i.next;if(Dt(r,a,s)>=0)return!1;let l=r.x,o=a.x,c=s.x,u=r.y,h=a.y,p=s.y,f=Math.min(l,o,c),d=Math.min(u,h,p),_=Math.max(l,o,c),g=Math.max(u,h,p),m=Rh(f,d,e,t,n),b=Rh(_,g,e,t,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=m&&x&&x.z<=b;){if(v.x>=f&&v.x<=_&&v.y>=d&&v.y<=g&&v!==r&&v!==s&&io(l,u,o,h,c,p,v.x,v.y)&&Dt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=_&&x.y>=d&&x.y<=g&&x!==r&&x!==s&&io(l,u,o,h,c,p,x.x,x.y)&&Dt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=_&&v.y>=d&&v.y<=g&&v!==r&&v!==s&&io(l,u,o,h,c,p,v.x,v.y)&&Dt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=b;){if(x.x>=f&&x.x<=_&&x.y>=d&&x.y<=g&&x!==r&&x!==s&&io(l,u,o,h,c,p,x.x,x.y)&&Dt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Rv(i,e){let t=i;do{let n=t.prev,r=t.next.next;!is(n,r)&&Ug(n,t,t.next,r)&&Lo(n,r)&&Lo(r,n)&&(e.push(n.i,t.i,r.i),Io(t),Io(t.next),t=i=r),t=t.next}while(t!==i);return ra(t)}function Cv(i,e,t,n,r,a){let s=i;do{let l=s.next.next;for(;l!==s.prev;){if(s.i!==l.i&&Bv(s,l)){let o=Bg(s,l);return s=ra(s,s.next),o=ra(o,o.next),Po(s,e,t,n,r,a,0),void Po(o,e,t,n,r,a,0)}l=l.next}s=s.next}while(s!==i)}function Pv(i,e,t,n){let r=[];for(let a=0,s=e.length;a<s;a++){let l=Og(i,e[a]*n,a<s-1?e[a+1]*n:i.length,n,!1);l===l.next&&(l.steiner=!0),r.push(Uv(l))}r.sort(Lv);for(let a=0;a<r.length;a++)t=Iv(r[a],t);return t}function Lv(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function Iv(i,e){let t=Dv(i,e);if(!t)return e;let n=Bg(t,i);return ra(n,n.next),ra(t,t.next)}function Dv(i,e){let t=e,n=i.x,r=i.y,a,s=-1/0;if(is(i,t))return t;do{if(is(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,o=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=o&&n!==t.x&&Fg(r<c?n:s,r,o,c,r<c?s:n,r,t.x,t.y)){let h=Math.abs(r-t.y)/(n-t.x);Lo(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&Nv(a,t)))&&(a=t,u=h)}t=t.next}while(t!==l);return a}function Nv(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function Ov(i,e,t,n){let r=i;do r.z===0&&(r.z=Rh(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Fv(r)}function Fv(i){let e,t=1;do{let n,r=i;i=null;let a=null;for(e=0;r;){e++;let s=r,l=0;for(let c=0;c<t&&(l++,s=s.nextZ,s);c++);let o=t;for(;l>0||o>0&&s;)l!==0&&(o===0||!s||r.z<=s.z)?(n=r,r=r.nextZ,l--):(n=s,s=s.nextZ,o--),a?a.nextZ=n:i=n,n.prevZ=a,a=n;r=s}a.nextZ=null,t*=2}while(e>1);return i}function Rh(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Uv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Fg(i,e,t,n,r,a,s,l){return(r-s)*(e-l)>=(i-s)*(a-l)&&(i-s)*(n-l)>=(t-s)*(e-l)&&(t-s)*(a-l)>=(r-s)*(n-l)}function io(i,e,t,n,r,a,s,l){return!(i===s&&e===l)&&Fg(i,e,t,n,r,a,s,l)}function Bv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!kv(i,e)&&(Lo(i,e)&&Lo(e,i)&&zv(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||is(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function is(i,e){return i.x===e.x&&i.y===e.y}function Ug(i,e,t,n){let r=cc(Dt(i,e,t)),a=cc(Dt(i,e,n)),s=cc(Dt(t,n,i)),l=cc(Dt(t,n,e));return r!==a&&s!==l||!(r!==0||!lc(i,t,e))||!(a!==0||!lc(i,n,e))||!(s!==0||!lc(t,i,n))||!(l!==0||!lc(t,e,n))}function lc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function cc(i){return i>0?1:i<0?-1:0}function kv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ug(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Lo(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function zv(i,e){let t=i,n=!1,r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Bg(i,e){let t=Ch(i.i,i.x,i.y),n=Ch(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Cm(i,e,t,n){let r=Ch(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Io(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ch(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gv(i,e,t,n){let r=0;for(let a=e,s=t-n;a<t;a+=n)r+=(i[s]-i[a])*(i[a+1]+i[s+1]),s=a;return r}var Ph=class{static triangulate(e,t,n=2){return Tv(e,t,n)}},Ri=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];Pm(e),Lm(n,e);let s=e.length;t.forEach(Pm);for(let o=0;o<t.length;o++)r.push(s),s+=t[o].length,Lm(n,t[o]);let l=Ph.triangulate(n,r);for(let o=0;o<l.length;o+=3)a.push(l.slice(o,o+3));return a}};function Pm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Lm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Tc=class i extends pt{constructor(e=new Co([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],a=[];for(let l=0,o=e.length;l<o;l++)s(e[l]);function s(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Hv,v,x,y,M,S,L=!1;if(m){v=m.getSpacedPoints(u),L=!0,p=!1;let se=!!m.isCatmullRomCurve3&&m.closed;x=m.computeFrenetFrames(u,se),y=new w,M=new w,S=new w}p||(g=0,f=0,d=0,_=0);let N=l.extractPoints(c),R=N.shape,H=N.holes;if(!Ri.isClockWise(R)){R=R.reverse();for(let se=0,pe=H.length;se<pe;se++){let F=H[se];Ri.isClockWise(F)&&(H[se]=F.reverse())}}function O(se){let pe=10000000000000001e-36,F=se[0];for(let te=1;te<=se.length;te++){let E=te%se.length,T=se[E],D=T.x-F.x,W=T.y-F.y,z=D*D+W*W,Y=Math.max(Math.abs(T.x),Math.abs(T.y),Math.abs(F.x),Math.abs(F.y));z<=pe*Y*Y?(se.splice(E,1),te--):F=T}}O(R),H.forEach(O);let I=H.length,V=R;for(let se=0;se<I;se++){let pe=H[se];R=R.concat(pe)}function q(se,pe,F){return pe||je("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(pe,F)}let K=R.length;function k(se,pe,F){let te,E,T,D=se.x-pe.x,W=se.y-pe.y,z=F.x-se.x,Y=F.y-se.y,ee=D*D+W*W,U=D*Y-W*z;if(Math.abs(U)>Number.EPSILON){let re=Math.sqrt(ee),_e=Math.sqrt(z*z+Y*Y),xe=pe.x-W/re,oe=pe.y+D/re,We=((F.x-Y/_e-xe)*Y-(F.y+z/_e-oe)*z)/(D*Y-W*z);te=xe+D*We-se.x,E=oe+W*We-se.y;let ye=te*te+E*E;if(ye<=2)return new ie(te,E);T=Math.sqrt(ye/2)}else{let re=!1;D>Number.EPSILON?z>Number.EPSILON&&(re=!0):D<-Number.EPSILON?z<-Number.EPSILON&&(re=!0):Math.sign(W)===Math.sign(Y)&&(re=!0),re?(te=-W,E=D,T=Math.sqrt(ee)):(te=D,E=W,T=Math.sqrt(ee/2))}return new ie(te/T,E/T)}let X=[];for(let se=0,pe=V.length,F=pe-1,te=se+1;se<pe;se++,F++,te++)F===pe&&(F=0),te===pe&&(te=0),X[se]=k(V[se],V[F],V[te]);let ae=[],ce,Se,J=X.concat();for(let se=0,pe=I;se<pe;se++){let F=H[se];ce=[];for(let te=0,E=F.length,T=E-1,D=te+1;te<E;te++,T++,D++)T===E&&(T=0),D===E&&(D=0),ce[te]=k(F[te],F[T],F[D]);ae.push(ce),J=J.concat(ce)}if(g===0)Se=Ri.triangulateShape(V,H);else{let se=[],pe=[];for(let F=0;F<g;F++){let te=F/g,E=f*Math.cos(te*Math.PI/2),T=d*Math.sin(te*Math.PI/2)+_;for(let D=0,W=V.length;D<W;D++){let z=q(V[D],X[D],T);ge(z.x,z.y,-E),te===0&&se.push(z)}for(let D=0,W=I;D<W;D++){let z=H[D];ce=ae[D];let Y=[];for(let ee=0,U=z.length;ee<U;ee++){let re=q(z[ee],ce[ee],T);ge(re.x,re.y,-E),te===0&&Y.push(re)}te===0&&pe.push(Y)}}Se=Ri.triangulateShape(se,pe)}let ue=Se.length,he=d+_;for(let se=0;se<K;se++){let pe=p?q(R[se],J[se],he):R[se];L?(M.copy(x.normals[0]).multiplyScalar(pe.x),y.copy(x.binormals[0]).multiplyScalar(pe.y),S.copy(v[0]).add(M).add(y),ge(S.x,S.y,S.z)):ge(pe.x,pe.y,0)}for(let se=1;se<=u;se++)for(let pe=0;pe<K;pe++){let F=p?q(R[pe],J[pe],he):R[pe];L?(M.copy(x.normals[se]).multiplyScalar(F.x),y.copy(x.binormals[se]).multiplyScalar(F.y),S.copy(v[se]).add(M).add(y),ge(S.x,S.y,S.z)):ge(F.x,F.y,h/u*se)}for(let se=g-1;se>=0;se--){let pe=se/g,F=f*Math.cos(pe*Math.PI/2),te=d*Math.sin(pe*Math.PI/2)+_;for(let E=0,T=V.length;E<T;E++){let D=q(V[E],X[E],te);ge(D.x,D.y,h+F)}for(let E=0,T=H.length;E<T;E++){let D=H[E];ce=ae[E];for(let W=0,z=D.length;W<z;W++){let Y=q(D[W],ce[W],te);L?ge(Y.x,Y.y+v[u-1].y,v[u-1].x+F):ge(Y.x,Y.y,h+F)}}}function de(se,pe){let F=se.length;for(;--F>=0;){let te=F,E=F-1;E<0&&(E=se.length-1);for(let T=0,D=u+2*g;T<D;T++){let W=K*T,z=K*(T+1);be(pe+te+W,pe+E+W,pe+E+z,pe+te+z)}}}function ge(se,pe,F){o.push(se),o.push(pe),o.push(F)}function fe(se,pe,F){Le(se),Le(pe),Le(F);let te=r.length/3,E=b.generateTopUV(n,r,te-3,te-2,te-1);Oe(E[0]),Oe(E[1]),Oe(E[2])}function be(se,pe,F,te){Le(se),Le(pe),Le(te),Le(pe),Le(F),Le(te);let E=r.length/3,T=b.generateSideWallUV(n,r,E-6,E-3,E-2,E-1);Oe(T[0]),Oe(T[1]),Oe(T[3]),Oe(T[1]),Oe(T[2]),Oe(T[3])}function Le(se){r.push(o[3*se+0]),r.push(o[3*se+1]),r.push(o[3*se+2])}function Oe(se){a.push(se.x),a.push(se.y)}(function(){let se=r.length/3;if(p){let pe=0,F=K*pe;for(let te=0;te<ue;te++){let E=Se[te];fe(E[2]+F,E[1]+F,E[0]+F)}pe=u+2*g,F=K*pe;for(let te=0;te<ue;te++){let E=Se[te];fe(E[0]+F,E[1]+F,E[2]+F)}}else{for(let pe=0;pe<ue;pe++){let F=Se[pe];fe(F[2],F[1],F[0])}for(let pe=0;pe<ue;pe++){let F=Se[pe];fe(F[0]+K*u,F[1]+K*u,F[2]+K*u)}}n.addGroup(se,r.length/3-se,0)})(),(function(){let se=r.length/3,pe=0;de(V,pe),pe+=V.length;for(let F=0,te=H.length;F<te;F++){let E=H[F];de(E,pe),pe+=E.length}n.addGroup(se,r.length/3-se,1)})()}this.setAttribute("position",new Ve(r,3)),this.setAttribute("uv",new Ve(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Vv(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let l=t[e.shapes[a]];n.push(l)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Sc[r.type]().fromJSON(r)),new i(n,e.options)}},Hv={generateTopUV:function(i,e,t,n,r){let a=e[3*t],s=e[3*t+1],l=e[3*n],o=e[3*n+1],c=e[3*r],u=e[3*r+1];return[new ie(a,s),new ie(l,o),new ie(c,u)]},generateSideWallUV:function(i,e,t,n,r,a){let s=e[3*t],l=e[3*t+1],o=e[3*t+2],c=e[3*n],u=e[3*n+1],h=e[3*n+2],p=e[3*r],f=e[3*r+1],d=e[3*r+2],_=e[3*a],g=e[3*a+1],m=e[3*a+2];return Math.abs(l-u)<Math.abs(s-c)?[new ie(s,1-o),new ie(c,1-h),new ie(p,1-d),new ie(_,1-m)]:[new ie(l,1-o),new ie(u,1-h),new ie(f,1-d),new ie(g,1-m)]}};function Vv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var wc=class i extends Pr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},rs=class i extends pt{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Je(r,0,2*Math.PI);let a=[],s=[],l=[],o=[],c=[],u=1/t,h=new w,p=new ie,f=new w,d=new w,_=new w,g=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,f.x=1*m,f.y=-g,f.z=0*m,_.copy(f),f.normalize(),o.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),o.push(_.x,_.y,_.z);break;default:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,f.x=1*m,f.y=-g,f.z=0*m,d.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),o.push(f.x,f.y,f.z),_.copy(d)}for(let b=0;b<=t;b++){let v=n+b*u*r,x=Math.sin(v),y=Math.cos(v);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*x,h.y=e[M].y,h.z=e[M].x*y,s.push(h.x,h.y,h.z),p.x=b/t,p.y=M/(e.length-1),l.push(p.x,p.y);let S=o[3*M+0]*x,L=o[3*M+1],N=o[3*M+0]*y;c.push(S,L,N)}}for(let b=0;b<t;b++)for(let v=0;v<e.length-1;v++){let x=v+b*e.length,y=x,M=x+e.length,S=x+e.length+1,L=x+1;a.push(y,M,L),a.push(S,L,M)}this.setIndex(a),this.setAttribute("position",new Ve(s,3)),this.setAttribute("uv",new Ve(l,2)),this.setAttribute("normal",new Ve(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Ac=class i extends Pr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},as=class i extends pt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,s=t/2,l=Math.floor(n),o=Math.floor(r),c=l+1,u=o+1,h=e/l,p=t/o,f=[],d=[],_=[],g=[];for(let m=0;m<u;m++){let b=m*p-s;for(let v=0;v<c;v++){let x=v*h-a;d.push(x,-b,0),_.push(0,0,1),g.push(v/l),g.push(1-m/o)}}for(let m=0;m<o;m++)for(let b=0;b<l;b++){let v=b+c*m,x=b+c*(m+1),y=b+1+c*(m+1),M=b+1+c*m;f.push(v,x,M),f.push(x,y,M)}this.setIndex(f),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Rc=class i extends pt{constructor(e=.5,t=1,n=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n);let l=[],o=[],c=[],u=[],h=e,p=(t-e)/(r=Math.max(1,r)),f=new w,d=new ie;for(let _=0;_<=r;_++){for(let g=0;g<=n;g++){let m=a+g/n*s;f.x=h*Math.cos(m),f.y=h*Math.sin(m),o.push(f.x,f.y,f.z),c.push(0,0,1),d.x=(f.x/t+1)/2,d.y=(f.y/t+1)/2,u.push(d.x,d.y)}h+=p}for(let _=0;_<r;_++){let g=_*(n+1);for(let m=0;m<n;m++){let b=m+g,v=b,x=b+n+1,y=b+n+2,M=b+1;l.push(v,x,M),l.push(x,y,M)}}this.setIndex(l),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Cc=class i extends pt{constructor(e=new Co([new ie(0,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],s=[],l=0,o=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(l,o,u),l+=o,o=0;function c(u){let h=r.length/3,p=u.extractPoints(t),f=p.shape,d=p.holes;Ri.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=d.length;g<m;g++){let b=d[g];Ri.isClockWise(b)===!0&&(d[g]=b.reverse())}let _=Ri.triangulateShape(f,d);for(let g=0,m=d.length;g<m;g++){let b=d[g];f=f.concat(b)}for(let g=0,m=f.length;g<m;g++){let b=f[g];r.push(b.x,b.y,0),a.push(0,0,1),s.push(b.x,b.y)}for(let g=0,m=_.length;g<m;g++){let b=_[g],v=b[0]+h,x=b[1]+h,y=b[2]+h;n.push(v,x,y),o+=3}}this.setIndex(n),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return jv(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}return new i(n,e.curveSegments)}};function jv(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var Lr=class i extends pt{constructor(e=1,t=32,n=16,r=0,a=2*Math.PI,s=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(s+l,Math.PI),c=0,u=[],h=new w,p=new w,f=[],d=[],_=[],g=[];for(let m=0;m<=n;m++){let b=[],v=m/n,x=s+v*l,y=e*Math.cos(x),M=Math.sqrt(e*e-y*y),S=0;m===0&&s===0?S=.5/t:m===n&&o===Math.PI&&(S=-.5/t);for(let L=0;L<=t;L++){let N=L/t,R=r+N*a;h.x=-M*Math.cos(R),h.y=y,h.z=M*Math.sin(R),d.push(h.x,h.y,h.z),p.copy(h).normalize(),_.push(p.x,p.y,p.z),g.push(N+S,1-v),b.push(c++)}u.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let v=u[m][b+1],x=u[m][b],y=u[m+1][b],M=u[m+1][b+1];(m!==0||s>0)&&f.push(v,x,M),(m!==n-1||o<Math.PI)&&f.push(x,y,M)}this.setIndex(f),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Pc=class i extends Pr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Lc=class i extends pt{constructor(e=1,t=.4,n=12,r=48,a=2*Math.PI,s=0,l=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:s,thetaLength:l},n=Math.floor(n),r=Math.floor(r);let o=[],c=[],u=[],h=[],p=new w,f=new w,d=new w;for(let _=0;_<=n;_++){let g=s+_/n*l;for(let m=0;m<=r;m++){let b=m/r*a;f.x=(e+t*Math.cos(g))*Math.cos(b),f.y=(e+t*Math.cos(g))*Math.sin(b),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),p.x=e*Math.cos(b),p.y=e*Math.sin(b),d.subVectors(f,p).normalize(),u.push(d.x,d.y,d.z),h.push(m/r),h.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=r;g++){let m=(r+1)*_+g-1,b=(r+1)*(_-1)+g-1,v=(r+1)*(_-1)+g,x=(r+1)*_+g;o.push(m,b,x),o.push(b,v,x)}this.setIndex(o),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Ic=class i extends pt{constructor(e=1,t=.4,n=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:a,q:s},n=Math.floor(n),r=Math.floor(r);let l=[],o=[],c=[],u=[],h=new w,p=new w,f=new w,d=new w,_=new w,g=new w,m=new w;for(let v=0;v<=n;++v){let x=v/n*a*Math.PI*2;b(x,a,s,e,f),b(x+.01,a,s,e,d),g.subVectors(d,f),m.addVectors(d,f),_.crossVectors(g,m),m.crossVectors(_,g),_.normalize(),m.normalize();for(let y=0;y<=r;++y){let M=y/r*Math.PI*2,S=-t*Math.cos(M),L=t*Math.sin(M);h.x=f.x+(S*m.x+L*_.x),h.y=f.y+(S*m.y+L*_.y),h.z=f.z+(S*m.z+L*_.z),o.push(h.x,h.y,h.z),p.subVectors(h,f).normalize(),c.push(p.x,p.y,p.z),u.push(v/n),u.push(y/r)}}for(let v=1;v<=n;v++)for(let x=1;x<=r;x++){let y=(r+1)*(v-1)+(x-1),M=(r+1)*v+(x-1),S=(r+1)*v+x,L=(r+1)*(v-1)+x;l.push(y,M,L),l.push(M,S,L)}function b(v,x,y,M,S){let L=Math.cos(v),N=Math.sin(v),R=y/x*v,H=Math.cos(R);S.x=M*(2+H)*.5*L,S.y=M*(2+H)*N*.5,S.z=M*Math.sin(R)*.5}this.setIndex(l),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Dc=class i extends pt{constructor(e=new wo(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let l=new w,o=new w,c=new ie,u=new w,h=[],p=[],f=[],d=[];function _(g){u=e.getPointAt(g/t,u);let m=s.normals[g],b=s.binormals[g];for(let v=0;v<=r;v++){let x=v/r*Math.PI*2,y=Math.sin(x),M=-Math.cos(x);o.x=M*m.x+y*b.x,o.y=M*m.y+y*b.y,o.z=M*m.z+y*b.z,o.normalize(),p.push(o.x,o.y,o.z),l.x=u.x+n*o.x,l.y=u.y+n*o.y,l.z=u.z+n*o.z,h.push(l.x,l.y,l.z)}}(function(){for(let g=0;g<t;g++)_(g);_(a===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let m=0;m<=r;m++)c.x=g/t,c.y=m/r,f.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let m=1;m<=r;m++){let b=(r+1)*(g-1)+(m-1),v=(r+1)*g+(m-1),x=(r+1)*g+m,y=(r+1)*(g-1)+m;d.push(b,v,y),d.push(v,x,y)}})()})(),this.setIndex(d),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(p,3)),this.setAttribute("uv",new Ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Sc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Nc=class extends pt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new w,a=new w;if(e.index!==null){let s=e.attributes.position,l=e.index,o=e.groups;o.length===0&&(o=[{start:0,count:l.count,materialIndex:0}]);for(let c=0,u=o.length;c<u;++c){let h=o[c],p=h.start;for(let f=p,d=p+h.count;f<d;f+=3)for(let _=0;_<3;_++){let g=l.getX(f+_),m=l.getX(f+(_+1)%3);r.fromBufferAttribute(s,g),a.fromBufferAttribute(s,m),Im(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let l=0,o=s.count/3;l<o;l++)for(let c=0;c<3;c++){let u=3*l+c,h=3*l+(c+1)%3;r.fromBufferAttribute(s,u),a.fromBufferAttribute(s,h),Im(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ve(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Im(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var Jw=Object.freeze({__proto__:null,BoxGeometry:hi,CapsuleGeometry:ia,CircleGeometry:es,ConeGeometry:_c,CylinderGeometry:di,DodecahedronGeometry:bc,EdgesGeometry:ts,ExtrudeGeometry:Tc,IcosahedronGeometry:wc,LatheGeometry:rs,OctahedronGeometry:Ac,PlaneGeometry:as,PolyhedronGeometry:Pr,RingGeometry:Rc,ShapeGeometry:Cc,SphereGeometry:Lr,TetrahedronGeometry:Pc,TorusGeometry:Lc,TorusKnotGeometry:Ic,TubeGeometry:Dc,WireframeGeometry:Nc});function da(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Dm(r))r.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Dm(r[0])){let a=[];for(let s=0,l=r.length;s<l;s++)a[s]=r[s].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=da(i[t]);for(let r in n)e[r]=n[r]}return e}function Dm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $d(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var kg={clone:da,merge:fn},qv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends Mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qv,this.fragmentShader=Xv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=da(e.uniforms),this.uniformsGroups=Wv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(r.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(r.value);break;case"v3":this.uniforms[n].value=new w().fromArray(r.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Xe().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Oc=class extends Sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},aa=class extends Mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},En=class extends aa{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Qr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Qr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Fc=class extends Mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uc=class extends Mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ar(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function ro(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Kv(i){let e=i.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,r){return i[n]-i[r]}),t}function Nm(i,e,t){let n=i.length,r=new i.constructor(n);for(let a=0,s=0;s!==n;++a){let l=t[a]*e;for(let o=0;o!==e;++o)r[s++]=i[l+o]}return r}function Yv(i,e,t,n){let r=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[r++];if(a===void 0)return;let s=a[n];if(s!==void 0)if(Array.isArray(s))do s=a[n],s!==void 0&&(e.push(a.time),t.push(...s)),a=i[r++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[n],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=i[r++];while(a!==void 0);else do s=a[n],s!==void 0&&(e.push(a.time),t.push(s)),a=i[r++];while(a!==void 0)}var Ii=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];n:{e:{let s;t:{i:if(!(e<r)){for(let l=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(a=r,r=t[++n],e<r)break e}s=t.length;break t}if(!(e>=a)){let l=t[1];e<l&&(n=2,a=l);for(let o=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(r=a,a=t[--n-1],e>=a)break e}s=n,n=0;break t}break n}for(;n<s;){let l=n+s>>>1;e<t[l]?s=l:n=l+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bc=class extends Ii{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,s=e+1,l=r[a],o=r[s];if(l===void 0)switch(this.getSettings_().endingStart){case 2401:a=e,l=2*t-n;break;case 2402:a=r.length-2,l=t+r[a]-r[a+1];break;default:a=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:s=e,o=2*n-t;break;case 2402:s=1,o=n+r[1]-r[0];break;default:s=e-1,o=t}let c=.5*(n-t),u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,f=this._weightNext,d=(n-t)/(r-t),_=d*d,g=_*d,m=-p*g+2*p*_-p*d,b=(1+p)*g+(-1.5-2*p)*_+(-.5+p)*d+1,v=(-1-f)*g+(1.5+f)*_+.5*d,x=f*g-f*_;for(let y=0;y!==l;++y)a[y]=m*s[u+y]+b*s[c+y]+v*s[o+y]+x*s[h+y];return a}},kc=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=(n-t)/(r-t),h=1-u;for(let p=0;p!==l;++p)a[p]=s[c+p]*h+s[o+p]*u;return a}},zc=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Gc=class extends Ii{interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this.inTangents,h=this.outTangents;if(!u||!h){let d=(n-t)/(r-t),_=1-d;for(let g=0;g!==l;++g)a[g]=s[c+g]*_+s[o+g]*d;return a}let p=2*l,f=e-1;for(let d=0;d!==l;++d){let _=s[c+d],g=s[o+d],m=f*p+2*d,b=h[m],v=h[m+1],x=e*p+2*d,y=u[x],M=u[x+1],S=$v(n,t,b,y,r);a[d]=zg(S,_,v,M,g)}return a}};function zg(i,e,t,n,r){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*r}function Jv(i,e,t,n,r){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(r-n)}function $v(i,e,t,n,r){let a=(i-e)/(r-e);for(let s=0;s<8;s++){let l=zg(a,e,t,n,r)-i;if(Math.abs(l)<1e-10)break;let o=Jv(a,e,t,n,r);if(Math.abs(o)<1e-10)break;a=Math.max(0,Math.min(1,a-l/o))}return a}var In=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ar(t,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ar(e.times,Array),values:Ar(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),ro(e.settings)&&(n.settings={inTangents:Ar(e.settings.inTangents,Array),outTangents:Ar(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Gc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Ue("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ro(this.settings)&&(Om(this.settings.inTangents,e),Om(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ro(this.settings)&&(Fm(this.settings.inTangents,e),Fm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,a=0,s=r-1;for(;a!==r&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let l=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*l,s*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let l=0;l!==a;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){je("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(s!==null&&s>o){je("KeyframeTrack: Out of order keys.",this,l,o,s),e=!1;break}s=o}if(r!==void 0&&Nb(r))for(let l=0,o=r.length;l!==o;++l){let c=r[l];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,a=e.length-1,s=1;for(let l=1;l<a;++l){let o=!1,c=e[l];if(c!==e[l+1]&&(l!==1||c!==e[0]))if(r)o=!0;else{let u=l*n,h=u-n,p=u+n;for(let f=0;f!==n;++f){let d=t[u+f];if(d!==t[h+f]||d!==t[p+f]){o=!0;break}}}if(o){if(l!==s){e[s]=e[l];let u=l*n,h=s*n;for(let p=0;p!==n;++p)t[h+p]=t[u+p]}++s}}if(a>0){e[s]=e[a];for(let l=a*n,o=s*n,c=0;c!==n;++c)t[o+c]=t[l+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ro(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Om(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Fm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}In.prototype.ValueTypeName="",In.prototype.TimeBufferType=Float32Array,In.prototype.ValueBufferType=Float32Array,In.prototype.DefaultInterpolation=2301;var ir=class extends In{constructor(e,t,n){super(e,t,n)}};ir.prototype.ValueTypeName="bool",ir.prototype.ValueBufferType=Array,ir.prototype.DefaultInterpolation=2300,ir.prototype.InterpolantFactoryMethodLinear=void 0,ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends In{constructor(e,t,n,r){super(e,t,n,r)}};Do.prototype.ValueTypeName="color";var hr=class extends In{constructor(e,t,n,r){super(e,t,n,r)}};hr.prototype.ValueTypeName="number";var Hc=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=(n-t)/(r-t),c=e*l;for(let u=c+l;c!==u;c+=4)Pt.slerpFlat(a,0,s,c-l,s,c,o);return a}},Di=class extends In{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Hc(this.times,this.values,this.getValueSize(),e)}};Di.prototype.ValueTypeName="quaternion",Di.prototype.InterpolantFactoryMethodSmooth=void 0;var rr=class extends In{constructor(e,t,n){super(e,t,n)}};rr.prototype.ValueTypeName="string",rr.prototype.ValueBufferType=Array,rr.prototype.DefaultInterpolation=2300,rr.prototype.InterpolantFactoryMethodLinear=void 0,rr.prototype.InterpolantFactoryMethodSmooth=void 0;var dr=class extends In{constructor(e,t,n,r){super(e,t,n,r)}};dr.prototype.ValueTypeName="vector";var ss=class{constructor(e="",t=-1,n=[],r=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=gi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let s=0,l=n.length;s!==l;++s)t.push(Qv(n[s]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,s=n.length;a!==s;++a)t.push(In.toJSON(n[a]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let a=t.length,s=[];for(let l=0;l<a;l++){let o=[],c=[];o.push((l+a-1)%a,l,(l+1)%a),c.push(0,1,0);let u=Kv(o);o=Nm(o,1,u),c=Nm(c,1,u),r||o[0]!==0||(o.push(a),c.push(c[0])),s.push(new hr(".morphTargetInfluences["+t[l].name+"]",o,c).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},a=/^([\w-]*?)([\d]+)$/;for(let l=0,o=e.length;l<o;l++){let c=e[l],u=c.name.match(a);if(u&&u.length>1){let h=u[1],p=r[h];p||(r[h]=p=[]),p.push(c)}}let s=[];for(let l in r)s.push(this.CreateFromMorphTargetSequence(l,r[l],t,n));return s}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Zv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hr;case"vector":case"vector2":case"vector3":case"vector4":return dr;case"color":return Do;case"quaternion":return Di;case"bool":case"boolean":return ir;case"string":return rr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Qv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Zv(i.type);if(i.times===void 0){let n=[],r=[];Yv(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return t=e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation),ro(i.settings)&&(t.settings={inTangents:Ar(i.settings.inTangents,Float32Array),outTangents:Ar(i.settings.outTangents,Float32Array)}),t}var Ci={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Um(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Um(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Um(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Vc=class{constructor(e,t,n){let r=this,a,s=!1,l=0,o=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,l,o),s=!0},this.itemEnd=function(u){l++,r.onProgress!==void 0&&r.onProgress(u,l,o),l===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=c.length;h<p;h+=2){let f=c[h],d=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gg=new Vc,Ni=class{constructor(e){this.manager=e!==void 0?e:Gg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ni.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr={},Lh=class extends Error{constructor(e,t){super(e),this.response=t}},os=class extends Ni{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=Ci.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),void setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);if(nr[e]!==void 0)return void nr[e].push({onLoad:t,onProgress:n,onError:r});nr[e]=[],nr[e].push({onLoad:t,onProgress:n,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,o=this.responseType;fetch(s).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=nr[e],h=c.body.getReader(),p=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=p?parseInt(p):0,d=f!==0,_=0,g=new ReadableStream({start(m){(function b(){h.read().then(({done:v,value:x})=>{if(v)m.close();else{_+=x.byteLength;let y=new ProgressEvent("progress",{lengthComputable:d,loaded:_,total:f});for(let M=0,S=u.length;M<S;M++){let L=u[M];L.onProgress&&L.onProgress(y)}m.enqueue(x),b()}},v=>{m.error(v)})})()}});return new Response(g)}throw new Lh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,l));case"json":return c.json();default:if(l==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(l),h=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(h);return c.arrayBuffer().then(f=>p.decode(f))}}}).then(c=>{Ci.add(`file:${e}`,c);let u=nr[e];delete nr[e];for(let h=0,p=u.length;h<p;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=nr[e];if(u===void 0)throw this.manager.itemError(e),c;delete nr[e];for(let h=0,p=u.length;h<p;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ha=new WeakMap,jc=class extends Ni{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Ci.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let h=Ha.get(s);h===void 0&&(h=[],Ha.set(s,h)),h.push({onLoad:t,onError:r})}return s}let l=Wa("img");function o(){u(),t&&t(this);let h=Ha.get(this)||[];for(let p=0;p<h.length;p++){let f=h[p];f.onLoad&&f.onLoad(this)}Ha.delete(this),a.manager.itemEnd(e)}function c(h){u(),r&&r(h),Ci.remove(`image:${e}`);let p=Ha.get(this)||[];for(let f=0;f<p.length;f++){let d=p[f];d.onError&&d.onError(h)}Ha.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Ci.add(`image:${e}`,l),a.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var No=class extends Ni{constructor(e){super(e)}load(e,t,n,r){let a=new qt,s=new jc(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(l){a.image=l,a.needsUpdate=!0,t!==void 0&&t(a)},n,r),a}},ls=class extends Ct{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Eh=new Ge,Bm=new w,km=new w,cs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lr,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bm),km.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(km),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Eh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Eh,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,l=r?r.w/a.y:1,o=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*s,0,0,.5*s+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(Eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uc=new w,hc=new Pt,wi=new w,us=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uc,hc,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,hc,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(uc,hc,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,hc,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},wr=new w,zm=new ie,Gm=new ie,Bt=class extends us{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*ea*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Va*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*ea*Math.atan(Math.tan(.5*Va*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wr.x,wr.y).multiplyScalar(-e/wr.z),wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wr.x,wr.y).multiplyScalar(-e/wr.z)}getViewSize(e,t){return this.getViewBounds(e,zm,Gm),t.subVectors(Gm,zm)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Va*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let o=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/o,t-=s.offsetY*n/c,r*=s.width/o,n*=s.height/c}let l=this.filmOffset;l!==0&&(a+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ih=class extends cs{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*ea*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;n===t.fov&&r===t.aspect&&a===t.far||(t.fov=n,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Oo=class extends ls{constructor(e,t,n=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=n,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new Ih}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Dh=class extends cs{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0}},Fo=class extends ls{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Dh}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},sa=class extends us{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,s=n+e,l=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Nh=class extends cs{constructor(){super(new sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Uo=class extends ls{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new Nh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var pr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Th=new WeakMap,Bo=class extends Ni{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ue("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ue("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Ci.get(`image-bitmap:${e}`);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then(c=>{Th.has(s)===!0?(r&&r(Th.get(s)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))}):void setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ci.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Th.set(o,c),Ci.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});Ci.add(`image-bitmap:${e}`,o),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var $w=new Ge,Zw=new Ge,Qw=new Ge;var hs=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bt(-90,1,e,t);r.layers=this.layers,this.add(r);let a=new Bt(-90,1,e,t);a.layers=this.layers,this.add(a);let s=new Bt(-90,1,e,t);s.layers=this.layers,this.add(s);let l=new Bt(-90,1,e,t);l.layers=this.layers,this.add(l);let o=new Bt(-90,1,e,t);o.layers=this.layers,this.add(o);let c=new Bt(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,l,o]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,l,o,c,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,p,f),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Wc=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var eA=new w,tA=new Pt,nA=new w,iA=new w,rA=new w;var aA=new w,sA=new Pt,oA=new w,lA=new w;var ex=new RegExp("[\\[\\]\\.:\\/]","g"),Zd="[^\\[\\]\\.:\\/]",tx="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",nx=/((?:WC+[\/:])*)/.source.replace("WC",Zd),ix=/(WCOD+)?/.source.replace("WCOD",tx),rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zd),ax=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zd),sx=new RegExp("^"+nx+ix+rx+ax+"$"),ox=["material","materials","bones","map"],Oh=class{constructor(e,t,n){let r=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ex,"")}static parseTrackName(e){let t=sx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);ox.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let l=a[s];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Ue("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void je("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void je("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void je("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0)return void je("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+r+" but it wasn't found.",e);let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(o=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Oh,Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray],Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cA=new Float32Array(1);var Hm=new Ge,Oi=class{constructor(e,t,n=0,r=1/0){this.ray=new Pi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ka,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hm),this}intersectObject(e,t=!0,n=[]){return Fh(e,this,n,t),n.sort(Vm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,a=e.length;r<a;r++)Fh(e[r],this,n,t);return n.sort(Vm),n}};function Vm(i,e){return i.distance-e.distance}function Fh(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let a=i.children;for(let s=0,l=a.length;s<l;s++)Fh(a[s],e,t,!0)}}var Ir=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var rp=class rp{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=r,this}};rp.prototype.isMatrix2=!0;var Uh=rp,uA=new ie;var hA=new w,dA=new w,pA=new w,fA=new w,mA=new w,gA=new w,_A=new w;var bA=new w;var vA=new w,xA=new Ge,yA=new Ge;var MA=new w,SA=new Ne,EA=new Ne;var TA=new w,wA=new w,AA=new w;var RA=new w,CA=new us;var PA=new vt;var LA=new w;var ko=class extends ui{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Qd(i,e,t,n){let r=lx(n);switch(t){case 1021:return i*e;case 1028:case 1029:return i*e/r.components*r.byteLength;case 1030:case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case 1023:case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lx(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function l0(){let i=null,e=!1,t=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function dx(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let l=a.array,o=a.usage,c=l.byteLength,u=i.createBuffer(),h;if(i.bindBuffer(s,u),i.bufferData(s,l,o),a.onUploadCallback(),l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)h=a.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else{if(!(l instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);h=i.UNSIGNED_BYTE}return{buffer:u,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,l){let o=s.array,c=s.updateRanges;if(i.bindBuffer(l,a),c.length===0)i.bufferSubData(l,0,o);else{c.sort((h,p)=>h.start-p.start);let u=0;for(let h=1;h<c.length;h++){let p=c[u],f=c[h];f.start<=p.start+p.count+1?p.count=Math.max(p.count,f.start+f.count-p.start):(++u,c[u]=f)}c.length=u+1;for(let h=0,p=c.length;h<p;h++){let f=c[h];i.bufferSubData(l,f.start*o.BYTES_PER_ELEMENT,o,f.start,f.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fx=`#ifdef USE_ALPHAHASH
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
#endif`,mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_x=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vx=`#ifdef USE_AOMAP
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
#endif`,xx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yx=`#ifdef USE_BATCHING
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
#endif`,Mx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ex=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wx=`#ifdef USE_IRIDESCENCE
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
#endif`,Ax=`#ifdef USE_BUMPMAP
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
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fx=`#define PI 3.141592653589793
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
} // validated`,Ux=`vec3 transformedNormal = objectNormal;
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
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$x=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qx=`#ifdef USE_GRADIENTMAP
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
}`,ey=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ty=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,iy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ry=`#ifdef USE_ENVMAP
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
#endif`,ay=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,oy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cy=`PhysicalMaterial material;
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
#endif`,uy=`uniform sampler2D dfgLUT;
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
}`,hy=`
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
#endif`,dy=`#if defined( RE_IndirectDiffuse )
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
#endif`,py=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,my=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_y=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,by=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,My=`#if defined( USE_POINTS_UV )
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
#endif`,Sy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ey=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ty=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ay=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ry=`#ifdef USE_MORPHTARGETS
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
#endif`,Cy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Py=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ly=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ny=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Oy=`#ifdef USE_NORMALMAP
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
#endif`,Fy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,By=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ky=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$y=`float getShadowMask() {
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
}`,Zy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qy=`#ifdef USE_SKINNING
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
#endif`,e1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t1=`#ifdef USE_SKINNING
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
#endif`,n1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s1=`#ifdef USE_TRANSMISSION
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
#endif`,o1=`#ifdef USE_TRANSMISSION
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
#endif`,l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p1=`uniform sampler2D t2D;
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
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m1=`uniform float backgroundBlurriness;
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b1=`#include <common>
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
}`,v1=`#if DEPTH_PACKING == 3200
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
}`,x1=`#define DISTANCE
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
}`,y1=`#define DISTANCE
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
}`,M1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`uniform float scale;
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
}`,T1=`uniform vec3 diffuse;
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
}`,w1=`#include <common>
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
}`,A1=`uniform vec3 diffuse;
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
}`,R1=`#define LAMBERT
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
}`,C1=`#define LAMBERT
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
}`,P1=`#define MATCAP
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
}`,L1=`#define MATCAP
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
}`,I1=`#define NORMAL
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
}`,D1=`#define NORMAL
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
}`,N1=`#define PHONG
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
}`,O1=`#define PHONG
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
}`,F1=`#define STANDARD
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
}`,U1=`#define STANDARD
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
}`,B1=`#define TOON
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
}`,k1=`#define TOON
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
}`,z1=`uniform float size;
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
}`,G1=`uniform vec3 diffuse;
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
}`,H1=`#include <common>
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
}`,V1=`uniform vec3 color;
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
}`,j1=`uniform float rotation;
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
}`,W1=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:px,alphahash_pars_fragment:fx,alphamap_fragment:mx,alphamap_pars_fragment:gx,alphatest_fragment:_x,alphatest_pars_fragment:bx,aomap_fragment:vx,aomap_pars_fragment:xx,batching_pars_vertex:yx,batching_vertex:Mx,begin_vertex:Sx,beginnormal_vertex:Ex,bsdfs:Tx,iridescence_fragment:wx,bumpmap_pars_fragment:Ax,clipping_planes_fragment:Rx,clipping_planes_pars_fragment:Cx,clipping_planes_pars_vertex:Px,clipping_planes_vertex:Lx,color_fragment:Ix,color_pars_fragment:Dx,color_pars_vertex:Nx,color_vertex:Ox,common:Fx,defaultnormal_vertex:Ux,displacementmap_pars_vertex:Bx,displacementmap_vertex:kx,emissivemap_fragment:zx,emissivemap_pars_fragment:Gx,colorspace_fragment:Hx,colorspace_pars_fragment:Vx,envmap_fragment:jx,envmap_common_pars_fragment:Wx,envmap_pars_fragment:qx,envmap_pars_vertex:Xx,envmap_physical_pars_fragment:ry,envmap_vertex:Kx,fog_vertex:Yx,fog_pars_vertex:Jx,fog_fragment:$x,fog_pars_fragment:Zx,gradientmap_pars_fragment:Qx,lightmap_pars_fragment:ey,lights_lambert_fragment:ty,lights_lambert_pars_fragment:ny,lights_pars_begin:iy,lights_toon_fragment:ay,lights_toon_pars_fragment:sy,lights_phong_fragment:oy,lights_phong_pars_fragment:ly,lights_physical_fragment:cy,lights_physical_pars_fragment:uy,lights_fragment_begin:hy,lights_fragment_maps:dy,lights_fragment_end:py,lightprobes_pars_fragment:fy,logdepthbuf_fragment:my,logdepthbuf_pars_fragment:gy,logdepthbuf_pars_vertex:_y,logdepthbuf_vertex:by,map_fragment:vy,map_pars_fragment:xy,map_particle_fragment:yy,map_particle_pars_fragment:My,metalnessmap_fragment:Sy,metalnessmap_pars_fragment:Ey,morphinstance_vertex:Ty,morphcolor_vertex:wy,morphnormal_vertex:Ay,morphtarget_pars_vertex:Ry,morphtarget_vertex:Cy,normal_fragment_begin:Py,normal_fragment_maps:Ly,normal_pars_fragment:Iy,normal_pars_vertex:Dy,normal_vertex:Ny,normalmap_pars_fragment:Oy,clearcoat_normal_fragment_begin:Fy,clearcoat_normal_fragment_maps:Uy,clearcoat_pars_fragment:By,iridescence_pars_fragment:ky,opaque_fragment:zy,packing:Gy,premultiplied_alpha_fragment:Hy,project_vertex:Vy,dithering_fragment:jy,dithering_pars_fragment:Wy,roughnessmap_fragment:qy,roughnessmap_pars_fragment:Xy,shadowmap_pars_fragment:Ky,shadowmap_pars_vertex:Yy,shadowmap_vertex:Jy,shadowmask_pars_fragment:$y,skinbase_vertex:Zy,skinning_pars_vertex:Qy,skinning_vertex:e1,skinnormal_vertex:t1,specularmap_fragment:n1,specularmap_pars_fragment:i1,tonemapping_fragment:r1,tonemapping_pars_fragment:a1,transmission_fragment:s1,transmission_pars_fragment:o1,uv_pars_fragment:l1,uv_pars_vertex:c1,uv_vertex:u1,worldpos_vertex:h1,background_vert:d1,background_frag:p1,backgroundCube_vert:f1,backgroundCube_frag:m1,cube_vert:g1,cube_frag:_1,depth_vert:b1,depth_frag:v1,distance_vert:x1,distance_frag:y1,equirect_vert:M1,equirect_frag:S1,linedashed_vert:E1,linedashed_frag:T1,meshbasic_vert:w1,meshbasic_frag:A1,meshlambert_vert:R1,meshlambert_frag:C1,meshmatcap_vert:P1,meshmatcap_frag:L1,meshnormal_vert:I1,meshnormal_frag:D1,meshphong_vert:N1,meshphong_frag:O1,meshphysical_vert:F1,meshphysical_frag:U1,meshtoon_vert:B1,meshtoon_frag:k1,points_vert:z1,points_frag:G1,shadow_vert:H1,shadow_frag:V1,sprite_vert:j1,sprite_frag:W1},Ee={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},zi={basic:{uniforms:fn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:fn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:fn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:fn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:fn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ne(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:fn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:fn([Ee.points,Ee.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:fn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:fn([Ee.common,Ee.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:fn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:fn([Ee.sprite,Ee.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:fn([Ee.common,Ee.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:fn([Ee.lights,Ee.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};zi.physical={uniforms:fn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var su={r:0,b:0,g:0},q1=new Ge,c0=new Xe;function X1(i,e,t,n,r,a){let s=new Ne(0),l,o,c=r===!0?0:1,u=null,h=0,p=null;function f(_){let g=_.isScene===!0?_.background:null;if(g&&g.isTexture){let m=_.backgroundBlurriness>0;g=e.get(g,m)}return g}function d(_,g){_.getRGB(su,$d(i)),t.buffers.color.setClear(su.r,su.g,su.b,g,a)}return{getClearColor:function(){return s},setClearColor:function(_,g=1){s.set(_),c=g,d(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(s,c)},render:function(_){let g=!1,m=f(_);m===null?d(s,c):m&&m.isColor&&(d(m,1),g=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(_,g){let m=f(g);m&&m.isCubeTexture?(o===void 0&&(o=new ot(new hi(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:da(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(b,v,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=m,o.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(q1.makeRotationFromEuler(g.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(c0),o.material.toneMapped=nt.getTransfer(m.colorSpace)!==St,u===m&&h===m.version&&p===i.toneMapping||(o.material.needsUpdate=!0,u=m,h=m.version,p=i.toneMapping),o.layers.enableAll(),_.unshift(o,o.geometry,o.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new ot(new as(2,2),new Sn({name:"BackgroundMaterial",uniforms:da(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Or,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=nt.getTransfer(m.colorSpace)!==St,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),u===m&&h===m.version&&p===i.toneMapping||(l.material.needsUpdate=!0,u=m,h=m.version,p=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function K1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),a=r,s=!1;function l(m){return i.bindVertexArray(m)}function o(m){return i.deleteVertexArray(m)}function c(m){let b=[],v=[],x=[];for(let y=0;y<t;y++)b[y]=0,v[y]=0,x[y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:v,attributeDivisors:x,object:m,attributes:{},index:null}}function u(){let m=a.newAttributes;for(let b=0,v=m.length;b<v;b++)m[b]=0}function h(m){p(m,0)}function p(m,b){let v=a.newAttributes,x=a.enabledAttributes,y=a.attributeDivisors;v[m]=1,x[m]===0&&(i.enableVertexAttribArray(m),x[m]=1),y[m]!==b&&(i.vertexAttribDivisor(m,b),y[m]=b)}function f(){let m=a.newAttributes,b=a.enabledAttributes;for(let v=0,x=b.length;v<x;v++)b[v]!==m[v]&&(i.disableVertexAttribArray(v),b[v]=0)}function d(m,b,v,x,y,M,S){S===!0?i.vertexAttribIPointer(m,b,v,y,M):i.vertexAttribPointer(m,b,v,x,y,M)}function _(){g(),s=!0,a!==r&&(a=r,l(a.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(m,b,v,x,y){let M=!1,S=(function(L,N,R,H){let O=H.wireframe===!0,I=n[N.id];I===void 0&&(I={},n[N.id]=I);let V=L.isInstancedMesh===!0?L.id:0,q=I[V];q===void 0&&(q={},I[V]=q);let K=q[R.id];K===void 0&&(K={},q[R.id]=K);let k=K[O];return k===void 0&&(k=c(i.createVertexArray()),K[O]=k),k})(m,x,v,b);a!==S&&(a=S,l(a.object)),M=(function(L,N,R,H){let O=a.attributes,I=N.attributes,V=0,q=R.getAttributes();for(let K in q)if(q[K].location>=0){let k=O[K],X=I[K];if(X===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(X=L.instanceColor)),k===void 0||k.attribute!==X||X&&k.data!==X.data)return!0;V++}return a.attributesNum!==V||a.index!==H})(m,x,v,y),M&&(function(L,N,R,H){let O={},I=N.attributes,V=0,q=R.getAttributes();for(let K in q)if(q[K].location>=0){let k=I[K];k===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(k=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(k=L.instanceColor));let X={};X.attribute=k,k&&k.data&&(X.data=k.data),O[K]=X,V++}a.attributes=O,a.attributesNum=V,a.index=H})(m,x,v,y),y!==null&&e.update(y,i.ELEMENT_ARRAY_BUFFER),(M||s)&&(s=!1,(function(L,N,R,H){u();let O=H.attributes,I=R.getAttributes(),V=N.defaultAttributeValues;for(let q in I){let K=I[q];if(K.location>=0){let k=O[q];if(k===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(k=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(k=L.instanceColor)),k!==void 0){let X=k.normalized,ae=k.itemSize,ce=e.get(k);if(ce===void 0)continue;let Se=ce.buffer,J=ce.type,ue=ce.bytesPerElement,he=J===i.INT||J===i.UNSIGNED_INT||k.gpuType===td;if(k.isInterleavedBufferAttribute){let de=k.data,ge=de.isInterleavedBuffer===!0?de.stride:de.itemSize,fe=k.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let be=0;be<K.locationSize;be++)p(K.location+be,de.meshPerAttribute);L.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let be=0;be<K.locationSize;be++)h(K.location+be);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let be=0;be<K.locationSize;be++)d(K.location+be,ae/K.locationSize,J,X,ge*ue,(fe+ae/K.locationSize*be)*ue,he)}else{if(k.isInstancedBufferAttribute){for(let de=0;de<K.locationSize;de++)p(K.location+de,k.meshPerAttribute);L.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let de=0;de<K.locationSize;de++)h(K.location+de);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let de=0;de<K.locationSize;de++)d(K.location+de,ae/K.locationSize,J,X,ae*ue,ae/K.locationSize*de*ue,he)}}else if(V!==void 0){let X=V[q];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(K.location,X);break;case 3:i.vertexAttrib3fv(K.location,X);break;case 4:i.vertexAttrib4fv(K.location,X);break;default:i.vertexAttrib1fv(K.location,X)}}}}f()})(m,b,v,x),y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(y).buffer))},reset:_,resetDefaultState:g,dispose:function(){_();for(let m in n){let b=n[m];for(let v in b){let x=b[v];for(let y in x){let M=x[y];for(let S in M)o(M[S].object),delete M[S];delete x[y]}}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let b=n[m.id];for(let v in b){let x=b[v];for(let y in x){let M=x[y];for(let S in M)o(M[S].object),delete M[S];delete x[y]}}delete n[m.id]},releaseStatesOfObject:function(m){for(let b in n){let v=n[b],x=m.isInstancedMesh===!0?m.id:0,y=v[x];if(y!==void 0){for(let M in y){let S=y[M];for(let L in S)o(S[L].object),delete S[L];delete y[M]}delete v[x],Object.keys(v).length===0&&delete n[b]}}},releaseStatesOfProgram:function(m){for(let b in n){let v=n[b];for(let x in v){let y=v[x];if(y[m.id]===void 0)continue;let M=y[m.id];for(let S in M)o(M[S].object),delete M[S];delete y[m.id]}}},initAttributes:u,enableAttribute:h,disableUnusedAttributes:f}}function Y1(i,e,t){let n;this.setMode=function(r){n=r},this.render=function(r,a){i.drawArrays(n,r,a),t.update(a,n,1)},this.renderInstances=function(r,a,s){s!==0&&(i.drawArraysInstanced(n,r,a,s),t.update(a,n,s))},this.renderMultiDraw=function(r,a,s){if(s===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,r,0,a,0,s);let l=0;for(let o=0;o<s;o++)l+=a[o];t.update(l,n,1)}}function J1(i,e,t,n){let r;function a(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",l=a(s);l!==s&&(Ue("WebGLRenderer:",s,"not supported, using",l,"instead."),s=l);let o=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&o===!1;return t.reversedDepthBuffer===!0&&o===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&o===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(u){return u===mr||n.convert(u)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let h=u===Bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==mi&&u!==fr&&!h&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:o,maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function $1(i){let e=this,t=null,n=0,r=!1,a=!1,s=new xn,l=new Xe,o={value:null,needsUpdate:!1};function c(u,h,p,f){let d=u!==null?u.length:0,_=null;if(d!==0){if(_=o.value,f!==!0||_===null){let g=p+4*d,m=h.matrixWorldInverse;l.getNormalMatrix(m),(_===null||_.length<g)&&(_=new Float32Array(g));for(let b=0,v=p;b!==d;++b,v+=4)s.copy(u[b]).applyMatrix4(m,l),s.normal.toArray(_,v),_[v+3]=s.constant}o.value=_,o.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,_}this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let p=u.length!==0||h||n!==0||r;return r=h,n=u.length,p},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,p){let f=u.clippingPlanes,d=u.clipIntersection,_=u.clipShadows,g=i.get(u);if(!r||f===null||f.length===0||a&&!_)a?c(null):(function(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let m=a?0:n,b=4*m,v=g.clippingState||null;o.value=v,v=c(f,h,b,p);for(let x=0;x!==b;++x)v[x]=t[x];g.clippingState=v,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=m}}}c0.set(-1,0,0,0,1,0,0,0,1);var Xo=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hi(5,5,5),a=new Sn({name:"CubemapFromEquirect",uniforms:da(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:oa});a.uniforms.tEquirect.value=t;let s=new ot(r,a),l=t.minFilter;return t.minFilter===fi&&(t.minFilter=pn),new hs(1,10,this).update(e,s),t.minFilter=l,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}};var Z1=new w,Q1=new Ne,lu=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new hs(1,10,null),this._boxMesh=new ot(new hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){let{size:s=256,position:l=Z1}=a,o=this._renderer;this._setSize(s);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=o.autoClear,p=o.autoClearColor,f=o.autoClearDepth,d=o.autoClearStencil,_=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null&&(e.background=o.getClearColor(Q1));let g=new hs(n,r,u);return g.position.copy(l),g.update(o,e),o.autoClear=h,o.autoClearColor=p,o.autoClearDepth=f,o.autoClearStencil=d,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,Xd(e))}_fromTexture(e,t){e.mapping===Ho||e.mapping===fs?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Hg(e,!1,!1),n=Math.log2(e)-3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ho||e.mapping===fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=jg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=eM(),this._integrationMaterial=tM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/16);for(let s=0;s<=n;s++){let l=i.lodToRoughness(s,n);if(s>n-3)a.roughness.value=l,this._renderCube(e,s,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=o,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=nM());let n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(a,0,n)}};function Hg(i,e,t){return new Xo(i,{minFilter:fi,generateMipmaps:e,type:Bi,colorSpace:Nn,depthBuffer:t})}function Ko(i,e,t){return new Sn({name:i,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:an,blending:oa,depthTest:!1,depthWrite:!1})}function eM(){return Ko("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function tM(){return Ko("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function nM(){return Ko("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Vg(){return Ko("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jg(){return Ko("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function iM(i){let e=new WeakMap,t=new WeakMap,n=null;function r(l,o){return o===Kc?l.mapping=Ho:o===Yc&&(l.mapping=fs),l}function a(l){let o=l.target;o.removeEventListener("dispose",a);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(l){let o=l.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}return{get:function(l,o=!1){return l==null?null:o?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let u=c.mapping,h=u===Kc||u===Yc,p=u===Ho||u===fs;if(h||p){let f=t.get(c),d=f!==void 0?f.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new lu(i)),f=h?n.fromEquirectangular(c,f):n.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,t.set(c,f),f.texture;if(f!==void 0)return f.texture;{let _=c.image;return h&&_&&_.height>0||p&&_&&(function(g){let m=0,b=6;for(let v=0;v<b;v++)g[v]!==void 0&&m++;return m===b})(_)?(n===null&&(n=new lu(i)),f=h?n.fromEquirectangular(c):n.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,t.set(c,f),c.addEventListener("dispose",s),f.texture):null}}}return c})(l):(function(c){if(c&&c.isTexture){let u=c.mapping;if(u===Kc||u===Yc){if(e.has(c))return r(e.get(c).texture,c.mapping);{let h=c.image;if(h&&h.height>0){let p=new Xo(h.height);return p.fromEquirectangularTexture(i,c),e.set(c,p),c.addEventListener("dispose",a),r(p.texture,c.mapping)}return null}}}return c})(l)},dispose:function(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function rM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Qr("WebGLRenderer: "+n+" extension not supported."),r}}}function aM(i,e,t,n){let r={},a=new WeakMap,s=new FinalizationRegistry(u=>delete r[u]);function l(u){o(u.target)}function o(u){u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",l),delete r[u.id],s.unregister(u);let h=a.get(u);h&&(e.remove(h),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function c(u){let h=u.index,p=u.attributes.position,f=0;if(p===void 0)return;let d=h!==null?h.array.length:p.array.length/3-1,_=new(p.count>=65535?po:ho)(6*Math.ceil(d/3),1),g=_.array;if(h!==null){let b=h.array;f=h.version;for(let v=0,x=0;v<d;v+=3){let y=b[v+0],M=b[v+1],S=b[v+2];g[x++]=y,g[x++]=M,g[x++]=M,g[x++]=S,g[x++]=S,g[x++]=y}}else{f=p.version;for(let b=0,v=0;b<d;b+=3){let x=b+0,y=b+1,M=b+2;g[v++]=x,g[v++]=y,g[v++]=y,g[v++]=M,g[v++]=M,g[v++]=x}}_.version=f;let m=a.get(u);m&&e.remove(m),a.set(u,_)}return{get:function(u,h){return r[h.id]!==void 0||(h.addEventListener("dispose",l),r[h.id]=new WeakRef(h),s.register(h,h.id,h),t.memory.geometries++),h},update:function(u){let h=u.attributes;for(let p in h)e.update(h[p],i.ARRAY_BUFFER)},getWireframeAttribute:function(u){let h=a.get(u);if(h){let p=u.index;p!==null&&h.version<p.version&&c(u)}else c(u);return a.get(u)},dispose:function(){for(let u in r){let h=r[u].deref();h!==void 0&&o(h)}}}}function sM(i,e,t){let n,r,a;this.setMode=function(s){n=s},this.setIndex=function(s){r=s.type,a=s.bytesPerElement},this.render=function(s,l){i.drawElements(n,l,r,s*a),t.update(l,n,1)},this.renderInstances=function(s,l,o){o!==0&&(i.drawElementsInstanced(n,l,r,s*a,o),t.update(l,n,o))},this.renderMultiDraw=function(s,l,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,s,0,o);let c=0;for(let u=0;u<o;u++)c+=l[u];t.update(c,n,1)}}function oM(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:je("WebGLInfo: Unknown draw mode:",n)}}}}function lM(i,e,t){let n=new WeakMap,r=new bt;return{update:function(a,s,l){let o=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=c!==void 0?c.length:0,h=n.get(s);if(h===void 0||h.count!==u){h!==void 0&&h.texture.dispose();let p=s.morphAttributes.position!==void 0,f=s.morphAttributes.normal!==void 0,d=s.morphAttributes.color!==void 0,_=s.morphAttributes.position||[],g=s.morphAttributes.normal||[],m=s.morphAttributes.color||[],b=0;p===!0&&(b=1),f===!0&&(b=2),d===!0&&(b=3);let v=s.attributes.position.count*b,x=1;v>e.maxTextureSize&&(x=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let y=new Float32Array(v*x*4*u),M=new co(y,v,x,u);M.type=fr,M.needsUpdate=!0;let S=4*b;for(let L=0;L<u;L++){let N=_[L],R=g[L],H=m[L],O=v*x*4*L;for(let I=0;I<N.count;I++){let V=I*S;p===!0&&(r.fromBufferAttribute(N,I),y[O+V+0]=r.x,y[O+V+1]=r.y,y[O+V+2]=r.z,y[O+V+3]=0),f===!0&&(r.fromBufferAttribute(R,I),y[O+V+4]=r.x,y[O+V+5]=r.y,y[O+V+6]=r.z,y[O+V+7]=0),d===!0&&(r.fromBufferAttribute(H,I),y[O+V+8]=r.x,y[O+V+9]=r.y,y[O+V+10]=r.z,y[O+V+11]=H.itemSize===4?r.w:1)}}h={count:u,texture:M,size:new ie(v,x)},n.set(s,h),s.addEventListener("dispose",function L(){M.dispose(),n.delete(s),s.removeEventListener("dispose",L)})}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let d=0;d<o.length;d++)p+=o[d];let f=s.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",o)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}}}function cM(i,e,t,n,r){let a=new WeakMap;function s(l){let o=l.target;o.removeEventListener("dispose",s),n.releaseStatesOfObject(o),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(l){let o=r.render.frame,c=l.geometry,u=e.get(l,c);if(a.get(u)!==o&&(e.update(u),a.set(u,o)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),a.get(l)!==o&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,o))),l.isSkinnedMesh){let h=l.skeleton;a.get(h)!==o&&(h.update(),a.set(h,o))}return u},dispose:function(){a=new WeakMap}}}var uM={[Kh]:"LINEAR_TONE_MAPPING",[Yh]:"REINHARD_TONE_MAPPING",[Jh]:"CINEON_TONE_MAPPING",[$h]:"ACES_FILMIC_TONE_MAPPING",[Qh]:"AGX_TONE_MAPPING",[ed]:"NEUTRAL_TONE_MAPPING",[Zh]:"CUSTOM_TONE_MAPPING"};function hM(i,e,t,n,r,a){let s=new Hn(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,u=new pt;u.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let h=new Oc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ot(u,h),f=new sa(-1,1,1,-1,0,1),d,_=null,g=null,m=!1,b=null,v=[],x=!1;this.setSize=function(y,M){s.setSize(y,M),l!==null&&l.setSize(y,M),o!==null&&o.setSize(y,M);for(let S=0;S<v.length;S++){let L=v[S];L.setSize&&L.setSize(y,M)}},this.setEffects=function(y){v=y,x=v.length>0&&v[0].isRenderPass===!0;let M=s.width,S=s.height;v.length>0&&l===null&&(l=new Hn(M,S,{type:Bi,depthBuffer:!1,stencilBuffer:!1}),o=new Hn(M,S,{type:Bi,depthBuffer:!1,stencilBuffer:!1}));let L=r===!0&&v.some(N=>N.needsDepthTexture===!0);L!==(s.depthTexture!==null)&&(L===!0&&c===null&&(c=new ur(M,S),a===!0&&(c.format=Ur,c.type=ca)),s.dispose(),s.depthTexture=L?c:null,s.resolveDepthBuffer=L,s.storeMultisampledDepthBuffer=L);for(let N=0;N<v.length;N++){let R=v[N];R.setSize&&R.setSize(M,S),L&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(y,M){if(m||y.toneMapping===Ui&&v.length===0)return!1;if(b=M,M!==null){let S=M.width,L=M.height;s.width===S&&s.height===L||this.setSize(S,L)}return x===!1&&y.setRenderTarget(s),d=y.toneMapping,y.toneMapping=Ui,!0},this.hasRenderPass=function(){return x},this.end=function(y,M){y.toneMapping=d,m=!0;let S=s,L=l;for(let N=0;N<v.length;N++){let R=v[N];R.enabled!==!1&&(R.render(y,L,S,M),R.needsSwap!==!1&&(S=L,L=L===l?o:l))}if(_!==y.outputColorSpace||g!==y.toneMapping){_=y.outputColorSpace,g=y.toneMapping,h.defines={},nt.getTransfer(_)===St&&(h.defines.SRGB_TRANSFER="");let N=uM[g];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(b),y.render(p,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),u.dispose(),h.dispose()}}var u0=new qt,h0=new ur(1,1),d0=new yo(1),p0=new co,f0=new fc,m0=new xo,Wg=[],qg=[],Xg=new Float32Array(16),Kg=new Float32Array(9),Yg=new Float32Array(4);function ys(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=Wg[r];if(a===void 0&&(a=new Float32Array(r),Wg[r]=a),e!==0){n.toArray(a,0);for(let s=1,l=0;s!==e;++s)l+=t,i[s].toArray(a,l)}return a}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function uu(i,e){let t=qg[e];t===void 0&&(t=new Int32Array(e),qg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function pM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function fM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function mM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function gM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Xt(t,n))return;Yg.set(n),i.uniformMatrix2fv(this.addr,!1,Yg),Kt(t,n)}}function _M(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Xt(t,n))return;Kg.set(n),i.uniformMatrix3fv(this.addr,!1,Kg),Kt(t,n)}}function bM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Xt(t,n))return;Xg.set(n),i.uniformMatrix4fv(this.addr,!1,Xg),Kt(t,n)}}function vM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function yM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function MM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function SM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function EM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function TM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function wM(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function hu(i){return i.version===0&&(i.compareFunction=Vd,i.needsUpdate=!0),i}function AM(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_2D_SHADOW?hu(h0):u0,t.setTexture2D(e||a,r)}function RM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||f0,r)}function CM(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_CUBE_SHADOW?hu(d0):m0,t.setTextureCube(e||a,r)}function PM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||p0,r)}function LM(i){switch(i){case 5126:return dM;case 35664:return pM;case 35665:return fM;case 35666:return mM;case 35674:return gM;case 35675:return _M;case 35676:return bM;case 5124:case 35670:return vM;case 35667:case 35671:return xM;case 35668:case 35672:return yM;case 35669:case 35673:return MM;case 5125:return SM;case 36294:return EM;case 36295:return TM;case 36296:return wM;case 35678:case 36198:case 36298:case 36306:case 35682:return AM;case 35679:case 36299:case 36307:return RM;case 35680:case 36300:case 36308:case 36293:return CM;case 36289:case 36303:case 36311:case 36292:return PM}}function IM(i,e){i.uniform1fv(this.addr,e)}function DM(i,e){let t=ys(e,this.size,2);i.uniform2fv(this.addr,t)}function NM(i,e){let t=ys(e,this.size,3);i.uniform3fv(this.addr,t)}function OM(i,e){let t=ys(e,this.size,4);i.uniform4fv(this.addr,t)}function FM(i,e){let t=ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function UM(i,e){let t=ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function BM(i,e){let t=ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kM(i,e){i.uniform1iv(this.addr,e)}function zM(i,e){i.uniform2iv(this.addr,e)}function GM(i,e){i.uniform3iv(this.addr,e)}function HM(i,e){i.uniform4iv(this.addr,e)}function VM(i,e){i.uniform1uiv(this.addr,e)}function jM(i,e){i.uniform2uiv(this.addr,e)}function WM(i,e){i.uniform3uiv(this.addr,e)}function qM(i,e){i.uniform4uiv(this.addr,e)}function XM(i,e,t){let n=this.cache,r=e.length,a=uu(t,r),s;Xt(n,a)||(i.uniform1iv(this.addr,a),Kt(n,a)),s=this.type===i.SAMPLER_2D_SHADOW?hu(h0):u0;for(let l=0;l!==r;++l)t.setTexture2D(e[l]||s,a[l])}function KM(i,e,t){let n=this.cache,r=e.length,a=uu(t,r);Xt(n,a)||(i.uniform1iv(this.addr,a),Kt(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||f0,a[s])}function YM(i,e,t){let n=this.cache,r=e.length,a=uu(t,r),s;Xt(n,a)||(i.uniform1iv(this.addr,a),Kt(n,a)),s=this.type===i.SAMPLER_CUBE_SHADOW?hu(d0):m0;for(let l=0;l!==r;++l)t.setTextureCube(e[l]||s,a[l])}function JM(i,e,t){let n=this.cache,r=e.length,a=uu(t,r);Xt(n,a)||(i.uniform1iv(this.addr,a),Kt(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||p0,a[s])}function $M(i){switch(i){case 5126:return IM;case 35664:return DM;case 35665:return NM;case 35666:return OM;case 35674:return FM;case 35675:return UM;case 35676:return BM;case 5124:case 35670:return kM;case 35667:case 35671:return zM;case 35668:case 35672:return GM;case 35669:case 35673:return HM;case 5125:return VM;case 36294:return jM;case 36295:return WM;case 36296:return qM;case 35678:case 36198:case 36298:case 36306:case 35682:return XM;case 35679:case 36299:case 36307:return KM;case 35680:case 36300:case 36308:case 36293:return YM;case 36289:case 36303:case 36311:case 36292:return JM}}var op=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=LM(t.type)}},lp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$M(t.type)}},cp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let l=r[a];l.setValue(e,t[l.id],n)}}},ap=/(\w+)(\])?(\[|\.)?/g;function Jg(i,e){i.seq.push(e),i.map[e.id]=e}function ZM(i,e,t){let n=i.name,r=n.length;for(ap.lastIndex=0;;){let a=ap.exec(n),s=ap.lastIndex,l=a[1],o=a[2]==="]",c=a[3];if(o&&(l|=0),c===void 0||c==="["&&s+2===r){Jg(t,c===void 0?new op(l,i,e):new lp(l,i,e));break}{let u=t.map[l];u===void 0&&(u=new cp(l),Jg(t,u)),t=u}}}var xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let l=e.getActiveUniform(t,s);ZM(l,e.getUniformLocation(t,l.name),this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){let l=t[a],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function $g(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var QM=0;function eS(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let l=s+1;n.push(`${l===e?">":" "} ${l}: ${t[s]}`)}return n.join(`
`)}var Zg=new Xe;function tS(i){nt._getMatrix(Zg,nt.workingColorSpace,i);let e=`mat3( ${Zg.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case zd:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Qg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+eS(i.getShaderSource(e),s)}return r}function nS(i,e){let t=tS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iS={[Kh]:"Linear",[Yh]:"Reinhard",[Jh]:"Cineon",[$h]:"ACESFilmic",[Qh]:"AgX",[ed]:"Neutral",[Zh]:"Custom"};function rS(i,e){let t=iS[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ou=new w;function aS(){return nt.getLuminanceCoefficients(ou),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${ou.x.toFixed(4)}, ${ou.y.toFixed(4)}, ${ou.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function oS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(e,r),s=a.name,l=1;a.type===i.FLOAT_MAT2&&(l=2),a.type===i.FLOAT_MAT3&&(l=3),a.type===i.FLOAT_MAT4&&(l=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:l}}return t}function qo(i){return i!==""}function e0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function t0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cS=/^[ \t]*#include +<([\w\d./]+)>/gm;function up(i){return i.replace(cS,uS)}function uS(i,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return up(t)}var hS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function n0(i){return i.replace(hS,dS)}function dS(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function i0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var pS={[zo]:"SHADOWMAP_TYPE_PCF",[ds]:"SHADOWMAP_TYPE_VSM"};function fS(i){return pS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mS={[fs]:"ENVMAP_MODE_REFRACTION"};function gS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _S={[pg]:"ENVMAP_BLENDING_MULTIPLY",[fg]:"ENVMAP_BLENDING_MIX",[mg]:"ENVMAP_BLENDING_ADD"};function bS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_S[i.combine]||"ENVMAP_BLENDING_NONE"}function vS(i,e,t,n){let r=i.getContext(),a=t.defines,s=t.vertexShader,l=t.fragmentShader,o=fS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=gS(t),h=bS(t),p=sS(t),f=oS(a),d=r.createProgram(),_,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qo).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qo).join(`
`),g.length>0&&(g+=`
`)):(_=[i0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),g=[i0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?et.tonemapping_pars_fragment:"",t.toneMapping!==Ui?rS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,nS("linearToOutputTexel",t.outputColorSpace),aS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qo).join(`
`)),s=up(s),s=e0(s,t),s=t0(s,t),l=up(l),l=e0(l,t),l=t0(l,t),s=n0(s),l=n0(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===jd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+_+s,v=m+g+l,x=$g(r,r.VERTEX_SHADER,b),y=$g(r,r.FRAGMENT_SHADER,v);function M(R){if(i.debug.checkShaderErrors){let H=r.getProgramInfoLog(d)||"",O=r.getShaderInfoLog(x)||"",I=r.getShaderInfoLog(y)||"",V=H.trim(),q=O.trim(),K=I.trim(),k=!0,X=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,d,x,y);else{let ae=Qg(r,x,"vertex"),ce=Qg(r,y,"fragment");je("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+ae+`
`+ce)}else V!==""?Ue("WebGLProgram: Program Info Log:",V):q!==""&&K!==""||(X=!1);X&&(R.diagnostics={runnable:k,programLog:V,vertexShader:{log:q,prefix:_},fragmentShader:{log:K,prefix:g}})}r.deleteShader(x),r.deleteShader(y),S=new xs(r,d),L=lS(r,d)}let S,L;r.attachShader(d,x),r.attachShader(d,y),t.index0AttributeName!==void 0?r.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d),this.getUniforms=function(){return S===void 0&&M(this),S},this.getAttributes=function(){return L===void 0&&M(this),L};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(d,37297)),N},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=QM++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=y,this}var xS=0,hp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dp(e),t.set(e,n)),n}},dp=class{constructor(e){this.id=xS++,this.code=e,this.usedTimes=0}};function yS(i){return i===ua||i===nu||i===iu}function MS(i,e,t,n,r,a){let s=new Ka,l=new hp,o=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(d){return o.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,_,g,m,b,v){let x=m.fog,y=b.geometry,M=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?m.environment:null,S=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,L=e.get(d.envMap||M,S),N=p[d.type],R=n.precision;d.precision!==null&&(R=n.getMaxPrecision(d.precision),R!==d.precision&&Ue("WebGLProgram.getParameters:",d.precision,"not supported, using",R,"instead."));let H=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,O=H!==void 0?H.length:0,I,V,q,K,k=0;if(y.morphAttributes.position!==void 0&&(k=1),y.morphAttributes.normal!==void 0&&(k=2),y.morphAttributes.color!==void 0&&(k=3),N){let me=zi[N];I=me.vertexShader,V=me.fragmentShader}else{I=d.vertexShader,V=d.fragmentShader;let me=l.getVertexShaderStage(d),we=l.getFragmentShaderStage(d);l.update(d,me,we),q=me.id,K=we.id}let X=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),ce=b.isInstancedMesh===!0,Se=b.isBatchedMesh===!0,J=!!d.map,ue=!!d.matcap,he=!!L,de=he&&L.isPMREMTexture===!0,ge=!!d.aoMap,fe=!!d.lightMap,be=!!d.bumpMap&&d.wireframe===!1,Le=!!d.normalMap,Oe=!!d.displacementMap,se=!!d.emissiveMap,pe=!!d.metalnessMap,F=!!d.roughnessMap,te=d.anisotropy>0,E=d.clearcoat>0,T=d.diffuseRoughness>0,D=d.dispersion>0,W=d.retroreflectivity>0,z=d.iridescence>0,Y=d.sheen>0,ee=d.transmission>0,U=te&&!!d.anisotropyMap,re=E&&!!d.clearcoatMap,_e=E&&!!d.clearcoatNormalMap,xe=E&&!!d.clearcoatRoughnessMap,oe=T&&!!d.diffuseRoughnessMap,We=z&&!!d.iridescenceMap,ye=z&&!!d.iridescenceThicknessMap,Te=Y&&!!d.sheenColorMap,ct=Y&&!!d.sheenRoughnessMap,Fe=!!d.specularMap,ve=!!d.specularColorMap,ke=!!d.specularIntensityMap,Be=ee&&!!d.transmissionMap,$e=ee&&!!d.thicknessMap,rt=!!d.gradientMap,xt=!!d.alphaMap,_t=d.alphaTest>0,Ce=!!d.alphaHash,Ze=!!d.extensions,C=Ui;d.toneMapped&&(X!==null&&X.isXRRenderTarget!==!0||(C=i.toneMapping));let G=de?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Z={shaderID:N,shaderType:d.type,shaderName:d.name,vertexShader:I,fragmentShader:V,defines:d.defines,customVertexShaderID:q,customFragmentShaderID:K,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:R,batching:Se,batchingColor:Se&&b._colorsTexture!==null,instancing:ce,instancingColor:ce&&b.instanceColor!==null,instancingMorph:ce&&b.morphTexture!==null,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:J,matcap:ue,envMap:he,envMapMode:he&&L.mapping,envMapPMREM:de,envMapMaxLod:de?G.length-1:null,envMapSize:de?G[0].width:null,aoMap:ge,lightMap:fe,bumpMap:be,normalMap:Le,displacementMap:Oe,emissiveMap:se,normalMapObjectSpace:Le&&d.normalMapType===Sg,normalMapTangentSpace:Le&&d.normalMapType===kd,packedNormalMap:Le&&d.normalMapType===kd&&yS(d.normalMap.format),metalnessMap:pe,roughnessMap:F,anisotropy:te,anisotropyMap:U,clearcoat:E,clearcoatMap:re,clearcoatNormalMap:_e,clearcoatRoughnessMap:xe,diffuseRoughness:T,diffuseRoughnessMap:oe,dispersion:D,retroreflection:W,iridescence:z,iridescenceMap:We,iridescenceThicknessMap:ye,sheen:Y,sheenColorMap:Te,sheenRoughnessMap:ct,specularMap:Fe,specularColorMap:ve,specularIntensityMap:ke,transmission:ee,transmissionMap:Be,thicknessMap:$e,gradientMap:rt,opaque:d.transparent===!1&&d.blending===Go&&d.alphaToCoverage===!1,alphaMap:xt,alphaTest:_t,alphaHash:Ce,combine:d.combine,mapUv:J&&f(d.map.channel),aoMapUv:ge&&f(d.aoMap.channel),lightMapUv:fe&&f(d.lightMap.channel),bumpMapUv:be&&f(d.bumpMap.channel),normalMapUv:Le&&f(d.normalMap.channel),displacementMapUv:Oe&&f(d.displacementMap.channel),emissiveMapUv:se&&f(d.emissiveMap.channel),metalnessMapUv:pe&&f(d.metalnessMap.channel),roughnessMapUv:F&&f(d.roughnessMap.channel),anisotropyMapUv:U&&f(d.anisotropyMap.channel),clearcoatMapUv:re&&f(d.clearcoatMap.channel),clearcoatNormalMapUv:_e&&f(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&f(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&f(d.diffuseRoughnessMap.channel),iridescenceMapUv:We&&f(d.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&f(d.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&f(d.sheenColorMap.channel),sheenRoughnessMapUv:ct&&f(d.sheenRoughnessMap.channel),specularMapUv:Fe&&f(d.specularMap.channel),specularColorMapUv:ve&&f(d.specularColorMap.channel),specularIntensityMapUv:ke&&f(d.specularIntensityMap.channel),transmissionMapUv:Be&&f(d.transmissionMap.channel),thicknessMapUv:$e&&f(d.thicknessMap.channel),alphaMapUv:xt&&f(d.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(Le||te),vertexNormals:!!y.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!y.attributes.uv&&(J||xt),fog:!!x,useFog:d.fog===!0,fogExp2:!!x&&x.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||y.attributes.normal===void 0&&Le===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:k,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:v.filter(me=>me.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&g.length>0,shadowMapType:i.shadowMap.type,toneMapping:C,decodeVideoTexture:J&&d.map.isVideoTexture===!0&&nt.getTransfer(d.map.colorSpace)===St,decodeVideoTextureEmissive:se&&d.emissiveMap.isVideoTexture===!0&&nt.getTransfer(d.emissiveMap.colorSpace)===St,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===sn,flipSided:d.side===an,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ze&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&d.extensions.multiDraw===!0||Se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Z.vertexUv1s=o.has(1),Z.vertexUv2s=o.has(2),Z.vertexUv3s=o.has(3),o.clear(),Z},getProgramCacheKey:function(d){let _=[];if(d.shaderID?_.push(d.shaderID):(_.push(d.customVertexShaderID),_.push(d.customFragmentShaderID)),d.defines!==void 0)for(let g in d.defines)_.push(g),_.push(d.defines[g]);return d.isRawShaderMaterial===!1&&((function(g,m){g.push(m.precision),g.push(m.outputColorSpace),g.push(m.envMapMode),g.push(m.envMapPMREM),g.push(m.envMapMaxLod),g.push(m.envMapSize),g.push(m.mapUv),g.push(m.alphaMapUv),g.push(m.lightMapUv),g.push(m.aoMapUv),g.push(m.bumpMapUv),g.push(m.normalMapUv),g.push(m.displacementMapUv),g.push(m.emissiveMapUv),g.push(m.metalnessMapUv),g.push(m.roughnessMapUv),g.push(m.anisotropyMapUv),g.push(m.clearcoatMapUv),g.push(m.clearcoatNormalMapUv),g.push(m.clearcoatRoughnessMapUv),g.push(m.diffuseRoughnessMapUv),g.push(m.iridescenceMapUv),g.push(m.iridescenceThicknessMapUv),g.push(m.sheenColorMapUv),g.push(m.sheenRoughnessMapUv),g.push(m.specularMapUv),g.push(m.specularColorMapUv),g.push(m.specularIntensityMapUv),g.push(m.transmissionMapUv),g.push(m.thicknessMapUv),g.push(m.combine),g.push(m.fogExp2),g.push(m.sizeAttenuation),g.push(m.morphTargetsCount),g.push(m.numSunLights),g.push(m.numDirLights),g.push(m.numPointLights),g.push(m.numSpotLights),g.push(m.numSpotLightMaps),g.push(m.numHemiLights),g.push(m.numRectAreaLights),g.push(m.numSunLightShadows),g.push(m.numDirLightShadows),g.push(m.numPointLightShadows),g.push(m.numSpotLightShadows),g.push(m.numSpotLightShadowsWithMaps),g.push(m.numLightProbes),g.push(m.numLightProbeGrids),g.push(m.shadowMapType),g.push(m.toneMapping),g.push(m.numClippingPlanes),g.push(m.numClipIntersection),g.push(m.depthPacking)})(_,d),(function(g,m){s.disableAll(),m.instancing&&s.enable(0),m.instancingColor&&s.enable(1),m.instancingMorph&&s.enable(2),m.matcap&&s.enable(3),m.envMap&&s.enable(4),m.normalMapObjectSpace&&s.enable(5),m.normalMapTangentSpace&&s.enable(6),m.clearcoat&&s.enable(7),m.iridescence&&s.enable(8),m.alphaTest&&s.enable(9),m.vertexColors&&s.enable(10),m.vertexAlphas&&s.enable(11),m.vertexUv1s&&s.enable(12),m.vertexUv2s&&s.enable(13),m.vertexUv3s&&s.enable(14),m.vertexTangents&&s.enable(15),m.anisotropy&&s.enable(16),m.alphaHash&&s.enable(17),m.batching&&s.enable(18),m.dispersion&&s.enable(19),m.retroreflection&&s.enable(24),m.diffuseRoughness&&s.enable(25),m.batchingColor&&s.enable(20),m.gradientMap&&s.enable(21),m.packedNormalMap&&s.enable(22),m.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),m.fog&&s.enable(0),m.useFog&&s.enable(1),m.flatShading&&s.enable(2),m.logarithmicDepthBuffer&&s.enable(3),m.reversedDepthBuffer&&s.enable(4),m.skinning&&s.enable(5),m.morphTargets&&s.enable(6),m.morphNormals&&s.enable(7),m.morphColors&&s.enable(8),m.premultipliedAlpha&&s.enable(9),m.shadowMapEnabled&&s.enable(10),m.doubleSided&&s.enable(11),m.flipSided&&s.enable(12),m.useDepthPacking&&s.enable(13),m.dithering&&s.enable(14),m.transmission&&s.enable(15),m.sheen&&s.enable(16),m.opaque&&s.enable(17),m.pointsUvs&&s.enable(18),m.decodeVideoTexture&&s.enable(19),m.decodeVideoTextureEmissive&&s.enable(20),m.alphaToCoverage&&s.enable(21),m.numLightProbeGrids>0&&s.enable(22),m.hasPositionAttribute&&s.enable(23),g.push(s.mask)})(_,d),_.push(i.outputColorSpace)),_.push(d.customProgramCacheKey),_.join()},getUniforms:function(d){let _=p[d.type],g;if(_){let m=zi[_];g=kg.clone(m.uniforms)}else g=d.uniforms;return g},acquireProgram:function(d,_){let g=u.get(_);return g!==void 0?++g.usedTimes:(g=new vS(i,_,d,r),c.push(g),u.set(_,g)),g},releaseProgram:function(d){if(--d.usedTimes===0){let _=c.indexOf(d);c[_]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){l.remove(d)},programs:c,dispose:function(){l.dispose()}}}function SS(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function ES(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function r0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function a0(){let i=[],e=0,t=[],n=[],r=[];function a(l){let o=0;return l.isInstancedMesh&&(o+=2),l.isSkinnedMesh&&(o+=1),o}function s(l,o,c,u,h,p){let f=i[e];return f===void 0?(f={id:l.id,object:l,geometry:o,material:c,materialVariant:a(l),groupOrder:u,renderOrder:l.renderOrder,z:h,group:p},i[e]=f):(f.id=l.id,f.object=l,f.geometry=o,f.material=c,f.materialVariant=a(l),f.groupOrder=u,f.renderOrder=l.renderOrder,f.z=h,f.group=p),e++,f}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(l,o,c,u,h,p,f){f.reversedDepth===!0&&(h=-h);let d=s(l,o,c,u,h,p);c.transmission>0?n.push(d):c.transparent===!0?r.push(d):t.push(d)},unshift:function(l,o,c,u,h,p){let f=s(l,o,c,u,h,p);c.transmission>0?n.unshift(f):c.transparent===!0?r.unshift(f):t.unshift(f)},finish:function(){for(let l=e,o=i.length;l<o;l++){let c=i[l];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(l,o){t.length>1&&t.sort(l||ES),n.length>1&&n.sort(o||r0),r.length>1&&r.sort(o||r0)}}}function TS(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new a0,i.set(e,[r])):t>=n.length?(r=new a0,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function wS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new w,color:new Ne};break;case"SpotLight":t={position:new w,direction:new w,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new w,halfWidth:new w,halfHeight:new w}}return i[e.id]=t,t}}}function AS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3}}return i[e.id]=t,t}}}var RS=0;function CS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function PS(i){let e=new wS,t=AS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new w);let r=new w,a=new Ge,s=new Ge;return{setup:function(l){let o=0,c=0,u=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let h=0,p=0,f=0,d=0,_=0,g=0,m=0,b=0,v=0,x=0,y=0,M=0,S=0,L=0;l.sort(CS);for(let R=0,H=l.length;R<H;R++){let O=l[R],I=O.color,V=O.intensity,q=O.distance,K=null;if(O.shadow&&O.shadow.map&&(K=O.shadow.map.texture.format===ua?O.shadow.map.texture:O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)o+=I.r*V,c+=I.g*V,u+=I.b*V;else if(O.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(O.sh.coefficients[k],V);L++}else if(O.isSunLight){let k=e.get(O);if(k.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let X=O.shadow,ae=t.get(O);ae.shadowIntensity=X.intensity,ae.shadowBias=X.bias,ae.shadowNormalBias=X.normalBias,ae.shadowRadius=X.radius,ae.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=ae,n.sunShadowMap[p]=K;let ce=X.getViewportCount();for(let Se=0;Se<ce;Se++)n.sunShadowMatrix[f+Se]=X.getMatrix(Se),n.sunShadowCascade[f+Se]=X._cascadeData[Se];f+=ce,p++}n.sun[h]=k,h++}else if(O.isDirectionalLight){let k=e.get(O);if(k.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let X=O.shadow,ae=t.get(O);ae.shadowIntensity=X.intensity,ae.shadowBias=X.bias,ae.shadowNormalBias=X.normalBias,ae.shadowRadius=X.radius,ae.shadowMapSize=X.mapSize,n.directionalShadow[d]=ae,n.directionalShadowMap[d]=K,n.directionalShadowMatrix[d]=O.shadow.matrix,v++}n.directional[d]=k,d++}else if(O.isSpotLight){let k=e.get(O);k.position.setFromMatrixPosition(O.matrixWorld),k.color.copy(I).multiplyScalar(V),k.distance=q,k.coneCos=Math.cos(O.angle),k.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),k.decay=O.decay,n.spot[g]=k;let X=O.shadow;if(O.map&&(n.spotLightMap[M]=O.map,M++,X.updateMatrices(O),O.castShadow&&S++),n.spotLightMatrix[g]=X.matrix,O.castShadow){let ae=t.get(O);ae.shadowIntensity=X.intensity,ae.shadowBias=X.bias,ae.shadowNormalBias=X.normalBias,ae.shadowRadius=X.radius,ae.shadowMapSize=X.mapSize,n.spotShadow[g]=ae,n.spotShadowMap[g]=K,y++}g++}else if(O.isRectAreaLight){let k=e.get(O);k.color.copy(I).multiplyScalar(V),k.halfWidth.set(.5*O.width,0,0),k.halfHeight.set(0,.5*O.height,0),n.rectArea[m]=k,m++}else if(O.isPointLight){let k=e.get(O);if(k.color.copy(O.color).multiplyScalar(O.intensity),k.distance=O.distance,k.decay=O.decay,O.castShadow){let X=O.shadow,ae=t.get(O);ae.shadowIntensity=X.intensity,ae.shadowBias=X.bias,ae.shadowNormalBias=X.normalBias,ae.shadowRadius=X.radius,ae.shadowMapSize=X.mapSize,ae.shadowCameraNear=X.camera.near,ae.shadowCameraFar=X.camera.far,n.pointShadow[_]=ae,n.pointShadowMap[_]=K,n.pointShadowMatrix[_]=O.shadow.matrix,x++}n.point[_]=k,_++}else if(O.isHemisphereLight){let k=e.get(O);k.skyColor.copy(O.color).multiplyScalar(V),k.groundColor.copy(O.groundColor).multiplyScalar(V),n.hemi[b]=k,b++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=o,n.ambient[1]=c,n.ambient[2]=u;let N=n.hash;N.sunLength===h&&N.directionalLength===d&&N.pointLength===_&&N.spotLength===g&&N.rectAreaLength===m&&N.hemiLength===b&&N.numSunShadows===p&&N.numDirectionalShadows===v&&N.numPointShadows===x&&N.numSpotShadows===y&&N.numSpotMaps===M&&N.numLightProbes===L||(n.sun.length=h,n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=f,n.sunShadowCascade.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=L,N.sunLength=h,N.directionalLength=d,N.pointLength=_,N.spotLength=g,N.rectAreaLength=m,N.hemiLength=b,N.numSunShadows=p,N.numDirectionalShadows=v,N.numPointShadows=x,N.numSpotShadows=y,N.numSpotMaps=M,N.numLightProbes=L,n.version=RS++)},setupView:function(l,o){let c=0,u=0,h=0,p=0,f=0,d=0,_=o.matrixWorldInverse;for(let g=0,m=l.length;g<m;g++){let b=l[g];if(b.isSunLight){let v=n.sun[c];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(_),c++}else if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(_),u++}else if(b.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(_),v.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(_),p++}else if(b.isRectAreaLight){let v=n.rectArea[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(_),s.identity(),a.copy(b.matrixWorld),a.premultiply(_),s.extractRotation(a),v.halfWidth.set(.5*b.width,0,0),v.halfHeight.set(0,.5*b.height,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),f++}else if(b.isPointLight){let v=n.point[h];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(_),h++}else if(b.isHemisphereLight){let v=n.hemi[d];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(_),d++}}},state:n}}function s0(i){let e=new PS(i),t=[],n=[],r=[],a={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(s){a.camera=s,t.length=0,n.length=0,r.length=0},state:a,setupLights:function(){e.setup(t),r.sort((s,l)=>s.priority-l.priority||s.id-l.id)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){s.isLightProbeGrid?r.push(s):t.push(s)},pushShadow:function(s){n.push(s)}}}function LS(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),a;return r===void 0?(a=new s0(i),e.set(t,[a])):n>=r.length?(a=new s0(i),r.push(a)):a=r[n],a},dispose:function(){e=new WeakMap}}}var IS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DS=`uniform sampler2D shadow_pass;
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
}`,NS=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],OS=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],o0=new Ge,Wo=new w,sp=new w;function FS(i,e,t){let n=new lr,r=new ie,a=new ie,s=new bt,l=new Fc,o=new Uc,c={},u=t.maxTextureSize,h={[Or]:an,[an]:Or,[sn]:sn},p=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:IS,fragmentShader:DS}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let d=new pt;d.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ot(d,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zo;let m=this.type;function b(M,S){let L=e.update(_);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Hn(r.x,r.y,{format:ua,type:Bi}):M.mapPass.width===M.map.width&&M.mapPass.height===M.map.height||M.mapPass.setSize(M.map.width,M.map.height),p.uniforms.shadow_pass.value=M.map.depthTexture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(S,null,L,p,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(S,null,L,f,_,null)}function v(M,S,L,N){let R=null,H=L.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(H!==void 0)R=H;else if(R=L.isPointLight===!0?o:l,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let O=R.uuid,I=S.uuid,V=c[O];V===void 0&&(V={},c[O]=V);let q=V[I];q===void 0&&(q=R.clone(),V[I]=q,S.addEventListener("dispose",y)),R=q}return R.visible=S.visible,R.wireframe=S.wireframe,R.side=N===ds?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:h[S.side],R.alphaMap=S.alphaMap,R.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,R.map=S.map,R.clipShadows=S.clipShadows,R.clippingPlanes=S.clippingPlanes,R.clipIntersection=S.clipIntersection,R.displacementMap=S.displacementMap,R.displacementScale=S.displacementScale,R.displacementBias=S.displacementBias,R.wireframeLinewidth=S.wireframeLinewidth,R.linewidth=S.linewidth,L.isPointLight===!0&&R.isMeshDistanceMaterial===!0&&(i.properties.get(R).light=L),R}function x(M,S,L,N,R,H){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&H===ds)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,M.matrixWorld);let I=e.update(M),V=M.material;if(Array.isArray(V)){let q=I.groups;for(let K=0,k=q.length;K<k;K++){let X=q[K],ae=V[X.materialIndex];if(ae&&ae.visible){let ce=v(M,ae,N,H);M.onBeforeShadow(i,M,S,L,I,ce,X),i.renderBufferDirect(L,null,I,ce,M,X),M.onAfterShadow(i,M,S,L,I,ce,X)}}}else if(V.visible){let q=v(M,V,N,H);M.onBeforeShadow(i,M,S,L,I,q,null),i.renderBufferDirect(L,null,I,q,M,null),M.onAfterShadow(i,M,S,L,I,q,null)}}let O=M.children;for(let I=0,V=O.length;I<V;I++)x(O[I],S,L,N,R,H)}function y(M){M.target.removeEventListener("dispose",y);for(let S in c){let L=c[S],N=M.target.uuid;N in L&&(L[N].dispose(),delete L[N])}}this.render=function(M,S,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===qm&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zo);let N=i.getRenderTarget(),R=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),O=i.state;O.setBlending(oa),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let I=m!==this.type;I&&S.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(q=>q.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,q=M.length;V<q;V++){let K=M[V],k=K.shadow;if(k===void 0){Ue("WebGLShadowMap:",K,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let X=k.getFrameExtents();r.multiply(X),a.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/X.x),r.x=a.x*X.x,k.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/X.y),r.y=a.y*X.y,k.mapSize.y=a.y));let ae=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=ae,k.map===null||I===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ds){if(K.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Hn(r.x,r.y,{format:ua,type:Bi,minFilter:pn,magFilter:pn,generateMipmaps:!1}),k.map.texture.name=K.name+".shadowMap",k.map.depthTexture=new ur(r.x,r.y,fr),k.map.depthTexture.name=K.name+".shadowMapDepth",k.map.depthTexture.format=bs,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=pi,k.map.depthTexture.magFilter=pi}else K.isPointLight?(k.map=new Xo(r.x),k.map.depthTexture=new yo(r.x,Fr)):(k.map=new Hn(r.x,r.y),k.map.depthTexture=new ur(r.x,r.y,Fr)),k.map.depthTexture.name=K.name+".shadowMap",k.map.depthTexture.format=bs,this.type===zo?(k.map.depthTexture.compareFunction=ae?Hd:Gd,k.map.depthTexture.minFilter=pn,k.map.depthTexture.magFilter=pn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=pi,k.map.depthTexture.magFilter=pi);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget===!0||k.map.width===r.x&&k.map.height===r.y||k.map.setSize(r.x,r.y);let ce=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();K.isPointLight!==!0&&k.updateMatrices(K,L);let Se=4294967294&k.camera.layers.mask?k.camera.layers:L.layers;for(let J=0;J<ce;J++){let ue=k.getCamera(J);if(K.isPointLight){let he=k.camera,de=k.matrix,ge=K.distance||he.far;ge!==he.far&&(he.far=ge,he.updateProjectionMatrix()),Wo.setFromMatrixPosition(K.matrixWorld),he.position.copy(Wo),sp.copy(he.position),sp.add(NS[J]),he.up.copy(OS[J]),he.lookAt(sp),he.updateMatrixWorld(),de.makeTranslation(-Wo.x,-Wo.y,-Wo.z),o0.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),k._frustum.setFromProjectionMatrix(o0,he.coordinateSystem,he.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,J),i.clear();else{J===0&&(i.setRenderTarget(k.map),i.clear());let he=k.getViewport(J);s.set(a.x*he.x,a.y*he.y,a.x*he.z,a.y*he.w),O.viewport(s)}n=k.getFrustum(J),x(S,L,ue,K,Se,this.type)}k.isPointLightShadow!==!0&&this.type===ds&&b(k,L),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(N,R,H)}}function US(i,e){let t=new function(){let F=!1,te=new bt,E=null,T=new bt(0,0,0,0);return{setMask:function(D){E===D||F||(i.colorMask(D,D,D,D),E=D)},setLocked:function(D){F=D},setClear:function(D,W,z,Y,ee){ee===!0&&(D*=Y,W*=Y,z*=Y),te.set(D,W,z,Y),T.equals(te)===!1&&(i.clearColor(D,W,z,Y),T.copy(te))},reset:function(){F=!1,E=null,T.set(-1,0,0,0)}}},n=new function(){let F=!1,te=!1,E=null,T=null,D=null;return{setReversed:function(W){if(te!==W){let z=e.get("EXT_clip_control");W?z.clipControlEXT(z.LOWER_LEFT_EXT,z.ZERO_TO_ONE_EXT):z.clipControlEXT(z.LOWER_LEFT_EXT,z.NEGATIVE_ONE_TO_ONE_EXT),te=W;let Y=D;D=null,this.setClear(Y)}},getReversed:function(){return te},setTest:function(W){W?de(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(W){E===W||F||(i.depthMask(W),E=W)},setFunc:function(W){if(te&&(W=Ig[W]),T!==W){switch(W){case Gh:i.depthFunc(i.NEVER);break;case Hh:i.depthFunc(i.ALWAYS);break;case Vh:i.depthFunc(i.LESS);break;case Xc:i.depthFunc(i.LEQUAL);break;case jh:i.depthFunc(i.EQUAL);break;case Wh:i.depthFunc(i.GEQUAL);break;case qh:i.depthFunc(i.GREATER);break;case Xh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}T=W}},setLocked:function(W){F=W},setClear:function(W){D!==W&&(D=W,te&&(W=1-W),i.clearDepth(W))},reset:function(){F=!1,E=null,T=null,D=null,te=!1}}},r=new function(){let F=!1,te=null,E=null,T=null,D=null,W=null,z=null,Y=null,ee=null;return{setTest:function(U){F||(U?de(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(U){te===U||F||(i.stencilMask(U),te=U)},setFunc:function(U,re,_e){E===U&&T===re&&D===_e||(i.stencilFunc(U,re,_e),E=U,T=re,D=_e)},setOp:function(U,re,_e){W===U&&z===re&&Y===_e||(i.stencilOp(U,re,_e),W=U,z=re,Y=_e)},setLocked:function(U){F=U},setClear:function(U){ee!==U&&(i.clearStencil(U),ee=U)},reset:function(){F=!1,te=null,E=null,T=null,D=null,W=null,z=null,Y=null,ee=null}}},a={},s=new WeakMap,l={},o={},c={},u=new WeakMap,h=[],p=null,f=!1,d=null,_=null,g=null,m=null,b=null,v=null,x=null,y=new Ne(0,0,0),M=0,S=!1,L=null,N=null,R=null,H=null,O=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,q=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(K)[1]),V=q>=1):K.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),V=q>=2);let k=null,X={},ae=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),Se=new bt().fromArray(ae),J=new bt().fromArray(ce);function ue(F,te,E,T){let D=new Uint8Array(4),W=i.createTexture();i.bindTexture(F,W),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let z=0;z<E;z++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,T,0,i.RGBA,i.UNSIGNED_BYTE,D):i.texImage2D(te+z,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,D);return W}let he={};function de(F){l[F]!==!0&&(i.enable(F),l[F]=!0)}function ge(F){l[F]!==!1&&(i.disable(F),l[F]=!1)}he[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),de(i.DEPTH_TEST),n.setFunc(Xc),Oe(!1),se(Bh),de(i.CULL_FACE),Le(oa);let fe={[ps]:i.FUNC_ADD,[Km]:i.FUNC_SUBTRACT,[Ym]:i.FUNC_REVERSE_SUBTRACT};fe[Jm]=i.MIN,fe[$m]=i.MAX;let be={[Zm]:i.ZERO,[Qm]:i.ONE,[eg]:i.SRC_COLOR,[ng]:i.SRC_ALPHA,[lg]:i.SRC_ALPHA_SATURATE,[sg]:i.DST_COLOR,[rg]:i.DST_ALPHA,[tg]:i.ONE_MINUS_SRC_COLOR,[ig]:i.ONE_MINUS_SRC_ALPHA,[og]:i.ONE_MINUS_DST_COLOR,[ag]:i.ONE_MINUS_DST_ALPHA,[cg]:i.CONSTANT_COLOR,[ug]:i.ONE_MINUS_CONSTANT_COLOR,[hg]:i.CONSTANT_ALPHA,[dg]:i.ONE_MINUS_CONSTANT_ALPHA};function Le(F,te,E,T,D,W,z,Y,ee,U){if(F!==oa){if(f===!1&&(de(i.BLEND),f=!0),F===Xm)D=D||te,W=W||E,z=z||T,te===_&&D===b||(i.blendEquationSeparate(fe[te],fe[D]),_=te,b=D),E===g&&T===m&&W===v&&z===x||(i.blendFuncSeparate(be[E],be[T],be[W],be[z]),g=E,m=T,v=W,x=z),Y.equals(y)!==!1&&ee===M||(i.blendColor(Y.r,Y.g,Y.b,ee),y.copy(Y),M=ee),d=F,S=!1;else if(F!==d||U!==S){if(_===ps&&b===ps||(i.blendEquation(i.FUNC_ADD),_=ps,b=ps),U)switch(F){case Go:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fi:i.blendFunc(i.ONE,i.ONE);break;case kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",F)}else switch(F){case Go:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kh:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zh:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",F)}g=null,m=null,v=null,x=null,y.set(0,0,0),M=0,d=F,S=U}}else f===!0&&(ge(i.BLEND),f=!1)}function Oe(F){L!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),L=F)}function se(F){F!==jm?(de(i.CULL_FACE),F!==N&&(F===Bh?i.cullFace(i.BACK):F===Wm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),N=F}function pe(F,te,E){F?(de(i.POLYGON_OFFSET_FILL),H===te&&O===E||(H=te,O=E,n.getReversed()&&(te=-te,E=-E),i.polygonOffset(te,E))):ge(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:de,disable:ge,bindFramebuffer:function(F,te){return c[F]!==te&&(i.bindFramebuffer(F,te),c[F]=te,F===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=te),F===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=te),!0)},drawBuffers:function(F,te){let E=h,T=!1;if(F){E=u.get(te),E===void 0&&(E=[],u.set(te,E));let D=F.textures;if(E.length!==D.length||E[0]!==i.COLOR_ATTACHMENT0){for(let W=0,z=D.length;W<z;W++)E[W]=i.COLOR_ATTACHMENT0+W;E.length=D.length,T=!0}}else E[0]!==i.BACK&&(E[0]=i.BACK,T=!0);T&&i.drawBuffers(E)},useProgram:function(F){return p!==F&&(i.useProgram(F),p=F,!0)},setBlending:Le,setMaterial:function(F,te){F.side===sn?ge(i.CULL_FACE):de(i.CULL_FACE);let E=F.side===an;te&&(E=!E),Oe(E),F.blending===Go&&F.transparent===!1?Le(oa):Le(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),n.setFunc(F.depthFunc),n.setTest(F.depthTest),n.setMask(F.depthWrite),t.setMask(F.colorWrite);let T=F.stencilWrite;r.setTest(T),T&&(r.setMask(F.stencilWriteMask),r.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),r.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),pe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:Oe,setCullFace:se,setLineWidth:function(F){F!==R&&(V&&i.lineWidth(F),R=F)},setPolygonOffset:pe,setScissorTest:function(F){F?de(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)},activeTexture:function(F){F===void 0&&(F=i.TEXTURE0+I-1),k!==F&&(i.activeTexture(F),k=F)},bindTexture:function(F,te,E){E===void 0&&(E=k===null?i.TEXTURE0+I-1:k);let T=X[E];T===void 0&&(T={type:void 0,texture:void 0},X[E]=T),T.type===F&&T.texture===te||(k!==E&&(i.activeTexture(E),k=E),i.bindTexture(F,te||he[F]),T.type=F,T.texture=te)},unbindTexture:function(){let F=X[k];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(F){je("WebGLState:",F)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(F){je("WebGLState:",F)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(F){je("WebGLState:",F)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(F){je("WebGLState:",F)}},pixelStorei:function(F,te){o[F]!==te&&(i.pixelStorei(F,te),o[F]=te)},getParameter:function(F){return o[F]!==void 0?o[F]:i.getParameter(F)},updateUBOMapping:function(F,te){let E=s.get(te);E===void 0&&(E=new WeakMap,s.set(te,E));let T=E.get(F);T===void 0&&(T=i.getUniformBlockIndex(te,F.name),i.uniformBlockBinding(te,T,T),E.set(F,T))},uniformBlockBinding:function(F,te,E){let T=s.get(te).get(F);a[T]!==E&&(i.bindBufferBase(i.UNIFORM_BUFFER,T,E),a[T]=E)},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(F){je("WebGLState:",F)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(F){je("WebGLState:",F)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(F){je("WebGLState:",F)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(F){je("WebGLState:",F)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(F){je("WebGLState:",F)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(F){je("WebGLState:",F)}},scissor:function(F){Se.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Se.copy(F))},viewport:function(F){J.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),J.copy(F))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},o={},k=null,X={},c={},a={},u=new WeakMap,h=[],p=null,f=!1,d=null,_=null,g=null,m=null,b=null,v=null,x=null,y=new Ne(0,0,0),M=0,S=!1,L=null,N=null,R=null,H=null,O=null,Se.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function BS(i,e,t,n,r,a,s){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ie,u=new WeakMap,h=new Set,p,f=new WeakMap,d=new Set,_=new FinalizationRegistry(E=>d.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,T){return g?new OffscreenCanvas(E,T):Wa("canvas")}function b(E,T,D){let W=1,z=te(E);if((z.width>D||z.height>D)&&(W=D/Math.max(z.width,z.height)),W<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Y=Math.floor(W*z.width),ee=Math.floor(W*z.height);p===void 0&&(p=m(Y,ee));let U=T?m(Y,ee):p;return U.width=Y,U.height=ee,U.getContext("2d").drawImage(E,0,0,Y,ee),Ue("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+Y+"x"+ee+")."),U}return"data"in E&&Ue("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),E}return E}function v(E){return E.generateMipmaps}function x(E){i.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,T,D,W,z,Y=!1){if(E!==null){if(i[E]!==void 0)return i[E];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ee;W&&(ee=e.get("EXT_texture_norm16"),ee||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let U=T;if(T===i.RED&&(D===i.FLOAT&&(U=i.R32F),D===i.HALF_FLOAT&&(U=i.R16F),D===i.UNSIGNED_BYTE&&(U=i.R8),D===i.UNSIGNED_SHORT&&ee&&(U=ee.R16_EXT),D===i.SHORT&&ee&&(U=ee.R16_SNORM_EXT)),T===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(U=i.R8UI),D===i.UNSIGNED_SHORT&&(U=i.R16UI),D===i.UNSIGNED_INT&&(U=i.R32UI),D===i.BYTE&&(U=i.R8I),D===i.SHORT&&(U=i.R16I),D===i.INT&&(U=i.R32I)),T===i.RG&&(D===i.FLOAT&&(U=i.RG32F),D===i.HALF_FLOAT&&(U=i.RG16F),D===i.UNSIGNED_BYTE&&(U=i.RG8),D===i.UNSIGNED_SHORT&&ee&&(U=ee.RG16_EXT),D===i.SHORT&&ee&&(U=ee.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(U=i.RG8UI),D===i.UNSIGNED_SHORT&&(U=i.RG16UI),D===i.UNSIGNED_INT&&(U=i.RG32UI),D===i.BYTE&&(U=i.RG8I),D===i.SHORT&&(U=i.RG16I),D===i.INT&&(U=i.RG32I)),T===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(U=i.RGB8UI),D===i.UNSIGNED_SHORT&&(U=i.RGB16UI),D===i.UNSIGNED_INT&&(U=i.RGB32UI),D===i.BYTE&&(U=i.RGB8I),D===i.SHORT&&(U=i.RGB16I),D===i.INT&&(U=i.RGB32I)),T===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(U=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(U=i.RGBA16UI),D===i.UNSIGNED_INT&&(U=i.RGBA32UI),D===i.BYTE&&(U=i.RGBA8I),D===i.SHORT&&(U=i.RGBA16I),D===i.INT&&(U=i.RGBA32I)),T===i.RGB&&(D===i.UNSIGNED_SHORT&&ee&&(U=ee.RGB16_EXT),D===i.SHORT&&ee&&(U=ee.RGB16_SNORM_EXT),D===i.UNSIGNED_INT_5_9_9_9_REV&&(U=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(U=i.R11F_G11F_B10F)),T===i.RGBA){let re=Y?zd:nt.getTransfer(z);D===i.FLOAT&&(U=i.RGBA32F),D===i.HALF_FLOAT&&(U=i.RGBA16F),D===i.UNSIGNED_BYTE&&(U=re===St?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT&&ee&&(U=ee.RGBA16_EXT),D===i.SHORT&&ee&&(U=ee.RGBA16_SNORM_EXT),D===i.UNSIGNED_SHORT_4_4_4_4&&(U=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(U=i.RGB5_A1)}return U!==i.R16F&&U!==i.R32F&&U!==i.RG16F&&U!==i.RG32F&&U!==i.RGBA16F&&U!==i.RGBA32F||e.get("EXT_color_buffer_float"),U}function S(E,T){let D;return E?T===null||T===Fr||T===ca?D=i.DEPTH24_STENCIL8:T===fr?D=i.DEPTH32F_STENCIL8:T===Vo&&(D=i.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Fr||T===ca?D=i.DEPTH_COMPONENT24:T===fr?D=i.DEPTH_COMPONENT32F:T===Vo&&(D=i.DEPTH_COMPONENT16),D}function L(E,T){return v(E)===!0||E.isFramebufferTexture&&E.minFilter!==pi&&E.minFilter!==pn?Math.log2(Math.max(T.width,T.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?T.mipmaps.length:1}function N(E){let T=new WeakRef(E);n.get(E).__ref=T,d.add(T),_.register(E,T,T)}function R(E){let T=n.get(E).__ref;T!==void 0&&(d.delete(T),_.unregister(T))}function H(E){I(E.target)}function O(E){V(E.target)}function I(E){E.removeEventListener("dispose",H),R(E),(function(T){let D=n.get(T);if(D.__webglInit===void 0)return;let W=T.source,z=f.get(W);if(z){let Y=z[D.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&q(T),Object.keys(z).length===0&&f.delete(W)}n.remove(T)})(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&h.delete(E)}function V(E){E.removeEventListener("dispose",O),R(E),(function(T){let D=n.get(T);D.__depthDisposeCallback&&D.__depthDisposeCallback();let W=T.depthTexture;if(W&&W.renderTarget===T&&I(W),T.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(D.__webglFramebuffer[Y]))for(let ee=0;ee<D.__webglFramebuffer[Y].length;ee++)i.deleteFramebuffer(D.__webglFramebuffer[Y][ee]);else i.deleteFramebuffer(D.__webglFramebuffer[Y]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[Y])}else{if(Array.isArray(D.__webglFramebuffer))for(let Y=0;Y<D.__webglFramebuffer.length;Y++)i.deleteFramebuffer(D.__webglFramebuffer[Y]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let Y=0;Y<D.__webglColorRenderbuffer.length;Y++)D.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[Y]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let z=T.textures;for(let Y=0,ee=z.length;Y<ee;Y++){let U=n.get(z[Y]);U.__webglTexture&&(i.deleteTexture(U.__webglTexture),s.memory.textures--),n.remove(z[Y])}n.remove(T)})(E)}function q(E){let T=n.get(E);i.deleteTexture(T.__webglTexture);let D=E.source;delete f.get(D)[T.__cacheKey],s.memory.textures--}let K=0;function k(E,T){let D=n.get(E);if(E.isVideoTexture&&(function(W){let z=s.render.frame;u.get(W)!==z&&(u.set(W,z),W.update())})(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&D.__version!==E.version){let W=E.image;if(W===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else{if(W.complete!==!1)return void de(D,E,T);Ue("WebGLRenderer: Texture marked for update but image is incomplete")}}else E.isExternalTexture&&(D.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+T)}function X(E,T){let D=n.get(E);E.version>0&&D.__version!==E.version?(function(W,z,Y){if(z.image.length!==6)return;let ee=ue(W,z),U=z.source;t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+Y);let re=n.get(U);if(U.version!==re.__version||ee===!0){t.activeTexture(i.TEXTURE0+Y);let _e=nt.getPrimaries(nt.workingColorSpace),xe=z.colorSpace===ha?null:nt.getPrimaries(z.colorSpace),oe=z.colorSpace===ha||_e===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,z.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,z.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let We=z.isCompressedTexture||z.image[0].isCompressedTexture,ye=z.image[0]&&z.image[0].isDataTexture,Te=[];for(let Ce=0;Ce<6;Ce++)Te[Ce]=We||ye?ye?z.image[Ce].image:z.image[Ce]:b(z.image[Ce],!0,r.maxCubemapSize),Te[Ce]=F(z,Te[Ce]);let ct=Te[0],Fe=a.convert(z.format,z.colorSpace),ve=a.convert(z.type),ke=M(z.internalFormat,Fe,ve,z.normalized,z.colorSpace),Be=z.isVideoTexture!==!0,$e=re.__version===void 0||ee===!0,rt=U.dataReady,xt,_t=L(z,ct);if(J(i.TEXTURE_CUBE_MAP,z),z.isDepthTexture){if(ke=S(z.format===Ur,z.type),$e)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ke,ct.width,ct.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ke,ct.width,ct.height,0,Fe,ve,null)}else if(We){Be&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_t,ke,ct.width,ct.height);for(let Ce=0;Ce<6;Ce++){xt=Te[Ce].mipmaps;for(let Ze=0;Ze<xt.length;Ze++){let C=xt[Ze];z.format!==mr?Fe!==null?Be?rt&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ze,0,0,C.width,C.height,Fe,C.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ze,ke,C.width,C.height,0,C.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?rt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ze,0,0,C.width,C.height,Fe,ve,C.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ze,ke,C.width,C.height,0,Fe,ve,C.data)}}}else{if(xt=z.mipmaps,Be&&$e){xt.length>0&&_t++;let Ce=te(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_t,ke,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(ye){Be?rt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,Te[Ce].width,Te[Ce].height,Fe,ve,Te[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ke,Te[Ce].width,Te[Ce].height,0,Fe,ve,Te[Ce].data);for(let Ze=0;Ze<xt.length;Ze++){let C=xt[Ze].image[Ce].image;Be?rt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ze+1,0,0,C.width,C.height,Fe,ve,C.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ze+1,ke,C.width,C.height,0,Fe,ve,C.data)}}else{Be?rt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,Fe,ve,Te[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ke,Fe,ve,Te[Ce]);for(let Ze=0;Ze<xt.length;Ze++){let C=xt[Ze];Be?rt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ze+1,0,0,Fe,ve,C.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ze+1,ke,Fe,ve,C.image[Ce])}}}v(z)&&z.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),re.__version=U.version,z.onUpdate&&z.onUpdate(z)}W.__version=z.version})(D,E,T):t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+T)}let ae={[ms]:i.REPEAT,[gs]:i.CLAMP_TO_EDGE,[Jc]:i.MIRRORED_REPEAT},ce={[pi]:i.NEAREST,[$c]:i.NEAREST_MIPMAP_NEAREST,[la]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[_s]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},Se={[Eg]:i.NEVER,[Vd]:i.ALWAYS,[Tg]:i.LESS,[Gd]:i.LEQUAL,[wg]:i.EQUAL,[Hd]:i.GEQUAL,[Ag]:i.GREATER,[Rg]:i.NOTEQUAL};function J(E,T){if(T.type!==fr||e.has("OES_texture_float_linear")!==!1||T.magFilter!==pn&&T.magFilter!==_s&&T.magFilter!==la&&T.magFilter!==fi&&T.minFilter!==pn&&T.minFilter!==_s&&T.minFilter!==la&&T.minFilter!==fi||Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ae[T.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ae[T.wrapT]),E!==i.TEXTURE_3D&&E!==i.TEXTURE_2D_ARRAY||i.texParameteri(E,i.TEXTURE_WRAP_R,ae[T.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ce[T.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ce[T.minFilter]),T.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Se[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===pi||T.minFilter!==la&&T.minFilter!==fi||T.type===fr&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ue(E,T){let D=!1;E.__webglInit===void 0&&(E.__webglInit=!0,T.addEventListener("dispose",H),N(T));let W=T.source,z=f.get(W);z===void 0&&(z={},f.set(W,z));let Y=(function(ee){let U=[];return U.push(ee.wrapS),U.push(ee.wrapT),U.push(ee.wrapR||0),U.push(ee.magFilter),U.push(ee.minFilter),U.push(ee.anisotropy),U.push(ee.internalFormat),U.push(ee.format),U.push(ee.type),U.push(ee.generateMipmaps),U.push(ee.mipmapsAutoUpdate),U.push(ee.premultiplyAlpha),U.push(ee.flipY),U.push(ee.unpackAlignment),U.push(ee.colorSpace),U.join()})(T);if(Y!==E.__cacheKey){z[Y]===void 0&&(z[Y]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,D=!0),z[Y].usedTimes++;let ee=z[E.__cacheKey];ee!==void 0&&(z[E.__cacheKey].usedTimes--,ee.usedTimes===0&&q(T)),E.__cacheKey=Y,E.__webglTexture=z[Y].texture}return D}function he(E,T,D){return Math.floor(Math.floor(E/D)/T)}function de(E,T,D){let W=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(W=i.TEXTURE_3D);let z=ue(E,T),Y=T.source;t.bindTexture(W,E.__webglTexture,i.TEXTURE0+D);let ee=n.get(Y);if(Y.version!==ee.__version||z===!0){if(t.activeTexture(i.TEXTURE0+D),!(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)){let ve=nt.getPrimaries(nt.workingColorSpace),ke=T.colorSpace===ha?null:nt.getPrimaries(T.colorSpace),Be=T.colorSpace===ha||ve===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let U=b(T.image,!1,r.maxTextureSize);U=F(T,U);let re=a.convert(T.format,T.colorSpace),_e=a.convert(T.type),xe,oe=M(T.internalFormat,re,_e,T.normalized,T.colorSpace,T.isVideoTexture);J(W,T);let We=T.mipmaps,ye=T.isVideoTexture!==!0,Te=ee.__version===void 0||z===!0,ct=Y.dataReady,Fe=L(T,U);if(T.isDepthTexture)oe=S(T.format===Ur,T.type),Te&&(ye?t.texStorage2D(i.TEXTURE_2D,1,oe,U.width,U.height):t.texImage2D(i.TEXTURE_2D,0,oe,U.width,U.height,0,re,_e,null));else if(T.isDataTexture)if(We.length>0){ye&&Te&&t.texStorage2D(i.TEXTURE_2D,Fe,oe,We[0].width,We[0].height);for(let ve=0,ke=We.length;ve<ke;ve++)xe=We[ve],ye?ct&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,xe.width,xe.height,re,_e,xe.data):t.texImage2D(i.TEXTURE_2D,ve,oe,xe.width,xe.height,0,re,_e,xe.data);T.generateMipmaps=!1}else ye?(Te&&t.texStorage2D(i.TEXTURE_2D,Fe,oe,U.width,U.height),ct&&(function(ve,ke,Be,$e){let rt=ve.updateRanges;if(rt.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,ke.width,ke.height,Be,$e,ke.data);else{rt.sort((C,G)=>C.start-G.start);let xt=0;for(let C=1;C<rt.length;C++){let G=rt[xt],Z=rt[C],me=G.start+G.count,we=he(Z.start,ke.width,4),Pe=he(G.start,ke.width,4);Z.start<=me+1&&we===Pe&&he(Z.start+Z.count-1,ke.width,4)===we?G.count=Math.max(G.count,Z.start+Z.count-G.start):(++xt,rt[xt]=Z)}rt.length=xt+1;let _t=t.getParameter(i.UNPACK_ROW_LENGTH),Ce=t.getParameter(i.UNPACK_SKIP_PIXELS),Ze=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,ke.width);for(let C=0,G=rt.length;C<G;C++){let Z=rt[C],me=Math.floor(Z.start/4),we=Math.ceil(Z.count/4),Pe=me%ke.width,B=Math.floor(me/ke.width),tt=we;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,Pe,B,tt,1,Be,$e,ke.data)}ve.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,_t),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ze)}})(T,U,re,_e)):t.texImage2D(i.TEXTURE_2D,0,oe,U.width,U.height,0,re,_e,U.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ye&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,oe,We[0].width,We[0].height,U.depth);for(let ve=0,ke=We.length;ve<ke;ve++)if(xe=We[ve],T.format!==mr)if(re!==null)if(ye){if(ct)if(T.layerUpdates.size>0){let Be=Qd(xe.width,xe.height,T.format,T.type);for(let $e of T.layerUpdates){let rt=xe.data.subarray($e*Be/xe.data.BYTES_PER_ELEMENT,($e+1)*Be/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,$e,xe.width,xe.height,1,re,rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,xe.width,xe.height,U.depth,re,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,oe,xe.width,xe.height,U.depth,0,xe.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?ct&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,xe.width,xe.height,U.depth,re,_e,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,oe,xe.width,xe.height,U.depth,0,re,_e,xe.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ye&&Te&&t.texStorage2D(i.TEXTURE_2D,Fe,oe,We[0].width,We[0].height);for(let ve=0,ke=We.length;ve<ke;ve++)xe=We[ve],T.format!==mr?re!==null?ye?ct&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,xe.width,xe.height,re,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,oe,xe.width,xe.height,0,xe.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?ct&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,xe.width,xe.height,re,_e,xe.data):t.texImage2D(i.TEXTURE_2D,ve,oe,xe.width,xe.height,0,re,_e,xe.data)}else if(T.isDataArrayTexture)if(ye){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,oe,U.width,U.height,U.depth),ct)if(T.layerUpdates.size>0){let ve=Qd(U.width,U.height,T.format,T.type);for(let ke of T.layerUpdates){let Be=U.data.subarray(ke*ve/U.data.BYTES_PER_ELEMENT,(ke+1)*ve/U.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ke,U.width,U.height,1,re,_e,Be)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,re,_e,U.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,oe,U.width,U.height,U.depth,0,re,_e,U.data);else if(T.isData3DTexture)ye?(Te&&t.texStorage3D(i.TEXTURE_3D,Fe,oe,U.width,U.height,U.depth),ct&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,re,_e,U.data)):t.texImage3D(i.TEXTURE_3D,0,oe,U.width,U.height,U.depth,0,re,_e,U.data);else if(T.isFramebufferTexture){if(Te)if(ye)t.texStorage2D(i.TEXTURE_2D,Fe,oe,U.width,U.height);else{let ve=U.width,ke=U.height;for(let Be=0;Be<Fe;Be++)t.texImage2D(i.TEXTURE_2D,Be,oe,ve,ke,0,re,_e,null),ve>>=1,ke>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let ve=i.canvas;if(ve.hasAttribute("layoutsubtree")||ve.setAttribute("layoutsubtree","true"),U.parentNode!==ve)return ve.appendChild(U),h.add(T),ve.onpaint=ke=>{let Be=ke.changedElements;for(let $e of h)Be.includes($e.image)&&($e.needsUpdate=!0)},void ve.requestPaint();if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,U);else{let Be=i.RGBA,$e=i.RGBA,rt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Be,$e,rt,U)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(We.length>0){if(ye&&Te){let ve=te(We[0]);t.texStorage2D(i.TEXTURE_2D,Fe,oe,ve.width,ve.height)}for(let ve=0,ke=We.length;ve<ke;ve++)xe=We[ve],ye?ct&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,re,_e,xe):t.texImage2D(i.TEXTURE_2D,ve,oe,re,_e,xe);T.generateMipmaps=!1}else if(ye){if(Te){let ve=te(U);t.texStorage2D(i.TEXTURE_2D,Fe,oe,ve.width,ve.height)}ct&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,_e,U)}else t.texImage2D(i.TEXTURE_2D,0,oe,re,_e,U);v(T)&&T.mipmapsAutoUpdate===!0&&x(W),ee.__version=Y.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function ge(E,T,D,W,z,Y){let ee=a.convert(D.format,D.colorSpace),U=a.convert(D.type),re=M(D.internalFormat,ee,U,D.normalized,D.colorSpace),_e=n.get(T),xe=n.get(D);if(xe.__renderTarget=T,!_e.__hasExternalTextures){let oe=Math.max(1,T.width>>Y),We=Math.max(1,T.height>>Y);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?t.texImage3D(z,Y,re,oe,We,T.depth,0,ee,U,null):t.texImage2D(z,Y,re,oe,We,0,ee,U,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),pe(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,z,xe.__webglTexture,0,se(T)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,z,xe.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(E,T,D){if(i.bindRenderbuffer(i.RENDERBUFFER,E),T.depthBuffer){let W=T.depthTexture,z=W&&W.isDepthTexture?W.type:null,Y=S(T.stencilBuffer,z),ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(T),Y,T.width,T.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(T),Y,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Y,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,E)}else{let W=T.textures;for(let z=0;z<W.length;z++){let Y=W[z],ee=a.convert(Y.format,Y.colorSpace),U=a.convert(Y.type),re=M(Y.internalFormat,ee,U,Y.normalized,Y.colorSpace);pe(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(T),re,T.width,T.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(T),re,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,re,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(E,T,D){let W=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!T.depthTexture||!T.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=n.get(T.depthTexture);z.__renderTarget=T;let Y=W?T.depthTexture.image[0]:T.depthTexture.image;z.__webglTexture&&Y.width===T.width&&Y.height===T.height||(Y.width=T.width,Y.height=T.height,T.depthTexture.needsUpdate=!0),W?X(T.depthTexture,0):k(T.depthTexture,0);let ee=z.__webglTexture,U=se(T),re=W?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,_e=T.depthTexture.format===Ur?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===bs)pe(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,re,ee,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,_e,re,ee,0);else{if(T.depthTexture.format!==Ur)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");pe(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,re,ee,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,_e,re,ee,0)}}function Le(E){let T=n.get(E),D=E.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==E.depthTexture){let W=E.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),W){let z=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,W.removeEventListener("dispose",z)};W.addEventListener("dispose",z),T.__depthDisposeCallback=z}T.__boundDepthTexture=W}if(E.depthTexture&&!T.__autoAllocateDepthBuffer)if(D)for(let W=0;W<6;W++)be(T.__webglFramebuffer[W],E,W);else E.texture.mipmaps.length>0?be(T.__webglFramebuffer[0],E,0):be(T.__webglFramebuffer,E,0);else if(D){T.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[W]),T.__webglDepthbuffer[W]===void 0)T.__webglDepthbuffer[W]=i.createRenderbuffer(),fe(T.__webglDepthbuffer[W],E,!1);else{let z=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,Y)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),fe(T.__webglDepthbuffer,E,!1);else{let W=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,z)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let Oe=[];function se(E){return Math.min(r.maxSamples,E.samples)}function pe(E){let T=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function F(E,T){let D=E.colorSpace,W=E.format,z=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||D!==Nn&&D!==ha&&(nt.getTransfer(D)===St?W===mr&&z===mi||Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",D)),T}function te(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=function(){let E=K;return E>=r.maxTextures&&Ue("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),K+=1,E},this.resetTextureUnits=function(){K=0},this.getTextureUnits=function(){return K},this.setTextureUnits=function(E){K=E},this.setTexture2D=k,this.setTexture2DArray=function(E,T){let D=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&D.__version!==E.version?de(D,E,T):(E.isExternalTexture&&(D.__webglTexture=E.sourceTexture?E.sourceTexture:null),t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+T))},this.setTexture3D=function(E,T){let D=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&D.__version!==E.version?de(D,E,T):t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+T)},this.setTextureCube=X,this.rebindTextures=function(E,T,D){let W=n.get(E);T!==void 0&&ge(W.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&Le(E)},this.setupRenderTarget=function(E){let T=E.texture,D=n.get(E),W=n.get(T);E.addEventListener("dispose",O),N(E);let z=E.textures,Y=E.isWebGLCubeRenderTarget===!0,ee=z.length>1;if(ee||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=T.version,s.memory.textures++),Y){D.__webglFramebuffer=[];for(let U=0;U<6;U++)if(T.mipmaps.length>0){D.__webglFramebuffer[U]=[];for(let re=0;re<T.mipmaps.length;re++)D.__webglFramebuffer[U][re]=i.createFramebuffer()}else D.__webglFramebuffer[U]=i.createFramebuffer()}else{if(T.mipmaps.length>0){D.__webglFramebuffer=[];for(let U=0;U<T.mipmaps.length;U++)D.__webglFramebuffer[U]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(ee)for(let U=0,re=z.length;U<re;U++){let _e=n.get(z[U]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),s.memory.textures++)}if(E.samples>0&&pe(E)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let U=0;U<z.length;U++){let re=z[U];D.__webglColorRenderbuffer[U]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[U]);let _e=a.convert(re.format,re.colorSpace),xe=a.convert(re.type),oe=M(re.internalFormat,_e,xe,re.normalized,re.colorSpace,E.isXRRenderTarget===!0),We=se(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,We,oe,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.RENDERBUFFER,D.__webglColorRenderbuffer[U])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(D.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),J(i.TEXTURE_CUBE_MAP,T);for(let U=0;U<6;U++)if(T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)ge(D.__webglFramebuffer[U][re],E,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,re);else ge(D.__webglFramebuffer[U],E,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);v(T)?x(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ee){for(let U=0,re=z.length;U<re;U++){let _e=z[U],xe=n.get(_e),oe=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(oe=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,xe.__webglTexture),J(oe,_e),ge(D.__webglFramebuffer,E,_e,i.COLOR_ATTACHMENT0+U,oe,0),v(_e)&&x(oe)}t.unbindTexture()}else{let U=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(U=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,W.__webglTexture),J(U,T),T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)ge(D.__webglFramebuffer[re],E,T,i.COLOR_ATTACHMENT0,U,re);else ge(D.__webglFramebuffer,E,T,i.COLOR_ATTACHMENT0,U,0);v(T)?x(U):T.mipmaps.length>0&&i.texParameteri(U,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Le(E)},this.updateRenderTargetMipmap=function(E){let T=E.textures;for(let D=0,W=T.length;D<W;D++){let z=T[D];if(v(z)&&z.mipmapsAutoUpdate===!0){let Y=y(E),ee=n.get(z).__webglTexture;t.bindTexture(Y,ee),x(Y),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(pe(E)===!1){let T=E.textures,D=E.width,W=E.height,z=i.COLOR_BUFFER_BIT,Y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=n.get(E),U=T.length>1;if(U)for(let re=0;re<T.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ee.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let re=0;re<T.length;re++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),U){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ee.__webglColorRenderbuffer[re]);let _e=n.get(T[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,D,W,0,0,D,W,z,i.NEAREST),o===!0&&(Oe.length=0,Oe.push(i.COLOR_ATTACHMENT0+re),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Oe.push(Y),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),U)for(let re=0;re<T.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,ee.__webglColorRenderbuffer[re]);let _e=n.get(T[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&o){let T=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=pe,this.dispose=function(){for(let E of d){let T=E.deref();T!==void 0&&(T.isRenderTarget===!0?V(T):I(T))}d.clear(),h.clear()}}function kS(i,e){return{convert:function(t,n=ha){let r,a=nt.getTransfer(n);if(t===mi)return i.UNSIGNED_BYTE;if(t===nd)return i.UNSIGNED_SHORT_4_4_4_4;if(t===id)return i.UNSIGNED_SHORT_5_5_5_1;if(t===bg)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===vg)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===gg)return i.BYTE;if(t===_g)return i.SHORT;if(t===Vo)return i.UNSIGNED_SHORT;if(t===td)return i.INT;if(t===Fr)return i.UNSIGNED_INT;if(t===fr)return i.FLOAT;if(t===Bi)return i.HALF_FLOAT;if(t===xg)return i.ALPHA;if(t===yg)return i.RGB;if(t===mr)return i.RGBA;if(t===bs)return i.DEPTH_COMPONENT;if(t===Ur)return i.DEPTH_STENCIL;if(t===Mg)return i.RED;if(t===rd)return i.RED_INTEGER;if(t===ua)return i.RG;if(t===ad)return i.RG_INTEGER;if(t===sd)return i.RGBA_INTEGER;if(t===Zc||t===Qc||t===eu||t===tu)if(a===St){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Zc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Qc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===eu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===tu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Zc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Qc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===eu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===tu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===od||t===ld||t===cd||t===ud){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===od)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===ld)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===cd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===ud)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===hd||t===dd||t===pd||t===fd||t===md||t===nu||t===gd){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===hd||t===dd)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===pd)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(t===fd)return r.COMPRESSED_R11_EAC;if(t===md)return r.COMPRESSED_SIGNED_R11_EAC;if(t===nu)return r.COMPRESSED_RG11_EAC;if(t===gd)return r.COMPRESSED_SIGNED_RG11_EAC}if(t===_d||t===bd||t===vd||t===xd||t===yd||t===Md||t===Sd||t===Ed||t===Td||t===wd||t===Ad||t===Rd||t===Cd||t===Pd){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===_d)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===bd)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===vd)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===xd)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===yd)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Md)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Sd)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Ed)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Td)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===wd)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Ad)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Rd)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Cd)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Pd)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Ld||t===Id||t===Dd){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Ld)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Id)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Dd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Nd||t===Od||t===iu||t===Fd){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Nd)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Od)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===iu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Fd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===ca?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var zS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GS=`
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

}`,pp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Mo(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Sn({vertexShader:zS,fragmentShader:GS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new as(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fp=class extends ui{constructor(e,t){super();let n=this,r=null,a=1,s=null,l="local-floor",o=1,c=null,u=null,h=null,p=null,f=null,d=null,_=typeof XRWebGLBinding<"u",g=new pp,m={},b=t.getContextAttributes(),v=null,x=null,y=[],M=[],S=new ie,L=null,N=null,R=new Bt;R.viewport=new bt;let H=new Bt;H.viewport=new bt;let O=[R,H],I=new Wc,V=null,q=null;function K(J){let ue=M.indexOf(J.inputSource);if(ue===-1)return;let he=y[ue];he!==void 0&&(he.update(J.inputSource,J.frame,c||s),he.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",X);for(let J=0;J<y.length;J++){let ue=M[J];ue!==null&&(M[J]=null,y[J].disconnect(ue))}V=null,q=null,g.reset();for(let J in m)delete m[J];if(e.setRenderTarget(v),f=null,p=null,h=null,r=null,x=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(S.width,S.height,!1),N!==null){let J=N.camera;J.fov=N.fov,J.zoom=N.zoom,J.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}function X(J){for(let ue=0;ue<J.removed.length;ue++){let he=J.removed[ue],de=M.indexOf(he);de>=0&&(M[de]=null,y[de].disconnect(he))}for(let ue=0;ue<J.added.length;ue++){let he=J.added[ue],de=M.indexOf(he);if(de===-1){for(let fe=0;fe<y.length;fe++){if(fe>=M.length){M.push(he),de=fe;break}if(M[fe]===null){M[fe]=he,de=fe;break}}if(de===-1)break}let ge=y[de];ge&&ge.connect(he)}}function ae(J,ue){ue===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ue.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ue=y[J];return ue===void 0&&(ue=new Ya,y[J]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(J){let ue=y[J];return ue===void 0&&(ue=new Ya,y[J]=ue),ue.getGripSpace()},this.getHand=function(J){let ue=y[J];return ue===void 0&&(ue=new Ya,y[J]=ue),ue.getHandSpace()},this.setFramebufferScaleFactor=function(J){a=J,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){l=J,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",k),r.addEventListener("inputsourceschange",X),b.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,he=null,de=null;b.depth&&(de=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=b.stencil?Ur:bs,he=b.stencil?ca:Fr);let ge={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:a};h=this.getBinding(),p=h.createProjectionLayer(ge),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new Hn(p.textureWidth,p.textureHeight,{format:mr,type:mi,depthTexture:new ur(p.textureWidth,p.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ue={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Hn(f.framebufferWidth,f.framebufferHeight,{format:mr,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),c=null,s=await r.requestReferenceSpace(l),Se.setContext(r),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(J){if(r===null)return;let ue=J.near,he=J.far;g.texture!==null&&(g.depthNear>0&&(ue=g.depthNear),g.depthFar>0&&(he=g.depthFar)),I.near=H.near=R.near=ue,I.far=H.far=R.far=he,V===I.near&&q===I.far||(r.updateRenderState({depthNear:I.near,depthFar:I.far}),V=I.near,q=I.far),I.layers.mask=6|J.layers.mask,R.layers.mask=-5&I.layers.mask,H.layers.mask=-3&I.layers.mask;let de=J.parent,ge=I.cameras;ae(I,de);for(let fe=0;fe<ge.length;fe++)ae(ge[fe],de);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&J.isPerspectiveCamera&&(N={camera:J,fov:J.fov,zoom:J.zoom}),(function(fe,be,Le){Le===null?fe.matrix.copy(be.matrixWorld):(fe.matrix.copy(Le.matrixWorld),fe.matrix.invert(),fe.matrix.multiply(be.matrixWorld)),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.updateMatrixWorld(!0),fe.projectionMatrix.copy(be.projectionMatrix),fe.projectionMatrixInverse.copy(be.projectionMatrixInverse),fe.isPerspectiveCamera&&(fe.fov=2*ea*Math.atan(1/fe.projectionMatrix.elements[5]),fe.zoom=1)})(J,I,de)},this.getCamera=function(){return I},this.getFoveation=function(){if(p!==null||f!==null)return o},this.setFoveation=function(J){o=J,p!==null&&(p.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(J){return m[J]};let ce=null,Se=new l0;Se.setAnimationLoop(function(J,ue){if(u=ue.getViewerPose(c||s),d=ue,u!==null){let he=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let de=!1;he.length!==I.cameras.length&&(I.cameras.length=0,de=!0);for(let fe=0;fe<he.length;fe++){let be=he[fe],Le=null;if(f!==null)Le=f.getViewport(be);else{let se=h.getViewSubImage(p,be);Le=se.viewport,fe===0&&(e.setRenderTargetTextures(x,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(x))}let Oe=O[fe];Oe===void 0&&(Oe=new Bt,Oe.layers.enable(fe),Oe.viewport=new bt,O[fe]=Oe),Oe.matrix.fromArray(be.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(be.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Le.x,Le.y,Le.width,Le.height),fe===0&&(I.matrix.copy(Oe.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),de===!0&&I.cameras.push(Oe)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let fe=h.getDepthInformation(he[0]);fe&&fe.isValid&&fe.texture&&g.init(fe,r.renderState)}if(ge&&ge.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let fe=0;fe<he.length;fe++){let be=he[fe].camera;if(be){let Le=m[be];Le||(Le=new Mo,m[be]=Le);let Oe=h.getCameraImage(be);Le.sourceTexture=Oe}}}}for(let he=0;he<y.length;he++){let de=M[he],ge=y[he];de!==null&&ge!==void 0&&ge.update(de,ue,c||s)}ce&&ce(J,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),d=null}),this.setAnimationLoop=function(J){ce=J},this.dispose=function(){}}},HS=new Ge,g0=new Xe;function VS(i,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function n(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===an&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===an&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),l=s.envMap,o=s.envMapRotation;l&&(r.envMap.value=l,r.envMapRotation.value.setFromMatrix4(HS.makeRotationFromEuler(o)).transpose(),l.isCubeTexture&&l.isRenderTargetTexture===!1&&r.envMapRotation.value.premultiply(g0),r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,$d(i)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,l,o){a.isNodeMaterial?a.uniformsNeedUpdate=!1:a.isMeshBasicMaterial?n(r,a):a.isMeshLambertMaterial?(n(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshToonMaterial?(n(r,a),(function(c,u){u.gradientMap&&(c.gradientMap.value=u.gradientMap)})(r,a)):a.isMeshPhongMaterial?(n(r,a),(function(c,u){c.specular.value.copy(u.specular),c.shininess.value=Math.max(u.shininess,1e-4)})(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshStandardMaterial?(n(r,a),(function(c,u){c.metalness.value=u.metalness,u.metalnessMap&&(c.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,c.metalnessMapTransform)),c.roughness.value=u.roughness,u.roughnessMap&&(c.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,c.roughnessMapTransform)),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,u,h){c.ior.value=u.ior,u.diffuseRoughness>0&&(c.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),u.sheen>0&&(c.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),c.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(c.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,c.sheenColorMapTransform)),u.sheenRoughnessMap&&(c.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,c.sheenRoughnessMapTransform))),u.clearcoat>0&&(c.clearcoat.value=u.clearcoat,c.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(c.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,c.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(c.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===an&&c.clearcoatNormalScale.value.negate())),u.dispersion>0&&(c.dispersion.value=u.dispersion),u.retroreflectivity>0&&(c.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(c.iridescence.value=u.iridescence,c.iridescenceIOR.value=u.iridescenceIOR,c.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(c.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,c.iridescenceMapTransform)),u.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),u.transmission>0&&(c.transmission.value=u.transmission,c.transmissionSamplerMap.value=h.texture,c.transmissionSamplerSize.value.set(h.width,h.height),u.transmissionMap&&(c.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,c.transmissionMapTransform)),c.thickness.value=u.thickness,u.thicknessMap&&(c.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=u.attenuationDistance,c.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(c.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(c.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=u.specularIntensity,c.specularColor.value.copy(u.specularColor),u.specularColorMap&&(c.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,c.specularColorMapTransform)),u.specularIntensityMap&&(c.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,o)):a.isMeshMatcapMaterial?(n(r,a),(function(c,u){u.matcap&&(c.matcap.value=u.matcap)})(r,a)):a.isMeshDepthMaterial?n(r,a):a.isMeshDistanceMaterial?(n(r,a),(function(c,u){let h=e.get(u).light;c.referencePosition.value.setFromMatrixPosition(h.matrixWorld),c.nearDistance.value=h.shadow.camera.near,c.farDistance.value=h.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?n(r,a):a.isLineBasicMaterial?((function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,u){c.dashSize.value=u.dashSize,c.totalSize.value=u.dashSize+u.gapSize,c.scale.value=u.scale})(r,a)):a.isPointsMaterial?(function(c,u,h,p){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.size.value=u.size*h,c.scale.value=.5*p,u.map&&(c.map.value=u.map,t(u.map,c.uvTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a,s,l):a.isSpriteMaterial?(function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.rotation.value=u.rotation,u.map&&(c.map.value=u.map,t(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,t(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function jS(i,e,t,n){let r={},a={};function s(h,p,f,d){if((function(_,g,m,b){let v=_.value,x=g+"_"+m;if(Array.isArray(v)){b[x]===void 0&&(b[x]=[]);let y=b[x],M=!1;for(let S=0;S<v.length;S++)o(v[S],y,S)===!0&&(M=!0);return M}return o(v,b,x)})(h,p,f,d)===!0){let _=h.__offset,g=h.value;if(Array.isArray(g)){let m=0;for(let b=0;b<g.length;b++){let v=g[b],x=c(v,!0);l(v,h.__data,m),m+=x.storage/Float32Array.BYTES_PER_ELEMENT}}else l(g,h.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,h.__data)}}function l(h,p,f){typeof h=="number"||typeof h=="boolean"?p[f]=h:h.isMatrix3?(p[f]=h.elements[0],p[f+1]=h.elements[1],p[f+2]=h.elements[2],p[f+3]=0,p[f+4]=h.elements[3],p[f+5]=h.elements[4],p[f+6]=h.elements[5],p[f+7]=0,p[f+8]=h.elements[6],p[f+9]=h.elements[7],p[f+10]=h.elements[8],p[f+11]=0):ArrayBuffer.isView(h)?p.set(h.subarray(0,p.length-f),f):h.toArray(p,f)}function o(h,p,f){if(p[f]===void 0)return typeof h=="number"||typeof h=="boolean"?p[f]=h:ArrayBuffer.isView(h)?p[f]=h.slice():p[f]=h.clone(),!0;{let d=p[f];if(typeof h=="number"||typeof h=="boolean"){if(d!==h)return p[f]=h,!0}else{if(ArrayBuffer.isView(h))return!0;if(d.equals(h)===!1)return d.copy(h),!0}}return!1}function c(h,p){let f={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(f.boundary=4,f.storage=4):h.isVector2?(f.boundary=8,f.storage=8):h.isVector3||h.isColor?(f.boundary=16,f.storage=12):h.isVector4?(f.boundary=16,f.storage=16):h.isMatrix3?(f.boundary=16,f.storage=48):h.isMatrix4?(f.boundary=16,f.storage=64):h.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(h)?(f.boundary=16,f.storage=h.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",h),p===!0&&(f.boundary=16,f.storage=16*Math.ceil(f.storage/16)),f}function u(h){let p=h.target;p.removeEventListener("dispose",u),i.deleteBuffer(r[p.id]),delete r[p.id],delete a[p.id]}return{bind:function(h,p){let f=p.program;n.uniformBlockBinding(h,f,r[h.id])},update:function(h,p){let f=r[h.id];f===void 0&&((function(g){let m=g.uniforms,b=0,v=16;for(let y=0,M=m.length;y<M;y++){let S=Array.isArray(m[y])?m[y]:[m[y]];for(let L=0,N=S.length;L<N;L++){let R=S[L],H=Array.isArray(R.value)?R.value:[R.value],O=Array.isArray(m[y])||Array.isArray(R.value),I=b;for(let q=0,K=H.length;q<K;q++){let k=c(H[q],O),X=b%v,ae=X%k.boundary,ce=X+ae;b+=ae,ce!==0&&v-ce<k.storage&&(b+=v-ce),q===0&&(I=b),b+=k.storage}let V=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new V((b-I)/Float32Array.BYTES_PER_ELEMENT),R.__offset=I}}let x=b%v;x>0&&(b+=v-x),g.__size=b,g.__cache={}})(h),f=(function(g){let m=i.createBuffer(),b=g.__size,v=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,b,v),i.bindBuffer(i.UNIFORM_BUFFER,null),m})(h),r[h.id]=f,h.addEventListener("dispose",u));let d=p.program;n.updateUBOMapping(h,d);let _=e.render.frame;a[h.id]!==_&&((function(g){let m=r[g.id],b=g.uniforms,v=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let x=0,y=b.length;x<y;x++){let M=b[x];if(Array.isArray(M))for(let S=0,L=M.length;S<L;S++)s(M[S],x,S,v);else s(M,x,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)})(h),a[h.id]=_)},dispose:function(){for(let h in r)i.deleteBuffer(r[h]);r={},a={}}}}g0.set(-1,0,0,0,1,0,0,0,1);var WS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function qS(){return ki===null&&(ki=new $a(WS,16,16,ua,Bi),ki.name="DFG_LUT",ki.minFilter=pn,ki.magFilter=pn,ki.wrapS=gs,ki.wrapT=gs,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var cu=class{constructor(e={}){let{canvas:t=Cg(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1,outputBufferType:f=mi}=e,d;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=s;let _=f,g=new Set([sd,ad,rd]),m=new Set([mi,Fr,Vo,ca,nd,id]),b=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},y=null,M=null,S=[],L=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,H=!1,O=null,I=null,V=null,q=null;this._outputColorSpace=Dn;let K=0,k=0,X=null,ae=-1,ce=null,Se=new bt,J=new bt,ue=null,he=new Ne(0),de=0,ge=t.width,fe=t.height,be=1,Le=null,Oe=null,se=new bt(0,0,ge,fe),pe=new bt(0,0,ge,fe),F=!1,te=new lr,E=new _o,T=!1,D=!1,W=new Ge,z=new w,Y=new bt,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},U=!1;function re(){return X===null?be:1}let _e,xe,oe,We,ye,Te,ct,Fe,ve,ke,Be,$e,rt,xt,_t,Ce,Ze,C,G,Z,me,we,Pe,B=n;function tt(A,j){return t.getContext(A,j)}try{let A={alpha:!0,depth:r,stencil:a,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ut,!1),t.addEventListener("webglcontextrestored",Gt,!1),t.addEventListener("webglcontextcreationerror",dt,!1),B===null){let j="webgl2";if(B=tt(j,A),B===null)throw tt(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}gt()}catch(A){throw t.removeEventListener("webglcontextlost",Ut,!1),t.removeEventListener("webglcontextrestored",Gt,!1),t.removeEventListener("webglcontextcreationerror",dt,!1),je("WebGLRenderer: "+A.message),A}function gt(){_e=new rM(B),_e.init(),me=new kS(B,_e),xe=new J1(B,_e,e,me),oe=new US(B,_e),xe.reversedDepthBuffer&&p&&oe.buffers.depth.setReversed(!0),I=B.createFramebuffer(),V=B.createFramebuffer(),q=B.createFramebuffer(),We=new oM(B),ye=new SS,Te=new BS(B,_e,oe,ye,xe,me,We),ct=new iM(R),Fe=new dx(B),we=new K1(B,Fe),ve=new aM(B,Fe,We,we),ke=new cM(B,ve,Fe,we,We),C=new lM(B,xe,Te),_t=new $1(ye),Be=new MS(R,ct,_e,xe,we,_t),$e=new VS(R,ye),rt=new TS,xt=new LS(_e),Ze=new X1(R,ct,oe,ke,d,o),Ce=new FS(R,ke,xe),Pe=new jS(B,We,xe,oe),G=new Y1(B,_e,We),Z=new sM(B,_e,We),We.programs=Be.programs,R.capabilities=xe,R.extensions=_e,R.properties=ye,R.renderLists=rt,R.shadowMap=Ce,R.state=oe,R.info=We}_!==mi&&(N=new hM(_,t.width,t.height,l,r,a));let Ye=new fp(R,B);function Ut(A){A.preventDefault(),lo("WebGLRenderer: Context Lost."),H=!0}function Gt(){lo("WebGLRenderer: Context Restored."),H=!1;let A=We.autoReset,j=Ce.enabled,Q=Ce.autoUpdate,le=Ce.needsUpdate,ne=Ce.type;gt(),We.autoReset=A,Ce.enabled=j,Ce.autoUpdate=Q,Ce.needsUpdate=le,Ce.type=ne}function dt(A){je("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Zt(A){let j=A.target;j.removeEventListener("dispose",Zt),(function(Q){(function(le){let ne=ye.get(le).programs;ne!==void 0&&(ne.forEach(function(Me){Be.releaseProgram(Me)}),le.isShaderMaterial&&Be.releaseShaderCache(le))})(Q),ye.remove(Q)})(j)}function Vt(A,j,Q,le){O!==null&&A.isNodeMaterial&&O.setObject(le,A),T===!0&&_t.setState(A,Q,!1),A.transparent===!0&&A.side===sn&&A.forceSinglePass===!1?(A.side=an,A.needsUpdate=!0,Xr(A,j,le),A.side=Or,A.needsUpdate=!0,Xr(A,j,le),A.side=sn):Xr(A,j,le)}this.xr=Ye,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=_e.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=_e.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(A){A!==void 0&&(be=A,this.setSize(ge,fe,!1))},this.getSize=function(A){return A.set(ge,fe)},this.setSize=function(A,j,Q=!0){Ye.isPresenting?Ue("WebGLRenderer: Can't change size while VR device is presenting."):(ge=A,fe=j,t.width=Math.floor(A*be),t.height=Math.floor(j*be),Q===!0&&(t.style.width=A+"px",t.style.height=j+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,A,j))},this.getDrawingBufferSize=function(A){return A.set(ge*be,fe*be).floor()},this.setDrawingBufferSize=function(A,j,Q){ge=A,fe=j,be=Q,t.width=Math.floor(A*Q),t.height=Math.floor(j*Q),this.setViewport(0,0,A,j)},this.setEffects=function(A){if(_!==mi){if(A){for(let j=0;j<A.length;j++)if(A[j].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(A||[])}else je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(A){return A.copy(Se)},this.getViewport=function(A){return A.copy(se)},this.setViewport=function(A,j,Q,le){A.isVector4?se.set(A.x,A.y,A.z,A.w):se.set(A,j,Q,le),oe.viewport(Se.copy(se).multiplyScalar(re()).round())},this.getScissor=function(A){return A.copy(pe)},this.setScissor=function(A,j,Q,le){A.isVector4?pe.set(A.x,A.y,A.z,A.w):pe.set(A,j,Q,le),oe.scissor(J.copy(pe).multiplyScalar(re()).round())},this.getScissorTest=function(){return F},this.setScissorTest=function(A){oe.setScissorTest(F=A)},this.setOpaqueSort=function(A){Le=A},this.setTransparentSort=function(A){Oe=A},this.getClearColor=function(A){return A.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(A=!0,j=!0,Q=!0){let le=0;if(A){let ne=!1;if(X!==null){let Me=X.texture.format;ne=g.has(Me)}if(ne){let Me=X.texture.type,Ae=m.has(Me),Re=Ze.getClearColor(),Ie=Ze.getClearAlpha(),He=Re.r,lt=Re.g,ft=Re.b;Ae?(b[0]=He,b[1]=lt,b[2]=ft,b[3]=Ie,B.clearBufferuiv(B.COLOR,0,b)):(v[0]=He,v[1]=lt,v[2]=ft,v[3]=Ie,B.clearBufferiv(B.COLOR,0,v))}else le|=B.COLOR_BUFFER_BIT}j&&(le|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(le|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),le!==0&&B.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ut,!1),t.removeEventListener("webglcontextrestored",Gt,!1),t.removeEventListener("webglcontextcreationerror",dt,!1),Ze.dispose(),rt.dispose(),xt.dispose(),Te.dispose(),ye.dispose(),ct.dispose(),ke.dispose(),ve.dispose(),we.dispose(),Pe.dispose(),Be.dispose(),Ye.dispose(),Ye.removeEventListener("sessionstart",qr),Ye.removeEventListener("sessionend",Si),un.stop()},this.renderBufferDirect=function(A,j,Q,le,ne,Me){j===null&&(j=ee);let Ae=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Re=(function(st,At,nn,qe,Ke){At.isScene!==!0&&(At=ee),Te.resetTextureUnits();let ri=At.fog,Wu=qe.isMeshStandardMaterial||qe.isMeshLambertMaterial||qe.isMeshPhongMaterial?At.environment:null,Gs=X===null?R.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:nt.workingColorSpace,Hs=qe.isMeshStandardMaterial||qe.isMeshLambertMaterial&&!qe.envMap||qe.isMeshPhongMaterial&&!qe.envMap,Ti=ct.get(qe.envMap||Wu,Hs),Ta=qe.vertexColors===!0&&!!nn.attributes.color&&nn.attributes.color.itemSize===4,Yi=!!nn.attributes.tangent&&(!!qe.normalMap||qe.anisotropy>0),qu=!!nn.morphAttributes.position,wa=!!nn.morphAttributes.normal,Lb=!!nn.morphAttributes.color,Xu=Ui;qe.toneMapped&&(X!==null&&X.isXRRenderTarget!==!0||(Xu=R.toneMapping));let Vf=nn.morphAttributes.position||nn.morphAttributes.normal||nn.morphAttributes.color,Ib=Vf!==void 0?Vf.length:0,Qe=ye.get(qe),Ji=M.state.lights;if(T===!0&&(D===!0||st!==ce)){let Tt=st===ce&&qe.id===ae;_t.setState(qe,st,Tt)}let ai=!1,Ku=!1;qe.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==Ji.state.version||Ke.isBatchedMesh&&Qe.batching===!1?ai=!0:Ke.isBatchedMesh||Qe.batching!==!0?Ke.isBatchedMesh&&Qe.batchingColor===!0&&Ke._colorsTexture===null||Ke.isBatchedMesh&&Qe.batchingColor===!1&&Ke._colorsTexture!==null||Ke.isInstancedMesh&&Qe.instancing===!1?ai=!0:Ke.isInstancedMesh||Qe.instancing!==!0?Ke.isSkinnedMesh&&Qe.skinning===!1?ai=!0:Ke.isSkinnedMesh||Qe.skinning!==!0?Ke.isInstancedMesh&&Qe.instancingColor===!0&&Ke.instanceColor===null||Ke.isInstancedMesh&&Qe.instancingColor===!1&&Ke.instanceColor!==null||Ke.isInstancedMesh&&Qe.instancingMorph===!0&&Ke.morphTexture===null||Ke.isInstancedMesh&&Qe.instancingMorph===!1&&Ke.morphTexture!==null||Qe.envMap!==Ti||qe.fog===!0&&Qe.fog!==ri?ai=!0:Qe.numClippingPlanes===void 0||Qe.numClippingPlanes===_t.numPlanes&&Qe.numIntersection===_t.numIntersection?Qe.vertexAlphas!==Ta||Qe.vertexTangents!==Yi||Qe.morphTargets!==qu||Qe.morphNormals!==wa||Qe.morphColors!==Lb||Qe.morphTargetsCount!==Ib||Qe.numLightProbeGrids!==zs(M.state.lightProbeGridArray)?ai=!0:Qe.outputColorSpace===Gs&&Qe.toneMapping===Xu||(Ku=!0):ai=!0:ai=!0:ai=!0:ai=!0:(ai=!0,Qe.__version=qe.version);let yr=Qe.currentProgram;ai!==!0&&Ku!==!0||(yr=Ku===!0?(function(Tt,Jn,si,js,Wf){let Kr=ye.get(Tt),qf=Kr.currentProgram.id+","+js+","+Wf,Ws=Kr.programVariants.get(qf);return Ws===void 0?(Ws=Xr(Tt,Jn,si),Kr.programVariants.set(qf,Ws)):(Kr.currentProgram=Ws,Kr.uniformsList=null,Kr.outputColorSpace=js,Kr.toneMapping=Wf),Ws})(qe,At,Ke,Gs,Xu):Xr(qe,At,Ke),O&&qe.isNodeMaterial&&O.onUpdateProgram(qe,yr,Qe));let jf=!1,Vs=!1,Yu=!1,Rt=yr.getUniforms(),Kn=Qe.uniforms;if(oe.useProgram(yr.program)&&(jf=!0,Vs=!0,Yu=!0),qe.id!==ae&&(ae=qe.id,Vs=!0),jf||ce!==st){oe.buffers.depth.getReversed()&&st.reversedDepth!==!0&&(st._reversedDepth=!0,st.updateProjectionMatrix()),Rt.setValue(B,"projectionMatrix",st.projectionMatrix),Rt.setValue(B,"viewMatrix",st.matrixWorldInverse);let Tt=Rt.map.cameraPosition;Tt!==void 0&&Tt.setValue(B,z.setFromMatrixPosition(st.matrixWorld)),xe.logarithmicDepthBuffer&&Rt.setValue(B,"logDepthBufFC",2/(Math.log(st.far+1)/Math.LN2)),(qe.isMeshPhongMaterial||qe.isMeshToonMaterial||qe.isMeshLambertMaterial||qe.isMeshBasicMaterial||qe.isMeshStandardMaterial||qe.isShaderMaterial)&&Rt.setValue(B,"isOrthographic",st.isOrthographicCamera===!0),ce!==st&&(ce=st,Vs=!0,Yu=!0)}if(Qe.needsLights&&(Ji.state.sunShadowMap.length>0&&Rt.setValue(B,"sunShadowMap",Ji.state.sunShadowMap,Te),Ji.state.directionalShadowMap.length>0&&Rt.setValue(B,"directionalShadowMap",Ji.state.directionalShadowMap,Te),Ji.state.spotShadowMap.length>0&&Rt.setValue(B,"spotShadowMap",Ji.state.spotShadowMap,Te),Ji.state.pointShadowMap.length>0&&Rt.setValue(B,"pointShadowMap",Ji.state.pointShadowMap,Te)),Ke.isSkinnedMesh){Rt.setOptional(B,Ke,"bindMatrix"),Rt.setOptional(B,Ke,"bindMatrixInverse");let Tt=Ke.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),Rt.setValue(B,"boneTexture",Tt.boneTexture,Te))}Ke.isBatchedMesh&&(Rt.setOptional(B,Ke,"batchingTexture"),Rt.setValue(B,"batchingTexture",Ke._matricesTexture,Te),Rt.setOptional(B,Ke,"batchingIdTexture"),Rt.setValue(B,"batchingIdTexture",Ke._indirectTexture,Te),Rt.setOptional(B,Ke,"batchingColorTexture"),Ke._colorsTexture!==null&&Rt.setValue(B,"batchingColorTexture",Ke._colorsTexture,Te));let Ju=nn.morphAttributes;if(Ju.position===void 0&&Ju.normal===void 0&&Ju.color===void 0||C.update(Ke,nn,yr),(Vs||Qe.receiveShadow!==Ke.receiveShadow)&&(Qe.receiveShadow=Ke.receiveShadow,Rt.setValue(B,"receiveShadow",Ke.receiveShadow)),(qe.isMeshStandardMaterial||qe.isMeshLambertMaterial||qe.isMeshPhongMaterial)&&qe.envMap===null&&At.environment!==null&&(Kn.envMapIntensity.value=At.environmentIntensity),Kn.dfgLUT!==void 0&&(Kn.dfgLUT.value=qS()),Vs){if(Rt.setValue(B,"toneMappingExposure",R.toneMappingExposure),Qe.needsLights&&(kn=Yu,(Yn=Kn).ambientLightColor.needsUpdate=kn,Yn.lightProbe.needsUpdate=kn,Yn.sunLights.needsUpdate=kn,Yn.sunLightShadows.needsUpdate=kn,Yn.directionalLights.needsUpdate=kn,Yn.directionalLightShadows.needsUpdate=kn,Yn.pointLights.needsUpdate=kn,Yn.pointLightShadows.needsUpdate=kn,Yn.spotLights.needsUpdate=kn,Yn.spotLightShadows.needsUpdate=kn,Yn.rectAreaLights.needsUpdate=kn,Yn.hemisphereLights.needsUpdate=kn),ri&&qe.fog===!0&&$e.refreshFogUniforms(Kn,ri),$e.refreshMaterialUniforms(Kn,qe,be,fe,M.state.transmissionRenderTarget[st.id]),Qe.needsLights&&Qe.numLightProbeGrids>0){let Tt=x,Jn=0;for(let si of M.state.lightProbeGridArray)si.texture!==null&&(Tt.textures[Jn]=si.texture,Tt.min[Jn]=si.boundingBox.min,Tt.max[Jn]=si.boundingBox.max,Tt.resolution[Jn]=si.resolution,Jn++);for(let si in Tt)Tt[si].length=Jn;Kn.probesSH.value=Tt.textures,Kn.probesMin.value=Tt.min,Kn.probesMax.value=Tt.max,Kn.probesResolution.value=Tt.resolution}xs.upload(B,Ll(Qe),Kn,Te)}var Yn,kn;if(qe.isShaderMaterial&&qe.uniformsNeedUpdate===!0&&(xs.upload(B,Ll(Qe),Kn,Te),qe.uniformsNeedUpdate=!1),qe.isSpriteMaterial&&Rt.setValue(B,"center",Ke.center),Rt.setValue(B,"modelViewMatrix",Ke.modelViewMatrix),Rt.setValue(B,"normalMatrix",Ke.normalMatrix),Rt.setValue(B,"modelMatrix",Ke.matrixWorld),qe.uniformsGroups!==void 0){let Tt=qe.uniformsGroups;for(let Jn=0,si=Tt.length;Jn<si;Jn++){let js=Tt[Jn];Pe.update(js,yr),Pe.bind(js,yr)}}return yr})(A,j,Q,le,ne);oe.setMaterial(le,Ae);let Ie=Q.index,He=1;if(le.wireframe===!0){if(Ie=ve.getWireframeAttribute(Q),Ie===void 0)return;He=2}let lt=Q.drawRange,ft=Q.attributes.position,De=lt.start*He,at=(lt.start+lt.count)*He;Me!==null&&(De=Math.max(De,Me.start*He),at=Math.min(at,(Me.start+Me.count)*He)),Ie!==null?(De=Math.max(De,0),at=Math.min(at,Ie.count)):ft!=null&&(De=Math.max(De,0),at=Math.min(at,ft.count));let Qt=at-De;if(Qt<0||Qt===1/0)return;let Lt;we.setup(ne,le,Re,Q,Ie);let It=G;if(Ie!==null&&(Lt=Fe.get(Ie),It=Z,It.setIndex(Lt)),ne.isMesh)le.wireframe===!0?(oe.setLineWidth(le.wireframeLinewidth*re()),It.setMode(B.LINES)):It.setMode(B.TRIANGLES);else if(ne.isLine){let st=le.linewidth;st===void 0&&(st=1),oe.setLineWidth(st*re()),ne.isLineSegments?It.setMode(B.LINES):ne.isLineLoop?It.setMode(B.LINE_LOOP):It.setMode(B.LINE_STRIP)}else ne.isPoints?It.setMode(B.POINTS):ne.isSprite&&It.setMode(B.TRIANGLES);if(ne.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))It.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let st=ne._multiDrawStarts,At=ne._multiDrawCounts,nn=ne._multiDrawCount,qe=Ie?Fe.get(Ie).bytesPerElement:1,Ke=ye.get(le).currentProgram.getUniforms();for(let ri=0;ri<nn;ri++)Ke.setValue(B,"_gl_DrawID",ri),It.render(st[ri]/qe,At[ri])}else if(ne.isInstancedMesh)It.renderInstances(De,Qt,ne.count);else if(Q.isInstancedBufferGeometry){let st=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,At=Math.min(Q.instanceCount,st);It.renderInstances(De,Qt,At)}else It.render(De,Qt)},this.compile=function(A,j,Q=null){Q===null&&(Q=A),O!==null&&O.renderStart(A,j,Q),M=xt.get(Q),M.init(j),L.push(M),Q.traverseVisible(function(ne){ne.isLight&&ne.layers.test(j.layers)&&(M.pushLight(ne),ne.castShadow&&M.pushShadow(ne))}),A!==Q&&A.traverseVisible(function(ne){ne.isLight&&ne.layers.test(j.layers)&&(M.pushLight(ne),ne.castShadow&&M.pushShadow(ne))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),D=this.localClippingEnabled,T=_t.init(this.clippingPlanes,D),T===!0&&_t.setGlobalState(this.clippingPlanes,j),O!==null&&Ce.render(M.state.shadowsArray,Q,j);let le=new Set;return A.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Me=ne.material;if(Me)if(Array.isArray(Me))for(let Ae=0;Ae<Me.length;Ae++){let Re=Me[Ae];Vt(Re,Q,j,ne),le.add(Re)}else Vt(Me,Q,j,ne),le.add(Me)}),M=L.pop(),O!==null&&O.renderEnd(),le},this.compileAsync=function(A,j,Q=null){let le=this.compile(A,j,Q);return new Promise(ne=>{function Me(){le.forEach(function(Ae){let Re=ye.get(Ae).currentProgram;(Re===void 0||Re.isReady())&&le.delete(Ae)}),le.size!==0?setTimeout(Me,10):ne(A)}_e.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let cn=null;function qr(){un.stop()}function Si(){un.start()}let un=new l0;function Ei(A,j,Q,le){if(A.visible===!1)return;if(A.layers.test(j.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(j);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Me=j.isArrayCamera?E:te;if(!A.frustumCulled||A.intersectsFrustum(Me)){le&&Y.setFromMatrixPosition(A.matrixWorld).applyMatrix4(W);let Ae=ke.update(A),Re=A.material;Re.visible&&y.push(A,Ae,Re,Q,Y.z,null,j)}}else if(A.isMesh||A.isLine||A.isPoints){let Me=j.isArrayCamera?E:te;if(!A.frustumCulled||A.intersectsFrustum(Me)){let Ae=ke.update(A),Re=A.material;if(le&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Y.copy(A.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Y.copy(Ae.boundingSphere.center)),Y.applyMatrix4(A.matrixWorld).applyMatrix4(W)),Array.isArray(Re)){let Ie=Ae.groups;for(let He=0,lt=Ie.length;He<lt;He++){let ft=Ie[He],De=Re[ft.materialIndex];De&&De.visible&&y.push(A,Ae,De,Q,Y.z,ft,j)}}else Re.visible&&y.push(A,Ae,Re,Q,Y.z,null,j)}}}let ne=A.children;for(let Me=0,Ae=ne.length;Me<Ae;Me++)Ei(ne[Me],j,Q,le)}function ni(A,j,Q,le){let{opaque:ne,transmissive:Me,transparent:Ae}=A;M.setupLightsView(Q),T===!0&&_t.setGlobalState(R.clippingPlanes,Q),le&&oe.viewport(Se.copy(le)),ne.length>0&&Bn(ne,j,Q),Me.length>0&&Bn(Me,j,Q),Ae.length>0&&Bn(Ae,j,Q),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function ii(A,j,Q,le){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[le.id]===void 0){let ft=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[le.id]=new Hn(1,1,{generateMipmaps:!0,type:ft?Bi:mi,minFilter:fi,samples:Math.max(4,xe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let ne=M.state.transmissionRenderTarget[le.id],Me=le.viewport||Se;ne.setSize(Me.z*R.transmissionResolutionScale,Me.w*R.transmissionResolutionScale);let Ae=R.getRenderTarget(),Re=R.getActiveCubeFace(),Ie=R.getActiveMipmapLevel();R.setRenderTarget(ne),R.getClearColor(he),de=R.getClearAlpha(),de<1&&R.setClearColor(16777215,.5),R.clear(),U&&Ze.render(Q);let He=R.toneMapping;R.toneMapping=Ui;let lt=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),M.setupLightsView(le),T===!0&&_t.setGlobalState(R.clippingPlanes,le),Bn(A,Q,le),Te.updateMultisampleRenderTarget(ne),Te.updateRenderTargetMipmap(ne),_e.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let De=0,at=j.length;De<at;De++){let Qt=j[De],{object:Lt,geometry:It,material:st,group:At}=Qt;if(st.side===sn&&Lt.layers.test(le.layers)){let nn=st.side;st.side=an,st.needsUpdate=!0,ks(Lt,Q,le,It,st,At),st.side=nn,st.needsUpdate=!0,ft=!0}}ft===!0&&(Te.updateMultisampleRenderTarget(ne),Te.updateRenderTargetMipmap(ne))}R.setRenderTarget(Ae,Re,Ie),R.setClearColor(he,de),lt!==void 0&&(le.viewport=lt),R.toneMapping=He}function Bn(A,j,Q){let le=j.isScene===!0?j.overrideMaterial:null;for(let ne=0,Me=A.length;ne<Me;ne++){let Ae=A[ne],{object:Re,geometry:Ie,group:He}=Ae,lt=Ae.material;lt.allowOverride===!0&&le!==null&&(lt=le),Re.layers.test(Q.layers)&&ks(Re,j,Q,Ie,lt,He)}}function ks(A,j,Q,le,ne,Me){O!==null&&ne.isNodeMaterial&&O.setObject(A,ne),A.onBeforeRender(R,j,Q,le,ne,Me),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ne.onBeforeRender(R,j,Q,le,A,Me),ne.transparent===!0&&ne.side===sn&&ne.forceSinglePass===!1?(ne.side=an,ne.needsUpdate=!0,R.renderBufferDirect(Q,j,le,ne,A,Me),ne.side=Or,ne.needsUpdate=!0,R.renderBufferDirect(Q,j,le,ne,A,Me),ne.side=sn):R.renderBufferDirect(Q,j,le,ne,A,Me),A.onAfterRender(R,j,Q,le,ne,Me)}function zs(A){let j=0;for(let Q of A)Q.texture!==null&&j++;return j}function Xr(A,j,Q){j.isScene!==!0&&(j=ee);let le=ye.get(A),ne=M.state.lights,Me=M.state.shadowsArray,Ae=ne.state.version,Re=Be.getParameters(A,ne.state,Me,j,Q,M.state.lightProbeGridArray),Ie=Be.getProgramCacheKey(Re),He=le.programs;le.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?j.environment:null,le.fog=j.fog;let lt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;le.envMap=ct.get(A.envMap||le.environment,lt),le.envMapRotation=le.environment!==null&&A.envMap===null?j.environmentRotation:A.envMapRotation,He===void 0&&(A.addEventListener("dispose",Zt),He=new Map,le.programs=He,le.programVariants=new Map);let ft=He.get(Ie);if(ft!==void 0){if(le.currentProgram===ft&&le.lightsStateVersion===Ae)return Il(A,Re),ft}else Re.uniforms=Be.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,Q,Re),A.onBeforeCompile(Re,R),ft=Be.acquireProgram(Re,Ie),He.set(Ie,ft),le.uniforms=Re.uniforms;let De=le.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(De.clippingPlanes=_t.uniform),Il(A,Re),le.needsLights=(function(at){return at.isMeshLambertMaterial||at.isMeshToonMaterial||at.isMeshPhongMaterial||at.isMeshStandardMaterial||at.isShadowMaterial||at.isShaderMaterial&&at.lights===!0})(A),le.lightsStateVersion=Ae,le.needsLights&&(De.ambientLightColor.value=ne.state.ambient,De.lightProbe.value=ne.state.probe,De.sunLights.value=ne.state.sun,De.sunLightShadows.value=ne.state.sunShadow,De.directionalLights.value=ne.state.directional,De.directionalLightShadows.value=ne.state.directionalShadow,De.spotLights.value=ne.state.spot,De.spotLightShadows.value=ne.state.spotShadow,De.rectAreaLights.value=ne.state.rectArea,De.ltc_1.value=ne.state.rectAreaLTC1,De.ltc_2.value=ne.state.rectAreaLTC2,De.pointLights.value=ne.state.point,De.pointLightShadows.value=ne.state.pointShadow,De.hemisphereLights.value=ne.state.hemi,De.sunShadowMatrix.value=ne.state.sunShadowMatrix,De.sunShadowCascade.value=ne.state.sunShadowCascade,De.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,De.spotLightMatrix.value=ne.state.spotLightMatrix,De.spotLightMap.value=ne.state.spotLightMap,De.pointShadowMatrix.value=ne.state.pointShadowMatrix),le.numLightProbeGrids=zs(M.state.lightProbeGridArray),le.currentProgram=ft,le.uniformsList=null,ft}function Ll(A){if(A.uniformsList===null){let j=A.currentProgram.getUniforms();A.uniformsList=xs.seqWithValue(j.seq,A.uniforms)}return A.uniformsList}function Il(A,j){let Q=ye.get(A);Q.outputColorSpace=j.outputColorSpace,Q.batching=j.batching,Q.batchingColor=j.batchingColor,Q.instancing=j.instancing,Q.instancingColor=j.instancingColor,Q.instancingMorph=j.instancingMorph,Q.skinning=j.skinning,Q.morphTargets=j.morphTargets,Q.morphNormals=j.morphNormals,Q.morphColors=j.morphColors,Q.morphTargetsCount=j.morphTargetsCount,Q.numClippingPlanes=j.numClippingPlanes,Q.numIntersection=j.numClipIntersection,Q.vertexAlphas=j.vertexAlphas,Q.vertexTangents=j.vertexTangents,Q.toneMapping=j.toneMapping}function Hf(A){let j=ye.get(A);return j.__readFormat===A.format&&j.__readType===A.type||(j.__readFormat=A.format,j.__readType=A.type,j.__formatReadable=xe.textureFormatReadable(A.format),j.__typeReadable=xe.textureTypeReadable(A.type)),j}un.setAnimationLoop(function(A){cn&&cn(A)}),typeof self<"u"&&un.setContext(self),this.setAnimationLoop=function(A){cn=A,Ye.setAnimationLoop(A),A===null?un.stop():un.start()},Ye.addEventListener("sessionstart",qr),Ye.addEventListener("sessionend",Si),this.render=function(A,j){if(j!==void 0&&j.isCamera!==!0)return void je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(H===!0)return;O!==null&&O.renderStart(A,j);let Q=Ye.enabled===!0&&Ye.isPresenting===!0,le=N!==null&&(X===null||Q)&&N.begin(R,X);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Ye.enabled!==!0||Ye.isPresenting!==!0||N!==null&&N.isCompositing()!==!1||(Ye.cameraAutoUpdate===!0&&Ye.updateCamera(j),j=Ye.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,j,X),M=xt.get(A,L.length),M.init(j),M.state.textureUnits=Te.getTextureUnits(),L.push(M),W.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?E.setFromArrayCamera(j):te.setFromProjectionMatrix(W,Wd,j.reversedDepth),D=this.localClippingEnabled,T=_t.init(this.clippingPlanes,D),y=rt.get(A,S.length),y.init(),S.push(y),this.info.render.frame++,Ye.enabled===!0&&Ye.isPresenting===!0){let Me=R.xr.getDepthSensingMesh();Me!==null&&Ei(Me,j,-1/0,R.sortObjects)}Ei(A,j,0,R.sortObjects),y.finish(),O!==null&&O.updateLights(M.state.lightsArray),R.sortObjects===!0&&y.sort(Le,Oe),U=Ye.enabled===!1||Ye.isPresenting===!1||Ye.hasDepthSensing()===!1,U&&Ze.addToRenderList(y,A),this.info.autoReset===!0&&this.info.reset(),T===!0&&_t.beginShadows();let ne=M.state.shadowsArray;if(Ce.render(ne,A,j),T===!0&&_t.endShadows(),(le&&N.hasRenderPass())===!1){let Me=y.opaque,Ae=y.transmissive;if(M.setupLights(),j.isArrayCamera){let Re=j.cameras;if(Ae.length>0)for(let Ie=0,He=Re.length;Ie<He;Ie++)ii(Me,Ae,A,Re[Ie]);U&&Ze.render(A);for(let Ie=0,He=Re.length;Ie<He;Ie++){let lt=Re[Ie];ni(y,A,lt,lt.viewport)}}else Ae.length>0&&ii(Me,Ae,A,j),U&&Ze.render(A),ni(y,A,j)}X!==null&&k===0&&(Te.updateMultisampleRenderTarget(X),Te.updateRenderTargetMipmap(X)),le&&N.end(R),A.isScene===!0&&A.onAfterRender(R,A,j),we.resetDefaultState(),ae=-1,ce=null,L.pop(),L.length>0?(M=L[L.length-1],Te.setTextureUnits(M.state.textureUnits),T===!0&&_t.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,S.pop(),y=S.length>0?S[S.length-1]:null,O!==null&&O.renderEnd()},this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(A,j,Q){let le=ye.get(A);le.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),ye.get(A.texture).__webglTexture=j,ye.get(A.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:Q,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,j){let Q=ye.get(A);Q.__webglFramebuffer=j,Q.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(A,j=0,Q=0){X=A,K=j,k=Q;let le=null,ne=!1,Me=!1;if(A){let Ae=ye.get(A);if(Ae.__useDefaultFramebuffer!==void 0)return oe.bindFramebuffer(B.FRAMEBUFFER,Ae.__webglFramebuffer),Se.copy(A.viewport),J.copy(A.scissor),ue=A.scissorTest,oe.viewport(Se),oe.scissor(J),oe.setScissorTest(ue),void(ae=-1);if(Ae.__webglFramebuffer===void 0)Te.setupRenderTarget(A);else if(Ae.__hasExternalTextures)Te.rebindTextures(A,ye.get(A.texture).__webglTexture,ye.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let He=A.depthTexture;if(Ae.__boundDepthTexture!==He){if(He!==null&&ye.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(A)}}let Re=A.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Me=!0);let Ie=ye.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(le=Array.isArray(Ie[j])?Ie[j][Q]:Ie[j],ne=!0):le=A.samples>0&&Te.useMultisampledRTT(A)===!1?ye.get(A).__webglMultisampledFramebuffer:Array.isArray(Ie)?Ie[Q]:Ie,Se.copy(A.viewport),J.copy(A.scissor),ue=A.scissorTest}else Se.copy(se).multiplyScalar(be).floor(),J.copy(pe).multiplyScalar(be).floor(),ue=F;if(Q!==0&&(le=I),oe.bindFramebuffer(B.FRAMEBUFFER,le)&&oe.drawBuffers(A,le),oe.viewport(Se),oe.scissor(J),oe.setScissorTest(ue),ne){let Ae=ye.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ae.__webglTexture,Q)}else if(Me){let Ae=j;for(let Re=0;Re<A.textures.length;Re++){let Ie=ye.get(A.textures[Re]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Re,Ie.__webglTexture,Q,Ae)}}else if(A!==null&&Q!==0){let Ae=ye.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ae.__webglTexture,Q)}ae=-1},this.readRenderTargetPixels=function(A,j,Q,le,ne,Me,Ae,Re=0){if(!A||!A.isWebGLRenderTarget)return void je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ie=Ie[Ae],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){oe.bindFramebuffer(B.FRAMEBUFFER,Ie);try{let He=A.textures[Re],lt=He.format,ft=He.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Re);let De=Hf(He);if(De.__formatReadable===!1)return void je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)return void je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");j>=0&&j<=A.width-le&&Q>=0&&Q<=A.height-ne&&B.readPixels(j,Q,le,ne,me.convert(lt),me.convert(ft),Me)}finally{let He=X!==null?ye.get(X).__webglFramebuffer:null;oe.bindFramebuffer(B.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(A,j,Q,le,ne,Me,Ae,Re=0){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ie=Ie[Ae],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){if(j>=0&&j<=A.width-le&&Q>=0&&Q<=A.height-ne){oe.bindFramebuffer(B.FRAMEBUFFER,Ie);let He=A.textures[Re],lt=He.format,ft=He.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Re);let De=Hf(He);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,at),B.bufferData(B.PIXEL_PACK_BUFFER,Me.byteLength,B.STREAM_READ),B.readPixels(j,Q,le,ne,me.convert(lt),me.convert(ft),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Qt=X!==null?ye.get(X).__webglFramebuffer:null;oe.bindFramebuffer(B.FRAMEBUFFER,Qt);let Lt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Lg(B,Lt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,at),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Me),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(at),B.deleteSync(Lt),Me}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,j=null,Q=0){let le=Math.pow(2,-Q),ne=Math.floor(A.image.width*le),Me=Math.floor(A.image.height*le),Ae=j!==null?j.x:0,Re=j!==null?j.y:0;Te.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,Ae,Re,ne,Me),oe.unbindTexture()},this.copyTextureToTexture=function(A,j,Q=null,le=null,ne=0,Me=0){let Ae,Re,Ie,He,lt,ft,De,at,Qt,Lt=A.isCompressedTexture?A.mipmaps[Me]:A.image;if(Q!==null)Ae=Q.max.x-Q.min.x,Re=Q.max.y-Q.min.y,Ie=Q.isBox3?Q.max.z-Q.min.z:1,He=Q.min.x,lt=Q.min.y,ft=Q.isBox3?Q.min.z:0;else{let Ti=Math.pow(2,-ne);Ae=Math.floor(Lt.width*Ti),Re=Math.floor(Lt.height*Ti),Ie=A.isDataArrayTexture?Lt.depth:A.isData3DTexture?Math.floor(Lt.depth*Ti):1,He=0,lt=0,ft=0}le!==null?(De=le.x,at=le.y,Qt=le.z):(De=0,at=0,Qt=0);let It=me.convert(j.format),st=me.convert(j.type),At;j.isData3DTexture?(Te.setTexture3D(j,0),At=B.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Te.setTexture2DArray(j,0),At=B.TEXTURE_2D_ARRAY):(Te.setTexture2D(j,0),At=B.TEXTURE_2D),oe.activeTexture(B.TEXTURE0),oe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,j.flipY),oe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),oe.pixelStorei(B.UNPACK_ALIGNMENT,j.unpackAlignment);let nn=oe.getParameter(B.UNPACK_ROW_LENGTH),qe=oe.getParameter(B.UNPACK_IMAGE_HEIGHT),Ke=oe.getParameter(B.UNPACK_SKIP_PIXELS),ri=oe.getParameter(B.UNPACK_SKIP_ROWS),Wu=oe.getParameter(B.UNPACK_SKIP_IMAGES);oe.pixelStorei(B.UNPACK_ROW_LENGTH,Lt.width),oe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Lt.height),oe.pixelStorei(B.UNPACK_SKIP_PIXELS,He),oe.pixelStorei(B.UNPACK_SKIP_ROWS,lt),oe.pixelStorei(B.UNPACK_SKIP_IMAGES,ft);let Gs=A.isDataArrayTexture||A.isData3DTexture,Hs=j.isDataArrayTexture||j.isData3DTexture;if(A.isDepthTexture){let Ti=ye.get(A),Ta=ye.get(j),Yi=ye.get(Ti.__renderTarget),qu=ye.get(Ta.__renderTarget);oe.bindFramebuffer(B.READ_FRAMEBUFFER,Yi.__webglFramebuffer),oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,qu.__webglFramebuffer);for(let wa=0;wa<Ie;wa++)Gs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ye.get(A).__webglTexture,ne,ft+wa),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ye.get(j).__webglTexture,Me,Qt+wa)),B.blitFramebuffer(He,lt,He+Ae,lt+Re,De,at,De+Ae,at+Re,B.DEPTH_BUFFER_BIT,B.NEAREST);oe.bindFramebuffer(B.READ_FRAMEBUFFER,null),oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(ne!==0||A.isRenderTargetTexture||ye.has(A)){let Ti=ye.get(A),Ta=ye.get(j);oe.bindFramebuffer(B.READ_FRAMEBUFFER,V),oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,q);for(let Yi=0;Yi<Ie;Yi++)Gs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ti.__webglTexture,ne,ft+Yi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ti.__webglTexture,ne),Hs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ta.__webglTexture,Me,Qt+Yi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ta.__webglTexture,Me),ne!==0?B.blitFramebuffer(He,lt,He+Ae,lt+Re,De,at,De+Ae,at+Re,B.COLOR_BUFFER_BIT,B.NEAREST):Hs?B.copyTexSubImage3D(At,Me,De,at,Qt+Yi,He,lt,Ae,Re):B.copyTexSubImage2D(At,Me,De,at,He,lt,Ae,Re);oe.bindFramebuffer(B.READ_FRAMEBUFFER,null),oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Hs?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(At,Me,De,at,Qt,Ae,Re,Ie,It,st,Lt.data):j.isCompressedArrayTexture?B.compressedTexSubImage3D(At,Me,De,at,Qt,Ae,Re,Ie,It,Lt.data):B.texSubImage3D(At,Me,De,at,Qt,Ae,Re,Ie,It,st,Lt):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Me,De,at,Ae,Re,It,st,Lt.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Me,De,at,Lt.width,Lt.height,It,Lt.data):B.texSubImage2D(B.TEXTURE_2D,Me,De,at,Ae,Re,It,st,Lt);oe.pixelStorei(B.UNPACK_ROW_LENGTH,nn),oe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,qe),oe.pixelStorei(B.UNPACK_SKIP_PIXELS,Ke),oe.pixelStorei(B.UNPACK_SKIP_ROWS,ri),oe.pixelStorei(B.UNPACK_SKIP_IMAGES,Wu),Me===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&B.generateMipmap(At),oe.unbindTexture()},this.initRenderTarget=function(A){ye.get(A).__webglFramebuffer===void 0&&Te.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Te.setTextureCube(A,0):A.isData3DTexture?Te.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Te.setTexture2DArray(A,0):Te.setTexture2D(A,0),oe.unbindTexture()},this.resetState=function(){K=0,k=0,X=null,oe.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wd}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};function mp(i,e){if(e===Bd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===vs||e===jo){let t=i.getIndex();if(t===null){let a=[],s=i.getAttribute("position");if(s!==void 0){for(let l=0;l<s.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===vs)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function _0(i){let e=new Map,t=new Map,n=i.clone();return b0(i,n,function(r,a){e.set(a,r),t.set(r,a)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let a=r,s=e.get(r),l=s.skeleton.bones;a.skeleton=s.skeleton.clone(),a.bindMatrix.copy(s.bindMatrix),a.skeleton.bones=l.map(function(o){return t.get(o)}),a.bind(a.skeleton,a.bindMatrix)}),n}function b0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)b0(i.children[n],e.children[n],t)}var du=class extends Ni{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Mp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new Dp(t)}),this.register(function(t){return new Np(t)}),this.register(function(t){return new Op(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new Rp(t)}),this.register(function(t){return new Cp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new Ip(t)}),this.register(function(t){return new Lp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new pu(t,it.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new pu(t,it.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Fp(t)})}load(e,t,n,r){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=pr.extractUrlBase(e);s=pr.resolveURL(c,this.path)}else s=pr.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){r?r(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},o=new os(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{a.parse(c,s,function(u){t(u),a.manager.itemEnd(e)},l)}catch(u){l(u)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let a,s={},l={},o=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===S0){try{s[it.KHR_BINARY_GLTF]=new Up(e)}catch(h){r&&r(h);return}a=JSON.parse(s[it.KHR_BINARY_GLTF].content)}else a=JSON.parse(o.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new jp(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[h.name]=h,s[h.name]=!0}if(a.extensionsUsed)for(let u=0;u<a.extensionsUsed.length;++u){let h=a.extensionsUsed[u],p=a.extensionsRequired||[];switch(h){case it.KHR_MATERIALS_UNLIT:s[h]=new xp;break;case it.KHR_DRACO_MESH_COMPRESSION:s[h]=new Bp(a,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:s[h]=new kp;break;case it.KHR_MESH_QUANTIZATION:s[h]=new zp;break;default:p.indexOf(h)>=0&&l[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(s),c.setPlugins(l),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,a){n.parse(e,t,r,a)})}};function XS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Nt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vp=class{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let a=t.json,o=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,u=new Ne(16777215);o.color!==void 0&&u.setRGB(o.color[0],o.color[1],o.color[2],Nn);let h=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new Uo(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Fo(u),c.distance=h;break;case"spot":c=new Oo(u),c.distance=h,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return c.position.set(0,0,0),Gi(c,o),o.intensity!==void 0&&(c.intensity=o.intensity),c.name=t.createUniqueName(o.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,a=n.json.nodes[e],l=(a.extensions&&a.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(o){return n._getNodeRef(t.cache,l,o)})}},xp=class{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return Ht}extendParams(e,t,n){let r=[];e.color=new Ne(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],Nn),e.opacity=s[3]}a.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",a.baseColorTexture,Dn))}return Promise.all(r)}},yp=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Mp=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let a=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(a,a)}return Promise.all(r)}},Sp=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},Ep=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Tp=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},wp=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let a=n.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Nn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Dn)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},Ap=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},Rp=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let a=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(a[0],a[1],a[2],Nn),Promise.all(r)}},Cp=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Pp=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let a=n.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(a[0],a[1],a[2],Nn),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Dn)),Promise.all(r)}},Lp=class{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},Ip=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},Dp=class{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let a=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,s)}},Np=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],l=r.images[s.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,s.source,o)}},Op=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],l=r.images[s.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,s.source,o)}},pu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(l){let o=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,p=new Uint8Array(l,o,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(u,h,p,r.mode,r.filter).then(function(f){return f.buffer}):s.ready.then(function(){let f=new ArrayBuffer(u*h);return s.decodeGltfBuffer(new Uint8Array(f),u,h,p,r.mode,r.filter),f})})}else return null}},Fp=class{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Zn.TRIANGLES&&c.mode!==Zn.TRIANGLE_STRIP&&c.mode!==Zn.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=n.extensions[this.name].attributes,l=[],o={};for(let c in s)l.push(this.parser.getDependency("accessor",s[c]).then(u=>(o[c]=u,o[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],p=c[0].count,f=[];for(let d of h){let _=new Ge,g=new w,m=new Pt,b=new w(1,1,1),v=new go(d.geometry,d.material,p);for(let y=0;y<p;y++)o.TRANSLATION&&g.fromBufferAttribute(o.TRANSLATION,y),o.ROTATION&&m.fromBufferAttribute(o.ROTATION,y),o.SCALE&&b.fromBufferAttribute(o.SCALE,y),v.setMatrixAt(y,_.compose(g,m,b));let x=null;for(let y in o)if(y==="_COLOR_0"){let M=o[y];v.instanceColor=new or(M.array,M.itemSize,M.normalized)}else if(y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"){if(x===null){let S=v.geometry;x=new pt,x.name=S.name;for(let L in S.attributes)x.setAttribute(L,S.attributes[L]);for(let L in S.morphAttributes)x.morphAttributes[L]=S.morphAttributes[L];S.index!==null&&x.setIndex(S.index),x.morphTargetsRelative=S.morphTargetsRelative;for(let L of S.groups)x.addGroup(L.start,L.count,L.materialIndex);S.boundingBox!==null&&(x.boundingBox=S.boundingBox.clone()),S.boundingSphere!==null&&(x.boundingSphere=S.boundingSphere.clone()),x.drawRange.start=S.drawRange.start,x.drawRange.count=S.drawRange.count,x.userData=Object.assign({},S.userData),v.geometry=x}let M=o[y];x.setAttribute(y,new or(M.array,M.itemSize,M.normalized))}Ct.prototype.copy.call(v,d),this.parser.assignFinalMaterial(v),f.push(v)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},S0="glTF",Yo=12,v0={JSON:1313821514,BIN:5130562},Up=class{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Yo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==S0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Yo,a=new DataView(e,Yo),s=0;for(;s<r;){let l=a.getUint32(s,!0);s+=4;let o=a.getUint32(s,!0);if(s+=4,o===v0.JSON){let c=new Uint8Array(e,Yo+s,l);this.content=n.decode(c)}else if(o===v0.BIN){let c=Yo+s;this.body=e.slice(c,c+l)}s+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Bp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,l={},o={},c={};for(let u in s){let h=Hp[u]||u.toLowerCase();l[h]=s[u]}for(let u in e.attributes){let h=Hp[u]||u.toLowerCase();if(s[u]!==void 0){let p=n.accessors[e.attributes[u]],f=Ss[p.componentType];c[h]=f.name,o[h]=p.normalized===!0}}return t.getDependency("bufferView",a).then(function(u){return new Promise(function(h,p){r.decodeDracoFile(u,function(f){for(let d in f.attributes){let _=f.attributes[d],g=o[d];g!==void 0&&(_.normalized=g)}h(f)},l,c,Nn,p)})})}},kp=class{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},zp=class{constructor(){this.name=it.KHR_MESH_QUANTIZATION}},fu=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r*3+r;for(let s=0;s!==r;s++)t[s]=n[a+s];return t}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,o=l*2,c=l*3,u=r-t,h=(n-t)/u,p=h*h,f=p*h,d=e*c,_=d-c,g=-2*f+3*p,m=f-p,b=1-g,v=m-p+h;for(let x=0;x!==l;x++){let y=s[_+x+l],M=s[_+x+o]*u,S=s[d+x+l],L=s[d+x]*u;a[x]=b*y+v*M+g*S+m*L}return a}},KS=new Pt,Gp=class extends fu{interpolate_(e,t,n,r){let a=super.interpolate_(e,t,n,r);return KS.fromArray(a).normalize().toArray(a),a}},Zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ss={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},x0={9728:pi,9729:pn,9984:$c,9985:_s,9986:la,9987:fi},y0={33071:gs,33648:Jc,10497:ms},gp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Hp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Br={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},YS={CUBICSPLINE:void 0,LINEAR:ru,STEP:Ud},_p={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function JS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new aa({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Or})),i.DefaultMaterial}function pa(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Gi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function $S(i,e,t){let n=!1,r=!1,a=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(a=!0),n&&r&&a)break}if(!n&&!r&&!a)return Promise.resolve(i);let s=[],l=[],o=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let p=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;s.push(p)}if(r){let p=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;l.push(p)}if(a){let p=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;o.push(p)}}return Promise.all([Promise.all(s),Promise.all(l),Promise.all(o)]).then(function(c){let u=c[0],h=c[1],p=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),a&&(i.morphAttributes.color=p),i.morphTargetsRelative=!0,i})}function ZS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function QS(i){let e,t=i.extensions&&i.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+bp(t.attributes):e=i.indices+":"+bp(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+bp(i.targets[n]);return e}function bp(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Vp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function eE(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var tE=new Ge,jp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new XS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,a=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let o=l.match(/Version\/(\d+)/);r=n&&o?parseInt(o[1],10):-1,a=l.indexOf("Firefox")>-1,s=a?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||a&&s<98?(this.textureLoader=new No(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Bo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new os(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let l={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:n,userData:{}};return pa(a,l,r),Gi(l,r),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(l)})).then(function(){for(let o of l.scenes)o.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){let s=t[r].joints;for(let l=0,o=s.length;l<o;l++)e[s[l]].isBone=!0}for(let r=0,a=e.length;r<a;r++){let s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),a=(s,l)=>{let o=this.associations.get(s);o!=null&&this.associations.set(l,o);for(let[c,u]of s.children.entries())a(u,l.children[c])};return a(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let a=e(t[r]);a&&n.push(a)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(a,s){n.load(pr.resolveURL(t.uri,r.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let s=gp[r.type],l=Ss[r.componentType],o=r.normalized===!0,c=new l(r.count*s);return Promise.resolve(new tn(c,s,o))}let a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(s){let l=s[0],o=gp[r.type],c=Ss[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*o,p=r.byteOffset||0,f=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,d=r.normalized===!0,_,g;if(f&&f!==h){let m=Math.floor(p/f),b="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,v=t.cache.get(b);v||(_=new c(l,m*f,r.count*f/u),v=new ta(_,f/u),t.cache.add(b,v)),g=new Rr(v,o,p%f/u,d)}else l===null?_=new c(r.count*o):_=new c(l,p,r.count*o),g=new tn(_,o,d);if(r.sparse!==void 0){let m=gp.SCALAR,b=Ss[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,y=new b(s[1],v,r.sparse.count*m),M=new c(s[2],x,r.sparse.count*o);l!==null&&(g=new tn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,L=y.length;S<L;S++){let N=y[S];if(g.setX(N,M[S*o]),o>=2&&g.setY(N,M[S*o+1]),o>=3&&g.setZ(N,M[S*o+2]),o>=4&&g.setW(N,M[S*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=d}return g})}loadTexture(e){let t=this.json,n=this.options,a=t.textures[e].source,s=t.images[a],l=this.textureLoader;if(s.uri){let o=n.manager.getHandler(s.uri);o!==null&&(l=o)}return this.loadTextureImage(e,a,l)}loadTextureImage(e,t,n){let r=this,a=this.json,s=a.textures[e],l=a.images[t],o=(l.uri||l.bufferView)+":"+s.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=s.name||l.name||"",u.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(u.name=l.uri);let p=(a.samplers||{})[s.sampler]||{};return u.magFilter=x0[p.magFilter]||pn,u.minFilter=x0[p.minFilter]||fi,u.wrapS=y0[p.wrapS]||ms,u.wrapT=y0[p.wrapT]||ms,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==pi&&u.minFilter!==pn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(e,t){let n=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(p=>p.clone());let s=r.images[e],l=self.URL||self.webkitURL,o=s.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&s.bufferView!==void 0)u=n.getDependency("bufferView",s.bufferView).then(function(p){return new Promise(function(f,d){t.parse(p,f,d)})});else{if(s.bufferView!==void 0)o=n.getDependency("bufferView",s.bufferView).then(function(p){c=!0;let f=new Blob([p],{type:s.mimeType});return o=l.createObjectURL(f),o});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(o).then(function(p){return new Promise(function(f,d){let _=f;t.isImageBitmapLoader===!0&&(_=function(g){let m=new qt(g);m.needsUpdate=!0,f(m)}),t.load(pr.resolveURL(p,a.path),_,void 0,d)})})}let h=u.then(function(p){return c===!0&&l.revokeObjectURL(o),Gi(p,s),p.userData.mimeType=s.mimeType||eE(s.uri),p}).catch(function(p){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),p});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let a=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),a.extensions[it.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let o=a.associations.get(s);s=a.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(s,l),a.associations.set(s,o)}}return r!==void 0&&(s.colorSpace=r),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new Za,Mn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(l,o)),n=o}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new Li,Mn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(l,o)),n=o}if(r||a||s){let l="ClonedMaterial:"+n.uuid+":";r&&(l+="derivative-tangents:"),a&&(l+="vertex-colors:"),s&&(l+="flat-shading:");let o=this.cache.get(l);o||(o=n.clone(),a&&(o.vertexColors=!0),s&&(o.flatShading=!0),r&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(l,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return aa}loadMaterial(e){let t=this,n=this.json,r=this.extensions,a=n.materials[e],s,l={},o=a.extensions||{},c=[];if(o[it.KHR_MATERIALS_UNLIT]){let h=r[it.KHR_MATERIALS_UNLIT];s=h.getMaterialType(),c.push(h.extendParams(l,a,t))}else{let h=a.pbrMetallicRoughness||{};if(l.color=new Ne(1,1,1),l.opacity=1,Array.isArray(h.baseColorFactor)){let p=h.baseColorFactor;l.color.setRGB(p[0],p[1],p[2],Nn),l.opacity=p[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",h.baseColorTexture,Dn)),l.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,l.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",h.metallicRoughnessTexture))),s=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(e,l)})))}a.doubleSided===!0&&(l.side=sn);let u=a.alphaMode||_p.OPAQUE;if(u===_p.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,u===_p.MASK&&(l.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==Ht&&(c.push(t.assignTexture(l,"normalMap",a.normalTexture)),l.normalScale=new ie(1,1),a.normalTexture.scale!==void 0)){let h=a.normalTexture.scale;l.normalScale.set(h,h)}if(a.occlusionTexture!==void 0&&s!==Ht&&(c.push(t.assignTexture(l,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==Ht){let h=a.emissiveFactor;l.emissive=new Ne().setRGB(h[0],h[1],h[2],Nn)}return a.emissiveTexture!==void 0&&s!==Ht&&c.push(t.assignTexture(l,"emissiveMap",a.emissiveTexture,Dn)),Promise.all(c).then(function(){let h=new s(l);return a.name&&(h.name=a.name),Gi(h,a),t.associations.set(h,{materials:e}),a.extensions&&pa(r,h,a),h})}createUniqueName(e){let t=Mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function a(l){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(o){return M0(o,l,t)})}let s=[];for(let l=0,o=e.length;l<o;l++){let c=e[l],u=QS(c),h=r[u];if(h)s.push(h.promise);else{let p;c.extensions&&c.extensions[it.KHR_DRACO_MESH_COMPRESSION]?p=a(c):p=M0(new pt,c,t),c.mode===Zn.TRIANGLE_STRIP?p=p.then(f=>mp(f,jo)):c.mode===Zn.TRIANGLE_FAN&&(p=p.then(f=>mp(f,vs))),r[u]={primitive:c,promise:p},s.push(p)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,r=this.extensions,a=n.meshes[e],s=a.primitives,l=[];for(let o=0,c=s.length;o<c;o++){let u=s[o].material===void 0?JS(this.cache):this.getDependency("material",s[o].material);l.push(u)}return l.push(t.loadGeometries(s)),Promise.all(l).then(async function(o){let c=o.slice(0,o.length-1),u=o[o.length-1],h=[];for(let f=0,d=u.length;f<d;f++){let _=u[f],g=s[f],m,b=c[f];if(g.mode===Zn.TRIANGLES||g.mode===Zn.TRIANGLE_STRIP||g.mode===Zn.TRIANGLE_FAN||g.mode===void 0){let v=a.isSkinnedMesh===!0,x=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");v&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=v&&x?new fo(_,b):new ot(_,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Zn.LINES)m=new cr(_,b);else if(g.mode===Zn.LINE_STRIP)m=new na(_,b);else if(g.mode===Zn.LINE_LOOP)m=new bo(_,b);else if(g.mode===Zn.POINTS)m=new vo(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&ZS(m,a),m.name=t.createUniqueName(a.name||"mesh_"+e),Gi(m,a),g.extensions&&pa(r,m,g),t.assignFinalMaterial(m),h.push(m)}for(let f=0,d=h.length;f<d;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return a.extensions&&pa(r,h[0],a),h[0];let p=new Ln;a.extensions&&pa(r,p,a),t.associations.set(p,{meshes:e});for(let f=0,d=h.length;f<d;f++)p.add(h[f]);return p})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(Tn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new sa(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,a=t.joints.length;r<a;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let a=r.pop(),s=r,l=[],o=[];for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h){l.push(h);let p=new Ge;a!==null&&p.fromArray(a.array,c*16),o.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new mo(l,o)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],a=r.name?r.name:"animation_"+e,s=[],l=[],o=[],c=[],u=[];for(let h=0,p=r.channels.length;h<p;h++){let f=r.channels[h],d=r.samplers[f.sampler],_=f.target,g=_.node,m=r.parameters!==void 0?r.parameters[d.input]:d.input,b=r.parameters!==void 0?r.parameters[d.output]:d.output;_.node!==void 0&&(s.push(this.getDependency("node",g)),l.push(this.getDependency("accessor",m)),o.push(this.getDependency("accessor",b)),c.push(d),u.push(_))}return Promise.all([Promise.all(s),Promise.all(l),Promise.all(o),Promise.all(c),Promise.all(u)]).then(function(h){let p=h[0],f=h[1],d=h[2],_=h[3],g=h[4],m=[];for(let v=0,x=p.length;v<x;v++){let y=p[v],M=f[v],S=d[v],L=_[v],N=g[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let R=n._createAnimationTracks(y,M,S,L,N);if(R)for(let H=0;H<R.length;H++)m.push(R[H])}let b=new ss(a,void 0,m);return Gi(b,r),b})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(a){let s=n._getNodeRef(n.meshCache,r.mesh,a);return r.weights!==void 0&&s.traverse(function(l){if(l.isMesh)for(let o=0,c=r.weights.length;o<c;o++)l.morphTargetInfluences[o]=r.weights[o]}),s})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],a=n._loadNodeShallow(e),s=[],l=r.children||[];for(let c=0,u=l.length;c<u;c++)s.push(n.getDependency("node",l[c]));let o=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([a,Promise.all(s),o]).then(function(c){let u=c[0],h=c[1],p=c[2];p!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(p,tE)});for(let f=0,d=h.length;f<d;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,d=h[0];u.pivot=new w().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],d.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],s=a.name?r.createUniqueName(a.name):"",l=[],o=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return o&&l.push(o),a.camera!==void 0&&l.push(r.getDependency("camera",a.camera).then(function(c){return r._getNodeRef(r.cameraCache,a.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let u;if(a.isBone===!0?u=new Ja:c.length>1?u=new Ln:c.length===1?u=c[0]:u=new Ct,u!==c[0])for(let h=0,p=c.length;h<p;h++)u.add(c[h]);if(a.name&&(u.userData.name=a.name,u.name=s),Gi(u,a),a.extensions&&pa(n,u,a),a.matrix!==void 0){let h=new Ge;h.fromArray(a.matrix),u.applyMatrix4(h)}else a.translation!==void 0&&u.position.fromArray(a.translation),a.rotation!==void 0&&u.quaternion.fromArray(a.rotation),a.scale!==void 0&&u.scale.fromArray(a.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,a=new Ln;n.name&&(a.name=r.createUniqueName(n.name)),Gi(a,n),n.extensions&&pa(t,a,n);let s=n.nodes||[],l=[];for(let o=0,c=s.length;o<c;o++)l.push(r.getDependency("node",s[o]));return Promise.all(l).then(function(o){for(let u=0,h=o.length;u<h;u++){let p=o[u];p.parent!==null?a.add(_0(p)):a.add(p)}let c=u=>{let h=new Map;for(let[p,f]of r.associations)(p instanceof Mn||p instanceof qt)&&h.set(p,f);return u.traverse(p=>{let f=r.associations.get(p);f!=null&&h.set(p,f)}),h};return r.associations=c(a),a})}_createAnimationTracks(e,t,n,r,a){let s=[],l=e.name?e.name:e.uuid,o=[];function c(f){f.morphTargetInfluences&&o.push(f.name?f.name:f.uuid)}Br[a.path]===Br.weights?(c(e),e.isGroup&&e.children.forEach(c)):o.push(l);let u;switch(Br[a.path]){case Br.weights:u=hr;break;case Br.rotation:u=Di;break;case Br.translation:case Br.scale:u=dr;break;default:n.itemSize===1?u=hr:u=dr;break}let h=r.interpolation!==void 0?YS[r.interpolation]:ru,p=this._getArrayFromAccessor(n);for(let f=0,d=o.length;f<d;f++){let _=new u(o[f]+"."+Br[a.path],t.array,p,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),s.push(_)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Vp(t.constructor),r=new Float32Array(t.length);for(let a=0,s=t.length;a<s;a++)r[a]=t[a]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Di?Gp:fu;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function nE(i,e,t){let n=e.attributes,r=new vt;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],o=l.min,c=l.max;if(o!==void 0&&c!==void 0){if(r.set(new w(o[0],o[1],o[2]),new w(c[0],c[1],c[2])),l.normalized){let u=Vp(Ss[l.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let l=new w,o=new w;for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h.POSITION!==void 0){let p=t.json.accessors[h.POSITION],f=p.min,d=p.max;if(f!==void 0&&d!==void 0){if(o.setX(Math.max(Math.abs(f[0]),Math.abs(d[0]))),o.setY(Math.max(Math.abs(f[1]),Math.abs(d[1]))),o.setZ(Math.max(Math.abs(f[2]),Math.abs(d[2]))),p.normalized){let _=Vp(Ss[p.componentType]);o.multiplyScalar(_)}l.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(l)}i.boundingBox=r;let s=new yn;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=s}function M0(i,e,t){let n=e.attributes,r=[];function a(s,l){return t.getDependency("accessor",s).then(function(o){i.setAttribute(l,o)})}for(let s in n){let l=Hp[s]||s.toLowerCase();l in i.attributes||r.push(a(n[s],l))}if(e.indices!==void 0&&!i.index){let s=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});r.push(s)}return nt.workingColorSpace!==Nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),Gi(i,e),nE(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?$S(i,e.targets,t):i})}var E0={type:"change"},qp={type:"start"},w0={type:"end"},mu=new Pi,T0=new xn,iE=Math.cos(70*Tn.DEG2RAD),Yt=new w,On=2*Math.PI,mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Wp=1e-6,gu=class extends ko{constructor(e,t=null){super(e,t),this.state=mt.NONE,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Dr.ROTATE,MIDDLE:Dr.DOLLY,RIGHT:Dr.PAN},this.touches={ONE:Nr.ROTATE,TWO:Nr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new Pt,this._lastTargetPosition=new w,this._quat=new Pt().setFromUnitVectors(e.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ir,this._sphericalDelta=new Ir,this._scale=1,this._panOffset=new w,this._rotateStart=new ie,this._rotateEnd=new ie,this._rotateDelta=new ie,this._panStart=new ie,this._panEnd=new ie,this._panDelta=new ie,this._dollyStart=new ie,this._dollyEnd=new ie,this._dollyDelta=new ie,this._dollyDirection=new w,this._mouse=new ie,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=aE.bind(this),this._onPointerDown=rE.bind(this),this._onPointerUp=sE.bind(this),this._onContextMenu=pE.bind(this),this._onMouseWheel=cE.bind(this),this._onKeyDown=uE.bind(this),this._onTouchStart=hE.bind(this),this._onTouchMove=dE.bind(this),this._onMouseDown=oE.bind(this),this._onMouseMove=lE.bind(this),this._interceptControlDown=fE.bind(this),this._interceptControlUp=mE.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=mt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(E0),this.update(),this.state=mt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Yt.copy(t).sub(this.target),Yt.applyQuaternion(this._quat),this._spherical.setFromVector3(Yt),this.autoRotate&&this.state===mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=On:n>Math.PI&&(n-=On),r<-Math.PI?r+=On:r>Math.PI&&(r-=On),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=s!=this._spherical.radius}if(Yt.setFromSpherical(this._spherical),Yt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Yt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let l=Yt.length();s=this._clampDistance(l*this._scale);let o=l-s;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),a=!!o}else if(this.object.isOrthographicCamera){let l=new w(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=o!==this.object.zoom;let c=new w(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),s=Yt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(mu.origin.copy(this.object.position),mu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(mu.direction))<iE?this.object.lookAt(this.target):(T0.setFromNormalAndCoplanarPoint(this.object.up,this.target),mu.intersectPlane(T0,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Wp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Wp||this._lastTargetPosition.distanceToSquared(this.target)>Wp?(this.dispatchEvent(E0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?On/60*this.autoRotateSpeed*e:On/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Yt.setFromMatrixColumn(t,0),Yt.multiplyScalar(-e),this._panOffset.add(Yt)}_panUp(e,t){this.screenSpacePanning===!0?Yt.setFromMatrixColumn(t,1):(Yt.setFromMatrixColumn(t,0),Yt.crossVectors(this.object.up,Yt)),Yt.multiplyScalar(e),this._panOffset.add(Yt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Yt.copy(r).sub(this.target);let a=Yt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/n.clientHeight,this.object.matrix),this._panUp(2*t*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,a=t-n.top,s=n.width,l=n.height;this._mouse.x=r/s*2-1,this._mouse.y=-(a/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,l=(e.pageY+t.y)*.5;this._updateZoomParameters(s,l)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ie,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function rE(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function aE(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function sE(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(w0),this.state=mt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function oE(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Dr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=mt.DOLLY;break;case Dr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}break;case Dr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(qp)}function lE(i){switch(this.state){case mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function cE(i){this.enabled===!1||this.enableZoom===!1||this.state!==mt.NONE||(i.preventDefault(),this.dispatchEvent(qp),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(w0))}function uE(i){this.enabled!==!1&&this._handleKeyDown(i)}function hE(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Nr.ROTATE:if(this.enableRotate===!1){this.state=mt.NONE;break}this._handleTouchStartRotate(i),this.state=mt.TOUCH_ROTATE;break;case Nr.PAN:if(this.enablePan===!1){this.state=mt.NONE;break}this._handleTouchStartPan(i),this.state=mt.TOUCH_PAN;break;default:this.state=mt.NONE}break;case 2:switch(this.touches.TWO){case Nr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=mt.TOUCH_DOLLY_PAN;break;case Nr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=mt.TOUCH_DOLLY_ROTATE;break;default:this.state=mt.NONE}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(qp)}function dE(i){switch(this._trackPointer(i),this.state){case mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=mt.NONE}}function pE(i){this.enabled!==!1&&i.preventDefault()}function fE(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function mE(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var gE=`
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
}`,_E=`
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
}`,R0=`
uniform float uGrosor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.xyz += normalize(normalMatrix * normal) * uGrosor;
  gl_Position = projectionMatrix * mv;
}`,C0=`
uniform vec3 uColor;
void main() { gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
}`;var bE=`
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
}`,vE=`
uniform vec3 uColor; uniform float uOpacidad;
varying vec3 vN; varying vec3 vV; varying float vY;
void main() {
  float c = abs(dot(normalize(vN), normalize(vV)));                // el centro brilla más que el borde
  gl_FragColor = vec4(uColor * (0.55 + 0.65 * c), uOpacidad * (0.35 + 0.65 * c));
  #include <colorspace_fragment>
}`,xE={value:0},Jo={value:new w},Kp={value:0},Xp=new Map,y2=new Ne("#fff3c4"),yE=new Ne("#c9c2ae"),ME={led:null};function SE(i){let e=new Ne("#"+i),t={};return e.getHSL(t,Dn),new Ne().setHSL(t.h,Math.min(1,t.s*.9+.08),t.l*.24,Dn)}var A0=!1;var EE={FFF4D6:.35,FFFAEE:.25,"2B2D33":.6,"4A4D55":.5,"1F2024":.5};function fa(i){let e=i.userData||{},t=e.cv_tipo||"toon",n=e.cv_hex||"888888";if(Xp.has(i.name))return Xp.get(i.name);let r;if(t==="flama"||t==="luz")r=new Sn({vertexShader:bE,fragmentShader:vE,transparent:!0,depthWrite:!1,blending:Fi,side:sn,uniforms:{uColor:{value:new Ne("#"+n)},uOpacidad:{value:e.cv_opacidad??(t==="flama"?.8:.9)},uTiempo:xE,uOndula:{value:t==="flama"?1:0}}});else if(t==="plano"||t==="led")r=new Ht({color:"#"+n}),t==="led"&&(ME.led=r,r.color.copy(yE));else{let a=n==="2B2D33",s=n==="FFF4D6";r=new Sn({vertexShader:gE,fragmentShader:_E,uniforms:{uColor:{value:new Ne("#"+n)},uSol:Jo,uSombra:{value:new w(...t==="coral"?[.78,.78,.78]:s?[.7,.66,.74]:a?[.62,.64,.82]:[.5,.53,.72])},uLuz:{value:a?1.45:s?1:1.12},uMetal:{value:t==="metal"?1:0},uGris:{value:e.cv_gris||0},uOpacidad:{value:t==="vidrio"?.32:t==="liquido"?e.cv_opacidad??.55:1},uAtenuar:Kp,...A0?{uPapel:{value:t==="toon"?EE[n]??.2:0}}:{}},...A0?{defines:{GRANO:1}}:{},transparent:t==="vidrio"||t==="liquido",depthWrite:t!=="vidrio"&&t!=="liquido",side:sn})}return t==="liquido"&&(r.userData.renderOrder=-1),r.userData.tipo=t,r.userData.hex=n,Xp.set(i.name,r),r}function Hi(i,e,t=null){let n=new ot(i.geometry,t||new Sn({vertexShader:R0,fragmentShader:C0,side:an,uniforms:{uGrosor:{value:e},uColor:{value:SE(i.material.userData.hex)}}}));return n.raycast=()=>{},t||(n.userData.cvContorno=!0),i.add(n),n}function Es(i="#a8323e"){return new Sn({vertexShader:R0,fragmentShader:C0,side:an,depthWrite:!1,uniforms:{uGrosor:{value:.0018},uColor:{value:new Ne(i)}}})}var P0=i=>typeof i=="number"&&Number.isFinite(i);var $o=1e-6;function L0(i,e,t,n){let r=!1;P0(n)&&i[1]<n+e&&(i[1]=n+e,r=!0);for(let a=0;a<2;a++){let s=!1;for(let l=0;l<t.length;l++){let o=t[l];if(!o)continue;let c=o.y+o.alto+e-i[1],u=i[1]-(o.y-e);if(!(c>$o)||!(u>$o))continue;let h=i[0]-o.x,p=i[2]-o.z,f,d=0,_=0;if(o.tipo===0){let m=o.hx+e-Math.abs(h),b=o.hz+e-Math.abs(p);if(!(m>$o)||!(b>$o))continue;m<b?(f=m,d=h<0?-1:1):(f=b,_=p<0?-1:1)}else{let m=Math.sqrt(h*h+p*p);if(f=o.r+e-m,!(f>$o))continue;m>1e-9?(d=h/m,_=p/m):d=1}let g=!P0(n)||o.y-e>=n+e;c<=f&&(c<=u||!g)?i[1]+=c:g&&u<f&&u<c?i[1]-=u:(i[0]+=d*f,i[2]+=_*f),s=r=!0}if(!s)break}return r}var TE=[new w(0,1,0),new w(1,.35,0).normalize(),new w(-.3,.4,1).normalize()],wE=["#vistas",".barra","#pasos","#b-sonido"],AE=[".acciones","#pista",".zona-conocer","#reto-reloj","#kit-reto-campo","#pasos"],I0=["#pasos"];function D0({camara:i,controles:e,lienzo:t,mallas:n,lejos:r,volver:a,activo:s=()=>!0,libre:l=()=>!0,margen:o=1.25,pegado:c=.028,marco:u=!1,cambio:h=()=>{}}){let p={a:0,b:0,ta:0,tb:0,t:-1e9,puesto:!1,aspecto:0};function f(){let C=t.getBoundingClientRect();if(!C.width||!C.height)return null;let G=B=>{let tt=document.querySelector(B);if(!tt||tt.hidden||tt.closest("[hidden]"))return null;let gt=tt.getBoundingClientRect(),Ye=C.left+C.width*.3,Ut=C.right-C.width*.3;return gt.width&&gt.height&&gt.right>Ye&&gt.left<Ut&&gt.bottom>C.top&&gt.top<C.bottom?gt:null},Z=C.top+C.height*.5,me=B=>(B.top+B.bottom)/2,we=B=>{let tt=0,gt=C.height;for(let Ye of wE){let Ut=I0.includes(Ye);if(Ut&&!B)continue;let Gt=G(Ye);Gt&&(Ut?me(Gt)<Z:Gt.top-C.top<C.height*.5)&&(tt=Math.max(tt,Gt.bottom-C.top+6))}for(let Ye of AE){let Ut=I0.includes(Ye);if(Ut&&!B)continue;let Gt=G(Ye);Gt&&(Ut?me(Gt)>=Z:Gt.bottom-C.top>C.height*.5)&&(gt=Math.min(gt,Gt.top-C.top-6))}return{a:tt,b:gt}},Pe=we(!0);return Pe.b-Pe.a<C.height*.3&&(Pe=we(!1)),Pe.b-Pe.a<C.height*.3?{a:0,b:C.height}:Pe}function d(){let C=t.clientWidth,G=t.clientHeight;if(!(!C||!G)){if(p.a<=.5&&Math.abs(p.b-G)<=.5)i.clearViewOffset(),i.aspect=C/G,p.puesto=!1;else{let Z=Math.max(1,p.b-p.a);i.aspect=C/Z,i.setViewOffset(C,Z,0,-p.a,C,G),p.puesto=!0}p.aspecto=i.aspect,i.updateProjectionMatrix(),h()}}function _(C){if(C-p.t>160){p.t=C;let we=f();we&&(p.b||(p.a=we.a,p.b=we.b),p.ta=we.a,p.tb=we.b)}let G=(we,Pe)=>Math.abs(we-Pe)<.5,Z=G(p.a,p.ta)?p.ta:p.a+(p.ta-p.a)*.22,me=G(p.b,p.tb)?p.tb:p.b+(p.tb-p.b)*.22;(Z!==p.a||me!==p.b||Math.abs(i.aspect-p.aspecto)>1e-6)&&(p.a=Z,p.b=me,d())}function g(){p.a=0,p.b=0,p.t=-1e9,p.puesto&&(i.clearViewOffset(),p.puesto=!1)}let m=new Oi,b=new w,v=new w,x=new vt,y={rescates:0,sacadas:0,cajasRotas:0,dobles:0,encuadres:0,agarres:0,selecciones:0},M=!1,S=0,L=0,N=-1e9,R=null,H=null,O=-1/0,I=null,V=-1/0,q=[0,0,0];e.zoomToCursor=!0,t.addEventListener("pointerdown",C=>{e.enablePan=C.pointerType==="mouse"},{capture:!0});let K=new w(1e9,0,0);function k(){e.maxDistance=Math.max(e.minDistance*2,r()*o)}function X(C,G,Z){v.subVectors(G,C);let me=v.length();return m.set(C,v.divideScalar(me)),m.near=0,m.far=me,m.intersectObjects(Z,!1).length}function ae(C=n(),G=i.position){if(!C.length)return!1;for(let Z of TE)if(b.copy(G).addScaledVector(Z,4),X(b,G,C)<=X(G,b,C))return!1;return!0}function ce(C=n()){return C.length?(i.getWorldDirection(v),m.set(i.position,v),m.near=0,m.far=c,m.intersectObjects(C,!1).length>0):!1}function Se(){let C=n(),G=new vt,Z=new w,me=new Oi,we={dentro:null,pegada:null};for(let Pe of C){if(G.setFromObject(Pe),G.isEmpty())continue;let B=G.max.x-G.min.x>.03&&G.max.z-G.min.z>.03;G.getCenter(Z),me.set(Z.clone().setY(G.max.y+.05),new w(0,-1,0));let tt=me.intersectObject(Pe,!1)[0];me.set(Z.clone().setY(G.min.y-.05),new w(0,1,0));let gt=me.intersectObject(Pe,!1)[0];if(tt){if(!we.pegada&&B&&(we.pegada={p:[tt.point.x+5e-4,tt.point.y+.012,tt.point.z],t:[tt.point.x,tt.point.y-.2,tt.point.z]}),!we.dentro&&gt&&tt.point.y-gt.point.y>.004){let Ye=tt.point.clone().lerp(gt.point,.5);ae(C,Ye)&&(we.dentro={p:Ye.toArray(),t:[Ye.x+.1,Ye.y-.08,Ye.z+.08]})}if(we.dentro&&we.pegada)break}}return we}let J=(C,G)=>!!l({clientX:C,clientY:G}),ue=()=>i.position.distanceTo(e.target);function he(C){if(u&&_(C),R){ct(C);return}if(C-N>2e3){N=C,x.makeEmpty();for(let Z of n())x.expandByObject(Z);x.isEmpty()?O=-1/0:(O=x.min.y,x.expandByScalar(x.getSize(b).length()*.1),x.min.y=O)}if(!x.isEmpty()&&!(Number.isFinite(x.min.lengthSq())&&Number.isFinite(x.max.lengthSq()))&&(x.makeEmpty(),O=-1/0,y.cajasRotas++),x.isEmpty()||e.target.clamp(x.min,x.max),I){let Z=null;try{Z=I()}catch{}Array.isArray(Z)&&(q[0]=i.position.x,q[1]=i.position.y,q[2]=i.position.z,L0(q,Math.max(.012,(i.near||.01)*1.5),Z,V)&&(i.position.set(q[0],q[1],q[2]),i.lookAt(e.target),y.sacadas++,h()))}if(M||!s()||C-S<220||(S=C,K.distanceToSquared(i.position)<1e-10&&!L))return;K.copy(i.position);let G=n();de()||ae(G)||ce(G)?++L>=2&&(L=0,y.rescates++,a()):L=0}let de=()=>i.position.y<O-1e-4;e.addEventListener("start",()=>{M=!0,R=null}),e.addEventListener("end",()=>{M=!1,K.set(1e9,0,0)});let ge=new Set,fe=null,be=null;t.addEventListener("pointerdown",C=>{ge.add(C.pointerId),fe=ge.size===1?{x:C.clientX,y:C.clientY,t:performance.now(),id:C.pointerId}:null,ge.size>1&&(be=null)});let Le=C=>{ge.delete(C.pointerId),fe?.id===C.pointerId&&(fe=null)};t.addEventListener("pointercancel",Le),t.addEventListener("pointerup",C=>{let G=fe;Le(C);let Z=performance.now();if(!G||G.id!==C.pointerId||Z-G.t>300||Math.hypot(C.clientX-G.x,C.clientY-G.y)>10){be=null;return}let me=C.pointerType==="mouse";if(be&&Z-be.t<380&&Math.hypot(C.clientX-be.x,C.clientY-be.y)<36){if(be=null,H?.ocupada())return;if(!me&&T){U();return}if(!me&&te(C.clientX,C.clientY)){re(C.clientX,C.clientY);return}let we=me?Te(C.clientX,C.clientY):null;(we||l(C))&&setTimeout(()=>{s()!==!1&&(we?Fe(we):(y.dobles++,a()))},0);return}be={x:C.clientX,y:C.clientY,t:Z}});let Oe=20,se=Es("#2f7fd0"),pe=()=>document.getElementById("b-conocer")?.getAttribute("aria-pressed")==="true",F=(C,G)=>document.elementFromPoint(C,G)===t,te=(C,G)=>!pe()&&!J(C,G),E=null,T=null,D=new Set;function W(C,G){for(let Z=5;Z<=Oe;Z+=5)for(let me=0;me<12;me++){let we=C+Z*Math.cos(me*Math.PI/6),Pe=G+Z*Math.sin(me*Math.PI/6);if(F(we,Pe)&&te(we,Pe))return[we,Pe]}return null}function z(C,G,Z,me,we=G.timeStamp){let Pe=new PointerEvent(C,{pointerId:G.pointerId,pointerType:G.pointerType,isPrimary:G.isPrimary,clientX:Z,clientY:me,button:G.button,buttons:C==="pointerup"||C==="pointercancel"?0:1,pressure:G.pressure,width:G.width,height:G.height,bubbles:!0,cancelable:!0,composed:!0});Object.defineProperty(Pe,"timeStamp",{value:we}),t.dispatchEvent(Pe)}let Y=C=>{C.stopImmediatePropagation(),C.cancelable&&C.preventDefault()},ee=C=>C.isTrusted&&C.pointerType!=="mouse";function U(){if(T){for(let C of T.hulls)C.removeFromParent();T=null,h()}}function re(C,G){let Z=t.getBoundingClientRect();m.near=0,m.far=1/0,m.setFromCamera(new ie((C-Z.left)/Z.width*2-1,-(G-Z.top)/Z.height*2+1),i);let me=m.intersectObjects(n(),!1)[0];if(!me)return;U();let we=ye(me.object);T={o:we,malla:me.object,local:me.object.worldToLocal(me.point.clone()),hulls:[]},we.traverse(Pe=>{Pe.isMesh&&Pe.visible&&Pe.material?.visible!==!1&&Pe.raycast===ot.prototype.raycast&&T.hulls.push(Hi(Pe,.0018,se))});for(let Pe of T.hulls)Pe.renderOrder=3;y.selecciones++,h()}function _e(){let C=T.malla.localToWorld(T.local.clone()).project(i),G=t.getBoundingClientRect();return C.z>1?null:[G.left+(C.x+1)/2*G.width,G.top+(1-C.y)/2*G.height]}addEventListener("pointerdown",C=>{if(!ee(C)||(D.add(C.pointerId),C.target!==t)||H?.atiende(C))return;if(D.size>1){if(E&&!E.espera&&!E.movio&&z("pointercancel",E.ev0,E.ev0.clientX+E.dx,E.ev0.clientY+E.dy),E&&(E.espera||!E.movio)){let we=E;E=null,z("pointerdown",we.ev0,we.ev0.clientX,we.ev0.clientY)}return}let G=C.clientX,Z=C.clientY;if(te(G,Z))return;let me=W(G,Z);if(me){Y(C),y.agarres++,E={ev0:C,dx:me[0]-G,dy:me[1]-Z,espera:!1},z("pointerdown",C,me[0],me[1]);return}T&&(Y(C),E={ev0:C,dx:0,dy:0,espera:!0})},!0),addEventListener("pointermove",C=>{if(!(!E||!ee(C)||C.pointerId!==E.ev0.pointerId)){if(Y(C),!E.movio&&Math.hypot(C.clientX-E.ev0.clientX,C.clientY-E.ev0.clientY)>6&&(E.movio=!0),E.espera){if(Math.hypot(C.clientX-E.ev0.clientX,C.clientY-E.ev0.clientY)<=6)return;let G=T&&_e();if(!G){E=null;return}E.espera=!1,E.dx=G[0]-E.ev0.clientX,E.dy=G[1]-E.ev0.clientY,y.agarres++,z("pointerdown",E.ev0,G[0],G[1],C.timeStamp)}z("pointermove",C,C.clientX+E.dx,C.clientY+E.dy)}},!0);let xe=C=>{if(!ee(C)||(D.delete(C.pointerId),!E||C.pointerId!==E.ev0.pointerId))return;Y(C);let G=E;if(E=null,G.espera){C.type==="pointerup"&&U();return}z(C.type,C,C.clientX+G.dx,C.clientY+G.dy)};addEventListener("pointerup",xe,!0),addEventListener("pointercancel",xe,!0);let oe=new vt,We=C=>oe.setFromObject(C).isEmpty()?0:oe.getSize(b).length();function ye(C){oe.makeEmpty();for(let me of n())oe.expandByObject(me);let G=oe.isEmpty()?0:oe.getSize(b).length(),Z=C;for(;Z.parent&&!Z.parent.isScene;)Z=Z.parent;if(G&&We(Z)>G*.6)for(Z=C;Z.parent&&!Z.parent.isScene&&We(Z.parent)<G*.3;)Z=Z.parent;return Z}function Te(C,G){let Z=t.getBoundingClientRect();m.near=0,m.far=1/0,m.setFromCamera(new ie((C-Z.left)/Z.width*2-1,-(G-Z.top)/Z.height*2+1),i);let me=m.intersectObjects(n(),!1)[0];return me?ye(me.object):null}function ct(C){let G=R;G.inicio==null&&(G.inicio=C);let Z=G.dur?Math.min(1,(C-G.inicio)/G.dur):1,me=1-Math.pow(1-Z,3);i.position.lerpVectors(G.p0,G.p,me),e.target.lerpVectors(G.t0,G.t,me),i.lookAt(e.target),Z>=1&&(R=null,Yp(e)),h()}function Fe(C){let G=Ce({objetos:[C],margen:.8});if(!G)return;let Z=Math.max(G.d,e.minDistance*1.02),me=i.position.clone().sub(e.target).normalize();y.encuadres++,ve({p:G.t.clone().addScaledVector(me,Z),t:G.t})}function ve(C,G=450){e.dispatchEvent({type:"start"}),e.dispatchEvent({type:"end"}),R={p0:i.position.clone(),t0:e.target.clone(),p:C.p.clone(),t:C.t.clone(),inicio:null,dur:G},h()}function ke(C){let G=t.getBoundingClientRect(),Z=1/0,me=1/0,we=-1/0,Pe=-1/0;i.updateMatrixWorld();for(let B of _t([C])){$e.copy(B).project(i);let tt=G.left+($e.x+1)/2*G.width,gt=G.top+(1-$e.y)/2*G.height;Z=Math.min(Z,tt),we=Math.max(we,tt),me=Math.min(me,gt),Pe=Math.max(Pe,gt)}return[Z,me,we,Pe]}let Be=new Bt,$e=new w,rt=new vt;function xt(C=[]){let G=t.getBoundingClientRect(),Z=f()||{a:0,b:G.height};for(let me of C)for(let we of document.querySelectorAll(me)){if(we.hidden||we.closest("[hidden]"))continue;let Pe=we.getBoundingClientRect();!Pe.width||!Pe.height||Pe.bottom<=G.top||Pe.top>=G.bottom||((Pe.top+Pe.bottom)/2<G.top+G.height/2?Z.a=Math.max(Z.a,Pe.bottom-G.top+6):Z.b=Math.min(Z.b,Pe.top-G.top-6))}return Z.b-Z.a<G.height*.3?{a:0,b:G.height}:Z}let _t=C=>{let G=[];for(let Z of C)if(Z&&(rt.setFromObject(Z),!rt.isEmpty()))for(let me=0;me<8;me++)G.push(new w(me&1?rt.max.x:rt.min.x,me&2?rt.max.y:rt.min.y,me&4?rt.max.z:rt.min.z));return G};function Ce({objetos:C=n(),dir:G=null,margen:Z=.92,evitar:me=[]}={}){let we=_t(C);if(!we.length)return null;let Pe=new vt().setFromPoints(we),B=Pe.getCenter(new w),tt=G?new w(...G).normalize():i.position.clone().sub(e.target).normalize(),gt=t.clientWidth,Ye=t.clientHeight,Ut=xt(me),Gt=Math.max(1,Ut.b-Ut.a);Be.fov=i.fov,Be.aspect=gt/Gt,Be.near=.005,Be.far=50,Be.updateProjectionMatrix();let dt=Si=>{let un=ii=>(Be.position.copy(Si).addScaledVector(tt,ii),Be.lookAt(Si),Be.updateMatrixWorld(),we.every(Bn=>($e.copy(Bn).project(Be),$e.z<1&&Math.abs($e.x)<=Z&&Math.abs($e.y)<=Z))),Ei=.02,ni=20;for(let ii=0;ii<36;ii++){let Bn=(Ei+ni)/2;un(Bn)?ni=Bn:Ei=Bn}return un(ni),ni},Zt=B.clone(),Vt=dt(Zt);for(let Si=0;Si<4;Si++){let un=1/0,Ei=-1/0,ni=1/0,ii=-1/0;for(let Il of we)$e.copy(Il).project(Be),un=Math.min(un,$e.x),Ei=Math.max(Ei,$e.x),ni=Math.min(ni,$e.y),ii=Math.max(ii,$e.y);let Bn=(un+Ei)/2,ks=(ni+ii)/2;if(Math.abs(Bn)<.01&&Math.abs(ks)<.01)break;let zs=2*Math.tan(Tn.degToRad(Be.fov)/2)*Vt,Xr=new w().setFromMatrixColumn(Be.matrixWorld,0),Ll=new w().setFromMatrixColumn(Be.matrixWorld,1);Zt.addScaledVector(Xr,Bn*zs*Be.aspect/2).addScaledVector(Ll,ks*zs/2),Vt=dt(Zt)}let cn=u?f()||{a:0,b:Ye}:{a:0,b:Ye},qr=Math.max(1,cn.b-cn.a);if(Math.abs(Ut.a-cn.a)>.5||Math.abs(Ut.b-cn.b)>.5){Vt=Vt*qr/Gt;let Si=new w().setFromMatrixColumn(Be.matrixWorld,1),un=2*Math.tan(Tn.degToRad(i.fov)/2)*Vt;Zt.addScaledVector(Si,((Ut.a+Ut.b)/2-(cn.a+cn.b)/2)/qr*un)}return Vt*1.02>e.maxDistance&&(e.maxDistance=Vt*1.05),{p:Zt.clone().addScaledVector(tt,Vt),t:Zt,d:Vt}}function Ze({objetos:C=n(),evitar:G=[],holgura:Z=2}={}){let me=t.getBoundingClientRect(),we=xt(G),Pe=[];i.updateMatrixWorld();for(let B of C)if(B)for(let tt of _t([B])){$e.copy(tt).project(i);let gt=($e.x+1)/2*me.width,Ye=(1-$e.y)/2*me.height;if($e.z>1||gt<-Z||gt>me.width+Z||Ye<we.a-Z||Ye>we.b+Z){Pe.push(B.name||"(sin nombre)");break}}return Pe}return k(),Object.assign(y,{limites:k,revisar:he,sinMarco:g,dentro:ae,pegada:ce,bajoLaMesa:de,suelo:()=>O,posesDePrueba:Se,libreEn:J,distancia:ue,marco:()=>({a:p.a,b:p.b}),medirMarco:f,verTodo:Ce,cortadas:Ze,mallas:n,objetoDe:ye,objetoEn:Te,pantallaDe:ke,ir:ve,viajando:()=>!!R,seleccion:()=>T?.o.name??null,soltarSeleccion:U,conMano:C=>{H=C},conSolidos:(C,G)=>{I=typeof C=="function"?C:null,V=typeof G=="number"?G:-1/0}})}var w2=new Ir,A2=new w;function Yp(i){let e=i.object,t=e.position.clone(),n=i.target.clone(),r=i.enableDamping;i.enableDamping=!1,i.update(),e.position.copy(t),i.target.copy(n),i.update(),e.lookAt(n),i.enableDamping=r}var R2=new Bt;function N0({contenedor:i,camara:e,lienzo:t}){let n=document.createElement("div");n.className="kit-senal",n.hidden=!0,n.setAttribute("aria-hidden","true"),n.innerHTML='<svg viewBox="0 0 40 48"><path d="M20 4v30M8 24l12 14 12-14"/></svg>',i.appendChild(n);let r=new w,a=[],s=[],l=null,o=null,c=0;function u(_){o=null,cancelAnimationFrame(c),delete n.dataset.viaja,l=_&&_.length?_:null,l||(n.hidden=!0)}function h(_){let g=typeof _=="function"?_():_;if(!g)return null;if(g.getBoundingClientRect){if(g.hidden||g.closest?.("[hidden]"))return null;let m=g.getBoundingClientRect();return m.width||m.height?{x:m.left+m.width/2,y:m.top}:null}return Number.isFinite(g.x)&&Number.isFinite(g.y)?g:null}function p(_,{hacia:g=null,ciclo:m=1700}={}){if(l=null,cancelAnimationFrame(c),o=_?{que:_,hacia:g,ciclo:m,t0:performance.now()}:null,!o){n.hidden=!0,delete n.dataset.viaja;return}n.dataset.viaja=g?"1":"0";let b=()=>{o&&(f(),c=requestAnimationFrame(b))};b()}function f(_=performance.now()){let g=h(o.que),m=o.hacia?h(o.hacia):null;if(!g){n.hidden=!0;return}let b=g.x,v=g.y-6;if(m){let M=(_-o.t0)%o.ciclo/o.ciclo,S=Math.min(1,Math.max(0,(M-.15)/.6)),L=S*S*(3-2*S);b=g.x+(m.x-g.x)*L,v=g.y-6+(m.y-g.y)*L}let x=(n.parentElement||i).getBoundingClientRect(),y=22;b=Math.min(x.right-y,Math.max(x.left+y,b)),v=Math.min(x.bottom-4,Math.max(x.top+50,v)),n.hidden=!1,n.style.left=`${b-x.left}px`,n.style.top=`${v-x.top}px`,n.style.setProperty("--giro","0deg")}function d(){if(o){f();return}if(!l||!e||!t){n.hidden=!0;return}a.length=0;for(let R of l)R.traverse(H=>{var V;let O=H.geometry;if(!O?.attributes?.position)return;O.boundingBox||O.computeBoundingBox();let I=O.boundingBox;if(!I.isEmpty()){H.updateWorldMatrix(!0,!1);for(let q=0;q<8;q++){let K=s[V=a.length]||(s[V]=new w);a.push(K.set(q&1?I.max.x:I.min.x,q&2?I.max.y:I.min.y,q&4?I.max.z:I.min.z).applyMatrix4(H.matrixWorld))}}});if(!a.length){n.hidden=!0;return}let _=t.getBoundingClientRect(),g=(n.parentElement||i).getBoundingClientRect();if(!_.width||!_.height){n.hidden=!0;return}let m=1/0,b=-1/0,v=1/0,x=-1/0,y=0;for(let R of a){if(r.copy(R).project(e),r.z>1){y++;continue}let H=(r.x+1)/2*_.width,O=(1-r.y)/2*_.height;m=Math.min(m,H),b=Math.max(b,H),v=Math.min(v,O),x=Math.max(x,O)}if(y===a.length){n.hidden=!0;return}let M=(m+b)/2,S=Math.max(v-10,(v+x)/2-24),L=0,N=30;if(M<N||M>_.width-N||S<N+26||S>_.height-N){let R=_.width/2,H=_.height/2,O=Math.min(_.width-N,Math.max(N,M)),I=Math.min(_.height-N,Math.max(N+26,S));(O!==M||I!==S+0)&&(L=Math.atan2(S-H,M-R)*180/Math.PI-90),M=O,S=I}n.hidden=!1,n.style.left=`${_.left-g.left+M}px`,n.style.top=`${_.top-g.top+S}px`,n.style.setProperty("--giro",`${L}deg`)}return{apuntar:u,apuntar2D:p,colocar:d,el:n,en2D:()=>!!o}}var RE={girar:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><ellipse class="tenue" cx="120" cy="52" rx="62" ry="20"/><rect class="tenue" x="104" y="20" width="32" height="44" rx="6"/><path d="M52 40c-10 8-10 20 2 28M48 62l6 7 8-5"/><path d="M188 40c10 8 10 20-2 28M192 62l-6 7-8-5"/></svg>',mover:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><circle class="tenue" cx="120" cy="48" r="30"/><path class="tenue" d="M120 18v12M120 66v12M90 48h12M138 48h12"/><path d="M160 20a44 44 0 0 1 0 56M166 68l-7 9-9-6"/><path d="M118 52v-16a5 5 0 0 1 10 0v14l10 3c4 1 6 4 5 8l-3 13h-20l-9-14c-2-4 3-8 7-5z"/></svg>',guia:'<svg class="kit-bienvenida-dibujo" viewBox="0 0 240 96" aria-hidden="true"><rect class="tenue" x="40" y="14" width="160" height="44" rx="10"/><path class="tenue" d="M56 30h90M56 42h60"/><path d="M120 62v14M112 70l8 9 8-9"/><circle cx="120" cy="88" r="4"/></svg>'};function O0({clave:i,tarjetas:e,pieza:t="una perilla",alCerrar:n}={}){let r=new URLSearchParams(location.search);if(!(r.get("bienvenida")==="1")){if(r.has("captura")||r.get("bienvenida")==="0")return n?.(!1),null;try{if(localStorage.getItem(i))return n?.(!1),null}catch{}}let s=e||[{dibujo:"girar",titulo:"Gíralo y acércate",texto:"Arrastra con un dedo para darle la vuelta. Con dos dedos lo acercas o lo alejas. Si te pierdes, toca dos veces o «Ver todo»."},{dibujo:"mover",titulo:"Se mueve con tu mano",texto:`Pon el dedo sobre ${t} y arrástralo: se mueve como en el de verdad.`},{dibujo:"guia",titulo:"¿Primera vez? Toca «Guíame»",texto:"Te dice qué pieza tocar, paso a paso, y una flecha te la señala."}],l=document.createElement("section");l.className="kit-bienvenida",l.id="bienvenida",l.setAttribute("role","dialog"),l.setAttribute("aria-modal","true"),l.setAttribute("aria-labelledby","bienvenida-titulo"),l.innerHTML=`<div class="kit-bienvenida-panel"><div id="bienvenida-dibujo"></div><p class="kit-bienvenida-num" id="bienvenida-num"></p>
    <h2 id="bienvenida-titulo"></h2><p class="kit-bienvenida-texto" id="bienvenida-texto"></p>
    <div class="kit-bienvenida-botones"><button type="button" class="boton" id="bienvenida-saltar">Saltar</button>
    <button type="button" class="boton principal" id="bienvenida-sig">Siguiente</button></div></div>`,document.body.appendChild(l);let o=p=>l.querySelector("#"+p),c=0,u=()=>{let p=s[c];o("bienvenida-dibujo").innerHTML=RE[p.dibujo]||"",o("bienvenida-num").textContent=`${c+1} de ${s.length}`,o("bienvenida-titulo").textContent=p.titulo,o("bienvenida-texto").textContent=p.texto,o("bienvenida-sig").textContent=c===s.length-1?"Empezar":"Siguiente",o("bienvenida-saltar").hidden=c===s.length-1},h=p=>{l.remove();try{localStorage.setItem(i,"1")}catch{}n?.(p)};return o("bienvenida-sig").addEventListener("click",()=>{c===s.length-1?h(!0):(c++,u())}),o("bienvenida-saltar").addEventListener("click",()=>h(!1)),l.addEventListener("keydown",p=>{p.key==="Escape"&&h(!1)}),u(),o("bienvenida-sig").focus(),{cerrar:h,el:l}}var F0=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?l(e):l(i),a,s=WebAssembly.instantiate(r,{}).then(function(m){a=m.instance,a.exports.__wasm_call_ctors()});function l(m){for(var b=new Uint8Array(m.length),v=0;v<m.length;++v){var x=m.charCodeAt(v);b[v]=x>96?x-97:x>64?x-39:x+4}for(var y=0,v=0;v<m.length;++v)b[y++]=b[v]<60?n[b[v]]:(b[v]-60)*64+b[++v];return b.buffer.slice(0,y)}function o(m,b,v,x,y,M,S){var L=m.exports.sbrk,N=x+3&-4,R=L(N*y),H=L(M.length),O=new Uint8Array(m.exports.memory.buffer);O.set(M,H);var I=b(R,x,y,H,M.length);if(I==0&&S&&S(R,N,y),v.set(O.subarray(R,R+x*y)),L(R-L(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],p=0;function f(m){var b={object:new Worker(m),pending:0,requests:{}};return b.object.onmessage=function(v){var x=v.data;b.pending-=x.count,b.requests[x.id][x.action](x.value),delete b.requests[x.id]},b}function d(m){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+o.toString()+g.toString(),v=new Blob([b],{type:"text/javascript"}),x=URL.createObjectURL(v),y=h.length;y<m;++y)h[y]=f(x);for(var y=m;y<h.length;++y)h[y].object.postMessage({});h.length=m,URL.revokeObjectURL(x)}function _(m,b,v,x,y){for(var M=h[0],S=1;S<h.length;++S)h[S].pending<M.pending&&(M=h[S]);return new Promise(function(L,N){var R=new Uint8Array(v),H=++p;M.pending+=m,M.requests[H]={resolve:L,reject:N},M.object.postMessage({id:H,count:m,size:b,source:R,mode:x,filter:y},[R.buffer])})}function g(m){var b=m.data;self.ready.then(function(v){if(!b.id)return self.close();try{var x=new Uint8Array(b.count*b.size);o(v,v.exports[b.mode],x,b.count,b.size,b.source,v.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:x},[x.buffer])}catch(y){self.postMessage({id:b.id,count:b.count,action:"reject",value:y})}})}return{ready:s,supported:!0,useWorkers:function(m){d(m)},decodeVertexBuffer:function(m,b,v,x,y){o(a,a.exports.meshopt_decodeVertexBuffer,m,b,v,x,a.exports[c[y]])},decodeIndexBuffer:function(m,b,v,x){o(a,a.exports.meshopt_decodeIndexBuffer,m,b,v,x)},decodeIndexSequence:function(m,b,v,x){o(a,a.exports.meshopt_decodeIndexSequence,m,b,v,x)},decodeGltfBuffer:function(m,b,v,x,y,M){o(a,a.exports[u[y]],m,b,v,x,a.exports[c[M]])},decodeGltfBufferAsync:function(m,b,v,x,y){return h.length>0?_(m,b,v,u[x],c[y]):s.then(function(){var M=new Uint8Array(m*b);return o(a,a.exports[u[x]],M,m,b,v,a.exports[c[y]]),M})}}})();var Zp="codice-ajustes",_u=(...i)=>e=>i.includes(e),Jp=i=>typeof i=="boolean",Zo={estiloMano:{grupo:"mano",omision:"holograma",valida:_u("suave","cristal","holograma"),texto:"suave | cristal | holograma"},volumen:{grupo:"sonido",omision:.6,valida:i=>typeof i=="number"&&i>=0&&i<=1,texto:"número de 0 a 1"},sonidosVetados:{grupo:"sonido",avanzado:!0,omision:[],valida:i=>Array.isArray(i)&&i.length<=200&&i.every(e=>typeof e=="string"&&/^[a-z0-9~][a-z0-9/_.~-]{0,119}$/i.test(e)),texto:"lista (hasta 200) de archivos de sonido, desde interactivos/ y sin .mp3"},calidad:{grupo:"vista",avanzado:!0,omision:"auto",valida:_u("auto","ligera","media","alta"),texto:"auto | ligera | media | alta · «Forzar calidad» (solo en Avanzadas, regla del 9 dic)"},ciudad:{grupo:"lugar",omision:null,valida:i=>i===null||typeof i=="string"&&/^[a-z0-9-]{1,60}$/.test(i),texto:"null o el id de un lugar de la tabla de lugares del motor de física (solo se recuerda en el aparato)"},altitud:{grupo:"lugar",omision:null,valida:i=>i===null||typeof i=="number"&&i>=-100&&i<=5e3,texto:"null (la de la ciudad) o metros de −100 a 5000 escritos a mano"},letraGrande:{grupo:"vista",omision:!1,valida:Jp,texto:"true | false"},altoContraste:{grupo:"vista",omision:!1,valida:Jp,texto:"true | false"},colores:{grupo:"vista",omision:"normal",valida:_u("normal","rojo-verde","azul-amarillo"),texto:"normal | rojo-verde | azul-amarillo (qué colores se confunden; los que son contenido, como el pH o la flama, no cambian)"},reducirMovimiento:{grupo:"vista",omision:"auto",valida:_u("auto","si","no"),texto:"auto (el del sistema) | si | no"},modoClase:{grupo:"clase",omision:!1,valida:Jp,texto:"true | false · «Modo clase / Preparar para proyector»: entre otras cosas quita la mano"}},bu={volumen:"codice-volumen",estiloMano:"cv-manos-estilo"},U0=()=>{try{return typeof localStorage<"u"?localStorage:null}catch{return null}},Ts=i=>Array.isArray(i)?i.slice():i,B0=(i,e)=>JSON.stringify(i)===JSON.stringify(e);function k0(){let i={},e={},t=U0();try{e=JSON.parse(t?.getItem(Zp)||"{}")||{}}catch{e={}}for(let[n,r]of Object.entries(Zo)){let a=e[n];if(n==="modoClase"&&a===void 0&&e.proyector!==void 0&&(a=e.proyector),(a===void 0||!r.valida(a))&&bu[n]&&t)try{let s=t.getItem(bu[n]);s!==null&&(a=n==="volumen"?parseFloat(s):s)}catch{}i[n]=a!==void 0&&r.valida(a)?Ts(a):Ts(r.omision)}return i}var Vi=k0(),$p=new Set;function CE(){let i=U0();if(i)try{i.setItem(Zp,JSON.stringify({v:1,...Vi})),i.setItem(bu.volumen,String(Vi.volumen)),i.setItem(bu.estiloMano,Vi.estiloMano)}catch{}}function z0(i,e){for(let t of i)for(let n of $p)if(!n.clave||n.clave===t.clave)try{n.fn({...t,de:e})}catch(r){console.error("ajustes: un oyente falló",r)}}function vu(i){if(!Zo[i])throw new Error(`ajustes: no existe «${i}». Hay: ${Object.keys(Zo).join(", ")}`);return Ts(Vi[i])}function PE(i){let e=[];for(let[t,n]of Object.entries(i||{})){let r=Zo[t];if(!r){console.warn(`ajustes: no existe «${t}»`);continue}if(!r.valida(n)){console.warn(`ajustes: «${t}» no acepta ${JSON.stringify(n)} (${r.texto})`);continue}B0(Vi[t],n)||(e.push({clave:t,valor:Ts(n),antes:Vi[t]}),Vi[t]=Ts(n))}return e.length&&(CE(),z0(e,"aqui")),e.map(t=>t.clave)}var G0=(i,e)=>PE({[i]:e}).length>0;function H0(i,e){let t={fn:i,clave:e};return $p.add(t),()=>$p.delete(t)}typeof window<"u"&&window.addEventListener&&window.addEventListener("storage",i=>{if(i.key!==Zp)return;let e=k0(),t=[];for(let n of Object.keys(Zo))B0(e[n],Vi[n])||t.push({clave:n,valor:Ts(e[n]),antes:Vi[n]});Vi=e,t.length&&z0(t,"otra-pestana")});var ze=null,_i=null,tl=null,K0=null,Qo=null,jn=!1,IE=!1,kr=vu("volumen"),yu=()=>kr,Y0=i=>i*i*1.1;function J0(i){kr=Math.min(1,Math.max(0,i)),tl&&tl.gain.setTargetAtTime(Y0(kr),ze.currentTime,.03);let e=document.getElementById("volumen");e&&+e.value!==Math.round(kr*100)&&(e.value=String(Math.round(kr*100)))}function DE(i){J0(i),G0("volumen",kr)}H0(i=>J0(i.valor),"volumen");var _a=()=>jn;function $0(){if(!ze){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;ze=new i,_i=ze.createGain(),_i.gain.value=0;let e=ze.createBiquadFilter(),t=ze.createBiquadFilter(),n=ze.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,tl=ze.createGain(),tl.gain.value=Y0(kr),_i.connect(e).connect(t).connect(n).connect(tl).connect(ze.destination);let r=ze.sampleRate,a=ze.createBuffer(1,r,r),s=a.getChannelData(0);for(let l=0;l<r;l++)s[l]=Math.random()*2-1;K0=a}jn=!jn,jn&&(ze.resume?.(),WE()),_i.gain.setTargetAtTime(jn?1:0,ze.currentTime,.015),XE();for(let i of Object.keys(As))tf(i);return jn}var Z0=new URL("./sonidos/",new URL("../../kit/sonido.js",import.meta.url).href),NE=["perilla","interruptor","clic","vidrio","agua","flama","hervor"],nl={},As={},xu={},OE=.2;function FE(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,OE/n):1}var Q0={},el={};function UE(i){let e=i.getChannelData(0),t=i.sampleRate,n=Math.max(1,Math.round(t*.005)),r=Math.floor(e.length/n),a=new Float32Array(r),s=0;for(let p=0;p<r;p++){let f=0;for(let d=p*n;d<(p+1)*n;d++)f+=e[d]*e[d];a[p]=Math.sqrt(f/n),s=Math.max(s,a[p])}let l=s*.02,o=18,c=[],u=-1,h=0;for(let p=0;p<=r;p++)if(p<r&&a[p]>l)u<0&&(u=p),h=0;else if(u>=0&&(++h>=o||p===r)){let d=p-h+1;(d-u)*.005>=.012&&c.push([Math.max(0,u-1)*.005,(d-u+3)*.005]),u=-1,h=0}return c.length>1?c:null}function BE(i){let e=Q0[i];if(!e)return null;let t=Math.floor(Math.random()*(e.length-1));return t>=(el[i]??-1)&&el[i]!==void 0&&t++,el[i]=t%e.length,e[el[i]]}var kE=new URL("../",new URL("../../kit/sonido.js",import.meta.url).href),zE="codice-sonidos-elegidos",e_={},GE=i=>i.includes("/")?new URL(i+".mp3",kE):new URL(i+".mp3",Z0),HE=i=>e_[i]||t_[i]?.archivo;function VE(){let i={};try{i=JSON.parse(localStorage.getItem(zE)||"{}")||{}}catch{}return fetch(new URL("elecciones.json",Z0)).then(e=>e.ok?e.json():{}).catch(()=>({})).then(e=>{e_={...e.elecciones||{},...i}})}var V0=!1,jE=null;function j0(i){return!i||nl[i]||Qp[i]?Qp[i]:Qp[i]=fetch(GE(i)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>ze.decodeAudioData(e,t,n))).then(e=>{nl[i]=e,xu[i]=FE(e);let t=UE(e);t&&(Q0[i]=t),(window.__sonidosReales||(window.__sonidosReales=[])).push(i);for(let n of Object.keys(As))tf(n)}).catch(()=>{})}var Qp={};function WE(){if(!(V0||!ze)){V0=!0;for(let i of NE)j0(i);(jE=VE()).then(()=>{for(let i of Object.keys(t_))j0(HE(i))})}}var t_={};function gr(i,{gan:e=1,tono:t=1,desde:n=0,dur:r=0,cuando:a=0,toma:s=!1}={}){let l=nl[i];if(!l)return!1;if(zr>=n_)return!0;e*=xu[i]||1;let o=ze.currentTime+a,c=ze.createBufferSource(),u=ze.createGain();c.buffer=l,c.playbackRate.value=t,zr++,c.onended=()=>{zr--};let h=s?BE(i):null;if(h){let p=h[1]/t;return u.gain.setValueAtTime(e,o),u.gain.setValueAtTime(e,o+Math.max(0,p-.012)),u.gain.linearRampToValueAtTime(1e-4,o+p),c.connect(u).connect(_i),c.start(o,h[0],h[1]+.01),(window.__tomas||(window.__tomas=[])).push(`${i}#${el[i]}`),!0}return r?(u.gain.setValueAtTime(1e-4,o),u.gain.linearRampToValueAtTime(e,o+.04),u.gain.setValueAtTime(e,o+r-.08),u.gain.linearRampToValueAtTime(1e-4,o+r)):u.gain.value=e,c.connect(u).connect(_i),r?c.start(o,n,r+.02):c.start(o,n),!0}function Mu(i,e,t=1){let n=As[i]||(As[i]={on:!1,vol:1,nodo:null});n.on===!!e&&n.vol===t||(n.on=!!e,n.vol=t,tf(i))}function tf(i){let e=As[i];if(!e||!ze)return;let t=jn&&e.on&&nl[i];if(t&&!e.nodo){let n=ze.createBufferSource(),r=ze.createGain(),a=nl[i];n.buffer=a,n.loop=!0,n.loopStart=.15,n.loopEnd=Math.max(.3,a.duration-.15),r.gain.setValueAtTime(1e-4,ze.currentTime),r.gain.setTargetAtTime(e.vol*.6*(xu[i]||1),ze.currentTime,.12),n.connect(r).connect(_i),n.start(0,.15),e.nodo={f:n,g:r},wn("bucle:"+i)}else if(t&&e.nodo)e.nodo.g.gain.setTargetAtTime(e.vol*.6*(xu[i]||1),ze.currentTime,.12);else if(!t&&e.nodo){let{f:n,g:r}=e.nodo;e.nodo=null,r.gain.setTargetAtTime(1e-4,ze.currentTime,.08),n.stop(ze.currentTime+.5)}}function wn(i){(window.__sonidos||(window.__sonidos=[])).push(i)}var n_=8,W0={},zr=0;function qE(i,e){let t=performance.now();return t-(W0[i]??-1e9)<e?!1:(W0[i]=t,!0)}function mn(i,{f:e=2e3,q:t=3,dur:n=.03,gan:r=.4,tipo:a="bandpass"}={}){let s=ze.createBufferSource(),l=ze.createBiquadFilter(),o=ze.createGain();s.buffer=K0,l.type=a,l.frequency.value=e,l.Q.value=t,o.gain.setValueAtTime(r,i),o.gain.exponentialRampToValueAtTime(1e-4,i+n),s.connect(l).connect(o).connect(_i),zr++,s.onended=()=>{zr--},s.start(i,Math.random()*.5,n+.02)}function ma(i,{f:e=800,dur:t=.06,gan:n=.2,forma:r="sine"}={}){let a=ze.createOscillator(),s=ze.createGain();a.type=r,a.frequency.value=e,s.gain.setValueAtTime(n,i),s.gain.exponentialRampToValueAtTime(1e-4,i+t),a.connect(s).connect(_i),zr++,a.onended=()=>{zr--},a.start(i),a.stop(i+t+.02)}var Fn=(i,e=90)=>jn&&ze&&ze.state!=="closed"&&zr<n_&&qE(i,e),Wn={revolver(){if(!Fn("revolver",150)||(wn("revolver"),gr("clic",{gan:.8,tono:.8})))return;let i=ze.currentTime;mn(i,{f:2600,q:5,dur:.025,gan:.55}),ma(i,{f:950,dur:.045,gan:.18,forma:"triangle"}),mn(i+.035,{f:3400,q:6,dur:.015,gan:.2})},trinquete(i=.5){if(!Fn("trinquete",45)||(wn("trinquete"),gr("perilla",{gan:.2+.25*Math.min(1,i),tono:.92+Math.random()*.16})))return;let e=ze.currentTime;mn(e,{f:3200+Math.random()*600,q:7,dur:.012,gan:.06+.14*Math.min(1,i)})},interruptor(){if(!Fn("interruptor",90)||(wn("interruptor"),gr("interruptor",{gan:.8})))return;let i=ze.currentTime;mn(i,{f:1800,q:2,dur:.02,gan:.5}),ma(i,{f:180,dur:.05,gan:.25}),mn(i+.012,{f:4200,q:4,dur:.012,gan:.2})},pinza(){if(!Fn("pinza",120)||(wn("pinza"),gr("clic",{gan:.6,tono:1.15})))return;let i=ze.currentTime;mn(i,{f:3e3,q:4,dur:.02,gan:.5}),ma(i,{f:1250,dur:.07,gan:.12,forma:"triangle"}),mn(i+.02,{f:5200,q:5,dur:.01,gan:.15})},vidrio(){if(!Fn("vidrio",200)||(wn("vidrio"),gr("vidrio",{gan:.6})))return;let i=ze.currentTime;mn(i,{f:3200,q:3,dur:.02,gan:.15,tipo:"bandpass"});for(let[e,t,n]of[[2390,.06,.35],[3710,.035,.25]])ma(i+.003,{f:e,dur:n,gan:t});mn(i+.06,{f:3e3,q:6,dur:.012,gan:.05})},crujido(){if(!Fn("crujido",500))return;wn("crujido");let i=ze.currentTime;for(let e=0;e<14;e++){let t=.02*e+Math.random()*.025;mn(i+t,{f:1600+Math.random()*1800,q:1.5,dur:.01+Math.random()*.02,gan:.1+Math.random()*.15,tipo:"bandpass"})}ma(i,{f:2400,dur:.18,gan:.03})},pesa(){if(!Fn("pesa",90)||(wn("pesa"),gr("clic",{gan:.7,tono:.95+Math.random()*.1})))return;let i=ze.currentTime;mn(i,{f:1500,q:4,dur:.018,gan:.45}),ma(i,{f:620,dur:.05,gan:.14,forma:"triangle"})},tope(i=.6){if(!Fn("tope",120))return;wn("tope");let e=ze.currentTime;mn(e,{f:700,q:1.2,dur:.04,gan:.25+.35*Math.min(1,i),tipo:"lowpass"}),ma(e,{f:140,dur:.07,gan:.2*Math.min(1,i)})},gota(i=.5){if(!Fn("gota",70))return;wn("gota");let e=ze.currentTime,t=ze.createOscillator(),n=ze.createGain(),r=900+900*i;t.type="sine",t.frequency.setValueAtTime(r,e),t.frequency.exponentialRampToValueAtTime(r*2.2,e+.05),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.18,e+.005),n.gain.exponentialRampToValueAtTime(1e-4,e+.07),t.connect(n).connect(_i),t.start(e),t.stop(e+.09)},verter(i=.5){if(!Fn("verter",100)||(wn("verter"),gr("agua",{gan:.25+.35*Math.min(1,i),desde:.3+Math.random()*1.6,dur:.32})))return;let e=ze.currentTime,t=Math.min(1,i);mn(e,{f:600+500*t,q:.8,dur:.16,gan:.05+.12*t,tipo:"bandpass"}),Math.random()<.35&&this.gota(.2+Math.random()*.5)},hervor(){if(!Fn("hervor",250))return;wn("hervor");let i=ze.currentTime;for(let e=0;e<3;e++)mn(i+Math.random()*.25,{f:300+Math.random()*500,q:3,dur:.03,gan:.12,tipo:"bandpass"})},servir(){if(Fn("servir",1200)&&(wn("servir"),!gr("agua",{gan:.6,desde:.25,dur:1.4})))for(let i=0;i<6;i++)mn(ze.currentTime+i*.12,{f:700+Math.random()*500,q:.8,dur:.16,gan:.12,tipo:"bandpass"})},vertido(){if(!Fn("vertido",400))return;wn("vertido");let i=ze.currentTime;mn(i,{f:1200,q:.7,dur:.25,gan:.2,tipo:"bandpass"})}};function XE(){if(!ze)return;let i=jn&&IE;if(i&&!Qo){let e=ze.createOscillator(),t=ze.createOscillator(),n=ze.createBiquadFilter(),r=ze.createGain();e.type="sawtooth",e.frequency.value=120,t.type="sine",t.frequency.value=240,n.type="lowpass",n.frequency.value=420,r.gain.setValueAtTime(0,ze.currentTime),r.gain.linearRampToValueAtTime(.012,ze.currentTime+.3),e.connect(n),t.connect(n),n.connect(r).connect(_i),e.start(),t.start(),Qo={o:e,o2:t,g:r},wn("zumbido")}else if(!i&&Qo){let e=Qo,t=ze.currentTime;Qo=null,e.g.gain.setTargetAtTime(0,t,.05),e.o.stop(t+.3),e.o2.stop(t+.3)}}function gn(i=10){(window.__vibraciones||(window.__vibraciones=[])).push(i);try{navigator.vibrate?.(i)}catch{}}var ws=!1,q0=0;function ga(i){ws=i,clearTimeout(q0),i&&(q0=setTimeout(()=>ga(!1),6e3)),ef()}function ef(){let i=document.getElementById("b-sonido"),e=document.getElementById("volumen")?.parentElement;if(!i||!e)return;let t=jn&&ws&&!i.hidden;if(e.hidden=!t,!t)return;let n=i.getBoundingClientRect(),r=e.offsetWidth||220;e.style.top=`${Math.round(n.bottom+6)}px`,e.style.left=`${Math.round(Math.max(8,Math.min(innerWidth-r-8,n.right-r)))}px`}function X0(){let i=document.getElementById("b-sonido");if(!i||document.getElementById("volumen"))return;let e=document.createElement("div"),t=document.createElement("label"),n=document.createElement("input"),r=document.createElement("button");e.className="volumen",e.hidden=!0,e.setAttribute("role","group"),e.setAttribute("aria-label","Sonido"),t.textContent="Volumen",t.htmlFor="volumen",n.type="range",n.id="volumen",n.min="0",n.max="100",n.step="5",n.value=String(Math.round(kr*100)),n.setAttribute("aria-label","Volumen del sonido"),n.addEventListener("input",()=>{DE(+n.value/100),ga(!0)}),n.addEventListener("change",()=>{Fn("prueba-volumen",250)&&gr("clic",{gan:.7})}),r.type="button",r.id="volumen-silenciar",r.textContent="Silenciar",r.addEventListener("click",()=>i.click()),e.append(t,n,r),i.after(e),i.addEventListener("click",a=>{if(jn&&!ws){a.stopImmediatePropagation(),a.preventDefault(),ga(!0);return}if(jn&&ws){ga(!1);return}setTimeout(()=>ga(jn),0)},!0),addEventListener("pointerdown",a=>{let s=a.target;ws&&!e.contains(s)&&!i.contains(s)&&ga(!1)},!0),addEventListener("keydown",a=>{a.key==="Escape"&&ws&&ga(!1)}),new MutationObserver(ef).observe(i,{attributes:!0,attributeFilter:["hidden","data-activo"]}),addEventListener("resize",ef)}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",X0):X0());var KE=new URL("./",new URL("../../sonidos-piezas/sonidos.js",import.meta.url).href),YE=.2,qn=null,il=null,i_=new Set,rf=new Set,nf={},a_={},r_={},JE=i=>i*i*1.1;function $E(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,YE/n):1}function ZE(){for(let i of rf)i_.has(i)||(i_.add(i),fetch(new URL(i+".mp3",KE)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>qn.decodeAudioData(e,t,n))).then(e=>{nf[i]=e,a_[i]=$E(e),(window.__sonidosPiezas||(window.__sonidosPiezas=[])).push(i)}).catch(()=>{}))}function s_(){if(!_a())return!1;if(!qn){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;qn=new i;let e=qn.createBiquadFilter(),t=qn.createBiquadFilter(),n=qn.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,il=qn.createGain(),e.connect(t).connect(n).connect(il).connect(qn.destination),il.entrada=e}return qn.state==="suspended"&&qn.resume?.(),il.gain.setTargetAtTime(JE(yu()),qn.currentTime,.03),ZE(),!0}function o_(i){for(let t of i)rf.add(t);let e=()=>{s_()&&removeEventListener("pointerdown",e,!0)};addEventListener("pointerdown",e,!0)}function af(i,{gan:e=1,tono:t=1,ms:n=120}={}){let r=performance.now();if(r-(r_[i]??-1e9)<n||(r_[i]=r,(window.__sonidos||(window.__sonidos=[])).push("pieza:"+i),rf.add(i),!s_()||!nf[i]))return;let a=qn.createBufferSource(),s=qn.createGain();a.buffer=nf[i],a.playbackRate.value=t,s.gain.value=e*(a_[i]||1),a.connect(s).connect(il.entrada),a.start()}var l_={abs:Math.abs,min:Math.min,max:Math.max,piso:(i,e=1)=>Math.floor(i/e+1e-9)*e,limitar:(i,e,t)=>Math.min(t,Math.max(e,i))},QE=new Set(["y","o","no"]),c_="A-Za-z_áéíóúñÁÉÍÓÚÑ",sf=`\\w${c_.slice(7)}`,eT=new RegExp(`\\s*(?:(\\d+(?:\\.\\d+)?)(?:\\s*(?:°C|mL|mm|cm|mg|kg|g|L|N)(?![${sf}])|(?![${sf}.]))|([${c_}\\d][${sf}]*)|(==|!=|<=|>=|[<>+\\-−*×/(),±]))`,"y");function tT(i){let e=[],t=eT,n,r=0;for(i=i.trim();r<i.length;){if(t.lastIndex=r,n=t.exec(i),!n||n[0].length===0)return null;for(n[1]!==void 0?e.push({n:+n[1]}):n[2]!==void 0?e.push(QE.has(n[2])?{p:n[2]}:{id:n[2]}):e.push({op:n[3]==="−"?"-":n[3]==="×"?"*":n[3]}),r=t.lastIndex;r<i.length&&/\s/.test(i[r]);)r++}return e}function Rs(i){if(typeof i!="string")return null;let e=tT(i);if(!e||!e.length)return null;let t=0,n=!1,r=()=>e[t],a=(g,m)=>e[t]&&e[t][g]===m;function s(){let g=l();for(;a("p","o");){t++;let m=l(),b=g;g=v=>b(v)||m(v)}return g}function l(){let g=o();for(;a("p","y");){t++;let m=o(),b=g;g=v=>b(v)&&m(v)}return g}function o(){let g=c();if(!a("id","durante"))return g;t++;let m=e[t++],b=m?.id&&/^(\d+(?:\.\d+)?)s$/.exec(m.id);if(b)m={n:+b[1]};else{if(!m||m.n===void 0||!a("id","s"))throw 0;t++}n=!0;let v=null;return x=>{let y=x.__t??globalThis.performance.now();return g(x)?(v??(v=y),y-v>=m.n*1e3):(v=null,!1)}}function c(){if(a("p","no")){t++;let g=c();return m=>!g(m)}return u()}function u(){let g=p(),m=r();if(a("id","entre")){t++;let b=p();if(!a("p","y"))throw 0;t++;let v=p();return x=>{let y=g(x);return y>=b(x)-1e-9&&y<=v(x)+1e-9}}if(m&&["==","!=","<",">","<=",">="].includes(m.op)){t++;let b=p(),v=m.op,x=h();if(x&&(v==="=="||v==="!="))return v==="=="?M=>Math.abs(g(M)-b(M))<=x(M)+1e-9:M=>Math.abs(g(M)-b(M))>x(M)+1e-9;if(x)throw 0;let y=(M,S)=>typeof M=="number"&&typeof S=="number"?Math.abs(M-S)<1e-9:M===S;return{"==":M=>y(g(M),b(M)),"!=":M=>!y(g(M),b(M)),"<":M=>g(M)<b(M)-1e-9,">":M=>g(M)>b(M)+1e-9,"<=":M=>g(M)<=b(M)+1e-9,">=":M=>g(M)>=b(M)-1e-9}[v]}return g}function h(){if(a("op","±"))return t++,p();if(a("op","(")&&e[t+1]?.op==="±"){t+=2;let g=p();if(!a("op",")"))throw 0;return t++,g}return null}function p(){let g=f();for(;a("op","+")||a("op","-");){let m=e[t++].op,b=f(),v=g;g=m==="+"?x=>v(x)+b(x):x=>v(x)-b(x)}return g}function f(){let g=d();for(;a("op","*")||a("op","/");){let m=e[t++].op,b=d(),v=g;g=m==="*"?x=>v(x)*b(x):x=>v(x)/b(x)}return g}function d(){if(a("op","-")){t++;let g=d();return m=>-g(m)}return _()}function _(){let g=e[t++];if(!g)throw 0;if(g.n!==void 0)return()=>g.n;if(g.op==="("){let m=s();if(!a("op",")"))throw 0;return t++,m}if(g.id!==void 0){if(a("op","(")&&l_[g.id]){let b=l_[g.id];t++;let v=[];if(!a("op",")"))for(v.push(s());a("op",",");)t++,v.push(s());if(!a("op",")"))throw 0;return t++,x=>b(...v.map(y=>y(x)))}let m=g.id;return m==="verdadero"||m==="true"?()=>!0:m==="falso"||m==="false"?()=>!1:m==="null"||m==="nulo"?()=>null:b=>m in b?b[m]:m}throw 0}try{let g=s();return t!==e.length?null:(g.durante=n,g)}catch{return null}}var of=["secundaria","prepa","examen"],nT=["id","nombre","modelo","variables","partes","controles","guia","cuidado","errores","resultado","prueba"];async function h_(i,e){let t=await fetch(i);if(!t.ok)throw new Error(`No se pudo leer ${i} (${t.status})`);return aT(await t.json(),e)}function u_(i){let e=i.split(/[.:;]/)[0].trim().split(/\s+/);return e.length>5?`${e.slice(0,5).join(" ")}…`:e.join(" ")}var iT=(i="")=>/±\s*[\d.]+\s*(°C|mL|mm|cm|mg|kg|g|L|N)(?![\wáéíóúñ])/.exec(i)?.[1]||"";function rT(){let i=typeof location<"u"?new URLSearchParams(location.search).get("nivel"):null;return of.includes(i)?i:"secundaria"}function aT(i,{hechos:e={},formulas:t={},cuando:n={},nivel:r=rT()}={}){let a=nT.filter(S=>!(S in i)),s=[],l=of.indexOf(r),o=S=>of.indexOf(S.nivel||"secundaria")<=l,c=Object.fromEntries((i.variables||[]).map(S=>[S.id,S.inicial])),u=(i.derivadas||[]).map(S=>{let L=t[S.id]||Rs(S.formula);return!L&&S.la_calcula!=="pagina"&&s.push(`derivada ${S.id}: ${S.formula}`),[S.id,L]});function h(S){let L={...S};for(let[N,R]of u)R&&(L[N]=R(L));return L}let p=(S,L,N,R)=>{if(N)return N;let H=Rs(L);if(!H)return s.push(`${R} ${S}: ${L}`),null;let O=I=>!!H(h(I));return O.durante=H.durante,O},f=Object.fromEntries((i.controles||[]).map(S=>[S.nodo,S.id])),d=(S,L,N)=>{let R=S.id||`${N}${L+1}`,H=p(R,S.se_cumple,e[R],"paso"),O=(S.textos||[]).map((K,k)=>({f:p(`${R}.textos${k+1}`,K.si,null,"texto"),texto:K.texto})).filter(K=>K.f),I=S.pide_respuesta,V=typeof I=="object"&&I?I:{},q=I?{variable:V.variable||"respuesta",unidad:V.unidad??iT(S.se_cumple),etiqueta:V.etiqueta||S.titulo||u_(S.texto),opciones:V.opciones||S.opciones||null,boton:V.boton||null}:null;return{id:R,titulo:S.titulo||u_(S.texto),corto:S.corto,apunta:S.apunta||null,texto:O.length?K=>O.find(k=>k.f(K))?.texto??S.texto:S.texto,control:S.control||(S.apunta?f[S.apunta]||S.apunta:null),hecho:H||(()=>!1),manual:!H,cadaCuadro:!!H?.durante,pide:q}},_=(i.errores||[]).map(S=>({...S,cuenta:S.cuenta_como_error!==!1,f:S.en_esta_pagina===!1?null:p(S.id,S.cuando,n[S.id],"error")})),g=(i.prueba?.retos||[]).filter(o).map(S=>({...S,arranque:S.arranque||{},condiciones:(S.condiciones||[]).map((L,N)=>{let R=typeof L=="string",H=R?L:L.texto,O=!R&&L.se_cumple?p(`${S.id}.${N+1}`,L.se_cumple,null,"reto"):null;return{...R?{}:L,texto:H,f:O,manual:!O}})})),m=(i.guia||[]).map((S,L)=>d(S,L,"paso")),b={antes:(i.cuidado?.antes||[]).map((S,L)=>d(S,L,"antes")),despues:(i.cuidado?.despues||[]).map((S,L)=>d(S,L,"despues")),seguridad:i.cuidado?.seguridad||[]},v=Object.fromEntries([...b.antes,...m,...b.despues].map(S=>[S.id,S])),x=i.orden_guiame||null;for(let S of x||[])v[S]||a.push(`orden_guiame: ${S}`);let{nota:y,...M}=i.arranque_guia||{};return{datos:i,faltan:a,sinEntender:s,id:i.id,nombre:i.nombre,corto:i.nombre_corto||i.nombre,inicial:c,derivar:h,fichas:Object.fromEntries((i.partes||[]).map(S=>[S.nodo,[S.nombre,S.para_que,S.como,S.error]])),orden:(i.partes||[]).map(S=>S.nodo),alias:Object.fromEntries((i.partes||[]).flatMap(S=>(S.otros_nodos||[]).map(L=>[L,S.nodo]))),controles:i.controles||[],controlDe:f,pasos:m,cuidado:b,guiame:x?x.filter(S=>v[S]).map(S=>v[S]):m,arranqueGuia:M,errores:_,resumenErrores:_.filter(S=>S.cuenta).map(S=>[S.id,S.etiqueta||S.id]),preguntas:(i.prueba?.preguntas||[]).filter(o).map(S=>[S.pregunta,S.opciones,S.correcta,S.porque]),retos:g,resultado:i.resultado||{},niveles:i.niveles||{}}}var Qn=i=>document.getElementById(i),cf=()=>innerWidth<600,Gr=i=>!!i&&!i.hidden&&i.getClientRects().length>0,rl={guia:0,conocer:0,avisos:0},Su=()=>{let i=Qn("pasos");return Gr(i)&&!i.classList.contains("minimizada")},Eu=()=>Gr(Qn("conocer-banda"))||Qn("b-conocer")?.getAttribute("aria-pressed")==="true";function d_(){let i=Qn("pasos");!cf()||!Su()||!Qn("pasos-pastilla")||(i.classList.add("minimizada"),rl.guia++)}function sT(){if(!cf()||!Eu())return;let i=Qn("b-conocer");i?.getAttribute("aria-pressed")==="true"?(i.click(),rl.conocer++):Gr(Qn("ficha"))&&(Qn("ficha").hidden=!0,rl.conocer++)}var oT="button, summary, input, select, output, [role=status], [role=slider], [role=toolbar], .lectura, .estado, .barra-estado";function lf(i){if(!cf()||!Gr(i)||i.closest(".portada, dialog, .cajon"))return;let e=i.offsetParent;if(!e)return;i.style.top="";let t=e.getBoundingClientRect(),n=i.getBoundingClientRect(),r=[...e.querySelectorAll(oT)].filter(l=>!i.contains(l)&&!l.closest(".aviso")&&Gr(l)&&!l.closest("[hidden]")).map(l=>l.getBoundingClientRect()).filter(l=>l.width>0&&l.height>0&&l.right>n.left&&l.left<n.right),a=l=>r.some(o=>o.bottom>l-4&&o.top<l+n.height+4);if(!a(n.top))return;let s=t.bottom-n.height-8;for(let l=8;l<=t.height;l+=8)for(let o of[n.top+l,n.top-l])if(!(o<t.top+4||o>s||a(o))){i.style.top=`${Math.round(o-t.top)}px`,rl.avisos++;return}}var p_=!1;function lT(){if(p_||typeof document>"u"||/[?&]paneles=no\b/.test(location.search))return;p_=!0,window.__paneles=rl,document.addEventListener("scroll",e=>{let t=e.target;if(!t||!t.classList||!t.classList.contains("cajon-panel"))return;let n=t.querySelector(":scope > .cerrar");n&&(n.style.top=`${t.scrollTop+12}px`)},!0);let i=()=>{let e=Qn("pasos"),t=Qn("conocer-banda"),n=Qn("ficha"),r={guia:Su(),conocer:Eu(),ficha:Gr(n)},a=()=>{let o={guia:Su(),conocer:Eu(),ficha:Gr(n)};o.guia&&!r.guia?sT():(o.conocer&&!r.conocer||o.ficha&&!r.ficha||o.guia&&(o.conocer||o.ficha))&&d_(),r={guia:Su(),conocer:Eu(),ficha:Gr(n)}},s=new MutationObserver(a);for(let o of[e,t,n,Qn("b-conocer")])o&&s.observe(o,{attributes:!0,attributeFilter:["hidden","class","aria-pressed"]});let l=o=>{o.__paneles||(o.__paneles=!0,new MutationObserver(()=>lf(o)).observe(o,{attributes:!0,attributeFilter:["hidden"],childList:!0,characterData:!0,subtree:!0}),lf(o))};document.querySelectorAll(".aviso").forEach(l),new MutationObserver(o=>{for(let c of o)for(let u of c.addedNodes)u.nodeType===1&&(u.matches?.(".aviso")&&l(u),u.querySelectorAll?.(".aviso").forEach(l))}).observe(document.body,{childList:!0,subtree:!0}),addEventListener("resize",()=>{a(),document.querySelectorAll(".aviso").forEach(lf)}),a()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i,{once:!0}):i()}lT();var cT=(i,e,t)=>i.x0<e.x1+t&&i.x1>e.x0-t&&i.y0<e.y1+t&&i.y1>e.y0-t;function f_(i,{zona:e,primero:t=[],sep:n=4,margen:r=3,lugares:a=null}={}){let s=e||{x0:-1/0,y0:-1/0,x1:1/0,y1:1/0},l=d=>t.includes(d.id),o=[...i].sort((d,_)=>l(_)-l(d)||d.x-_.x||d.y-_.y),c=d=>[d.y+n,d.y-n-d.h,d.y+n+d.h+2,d.y-n-2*d.h-2].map(_=>({x:d.x-d.w/2,y:_})),u=d=>(a||c)(d).map((_,g)=>{let m=Math.min(Math.max(_.x,s.x0),Math.max(s.x0,s.x1-d.w));return{x:m,y:_.y,lugar:g,x0:m,y0:_.y,x1:m+d.w,y1:_.y+d.h}}),h=[],p={},f=!1;for(let d of o){let _=u(d),g=_.filter(b=>b.y0>=s.y0&&b.y1<=s.y1),m=(g.length?g:_).find(b=>h.every(v=>!cT(b,v,r)));if(m)h.push(m),p[d.id]={x:m.x,y:m.y,lugar:m.lugar};else if(l(d)){let b=g[0]||_[0];h.push(b),p[d.id]={x:b.x,y:b.y,lugar:b.lugar},f=!0}else p[d.id]=null,f=!0}if(f)for(let d of i)l(d)||(p[d.id]=null);return p}var m_=!1;function uT({cada:i=120}={}){if(m_||typeof document>"u"||/[?&]rotulos=no\b/.test(location.search))return;m_=!0;let e=document.createElement("style");e.textContent=".rotulo.kit-encimado { visibility: hidden !important; }",document.head.append(e);let t=null,n=0;addEventListener("pointerdown",s=>{t={x:s.clientX,y:s.clientY,t:performance.now()}},!0);let r=window.__rotulos={vistos:0,corridos:0,escondidos:0};function a(s){if(requestAnimationFrame(a),s-n<i)return;n=s;let l=document.getElementById("rotulos");if(!l||l.hidden||!l.getClientRects().length)return;let o=l.getBoundingClientRect(),c=[],u=new Map,h=0;for(let d of l.querySelectorAll(".rotulo")){if(d.hidden||d.style.display==="none"){d.classList.remove("kit-encimado");continue}let _=d.getBoundingClientRect();if(!_.width||!_.height)continue;let g=d.__kx||0,m=d.__ky||0,b="r"+h++;c.push({id:b,x:_.left-g+_.width/2,y:_.top-m,w:_.width,h:_.height}),u.set(b,d)}if(r.vistos=c.length,r.corridos=0,r.escondidos=0,!c.length)return;let p=[];for(let d of c)u.get(d.id).matches(".elegida, .del-paso, [data-elegida]")&&p.push(d.id);if(t&&s-t.t<4e3){let d=null,_=90;for(let g of c){let m=Math.hypot(g.x-t.x,g.y-20-t.y);m<_&&(_=m,d=g.id)}d&&!p.includes(d)&&p.push(d)}let f=f_(c,{zona:{x0:o.left+2,y0:o.top,x1:o.right-2,y1:o.bottom},primero:p,margen:2,lugares:d=>[0,1,2,3].map(_=>({x:d.x-d.w/2,y:d.y+_*(d.h+3)}))});for(let d of c){let _=u.get(d.id),g=f[d.id];if(_.classList.toggle("kit-encimado",!g),!g){r.escondidos++;continue}let m=Math.round(g.x-(d.x-d.w/2)),b=Math.round(g.y-d.y);(m||b)&&r.corridos++,(m!==(_.__kx||0)||b!==(_.__ky||0))&&(_.__kx=m,_.__ky=b,_.style.translate=m||b?`${m}px ${b}px`:"")}}requestAnimationFrame(a)}uT();var ji=i=>document.getElementById(i),g_=(i,e,t)=>Math.min(t,Math.max(e,i));function __(i){ji("ficha-titulo").textContent=i[0],ji("ficha-sirve").textContent=i[1],ji("ficha-uso").textContent=i[2],ji("ficha-error").textContent=i[3],ji("ficha").hidden=!1}function b_({partes:i,parteDe:e,parteEn:t,camara:n,lienzo:r,escena:a,zonaLibre:s,titulo:l,activo:o=()=>!0,cambio:c=()=>{},grosor:u=.0015}){let h=Es(),p=new Li({color:h.uniforms.uColor.value}),f=null,d={nombre:null,t:0,i:0,f:.4};function _(x){if(f?.nombre===x)return;g();let y=i[x];if(!y)return;let M=[];y.traverse(R=>{R.isMesh&&R.material.userData?.tipo&&e(R)===x&&M.push(R)});let S=[],L=new Map;for(let R of M){if(R.material.userData.tipo==="vidrio"){let H=new cr(new ts(R.geometry,30),p);H.renderOrder=3,R.add(H),S.push(H)}else{let H=Hi(R,u,h);H.renderOrder=3,S.push(H)}if(R.material.isShaderMaterial){if(!L.has(R.material)){let H=R.material.clone();H.uniforms.uSol=Jo,H.uniforms.uAtenuar={value:0},L.set(R.material,H)}R.userData.materialOriginal=R.material,R.material=L.get(R.material)}}let N=[];y.traverse(R=>{R.userData?.cvJunta&&R.material.uniforms?.uElegida&&e(R)===x&&(R.material.uniforms.uElegida.value=1,N.push(R))}),f={nombre:x,base:M,extras:S,juntas:N},ji("etiqueta").textContent=l(x),c()}function g(){if(f){for(let x of f.extras)x.parent?.remove(x),x.isLineSegments&&x.geometry.dispose();for(let x of f.juntas)x.material.uniforms.uElegida.value=0;for(let x of f.base)x.userData.materialOriginal&&(x.material.dispose(),x.material=x.userData.materialOriginal,delete x.userData.materialOriginal);f=null,ji("etiqueta").hidden=!0,ji("etiqueta-linea").toggleAttribute("hidden",!0)}}function m(x,y){let M=1/0,S=1/0,L=-1/0,N=-1/0;for(let R=0;R<8;R++){let H=new w(R&1?x.max.x:x.min.x,R&2?x.max.y:x.min.y,R&4?x.max.z:x.min.z).project(n),O=(H.x+1)/2*y.width,I=(1-H.y)/2*y.height;M=Math.min(M,O),L=Math.max(L,O),S=Math.min(S,I),N=Math.max(N,I)}return{x0:M,y0:S,x1:L,y1:N}}function b(){let x=new vt;for(let y of f.base)x.expandByObject(y);return x}function v(){let x=ji("etiqueta"),y=ji("etiqueta-linea");if(!f||!o()){x.hidden=!0,y.toggleAttribute("hidden",!0);return}let M=b(),S=M.getCenter(new w).project(n),{r:L,arriba:N,abajo:R}=s(),H=a.getBoundingClientRect(),O=(S.x+1)/2*L.width,I=(1-S.y)/2*L.height;if(S.z>1||O<0||O>L.width||I<0||I>L.height){x.hidden=!0,y.toggleAttribute("hidden",!0);return}x.hidden=!1,y.toggleAttribute("hidden",!1);let V=x.offsetWidth,q=x.offsetHeight,K=8,k=26,X=m(M,L),ae=(Oe,se)=>Oe+d.f*(se-Oe),ce=[{lx:X.x1+k+V/2,ly:I,aire:L.width-K-(X.x1+k+V),dx:ae(O,X.x1),dy:I},{lx:X.x0-k-V/2,ly:I,aire:X.x0-k-V-K,dx:ae(O,X.x0),dy:I},{lx:O,ly:X.y0-k-q/2,aire:X.y0-k-q-N,dx:O,dy:ae(I,X.y0)},{lx:O,ly:X.y1+k+q/2,aire:R-(X.y1+k+q),dx:O,dy:ae(I,X.y1)}],Se=Oe=>[g_(Oe.lx,V/2+K,L.width-V/2-K),g_(Oe.ly,N+q/2,Math.max(N+q/2,R-q/2))],J=performance.now();if(d.nombre!==f.nombre||J-d.t>250){let Oe=z=>{let[Y,ee]=Se(z);return[-.4,0,.4].every(U=>!t({clientX:L.left+Y+U*V,clientY:L.top+ee}))},se=(z,Y)=>Y.aire>z.aire?Y:z,pe=ce.map((z,Y)=>({q:z,i:Y})).filter(z=>z.q.aire>=0),F=pe.filter(z=>Oe(z.q)),te=z=>z.find(Y=>Y.i<2)||(z.length?z.reduce((Y,ee)=>se(Y.q,ee.q)===ee.q?ee:Y):null),E=te(F)||te(pe);d.i=E?E.i:ce.indexOf(se(se(ce[0],ce[1]),se(ce[2],ce[3])));let T=ce[d.i],D=d.i===0?X.x1:d.i===1?X.x0:O,W=d.i<2?I:d.i===2?X.y0:X.y1;d.f=[.4,.6,.2,0,.8].find(z=>t({clientX:L.left+O+z*(D-O),clientY:L.top+I+z*(W-I)})===f.nombre)??.4,d.nombre=f.nombre,d.t=J,ce[d.i]={...T,dx:O+d.f*(D-O),dy:I+d.f*(W-I)}}let ue=ce[d.i],[he,de]=Se(ue);x.dataset.lado=String(ce.indexOf(ue));let ge=L.left-H.left,fe=L.top-H.top;x.style.left=`${ge+he}px`,x.style.top=`${fe+de}px`;let be=y.querySelector("line"),Le=y.querySelector("circle");be.setAttribute("x1",String(he)),be.setAttribute("y1",String(de)),be.setAttribute("x2",String(ue.dx)),be.setAttribute("y2",String(ue.dy)),Le.setAttribute("cx",ue.dx),Le.setAttribute("cy",ue.dy)}return{seleccionar:_,quitar:g,colocar:v,caja:b,rectPantalla:m,material:h,actual:()=>f}}function hT(i){let e=/-?\d+(?:[.,]\d+)?|-?[.,]\d+/.exec(String(i).replace(/\s+/g,""));return e?parseFloat(e[0].replace(",",".")):NaN}function Tu(i,e){let t=document.createElement("form");t.className="kit-respuesta",t.noValidate=!0;let n=document.createElement("p");n.className="kit-respuesta-nota",n.setAttribute("role","alert"),n.hidden=!0;let r=h=>{n.textContent=h||"",n.hidden=!h},a=h=>{let p=e(h);return typeof p=="string"?r(p):p!==!1&&(r(""),t.reset()),p};if(i.opciones?.length){let h=document.createElement("div");h.className="kit-respuesta-ops",h.setAttribute("role","group"),h.setAttribute("aria-label",i.etiqueta);for(let p of i.opciones){let f=document.createElement("button");f.type="button",f.className="boton",f.textContent=String(p),f.dataset.valor=String(p),f.addEventListener("click",()=>a(p)),h.append(f)}return t.append(h,n),t.addEventListener("submit",p=>p.preventDefault()),t}let s=document.createElement("label");s.className="kit-respuesta-campo";let l=document.createElement("span");l.className="kit-respuesta-etiqueta",l.textContent=i.etiqueta;let o=document.createElement("input");o.type="text",o.inputMode="decimal",o.autocomplete="off",o.placeholder="0.0",o.setAttribute("aria-label",i.unidad?`${i.etiqueta} en ${i.unidad}`:i.etiqueta),o.className="kit-respuesta-valor";let c=document.createElement("span");c.className="kit-respuesta-unidad",c.textContent=i.unidad||"",s.append(l,o,c);let u=document.createElement("button");return u.type="submit",u.className="boton principal",u.textContent=i.boton||"Responder",t.append(s,u,n),t.addEventListener("submit",h=>{h.preventDefault();let p=hT(o.value);if(!Number.isFinite(p)){r(`Escribe el número${i.unidad?` en ${i.unidad}`:""}, por ejemplo 12.4`),o.focus();return}a(p)}),t}var Hr=i=>document.getElementById(i),v_=(i,e)=>typeof i?.texto=="function"?i.texto(e):i?.texto??"";function x_({pasos:i,sesion:e,listo:t,alListo:n,alCambiarPaso:r,responder:a,arranque:s,aplicar:l}){let o={activa:!1,paso:0,marcados:0,usado:{}};function c(f){o.activa=f,o.paso=0,o.marcados=0,o.usado={};let d=Hr("paso-acciones");d&&(d.dataset.paso=""),f&&l&&l({...s||{}})}function u(f){if(!o.activa)return;for(;o.paso<i.length&&i[o.paso].hecho(f);)o.paso++;let d=Math.min(o.paso+1,i.length),_=o.paso>=i.length;Hr("paso-num").textContent=_?"¡Listo!":`Paso ${d} de ${i.length}`,_&&n?.(),Hr("paso-texto").textContent=_?t:v_(i[o.paso],f);let g=_?null:i[o.paso],m=g?.acciones,b=Hr("paso-acciones");if(b.dataset.paso!==String(_?-1:o.paso)){b.dataset.paso=String(_?-1:o.paso);let v=(m||[]).map(([x,y])=>{let M=document.createElement("button");return M.type="button",M.className="boton",M.textContent=x,M.addEventListener("click",y),M});g?.pide&&a&&v.push(Tu(g.pide,x=>a(g.pide.variable,x,g))),b.replaceChildren(...v),b.hidden=!v.length}o.paso>o.marcados&&(e?.pasos(o.paso-o.marcados),o.marcados=o.paso),Hr("pasos-barra-txt").textContent=`${d}/${i.length}`,Hr("pasos-relleno").style.width=`${Math.min(o.paso,i.length)/i.length*100}%`,Hr("pasos-pastilla").textContent=_?"¡Listo!":`Paso ${d} · ${i[o.paso].titulo}`,r?.(o.paso),document.querySelectorAll("#pasos-lista li").forEach((v,x)=>{v.dataset.estado=x<o.paso?"hecho":x===o.paso?"actual":"",v.setAttribute("aria-label",`${x+1}. ${i[x].titulo}${x<o.paso?" (hecho)":""}`)})}function h(f){let d=i[o.paso];return d?{paso:d,n:o.paso+1,de:i.length,texto:v_(d,f),control:typeof d.control=="function"?d.control(f):d.control,sentido:d.sentido?.(f)??0,cadaCuadro:!!d.cadaCuadro}:null}function p(f=Hr("pasos-lista")){f.replaceChildren(...i.map((d,_)=>{let g=document.createElement("li");return g.textContent=d.titulo,g.dataset.corto=d.corto||d.titulo,g.dataset.k=String(_),g}))}return{G:o,reiniciar:c,evaluar:u,actual:h,llenarLista:p,pasos:i}}var wu=i=>{let e=Math.ceil(i/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function y_(i,e=[]){let t=()=>({inicio:Date.now(),pasos:0,errores:Object.fromEntries(e.map(a=>[a,0])),preguntas:{bien:0,total:0},examenes:[],retos:[]}),n=null;try{n=JSON.parse(localStorage.getItem(i))}catch{}(!n||typeof n!="object"||!n.errores)&&(n=t());let r=()=>{try{localStorage.setItem(i,JSON.stringify(n))}catch{}};return{datos:()=>n,pasos(a){n.pasos+=a,r()},error(a){n.errores[a]=(n.errores[a]||0)+1,r()},pregunta(a){n.preguntas.total++,a&&n.preguntas.bien++,r()},examen(a,s){n.examenes.push({bien:a,de:s}),r()},reto(a){n.retos.push(a),r()},anotar(a,s){(n[a]||(n[a]=[])).push(s),r()},guardar:r,reiniciar(){n=t(),r()}}}function M_(i,e,t){let n=Math.max(0,Math.round((Date.now()-i.inicio)/6e4)),r=i.retos.filter(l=>l.ok),a=r.length?Math.min(...r.map(l=>l.ms)):null,s=i.examenes[i.examenes.length-1];return[["Tiempo de la sesión",n<1?"menos de 1 min":`${n} min`],["Pasos de Guíame completados",String(i.pasos)],...e.map(([l,o])=>[o,String(i.errores[l]||0)]),["Preguntas contestadas bien",`${i.preguntas.bien} de ${i.preguntas.total}`],[`Último examen (${t} preguntas)`,s?`${s.bien} de ${s.de}`:"—"],["Retos: intentos / logrados",`${i.retos.length} / ${r.length}`],["Mejor tiempo del reto",a===null?"—":wu(a)]]}function S_(i,e){i.replaceChildren(...e.map(([t,n])=>{let r=document.createElement("div"),a=document.createElement("dt"),s=document.createElement("dd");return a.textContent=t,s.textContent=n,r.append(a,s),r}))}var bi=i=>document.getElementById(i);function ei(i,e,t=!1){let n=document.createElement("button");return n.type="button",n.className="boton"+(t?" principal":""),n.textContent=i,n.addEventListener("click",e),n}function E_({preguntas:i,reto:e,retos:t,sesion:n,abrirResumen:r,perfecto:a,repaso:s,vibrar:l=()=>{},aplicar:o,barajar:c=!1,campo:u=null}){let h={i:0,aciertos:0},p={activo:!1,t0:0,reloj:0,i:0},f=t?.length?t:e?[e]:[],d=()=>f[p.i],_=new Proxy({},{get:(I,V)=>d()?.[V]});function g(I=!0,V="preguntas"){bi("prueba").hidden=!I,I&&(V==="preguntas"&&(h.i=0,h.aciertos=0,m()),bi("prueba-cerrar").focus())}function m(){let[I,V,q,K]=i[h.i],k=bi("prueba-cuerpo"),X=document.createElement("p");X.className="prueba-num",X.textContent=`Pregunta ${h.i+1} de ${i.length}`;let ae=document.createElement("p");ae.className="prueba-pregunta",ae.textContent=I,ae.id="prueba-q";let ce=document.createElement("div");ce.className="prueba-ops",ce.setAttribute("role","group"),ce.setAttribute("aria-labelledby","prueba-q");let Se=document.createElement("p");Se.className="prueba-explica",Se.hidden=!0;let J=document.createElement("div");J.className="prueba-botones";let ue=V.map((he,de)=>de);if(c)for(let he=ue.length-1;he>0;he--){let de=Math.floor(Math.random()*(he+1));[ue[he],ue[de]]=[ue[de],ue[he]]}ue.forEach(he=>{let de=V[he],ge=document.createElement("button");ge.type="button",ge.className="prueba-op",ge.textContent=de,ge.dataset.k=String(he),ge.addEventListener("click",()=>{let fe=he===q;fe&&h.aciertos++,n?.pregunta(fe),ce.querySelectorAll("button").forEach(Le=>{Le.disabled=!0,+Le.dataset.k===q&&(Le.dataset.estado="bien")}),fe||(ge.dataset.estado="mal"),Se.textContent=(fe?"¡Correcto! ":`No: es «${V[q]}». `)+K,Se.hidden=!1;let be=h.i===i.length-1;J.replaceChildren(ei(be?"Ver resultado":"Siguiente",()=>{be?b():(h.i++,m())},!0)),J.querySelector("button").focus()}),ce.appendChild(ge)}),J.append(ei("Saltar al reto",v)),h.i===0&&r&&J.append(ei("Resumen de la sesión",()=>{g(!1),r(!0)})),k.replaceChildren(X,ae,ce,Se,J)}function b(){n?.examen(h.aciertos,i.length);let I=document.createElement("p");I.className="prueba-resultado",I.textContent=`${h.aciertos} de ${i.length} bien`;let V=document.createElement("p");V.className="prueba-explica",V.textContent=h.aciertos===i.length?a:s;let q=document.createElement("div");q.className="prueba-botones",q.append(ei("Reto práctico",v,!0),ei("Repetir preguntas",()=>g(!0))),bi("prueba-cuerpo").replaceChildren(I,V,q)}function v(){let I=document.createElement("p");I.className="prueba-pregunta",I.textContent=_.titulo;let V=document.createElement("p");V.className="prueba-explica",V.textContent=_.texto;let q=document.createElement("div");q.className="prueba-botones",q.append(ei(_.boton,R,!0));let K=[I,V,q];if(f.length>1){let k=document.createElement("p");k.className="prueba-num",k.textContent=`Reto ${p.i+1} de ${f.length}`,K.unshift(k),q.append(ei("Otro reto",()=>{N(p.i+1),v()}))}bi("prueba-cuerpo").replaceChildren(...K)}let x=null,y=null,M=document.documentElement;function S(){y?.disconnect(),y=null,x?.remove(),x=null,M.style.removeProperty("--reto-alto")}function L(){S();let I=d(),V=I?.pide;if(!u||!V)return;x=document.createElement("section"),x.id="kit-reto-campo",x.className="kit-reto-campo",x.setAttribute("aria-label","Respuesta del reto");let q=document.createElement("p");q.className="paso-texto",q.textContent=I.datos?.texto||I.texto;let K=document.createElement("div");K.className="kit-reto-respuesta",K.append(Tu({etiqueta:V.etiqueta,unidad:V.unidad,opciones:V.opciones,boton:V.boton||"Listo"},X=>u.alResponder(V.variable,X,I))),x.append(q,K),(u.contenedor||document.querySelector(".acciones")||document.body).prepend(x);let k=()=>{x&&M.style.setProperty("--reto-alto",`${x.offsetHeight+10}px`)};k(),typeof ResizeObserver=="function"&&(y=new ResizeObserver(k),y.observe(x))}function N(I){return!p.activo&&f.length&&(p.i=(I%f.length+f.length)%f.length),d()}function R(){g(!1),o&&d().arranque&&o({...d().arranque}),d().empezar?.(d()),Object.assign(p,{activo:!0,t0:performance.now()}),bi("reto-reloj").hidden=!1,clearInterval(p.reloj),p.reloj=setInterval(()=>{let I=_.limite-(performance.now()-p.t0);bi("reto-reloj").textContent=`Reto · ${wu(Math.max(0,I))}`,bi("reto-reloj").classList.toggle("poco",I<2e4),I<=0&&O(!1,_.fueraDeTiempo,"tiempo")},250),L(),d().alEmpezar?.(d())}function H(I,{final:V=!1}={}){if(!p.activo)return null;let q=(d().condiciones||[]).find(K=>K.f&&!K.f(I));return q?V?(O(!1,`Faltó: ${q.texto.charAt(0).toLowerCase()}${q.texto.slice(1)}.`,"condicion"),!1):null:(O(!0),!0)}function O(I,V="",q=I?"logrado":"tiempo"){if(!p.activo)return;let K=performance.now()-p.t0;p.activo=!1,clearInterval(p.reloj),bi("reto-reloj").hidden=!0,S();let k=d();n?.reto({ok:I,ms:Math.round(K),motivo:q,...k.id?{reto:k.id}:{}});let X=document.createElement("p");X.className="prueba-resultado",X.textContent=I?`¡Lo lograste en ${wu(K)}!`:"Esta vez no";let ae=document.createElement("p");ae.className="prueba-explica",ae.textContent=I?typeof k.bien=="function"?k.bien(K):k.bien:V;let ce=document.createElement("div");ce.className="prueba-botones",I&&f.length>1?ce.append(ei("Siguiente reto",()=>{N(p.i+1),v()},!0),ei("Repetir reto",R)):ce.append(ei("Repetir reto",R,!0)),ce.append(ei("Cerrar",()=>g(!1))),n&&r&&ce.append(ei("Resumen de la sesión",()=>{g(!1),r(!0)})),bi("prueba-cuerpo").replaceChildren(X,ae,ce),bi("prueba").hidden=!1,ce.querySelector("button").focus(),I&&l(30)}return{abrir:g,mostrarReto:v,empezarReto:R,terminarReto:O,revisar:H,irReto:N,actual:d,retos:f,reto:p,estado:h,campo:()=>x}}var Cs="#1c2333",uf="#525a6b",dT="#d4202a",T_="#d9694f",pT="#f4f1e8",fT="#3e6fb0",hf=(i,e,t)=>Math.min(t,Math.max(e,i)),mT=i=>i/120*1;function df(i,e,t,n,{tabla:r=!0}={}){i.setTransform(1,0,0,1,0,0),i.fillStyle=pT,i.fillRect(0,0,e,t);let a=e/640,s=r?e*.52:e,l=hf(n.lectura,-4,104),o=t*.86/12,c=t*.5,u=I=>c-(I-l)*o,h=s*(r?.56:.5),p=Math.min(s*.42,150*a*(r?1:1.3));i.save(),i.beginPath(),i.roundRect(h-p/2,-10,p,t+20,10*a),i.fillStyle="#e6f1f8",i.fill(),i.strokeStyle="#9db6c8",i.lineWidth=1.5*a,i.stroke(),i.fillStyle="#fbfaf6",i.fillRect(h-p*.36,-10,p*.72,t+20),i.clip(),i.strokeStyle=Cs,i.fillStyle=Cs,i.textAlign="right",i.textBaseline="middle",i.font=`700 ${Math.round(17*a)}px system-ui, sans-serif`;let f=h-p*.04;for(let I=Math.floor(l-8);I<=Math.ceil(l+8);I++){if(I<-10||I>110)continue;let V=u(I),q=I%10===0?.26:I%5===0?.18:.11;i.lineWidth=(I%10===0?2.2:1.3)*a,i.beginPath(),i.moveTo(f,V),i.lineTo(f-p*q,V),i.stroke(),I%10===0&&i.fillText(String(I),f-p*.3,V)}let d=n.lectura+mT(n.ojos||0),_=Math.max(4*a,p*.07),g=h+p*.09;if(i.fillStyle=dT,n.cortada?(i.fillRect(g-_/2,u(d-5),_,t),i.fillRect(g-_/2,u(d),_,u(d-3.8)-u(d))):i.fillRect(g-_/2,u(d),_,t),i.beginPath(),i.ellipse(g,u(d),_/2,_*.35,0,Math.PI,0),i.fill(),n.estrellado){i.strokeStyle="#5b6470",i.lineWidth=1.6*a,i.beginPath();let I=h-p*.45,V=t*.72;i.moveTo(I,V);for(let q=0;q<7;q++)I+=p*.13,V+=(q%2?-1:1)*9*a-3*a,i.lineTo(I,V);i.stroke()}i.fillStyle="rgba(255,255,255,.55)",i.fillRect(h+p*.28,-10,p*.05,t+20),i.restore();let m=n.ojos||0,b=hf(u(n.lectura)-m/120*t*.4,18*a,t-18*a),v=Math.max(22*a,h-p/2-70*a);i.strokeStyle=Math.abs(m)<=5?"#2e8b57":T_,i.lineWidth=2*a,i.setLineDash([7*a,6*a]),i.beginPath(),i.moveTo(v+16*a,b),i.lineTo(g+p*.2,u(n.lectura)+(u(n.lectura)-b)*(p*.2/Math.max(1,g-v))),i.stroke(),i.setLineDash([]),i.fillStyle="#fff",i.strokeStyle=Cs,i.lineWidth=1.6*a,i.beginPath(),i.ellipse(v,b,15*a,9*a,0,0,Math.PI*2),i.fill(),i.stroke(),i.fillStyle=Cs,i.beginPath(),i.arc(v+4*a,b,4.5*a,0,Math.PI*2),i.fill(),i.font=`600 ${Math.round(12*a)}px system-ui, sans-serif`,i.textAlign="left",i.fillStyle=uf,i.fillText(Math.abs(m)<=5?"a nivel":m>0?"arriba":"abajo",v-15*a,b+21*a);let x={x0:0,x1:s,ppc:o,ojosPx:t*.4/120};if(!r)return x;let y=s+30*a,M=e-14*a,S=t*.2,L=t*.86,N=n.anotaciones||[],R=Math.max(10,Math.ceil((n.minuto||0)+1),...N.map(I=>I.m+1)),H=I=>y+(M-y)*(I/R),O=I=>L-(L-S)*(hf(I,0,100)/100);i.fillStyle=Cs,i.textAlign="left",i.font=`700 ${Math.round(14*a)}px system-ui, sans-serif`,i.fillText("Tu tabla",y-22*a,t*.07),i.font=`600 ${Math.round(11.5*a)}px system-ui, sans-serif`,i.fillStyle=uf,i.fillText(`Minuto ${Math.floor(n.minuto||0)}${n.calentando?" · mechero encendido":""}`,y-22*a,t*.13),i.strokeStyle="#c8c4b8",i.lineWidth=1*a,i.textAlign="right";for(let I=0;I<=100;I+=20)i.beginPath(),i.moveTo(y,O(I)),i.lineTo(M,O(I)),i.stroke(),i.fillText(String(I),y-5*a,O(I));i.textAlign="center";for(let I=0;I<=R;I+=R>12?4:2)i.fillText(String(I),H(I),L+13*a);if(i.fillText("min",(y+M)/2,L+27*a),i.save(),i.translate(y-28*a,(S+L)/2),i.rotate(-Math.PI/2),i.fillText("°C",0,0),i.restore(),N.length){i.strokeStyle=fT,i.lineWidth=2*a,i.beginPath(),N.forEach((I,V)=>V?i.lineTo(H(I.m),O(I.t)):i.moveTo(H(I.m),O(I.t))),i.stroke(),i.fillStyle=T_,i.strokeStyle=Cs,i.lineWidth=1*a;for(let I of N)i.beginPath(),i.arc(H(I.m),O(I.t),4.5*a,0,Math.PI*2),i.fill(),i.stroke()}else i.fillStyle=uf,i.fillText("Sin lecturas: toca «Anotar»",(y+M)/2,(S+L)/2);return x}var w_=new Set,A_=window.__avisosError||(window.__avisosError=[]),pf="",_r=null,Ps=null,gT=/ResizeObserver loop|^Script error\.?$|AbortError|The play\(\) request was interrupted|NotAllowedError/,_T=i=>i==null?"error desconocido":typeof i=="string"?i:`${i.name&&i.name!=="Error"?`${i.name}: `:""}${i.message||String(i)}`;function ti(i,e=""){let t=_T(i),n=`${e?`${e}: `:""}${t}`.slice(0,160);return(window.__errores||(window.__errores=[])).push(t),w_.has(n)||(w_.add(n),console.error(`[${pf||"kit"}] ${e}`,i),gT.test(t))?!1:(A_.push(n),C_(),!0)}function R_(i=""){if(pf=i,window.__avisosInstalados)return;window.__avisosInstalados=!0,addEventListener("error",t=>{let n=t.target;if(n&&n!==window&&n.nodeType===1){let r=n.currentSrc||n.src||n.href||"";r&&ti(`no cargó ${String(r).split("/").pop().split("?")[0]}`,"carga");return}ti(t.error||t.message||"error","página")},!0),addEventListener("unhandledrejection",t=>ti(t.reason,"promesa"));let e=0;addEventListener("webglcontextlost",()=>{clearTimeout(e),e=setTimeout(()=>ti("la vista 3D se apagó y no volvió (contexto WebGL perdido)","3D"),4e3)},!0),addEventListener("webglcontextrestored",()=>clearTimeout(e),!0)}function C_(){if(!document.body){addEventListener("DOMContentLoaded",C_,{once:!0});return}if(!_r){document.getElementById("aviso-error")?.remove(),_r=document.createElement("div"),_r.id="aviso-error",_r.setAttribute("role","alert"),_r.style.cssText="position:fixed;left:8px;right:8px;top:8px;z-index:2147483000;max-width:560px;margin:0 auto;padding:10px 12px;background:#fff8e6;color:#3a2a10;border:2px solid #b3541e;border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.35);font:14px/1.35 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;";let e=document.createElement("strong");e.textContent="Algo falló en este dispositivo. Toma captura de pantalla y mándala.",e.style.cssText="display:block;margin:0 34px 6px 0;",Ps=document.createElement("div"),Ps.style.cssText="font:12px/1.35 ui-monospace,Menlo,Consolas,monospace;word-break:break-word;max-height:30vh;overflow:auto;";let t=document.createElement("button");t.type="button",t.textContent="✕",t.setAttribute("aria-label","Cerrar el aviso"),t.style.cssText="position:absolute;top:4px;right:4px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:18px;cursor:pointer;",t.addEventListener("click",()=>{_r.hidden=!0}),_r.append(e,Ps,t),document.body.append(_r)}Ps.textContent="";for(let e of A_.slice(-4)){let t=document.createElement("div");t.textContent=`• ${e}`,Ps.append(t)}let i=document.createElement("div");i.style.opacity=".75",i.textContent=`${pf||"instrumento"} · ${bT()}`,Ps.append(i),_r.hidden=!1}function bT(){let i=navigator.userAgent||"",e=/(?:iPhone OS|CPU OS) ([\d_]+)/.exec(i),t=/Android [\d.]+/.exec(i)?.[0]||(e?`iOS ${e[1].replace(/_/g,".")}`:/Windows|Mac OS X|Linux|CrOS/.exec(i)?.[0]||"?"),n=/(CriOS|FxiOS|EdgA?|SamsungBrowser|Firefox|Chrome)\/[\d]+/.exec(i)?.[0]||/Version\/[\d.]+.*Safari/.exec(i)?.[0]?.replace(/Version\/([\d.]+).*/,"Safari/$1")||"?";return`${t} · ${n} · ${innerWidth}×${innerHeight} @${+(devicePixelRatio||1).toFixed(2)}`}var L_="codice-lienzo-seguro",vT=4096,xT=()=>{try{return localStorage.getItem(L_)==="1"}catch{return!1}},mf=new URLSearchParams(location.search).get("seguro");if(mf==="0")try{localStorage.removeItem(L_)}catch{}var yT={activo:mf==="1"||mf!=="0"&&xT(),porVigia:!1};function I_(i,e=yT.activo){return i.getContext("2d",e?{willReadFrequently:!0}:void 0)}var P_=i=>Math.max(1,Math.min(vT,Math.round(i)));function MT(i,e=i){let t=document.createElement("canvas");return t.width=P_(i),t.height=P_(e),I_(t,!0),t}var ff=null;function ST(i,e=.6){try{if(!i||!i.width||!i.height)return null;ff||(ff=MT(16,16));let t=I_(ff,!0),n=Math.min(i.width,i.height)*e;t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",t.globalAlpha=1,t.imageSmoothingEnabled=!0,t.fillStyle="#000",t.fillRect(0,0,16,16),t.drawImage(i,(i.width-n)/2,(i.height-n)/2,n,n,0,0,16,16);let r=t.getImageData(0,0,16,16).data,a=0,s=0,l=255;for(let o=0;o<r.length;o+=4){let c=(r[o]+r[o+1]+r[o+2])/3;a+=c,c>s&&(s=c),c<l&&(l=c)}return{media:a/256,max:s,min:l}}catch{return null}}var ET=(i,e=14)=>!!i&&i.max<=e;function D_({nombre:i,lienzo:e,debeVerse:t,detalle:n,alFallar:r,espera:a=450}){let s=0,l=0,o=!0,c={fallas:0,ultima:null},u=()=>{s=0;let p=!1;try{p=!!t()}catch{return}if(!p||!o)return;let f=e(),d=ST(f);if(c.ultima=d,!ET(d)||(c.fallas=++l,l>2))return;let _="";try{_=n?.()||""}catch{}ti(`${i} quedó en negro${l>1?" también en modo seguro":""}${_?` (${_})`:""}`,l>1?"campo, 2.ª vez":"campo");try{r?.(l)}catch(g){ti(g,"modo seguro")}},h=()=>{clearTimeout(s);try{o=!!t()}catch{o=!1}s=setTimeout(u,a)};return h.ahora=()=>{o=!0,u()},h.estado=c,h.debe=()=>{try{return!!t()}catch{return!1}},h}function N_({nombre:i,lienzo:e,debeVerse:t=()=>!0,detalle:n}){let r=0,a=0,s=0,l=!1,o={revisiones:0,planas:0,ultima:null},c=(u=performance.now(),h=!1)=>{if(r||(r=u),l||!h&&(a>=3||u-r<[2e3,4e3,14e3][a]))return o;r=u;try{if(!t())return o;let p=e();if(!p||!p.width||p.getBoundingClientRect().width<2)return o;let f=p.getContext("webgl2")||p.getContext("webgl");if(!f||f.isContextLost())return o;let d=[255,255,255,255],_=[0,0,0,0],g=f.drawingBufferWidth,m=f.drawingBufferHeight,b=new Uint8Array(Math.max(g,m)*4),v=y=>{for(let M=0;M<y*4;M++){let S=M&3;b[M]<d[S]&&(d[S]=b[M]),b[M]>_[S]&&(_[S]=b[M])}};for(let y=0;y<12;y++)f.readPixels(0,Math.floor(m*(y+.5)/12),g,1,f.RGBA,f.UNSIGNED_BYTE,b),v(g),f.readPixels(Math.floor(g*(y+.5)/12),0,1,m,f.RGBA,f.UNSIGNED_BYTE,b),v(m);let x=_.every((y,M)=>y-d[M]<=4);if(a++,o.revisiones=a,o.ultima={plano:x,alfa:_[3]},!x)return s=0,o;if(o.planas++,++s>=2){l=!0;let y="";try{y=n?.()||""}catch{}ti(`${i} quedó vacía${y?` (${y})`:""}`,"3D")}}catch{}return o};return c.estado=o,c}var TT=1.25,wT=160;function O_({holgura:i=1.25,cuadros:e=160}={}){TT=Math.max(1,i),wT=Math.max(8,e|0)}var Au=["ligera","media","alta"],Ru={ligera:{dpr:1,antialias:!1,contornoMin:.006,dprCampo:1,grano:!1,sombras:!1,lejos:.6,texturas:512,holgura:2,cuadros:24},media:{dpr:1.5,antialias:!0,contornoMin:0,dprCampo:1.5,grano:!0,sombras:!1,lejos:1.5,texturas:1024,holgura:1.5,cuadros:80},alta:{dpr:2,antialias:!0,contornoMin:0,dprCampo:2,grano:!0,sombras:!0,lejos:1/0,texturas:2048,holgura:1.25,cuadros:160}},AT=1e3/24,RT=1e3/12,CT=45,PT=250,LT=3e3;function IT(i){try{let e=i?.getExtension("WEBGL_debug_renderer_info");return String(e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):i?.getParameter(i.RENDERER)||"")}catch{return""}}var DT=/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i,NT=/mali-(4|t[6-8])|adreno \(tm\) (3\d\d|4[0-2]\d|50\d)|powervr (sgx|rogue ge8)|intel.*hd graphics( [2-5]\d{2,3})?\b/i;function OT(){try{let i=document.createElement("canvas");i.width=i.height=1;let e=i.getContext("webgl2")||i.getContext("webgl");return e&&queueMicrotask(()=>e.getExtension("WEBGL_lose_context")?.loseContext()),e}catch{return null}}function FT({gl:i,nav:e=globalThis.navigator||{}}={}){let t=IT(i),n=e.deviceMemory,r=e.hardwareConcurrency||4,a=!!e.connection?.saveData,s="alta",l="equipo con memoria y tarjeta suficientes";return DT.test(t)?(s="ligera",l=`dibujo por software (${t})`):n&&n<=2?(s="ligera",l=`memoria de ${n} GB`):NT.test(t)?(s="ligera",l=`tarjeta de gama baja (${t})`):(n&&n<=4||r<=4||a)&&(s="media",l=a?"ahorro de datos":n&&n<=4?`memoria de ${n} GB`:`${r} núcleos`),{nivel:s,razon:l,gpu:t,mem:n??null,nucleos:r}}function F_({renderer:i,alCambiar:e,buscar:t=globalThis.location?.search||""}={}){let n=new URLSearchParams(t).get("calidad")||vu("calidad"),r=Au.includes(n)?n:null,a=FT({gl:i?.getContext?.()||OT()}),s={nivel:r||a.nivel,forzada:!!r,deteccion:a,historia:[{nivel:r||a.nivel,razon:r?new URLSearchParams(t).get("calidad")?"?calidad= en el enlace":"ajustes del aparato":a.razon,t:0}],get p(){return Ru[s.nivel]},dpr(d=globalThis.devicePixelRatio||1){return Math.min(d,Ru[s.nivel].dpr)},dprCampo(d=globalThis.devicePixelRatio||1){return Math.min(d,Ru[s.nivel].dprCampo)},poner:h,bajar:p,cuadro:f,cps:0},l=0,o=[],c=0;function u(d=!1){let _=Ru[s.nivel];if(O_({holgura:_.holgura,cuadros:_.cuadros}),!d)try{e?.(_,s)}catch(g){console.warn("calidad:",g)}}function h(d,_=""){return!Au.includes(d)||d===s.nivel?!1:(s.nivel=d,s.historia.push({nivel:d,razon:_,t:Math.round(performance.now())}),u(),!0)}function p(d="cuadros lentos"){let _=Au.indexOf(s.nivel);return _>0?h(Au[_-1],d):!1}function f(d=performance.now()){let _=d-l;if(l=d,!(_>0)||_>PT||(o.push(_),o.length<CT))return;let g=[...o].sort((b,v)=>b-v),m=g[g.length>>1];s.cps=Math.round(1e3/m),o=[],!(s.forzada||d-c<LT)&&(m>RT&&s.nivel!=="ligera"?(c=d,h("ligera",`${s.cps} cuadros por segundo`)):m>AT&&(c=d,p(`${s.cps} cuadros por segundo`)))}return u(!0),globalThis.__calidad=s,s}function U_(i,e){let t=0;return i?.traverse?.(n=>{for(let r of[].concat(n.material||[]))for(let a of["map","normalMap","roughnessMap","emissiveMap","aoMap"]){let s=r[a],l=s?.image,o=l?.width||0,c=l?.height||0;if(!o||Math.max(o,c)<=e||s.userData?.cvLimitada)continue;let u=e/Math.max(o,c),h=document.createElement("canvas");h.width=Math.max(1,Math.round(o*u)),h.height=Math.max(1,Math.round(c*u)),h.getContext("2d").drawImage(l,0,0,h.width,h.height),s.image=h,s.userData={...s.userData,cvLimitada:!0},s.needsUpdate=!0,t++}}),t}function gf(i,e){let t=0;return i?.traverse?.(n=>{if(n.userData?.cvContornoJunto){n.material.uniforms.uMinRadio.value=e>0?e:0;return}if(!n.userData?.cvContorno)return;let r=n.geometry;if(!r)return;r.boundingSphere||r.computeBoundingSphere();let a=n.scale.clone();n.getWorldScale(a);let s=r.boundingSphere.radius*Math.max(a.x,a.y,a.z),l=!(e>0&&s<e);n.visible!==l&&(n.visible=l),l||t++}),t}var UT=new URL("./sonidos/",new URL("../../mechero/sonidos.js",import.meta.url).href),BT=["gas","cerillo","encendido","collarin"],kT=.2,Jt=null,Ls=null,B_=!1,al={},bf={},k_={},_f={},zT=i=>i*i*1.1;function GT(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,kT/n):1}function z_(){if(!_a())return!1;if(!Jt){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;Jt=new i;let e=Jt.createBiquadFilter(),t=Jt.createBiquadFilter(),n=Jt.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,Ls=Jt.createGain(),e.connect(t).connect(n).connect(Ls).connect(Jt.destination),Ls.entrada=e}if(Jt.state==="suspended"&&Jt.resume?.(),Ls.gain.setTargetAtTime(zT(yu()),Jt.currentTime,.03),!B_){B_=!0;for(let i of BT)fetch(new URL(i+".mp3",UT)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>Jt.decodeAudioData(e,t,n))).then(e=>{al[i]=e,bf[i]=GT(e),(window.__sonidosMechero||(window.__sonidosMechero=[])).push(i)}).catch(()=>{})}return!0}var G_=i=>(window.__sonidos||(window.__sonidos=[])).push("mechero:"+i);function Vr(i,{gan:e=1,tono:t=1,ms:n=120}={}){let r=performance.now();if(r-(k_[i]??-1e9)<n||(k_[i]=r,G_(i),!z_()||!al[i]))return;let a=Jt.createBufferSource(),s=Jt.createGain();a.buffer=al[i],a.playbackRate.value=t,s.gain.value=e*(bf[i]||1),a.connect(s).connect(Ls.entrada),a.start()}function H_(i,e,t=1){let n=_f[i]||(_f[i]={on:!1,vol:1,nodo:null});n.on=!!e,n.vol=t;let r=n.on&&_a()&&z_()&&al[i];if(r&&!n.nodo){let a=Jt.createBufferSource(),s=Jt.createGain(),l=al[i];a.buffer=l,a.loop=!0,a.loopStart=.15,a.loopEnd=Math.max(.3,l.duration-.15),s.gain.setValueAtTime(1e-4,Jt.currentTime),a.connect(s).connect(Ls.entrada),a.start(0,.15),n.nodo={f:a,g:s},G_("bucle:"+i)}if(n.nodo)if(r)n.nodo.g.gain.setTargetAtTime(Math.max(1e-4,n.vol*.6*(bf[i]||1)),Jt.currentTime,.12);else{let{f:a,g:s}=n.nodo;n.nodo=null,s.gain.setTargetAtTime(1e-4,Jt.currentTime,.08),a.stop(Jt.currentTime+.5)}}var V_=18,HT=1.5,j_=(i,e,t)=>Math.min(t,Math.max(e,i)),Is={llave:0,collarin:0,cerillo:"guardado",encendido:!1,gas_suelto_s:0,tipo_de_flama:"apagada",tubo_caliente:!1,llamarada:!1,huele_a_gas:!1,cerillo_consumido:!1,flama_calada:!1,flama_sopla:!1,quemadura:!1};function Cu(i="255,255,255"){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(${i},1)`),n.addColorStop(.45,`rgba(${i},.45)`),n.addColorStop(1,`rgba(${i},0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new Qa(e);return r.colorSpace=Dn,r}function W_({partes:i,escena:e,camara:t,lienzo:n,contenedor:r,aviso:a=()=>{},cambio:s=()=>{},activo:l=()=>!0}){let o={...Is},c={},u=i,h=0,p=0,f=1e9,d=0,_=-1,g=null,m=null,b=null,v=!1,x=[u.mechero_flama_azul,u.mechero_flama_cono],y=u.mechero_flama_amarilla,M=u.mechero_flama_azul.position.y,S=u.mechero_flama_cono.position.y,L=y.position.y,N=u.mechero_cerillo,R=u.mechero_caja_cerillos,H={p:N.position.clone(),q:N.quaternion.clone(),padre:N.parent},O=y.clone(!0);O.visible=!1,O.position.set(0,0,0),O.scale.setScalar(.12),e.add(O);let I=u.mechero_flama_cono.clone(!0);I.visible=!1,I.scale.setScalar(.32),e.add(I);let V=new Ht({color:"#ff4a1c",transparent:!0,opacity:0,blending:Fi,depthWrite:!1}),q=new ot(new di(.0061,.0061,.05,20,1,!0),V);q.visible=!1,q.raycast=()=>{},e.add(q);let K=Cu("214,224,236"),k=Cu("255,170,60"),X=[];for(let C=0;C<7;C++){let G=new Cr(new sr({map:K,transparent:!0,opacity:0,depthWrite:!1}));G.userData.f=C/7,G.visible=!1,e.add(G),X.push(G)}let ae=new Cr(new sr({map:k,transparent:!0,opacity:0,depthWrite:!1,blending:Fi}));ae.visible=!1,e.add(ae);let ce=-1,Se=.05,J=document.createElement("div");Object.assign(J.style,{position:"absolute",inset:"0",pointerEvents:"none",background:"radial-gradient(circle at 50% 60%, rgba(255,190,90,.75), rgba(255,120,40,.25) 55%, rgba(255,120,40,0) 80%)",opacity:"0",transition:"opacity .5s ease-out",zIndex:"3"}),J.className="destello-llamarada",r?.appendChild(J);let ue=new w,he=new w;function de(){let C=u.mechero_flama_azul.parent;return C.updateMatrixWorld(!0),ue.set(0,M,0).applyMatrix4(C.matrixWorld)}let ge=()=>o.llave/90,fe=()=>o.collarin/90;function be(){if(!o.encendido)return"apagada";let C=fe(),G=ge();return C<.25?"luminosa":C<=.85?"azul":G<.4?"calada":"sopla"}function Le(C){o[C]=!0,c[C]=HT,s()}let Oe=()=>.35+.65*ge(),se=new w;function pe(){return R.updateMatrixWorld(!0),se.set(0,.06,0).applyMatrix4(R.matrixWorld)}let F=new Pt().setFromEuler(new rn(0,0,.55)),te=new Pt().setFromEuler(new rn(0,.4,.25)),E=new w(.0225,0,0);function T(C,G){N.parent!==e&&e.attach(N),N.quaternion.copy(G),N.updateMatrixWorld(!0);let Z=E.clone().applyQuaternion(G);N.position.copy(C).sub(Z)}function D(C=new w){return N.updateMatrixWorld(!0),C.copy(E).applyMatrix4(N.matrixWorld)}function W(){H.padre.attach(N),N.position.copy(H.p),N.quaternion.copy(H.q),o.cerillo="guardado",h=0,O.visible=!1}function z(){return o.huele_a_gas?(a("Con olor a gas no se enciende nada: cierra la llave (palanca cruzada) y espera a que se ventile."),gn(30),!1):o.cerillo!=="guardado"?!1:o.encendido?(a("El mechero ya está encendido."),!1):(Vr("cerillo",{gan:.8}),gn(12),g={t0:performance.now(),dur:650,de:D(),q0:N.quaternion.clone()},e.attach(N),o.cerillo="encendido_lejos",h=V_,s(),!0)}function Y(){return o.cerillo==="guardado"?!1:(g=null,T(de().clone().add(he.set(.007,.003,.002)),te),o.cerillo="encendido_en_la_boca",s(),!0)}function ee(C,G=!0){let Z=o.llave;C=j_(C,0,90),!(Math.abs(C-Z)<.001)&&(o.llave=C,G&&Math.floor(Z/15)!==Math.floor(C/15)&&Vr("collarin",{gan:.35,tono:1.25,ms:220}),(C===0||C===90)&&Z!==C&&(Wn.interruptor(),gn(10)),s())}function U(C,G=!0){let Z=o.collarin;if(C=j_(C,0,90),!(Math.abs(C-Z)<.001)){if(o.tubo_caliente){re();return}o.collarin=C,G&&Math.floor(Z/15)!==Math.floor(C/15)&&Vr("collarin",{gan:.45,ms:220}),s()}}function re(){o.quemadura||(Le("quemadura"),gn(40),a("¡Quema! El tubo y el collarín siguen calientes. No los toques hasta que se enfríen."),J.style.transition="none",J.style.opacity="0.35",requestAnimationFrame(()=>{J.style.transition="opacity .5s ease-out",J.style.opacity="0"}))}let _e=C=>{m={meta:C===void 0?o.llave>45?0:90:C},s()},xe=C=>{if(o.tubo_caliente){re();return}b={meta:C===void 0?o.collarin>30?0:60:C},s()},oe=new Oi,We=new ie,ye=new xn,Te=new w;function ct(C){let G=n.getBoundingClientRect();We.set((C.clientX-G.left)/G.width*2-1,-((C.clientY-G.top)/G.height)*2+1),oe.setFromCamera(We,t)}let Fe=null;function ve(C){let G=u.mechero_llave_palanca.getWorldPosition(new w);return ct(C),ye.set(new w(0,1,0),-G.y),oe.ray.intersectPlane(ye,Te)?Tn.radToDeg(Math.atan2(Te.z-G.z,Te.x-G.x)):null}function ke(C,G){return l()?C==="gas"?(Fe={control:C,a0:ve(G),v0:o.llave,x0:G.clientX},m=null,!0):C==="aire"?o.tubo_caliente?(re(),!1):(Fe={control:C,x0:G.clientX,v0:o.collarin},b=null,!0):C==="cerillo"&&o.cerillo!=="guardado"?(Fe={control:C,x0:G.clientX,y0:G.clientY,movio:!1},g=null,!0):!1:!1}function Be(C){if(Fe){if(Fe.control==="gas"){let G=ve(C);if(G===null||Fe.a0===null){ee(Fe.v0+(C.clientX-Fe.x0)*.7);return}let Z=G-Fe.a0;Z=(Z+540)%360-180,ee(Fe.v0+Z)}else if(Fe.control==="aire")U(Fe.v0+(C.clientX-Fe.x0)*.6);else if(Fe.control==="cerillo"){let G=de().clone();ct(C),t.getWorldDirection(he),ye.setFromNormalAndCoplanarPoint(he,G),oe.ray.intersectPlane(ye,Te)&&(T(Te,F),o.cerillo="encendido_lejos",Fe.movio=!0,s())}}}function $e(){if(!Fe)return;let C=Fe;Fe=null,C.control==="cerillo"&&C.movio&&(D(he).distanceTo(de())<.03?Y():s())}function rt(C){return l()?C==="cerillo"?o.cerillo==="guardado"?z():!1:C==="gas"?(_e(),!0):C==="aire"?(xe(),!0):C==="mechero"?o.cerillo==="encendido_lejos"?Y():o.tubo_caliente?(re(),!0):!1:!1:!1}function xt(C){let G=!1;for(let B of Object.keys(c))c[B]-=C,c[B]<=0&&(delete c[B],B!=="huele_a_gas"&&(o[B]=!1),G=!0);if(m){let B=m.meta-o.llave,tt=220*C;ee(Math.abs(B)<=tt?m.meta:o.llave+Math.sign(B)*tt),o.llave===m.meta&&(m=null),G=!0}if(b){let B=b.meta-o.collarin,tt=160*C;U(Math.abs(B)<=tt?b.meta:o.collarin+Math.sign(B)*tt),o.collarin===b.meta&&(b=null),G=!0}let Z=ge();Z>0&&!o.encendido?o.gas_suelto_s+=C:o.llave===0?o.gas_suelto_s=Math.max(0,o.gas_suelto_s-C/2):o.gas_suelto_s=0,o.gas_suelto_s>10&&!o.huele_a_gas&&(o.huele_a_gas=!0,a("Huele a gas: la llave está abierta y no hay flama. Ciérrala (palanca cruzada) y espera a que se ventile."),gn(30),G=!0),o.huele_a_gas&&o.gas_suelto_s<4&&(o.huele_a_gas=!1,G=!0),Z>0&&!o.encendido&&o.gas_suelto_s>2&&!v&&o.cerillo==="guardado"&&(v=!0,a("Se oye el gas salir y no hay flama: ciérralo. El cerillo encendido va primero, luego se abre el gas.")),Z===0&&(v=!1),Z>0&&!o.encendido&&o.cerillo==="encendido_en_la_boca"&&(o.encendido=!0,_=0,d=0,o.gas_suelto_s>3?(ce=0,Se=.05+Math.min(.12,o.gas_suelto_s*.012),Le("llamarada"),gn(60),Vr("encendido",{gan:1.6,tono:.72,ms:400}),J.style.transition="none",J.style.opacity="1",requestAnimationFrame(()=>{J.style.transition="opacity .6s ease-out",J.style.opacity="0"}),a("¡Llamarada! Se juntó gas antes de acercar el cerillo. Primero el cerillo encendido en la boca y luego se abre el gas, despacio.")):Vr("encendido",{gan:.6,ms:400}),o.gas_suelto_s=0,G=!0),o.encendido&&Z===0&&(o.encendido=!1,f=0,G=!0),o.cerillo!=="guardado"&&(h-=C,o.encendido&&_>=0&&(_+=C)>1.2?(W(),_=-1,G=!0):(h<=0&&(W(),Le("cerillo_consumido"),gn(30),a("¡Ay! El cerillo se consumió hasta los dedos. Enciéndelo solo cuando ya vayas a abrir el gas.")),G=!0));let me=o.tipo_de_flama;o.tipo_de_flama=be(),o.tipo_de_flama==="calada"&&me!=="calada"&&(Le("flama_calada"),Vr("encendido",{gan:.7,tono:.5,ms:600}),a("La flama se metió al tubo (se «caló»): arde abajo, junto a la boquilla, y el tubo se pone al rojo. Cierra el gas y vuelve a encender con menos aire.")),o.tipo_de_flama==="sopla"?(d+=C,d>2.5&&(o.encendido=!1,o.tipo_de_flama="apagada",Le("flama_sopla"),f=0,a("Demasiado aire: la flama se despegó de la boca y se apagó, pero el gas sigue saliendo. Cierra la llave."))):d=0,me!==o.tipo_de_flama&&(G=!0),o.encendido?(p+=C*(o.tipo_de_flama==="calada"?7:1),f=0):(f+=C,f>120&&(p=0));let we=o.encendido?p>=20:p>=20&&f<=120;we!==o.tubo_caliente&&(o.tubo_caliente=we,G=!0),(o.encendido||o.gas_suelto_s>0||ce>=0||g)&&(G=!0),H_("gas",Z>0&&!o.encendido,.25+.6*Z);let Pe=o.tipo_de_flama;return Mu("flama",Pe==="azul"||Pe==="luminosa"||Pe==="sopla"||Pe==="calada",Pe==="azul"?2.4*(.45+.55*Z):Pe==="calada"?.9:1.1*(.4+.6*Z)),G}function _t(C){let G=o.tipo_de_flama,Z=ge(),me=fe(),we=Oe(),Pe=dt=>1+dt*Math.sin(C/53)*Math.sin(C/31);u.mechero_llave_palanca.rotation.y=-Tn.degToRad(o.llave),u.mechero_collarin.rotation.y=Tn.degToRad(o.collarin);let B=G==="azul"||G==="sopla",tt=G==="luminosa",gt=G==="sopla"?.012+.004*Math.sin(C/40):0;for(let dt of x)dt.visible=B,dt.scale.set(1+.03*Math.sin(C/70),we*Pe(.04)*(dt===u.mechero_flama_cono?1.15-.4*me:1),1+.03*Math.cos(C/61));u.mechero_flama_azul.position.y=M+gt,u.mechero_flama_cono.position.y=S+gt,y.visible=tt,y.position.y=L,y.scale.set(1+.05*Math.sin(C/47),(.45+.55*Z)*Pe(.08),1+.05*Math.cos(C/59)),y.rotation.y=C/900,I.visible=G==="calada",I.visible&&(u.mechero_esprea.getWorldPosition(I.position),I.position.y+=.004,I.scale.setScalar(.3*Pe(.1)));let Ye=o.tubo_caliente?G==="calada"?.55:o.encendido?.12:.12*Math.max(0,1-f/120):0;if(q.visible=Ye>.01,q.visible&&(u.mechero_canon.getWorldPosition(q.position),q.position.y+=.035,V.opacity=Ye),g){let dt=Math.min(1,(C-g.t0)/g.dur),Zt=dt*dt*(3-2*dt),Vt=pe(),cn=g.de.clone().lerp(Vt,Zt);cn.y+=Math.sin(dt*Math.PI)*.02;let qr=g.q0.clone().slerp(F,Zt);T(cn,qr),dt>=1&&(g=null)}else o.cerillo==="encendido_lejos"&&!Fe&&N.parent===e&&D(he).distanceTo(pe())>.2&&T(pe(),F);if(O.visible=o.cerillo!=="guardado"&&(!g||C-g.t0>g.dur*.55),O.visible){D(O.position),O.position.y+=.001;let dt=Math.max(.35,h/V_);O.scale.set(.11,.12*dt*Pe(.12),.11)}let Ut=Math.min(1,o.gas_suelto_s/10),Gt=de();if(X.forEach((dt,Zt)=>{if(dt.visible=Ut>.02,!dt.visible)return;let Vt=(dt.userData.f+C/4200)%1;dt.position.set(Gt.x+Math.sin(Zt*2.1+C/1800)*.012*Vt,Gt.y+.004+.06*Vt,Gt.z+Math.cos(Zt*1.7)*.01*Vt);let cn=.02+.07*Vt*(.5+Ut);dt.scale.set(cn,cn,1),dt.material.opacity=.32*Ut*Math.sin(Vt*Math.PI)}),ce>=0){ce+=16;let dt=ce/700;if(ae.visible=dt<1,ae.visible){ae.position.copy(Gt).add(he.set(0,.02+.03*dt,0));let Zt=Se*(.4+1.4*Math.sqrt(dt));ae.scale.set(Zt,Zt*1.2,1),ae.material.opacity=.95*(1-dt)}else ce=-1}}function Ce(C={}){g=null,m=null,b=null,Fe=null,ce=-1,ae.visible=!1;for(let G of Object.keys(c))delete c[G];Object.assign(o,Is,Object.fromEntries(Object.entries(C).filter(([G])=>G in Is))),p=o.tubo_caliente?25:0,f=1e9,d=0,_=-1,v=!1,o.encendido&&o.llave===0&&(o.llave=90),W(),o.tipo_de_flama=be(),s()}function Ze(C=!o.encendido){if(!C){m=null,ee(0),o.encendido&&(o.encendido=!1,o.tipo_de_flama="apagada",f=0),s();return}if(!o.encendido){if(o.huele_a_gas){z();return}o.gas_suelto_s=0,o.cerillo==="guardado"&&(z(),g=null),Y(),ee(90,!1),U(60,!1),o.encendido=!0,_=0,d=0,o.tipo_de_flama=be(),Vr("encendido",{gan:.6,ms:400}),s()}}return{Q:o,paso:xt,dibujar:_t,reiniciar:Ce,empezar:ke,mover:Be,soltar:$e,arrastrando:()=>!!Fe,tocarPieza:rt,encenderCerillo:z,acercarCerillo:Y,gas:_e,aire:xe,mechero:Ze,puntoBoca:de,cabezaMundo:D,ponerLlave:C=>{m=null,ee(C)},ponerAire:C=>{b=null,U(C)},calor:()=>o.tipo_de_flama==="azul"?1:o.tipo_de_flama==="luminosa"?.35:o.tipo_de_flama==="sopla"?.5:o.tipo_de_flama==="calada"?.1:0}}o_(["termometro"]);var q_=new vt,Pu=new w;function VT(i,e){for(let t=i;t;t=t.parent)if(t.name&&e[t.name])return e[t.name];return q_.setFromObject(i),q_.getSize(Pu),Math.max(Pu.x,Pu.y,Pu.z)<.02?6e-4:8e-4}R_("termómetro");var $=i=>document.getElementById(i),vr=(i,e,t)=>Math.min(t,Math.max(e,i)),tb=i=>i*i*(3-2*i),Ou=new URLSearchParams(location.search).get("captura"),jT=["termometro","soporte","vaso","mechero"],WT=jT.map(i=>fetch(`${i}.glb`).then(e=>{if(!e.ok)throw new Error(`modelo ${i}`);return e.arrayBuffer()})),qT=h_("termometro.json"),zu=.001,Gu=105,XT=.282,KT=.211,X_=8,YT=3,JT=34,$T=4,nb=20,Ma=new w(.13,0,.13),ZT=.24,P={alto:Gu,sujeto:"pinza",volumen_del_vaso:200,temperatura_del_agua:23,hielo:0,...Is,hollin:!1,vaso_estrellado:!1,real:23,temperatura_del_bulbo:23,ojos:80,columna_cortada:!1,revisado:!1,avisado:!1,dedo_en_bulbo:!1,respondio:!1,anotando:!1,respuesta:"nada",respuestas_dadas:0,lecturas_bien:0,lecturas_anotadas:0,lecturas_en_ebullicion:0,toco_el_vaso:!1,en_la_orilla:!1,enfriado_al_aire:!0,guardado:!1,errores_de_paralaje:0,errores_de_cuidado:0,minuto:0,estable:!0,estrellado:!1,anotaciones:[],minAnotado:-1,ambiente:23,ebullicion:93,ojosMeta:null,modo:"normal",conocer:!1},QT={...P},yt=null,ib={llave:nb,tibia:40,hielo:0};function Ea(){let i=Bs(),e={};for(let t of Object.keys(yt?.inicial||{}))t in P&&(e[t]=P[t]);return Object.assign(e,{lectura:rb(),temperatura_del_bulbo:P.temperatura_del_bulbo,inmersion_mm:i,toca:Af()?"fondo":"nada",estable:P.estable,respondio:P.respondio,anotando:P.anotando,respuesta:P.respuesta,sujeto:P.sujeto,ojos:P.ojos,de_cerca:P.modo==="ocular"}),yt?yt.derivar(e):e}var rb=()=>+(P.real+(P.columna_cortada?$T:0)).toFixed(2),qi=[[0,.0026],[25,.01084],[50,.01852],[75,.02619],[100,.03387],[125,.04154],[150,.04922],[175,.05689],[200,.06457],[225,.07224],[250,.07992],[275,.08747]];function ab(i){for(let e=1;e<qi.length;e++)if(i<=qi[e][0]){let[t,n]=qi[e-1],[r,a]=qi[e];return n+(a-n)*(i-t)/(r-t)}return qi[qi.length-1][1]}var Hu=()=>P.volumen_del_vaso>0?(ab(P.volumen_del_vaso)-qi[0][1])/zu:0,Bs=()=>P.sujeto==="pinza"?+Math.max(0,Hu()-P.alto).toFixed(1):0,Af=()=>P.sujeto==="pinza"&&P.alto<=.5,sb={azul:1,sopla:.5,luminosa:.35},Lu=()=>P.volumen_del_vaso>0&&!P.vaso_estrellado&&sb[P.tipo_de_flama]||0,Xn=()=>Lu()>0,Rf=()=>!!sb[P.tipo_de_flama],Mf=()=>Xn()&&P.temperatura_del_agua>=P.ebullicion-.05,xa=F_({alCambiar:(i,e)=>{Ot.setPixelRatio(e.dpr()),i.contornoMin>0&&on.children.length&&gf(on,i.contornoMin),bl(),ht()}}),Ot=new cu({antialias:xa.p.antialias,alpha:!0,preserveDrawingBuffer:Ou==="portada"});Ot.setPixelRatio(xa.dpr());Ot.setClearColor(0,0);var on=new uo,Et=new Bt(30,1,.005,10),ew=new w(-.5,.78,.55).normalize(),ln,_l=null,Fs=null,An=null,Ml="completa",Sa=!1,Wi=!0,ht=()=>{Wi=!0};function Iu(i){let e=Tn.degToRad(Et.fov),t=2*Math.atan(Math.tan(e/2)*Et.aspect);return i/Math.sin(Math.min(e,t)/2)*(Et.aspect<1?.72:1.04)}var tw=new w;function nw(){let i=ut.termometro;return i.updateMatrixWorld(!0),tw.set(0,.085+(vr(rb(),-10,110)+10)*.0015833,.0013).applyMatrix4(i.matrixWorld)}function Fu(i){let e=(n,r,a,s)=>{let l=new w(...n);return{p:l.clone().addScaledVector(new w(...r).normalize(),Iu(Et.aspect<1&&s||a)),t:l}};if(i==="completa")return e([.03,.31,.03],[.42,.32,1],.33,.37);if(i==="mechero")return e([.12,.12,-.08],[.5,.42,1],.19);if(i==="estuche")return e([Ma.x,.03,Ma.z],[.1,1.2,1],.17);if(!ut.termometro)return e([.03,.3,.02],[.42,.32,1],.33);if(i==="bulbo"){let n=ut.termometro.getWorldPosition(new w).add(new w(0,.03,0));return{p:n.clone().addScaledVector(new w(.35,.25,1).normalize(),Iu(.06)),t:n}}let t=nw().clone();return{p:t.clone().add(new w(0,P.ojos*zu,Iu(.045))),t}}function Cf(i){Et.position.copy(i.p),ln&&(ln.target.copy(i.t),ln.update()),Et.lookAt(i.t)}function ob(i,e){if(!e){Cf(i),An=null;return}An={t0:performance.now(),dur:e,p0:Et.position.clone(),p1:i.p,q0:ln.target.clone(),q1:i.t}}function xr(i,e=!1){bl(),Sa=!1,Ml=i,document.querySelectorAll("#vistas button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.vista===i))),ob(Fu(i),e?0:850)}function bl(){let i=$("lienzo"),e=i.clientWidth||innerWidth,t=i.clientHeight||innerHeight;Ot.setSize(e,t,!1),Ot.domElement.style.width=`${e}px`,Ot.domElement.style.height=`${t}px`,Et.aspect=e/t,Et.updateProjectionMatrix(),ht()}var ut={},vl=[],Ns=[],dl={},vf={};function iw(i){return i?i.startsWith("termometro")||i.startsWith("soporte_pinza")||i==="estuche"?"termo":i.startsWith("vaso")?"servir":i.startsWith("mechero_caja_cerillos")||i.startsWith("mechero_cerillo")?"cerillo":i.startsWith("mechero_llave")?"gas":i.startsWith("mechero_collarin")?"aire":i.startsWith("mechero_flama")?null:i.startsWith("mechero")?"mechero":null:null}var K_={conocer:["termometro"],mirar:["termometro"],leer:["termometro"],anotar:["termometro"],sujetar:["termometro"],bajar:["termometro","soporte_pinza"],guardar:["termometro","estuche"],servir:["vaso_cuerpo"],cerillo:["mechero_caja_cerillos","mechero_cerillo"],gas:["mechero_llave_palanca"],aire:["mechero_collarin"]},br=[],Pf=null,zt=null,xl=null,Lf=.09,Wr=0,Os=0,ol=0,lb=[],cb=[],ub=[],Wt=null,Sf=null,jr=null,va=null,ll=null,Ds=.03,ya=0,cl=0,ul=null,ba=null,sl=null;function hb(i){for(;i;){if(br.some(e=>e.nodo===i.name))return i.name;i=i.parent}return null}function If(i){for(;i;){if(i.name&&(ut[i.name]||i.name==="estuche"))return i.name;i=i.parent}return null}function Ef(i){let e=new vt;return i.updateMatrixWorld(!0),i.traverse(t=>{t.isMesh&&If(t.parent)===i.name&&e.expandByObject(t)}),e}var rw=i=>i.material?.userData?.tipo;function aw(i){let[e,t,n,r]=i;for(let m of i)on.add(m),m.traverse(b=>{/^(termometro|soporte|vaso|mechero)/.test(b.name)&&(ut[b.name]=b)});for(let m of Object.keys(K_))dl[m]={material:Es(),mallas:[]};let a=[];for(let m of i)m.traverse(b=>{b.isMesh&&a.push(b)});for(let m of a){let b=m.material,v=If(m);m.material=fa(b);let x=rw(m);if(x==="flama"){m.material=new Ht({color:"#"+b.userData.cv_hex,transparent:!0,opacity:.8,blending:Fi,depthWrite:!1}),m.material.userData.tipo="flama",m.raycast=()=>{};continue}if(x==="liquido"){m.material.transparent=!0,m.material.depthWrite=!1,m.material.uniforms.uOpacidad.value=.5,m.renderOrder=1,m.raycast=()=>{};continue}vl.push(m),v&&(x==="toon"||x==="metal"||x==="coral")&&Hi(m,VT(m,{soporte_base:.0011,soporte_varilla:.0011,mechero_base:.0011}));for(let[y,M]of Object.entries(K_)){let S=x==="vidrio"?null:M.find(N=>{let R=m;for(;R;){if(R.name===N)return!0;R=R.parent}return!1});if(!S)continue;let L=Hi(m,.0017,dl[y].material);L.visible=!1,L.renderOrder=2,L.userData.nodo=S,dl[y].mallas.push(L)}}for(let m of Object.keys(ut))vf[m]={p:ut[m].position.clone(),q:ut[m].quaternion.clone()};t.updateMatrixWorld(!0);let s=new vt().setFromObject(t);t.position.y=-s.min.y,ut.soporte_anillo.position.y=KT,t.updateMatrixWorld(!0),Os=Ef(ut.soporte_tela).max.y,ol=Ef(ut.soporte_base).max.y,n.position.set(0,Os,0),Wr=Os+qi[0][1],r.position.set(0,ol,0),ut.mechero_llave_gas.position.y=vf.mechero_llave_gas.p.y-ol;for(let m of["mechero_caja_cerillos","mechero_cerillo"])ut[m]&&(ut[m].position.y=vf[m].p.y-ol,ut[m].position.x+=.02);xl=ut.vaso_liquido,n.updateMatrixWorld(!0),Lf=new vt().setFromObject(xl).max.y-Os;for(let m of["vaso_arena","vaso_sal"])ut[m].visible=!1;for(let m of["mechero_flama_azul","mechero_flama_cono","mechero_flama_amarilla"])ut[m].visible=!1;zt=ut.termometro;let l=new ot(new hi(.62,.002,.52),fa({name:"mesa_t",userData:{cv_tipo:"toon",cv_hex:"C9CFD8"}}));l.position.set(.03,-.0011,-.02),on.add(l),sl=new Ln,sl.name="estuche";let o=fa({name:"estuche_t",userData:{cv_tipo:"toon",cv_hex:"2F4A6B"}}),c=fa({name:"estuche_fondo",userData:{cv_tipo:"toon",cv_hex:"D9D2C3"}});for(let[m,b,v,x,y,M,S]of[[.33,.004,.034,0,.002,0,o],[.322,.001,.026,0,.0045,0,c],[.33,.014,.004,0,.007,.015,o],[.33,.014,.004,0,.007,-.015,o],[.004,.014,.034,.163,.007,0,o],[.004,.014,.034,-.163,.007,0,o]]){let L=new ot(new hi(m,b,v),S);L.position.set(x,y,M),S===o&&Hi(L,6e-4),sl.add(L),vl.push(L)}sl.position.copy(Ma),on.add(sl);let u=fa({name:"piel_t",userData:{cv_tipo:"toon",cv_hex:"D9A07A"}});ul=new Ln;for(let[m,b,v]of[[-.008,.006,.4],[.008,.006,-.4],[0,-.008,0]]){let x=new ot(new ia(.0055,.024,4,10),u);x.position.set(m,.29,b),x.rotation.z=v,Hi(x,6e-4),ul.add(x)}ul.visible=!1,zt.add(ul),ba=new ot(new ia(.0062,.03,4,10),u),ba.position.set(0,.008,.012),ba.rotation.x=Math.PI/2,Hi(ba,6e-4),ba.visible=!1,zt.add(ba);let h=new Ht({visible:!1}),p=new ot(new di(.012,.012,.31,10),h);p.position.y=.152,p.userData.nombre="termometro_cuerpo",zt.add(p),Ns.push(p);let f=new ot(new Lr(.03,10,8),h);f.userData.nombre="mechero_llave_palanca",ut.mechero_llave_palanca.add(f),Ns.push(f);let d=new ot(new di(.016,.016,.03,12),h);d.position.y=.01,d.userData.nombre="mechero_collarin",ut.mechero_collarin.add(d),Ns.push(d);let _=new ot(new Lr(.016,10,8),h);_.position.x=.018,_.userData.nombre="mechero_cerillo",ut.mechero_cerillo.add(_),Ns.push(_),sw();let g=fa({name:"hielo_t",userData:{cv_tipo:"vidrio",cv_hex:"EEF7FF"}});for(let m=0;m<4;m++){let b=new ot(new hi(.016,.014,.016),g);b.rotation.set(.3*m,.7*m,.2),b.userData={x:[-.016,.014,-.004,.019][m],z:[.012,.01,-.017,-.01][m]},b.visible=!1,on.add(b),ub.push(b)}Wt=W_({partes:ut,escena:on,camara:Et,lienzo:Ot.domElement,contenedor:$("escena"),aviso:Ft,cambio:ht,activo:()=>P.modo==="normal"})}function sw(){let i=new vt().setFromObject(xl).getSize(new w);Ds=Math.min(i.x,i.z)/2;let e=Ef(ut.vaso_cuerpo),t=e.getSize(new w),n=Math.max(t.x,t.z)/2,r=new Lr(1,8,6),a=new Ht({color:"#f4fbff",transparent:!0,opacity:.7,depthWrite:!1});for(let u=0;u<40;u++){let h=u<14,p=h?u*.45:u*2.39996,f=h?Ds*.96:Ds*.8*Math.sqrt(u*.618%1),d=new ot(r,a);d.userData={x:Math.cos(p)*f,z:Math.sin(p)*f,f:u*.37%1,k:.6+u*.29%1*.8,h:u*.53%1,pared:h},d.raycast=()=>{},d.visible=!1,d.renderOrder=2,on.add(d),lb.push(d)}let s=Cu("255,255,255");for(let u=0;u<12;u++){let h=new Cr(new sr({map:s,transparent:!0,opacity:0,depthWrite:!1}));h.userData={f:u/12,x:Math.cos(u*2.4)*Ds*.5,z:Math.sin(u*2.4)*Ds*.5},h.visible=!1,h.raycast=()=>{},on.add(h),cb.push(h)}let l=Ds;Sf=new ot(new rs([new ie(l-.0032,0),new ie(l-.0016,3e-4),new ie(l-6e-4,.0011),new ie(l-1e-4,.0024)],48),new Ht({color:"#cfe6f7",transparent:!0,opacity:.75,side:sn,depthWrite:!1})),jr=new ot(new es(l-.003,40),new Ht({color:"#d9ecf8",transparent:!0,opacity:.28,depthWrite:!1})),jr.rotation.x=-Math.PI/2;for(let u of[Sf,jr])u.raycast=()=>{},u.renderOrder=2,u.visible=!1,on.add(u);va=new ot(new di(n+4e-4,n+4e-4,.014,40,1,!0),new Ht({color:"#1d1b1a",transparent:!0,opacity:0,depthWrite:!1})),va.position.set(0,e.min.y+.007,0),va.raycast=()=>{},va.visible=!1,on.add(va);let o=[],c=n+6e-4;for(let u=0;u<5;u++){let h=-.9+u*.32,p=e.min.y+.004;for(let f=0;f<6;f++){let d=h+Math.sin(u*7+f*3)*.08,_=p+.006+(u+f)%3*.003;o.push(new w(Math.sin(h)*c,p,Math.cos(h)*c),new w(Math.sin(d)*c,_,Math.cos(d)*c)),h=d,p=_}}ll=new cr(new pt().setFromPoints(o),new Li({color:"#3a3f46"})),ll.visible=!1,ll.raycast=()=>{},on.add(ll)}function ow(i,e){let t=P.volumen_del_vaso>0&&!P.vaso_estrellado,n=P.temperatura_del_agua,r=P.ebullicion,a=Math.max(.004,e-Wr),s=t&&Mf(),l=t?vr((n-40)/30,0,1):0,o=t&&Xn()?vr((n-72)/(r-72),0,1):0;lb.forEach((u,h)=>{let p=u.userData;if(p.pared){u.visible=h<Math.round(14*l*(s?.3:1)),u.visible&&(u.scale.setScalar(6e-4*p.k),u.position.set(p.x,Wr+.002+p.h*(a-.004),p.z));return}let f=0,d=0;if(s)d=(p.f+i/(700*p.k))%1,f=(.0012+.0016*p.k)*(.6+.6*d);else if(o>0&&h-14<Math.round(26*o)){d=(p.f+i/(1100*p.k))%1;let _=.25+.5*o;f=d<_?(9e-4+7e-4*p.k)*(1-d/_):0}u.visible=f>1e-4,u.visible&&(u.scale.setScalar(f),u.position.set(p.x+Math.sin(i/180+h)*6e-4,Wr+.002+(a-.003)*d,p.z))});let c=t?s?1:vr((n-85)/(r-85),0,1)*.35:0;cb.forEach(u=>{if(u.visible=c>.01,!u.visible)return;let h=(u.userData.f+i/3200)%1,p=.012+.05*h;u.position.set(u.userData.x+Math.sin(i/900+u.userData.f*9)*.006*h,e+.004+.09*h,u.userData.z),u.scale.set(p,p*1.3,1),u.material.opacity=.42*c*Math.sin(Math.PI*h)*(1-.3*h)});for(let u of[Sf,jr])u.visible=t,u.position.set(0,e+(u===jr?1e-4:-2e-4),0);s?(jr.scale.set(1+.02*Math.sin(i/60),1+.02*Math.cos(i/47),1),jr.position.y+=6e-4*Math.sin(i/37)):jr.scale.set(1,1,1),va.visible=ya>.02,va.material.opacity=Math.min(.85,ya),ll.visible=P.vaso_estrellado}function lw(i){P.tipo_de_flama==="luminosa"&&P.volumen_del_vaso>0&&!P.vaso_estrellado&&(ya=Math.min(1,ya+i/8),ya>.25&&(P.hollin=!0)),Rf()&&P.volumen_del_vaso<=0&&!P.vaso_estrellado?(cl+=i,cl>4&&(P.vaso_estrellado=!0,cl=0,Wn.crujido(),gn(40),Ft("¡Crac! El vaso vacío se estrelló con la flama. Apaga el mechero y pon otro vaso en «Vaso»: el agua va antes de encender."))):cl=0}var _n=null,Mi=null;function cw(i=P.sujeto){return i==="pinza"?{p:new w(0,Wr+P.alto*zu,0),r:new rn(0,0,0)}:i==="mano"?{p:new w(.05,Wr+.12,.13),r:new rn(.12,0,-.18)}:{p:new w(Ma.x-.152,.0095,Ma.z),r:new rn(0,0,-Math.PI/2)}}function Du(i,e=650){let t={p:zt.position.clone(),q:zt.quaternion.clone()};P.sujeto=i,_n={t0:performance.now(),dur:e,de:t},ht()}var xf=new Pt;function uw(i){if(!zt)return;let e=Ea(),t=cw();if(Mi){let r=Math.min(1,(i-Mi.t0)/1600),a=Ma.z+(ZT-Ma.z)*Math.min(1,r*1.6),s=Math.max(0,r*1.6-1)/.6;t={p:new w(.03,.0035-.25*s*s,a+.04*s),r:new rn(r*9,0,-Math.PI/2)},r>=1&&fw()}if(xf.setFromEuler(t.r),_n){let r=Math.min(1,(i-_n.t0)/_n.dur),a=tb(r);zt.position.lerpVectors(_n.de.p,t.p,a),zt.position.y+=Math.sin(r*Math.PI)*.04,zt.quaternion.slerpQuaternions(_n.de.q,xf,a),r>=1&&(_n=null,Wn.pinza())}else zt.position.copy(t.p),zt.quaternion.copy(xf);ul.visible=P.sujeto==="mano"&&!_n,ba.visible=P.dedo_en_bulbo,P.sujeto==="pinza"&&!_n&&(ut.soporte_pinza.position.y=zt.position.y+XT-ut.soporte.position.y),ut.termometro_columna.scale.y=(.085+(vr(e.lectura,-10,110)+10)*.0015833-.015)/(.275-.015),xl.visible=P.volumen_del_vaso>0,xl.scale.y=Math.max(.001,(ab(P.volumen_del_vaso)-qi[0][1])/(Lf-qi[0][1]));let n=Wr+Hu()*zu;Wt.dibujar(i),ow(i,n),ub.forEach((r,a)=>{r.visible=P.hielo>0&&P.volumen_del_vaso>0&&a<Math.ceil(P.hielo/.75),r.position.set(r.userData.x,n-.003,r.userData.z)})}var Sl=23,xi=[];function db(i){if(P.volumen_del_vaso<=0)return;let e=P.temperatura_del_agua;if(P.hielo>0?(P.hielo=Math.max(0,P.hielo-i*(Xn()?Lu():.06)),e=0):Xn()?e=Math.min(P.ebullicion,110-(110-e)*Math.exp(-i*Lu()/5)):e=P.ambiente+(e-P.ambiente)*Math.exp(-i/25),P.temperatura_del_agua=e,Xn()&&P.hielo<=0&&e>=P.ebullicion-.01){let t=P.volumen_del_vaso;P.volumen_del_vaso=Math.max(0,t-hw*Lu()*i),t>60&&P.volumen_del_vaso<=60&&Ft("Queda poca agua: se está yendo en vapor. Apaga el mechero o sirve más antes de que el vaso se quede seco.")}}var hw=8;function El(){let i=P.ambiente;if(P.dedo_en_bulbo)return JT;if(P.sujeto!=="pinza"||P.volumen_del_vaso<=0)return i;let e=Bs(),t=vr(e/14,0,1),n=P.temperatura_del_agua,r=n-(e<76?2*((76-e)/76)*(n-i)/(100-i):0);return Af()&&Xn()&&(r=n+6),i+(r-i)*t}function dw(i,e){if(!$("respuesta").hidden)return!1;let n=i/1e3,r=P.real,a=P.temperatura_del_agua;lw(n),(Xn()||P.minuto>0)&&(P.minuto+=Xn()?n/X_:0),db(Xn()?n/X_:n/60);let s=El();for(Sl=s,P.temperatura_del_bulbo=s,P.real+=(s-P.real)*(1-Math.pow(.5,n/YT)),Math.abs(s-P.real)<.004&&(P.real=s),xi.push([e,P.real]);xi.length>2&&xi[1][0]<=e-3e3;)xi.shift();if(P.estable=e-xi[0][0]>=2900?Math.abs(P.real-xi[0][1])<.2:xi.every(([,l])=>Math.abs(l-P.real)<.05)&&Math.abs(s-P.real)<.05,P.real>35?P.enfriado_al_aire=!1:Bs()===0&&Math.abs(P.real-P.ambiente)<2&&(P.enfriado_al_aire=!0),Af()&&Xn()&&(P.toco_el_vaso=!0),P.ojosMeta!==null){let l=P.ojosMeta-P.ojos,o=160*n;return P.ojos=Math.abs(l)<=o?P.ojosMeta:P.ojos+Math.sign(l)*o,P.ojos===P.ojosMeta&&(P.ojosMeta=null),!0}return Math.abs(P.real-r)>1e-4||Math.abs(P.temperatura_del_agua-a)>1e-5||Xn()||P.dedo_en_bulbo||P.volumen_del_vaso>0&&P.temperatura_del_agua>85||Rf()}function Uu(){if(P.volumen_del_vaso<=0){Ft("El vaso está vacío: sirve agua primero.");return}if(!Xn()&&P.minuto===0){Ft("Enciende el mechero: la tabla cuenta desde que se enciende.");return}let i=Math.floor(P.minuto);db(i+1-P.minuto),P.minuto=i+1,Pn(),Wn.interruptor()}var pb=4500,Y_=0;function Ft(i,e=pb){let t=P.modo==="ocular"?$("o-aviso"):$("aviso");P.modo==="ocular"?t.textContent=i:$("aviso-texto").textContent=i,t.hidden=!1,clearTimeout(Y_),Y_=setTimeout(Tl,e)}function Tl(){$("aviso").hidden=!0,$("o-aviso").hidden=!0}var Us=[],Df={toca_el_fondo:()=>"¡El bulbo toca el fondo! Mide el vidrio caliente, no el agua: la columna brinca. Súbelo un poco.",medio_sumergido:()=>"Con el bulbo casi fuera del agua marca el aire, no el agua. Bájalo: el bulbo entero dentro.",paralaje:i=>`Leíste con los ojos ${i.ojos>0?"arriba":"abajo"} de la columna: la raya parece otra. Mira cómo cambia al bajar a nivel.`,leer_antes:()=>"La columna todavía se mueve: espera a que se detenga para leer.",sacarlo_para_leer:()=>"Fuera del agua la columna ya está bajando: esa lectura no es la del agua. Regrésalo y léelo dentro.",tocar_el_bulbo:()=>"¡Tu dedo calienta el bulbo! La columna sube hacia 34 °C. Tómalo por arriba, nunca por el bulbo.",choque_termico:()=>"¡Crac! Lo metiste caliente al agua fría: el vidrio del bulbo se estrelló. Déjalo enfriar al aire antes.",orilla:()=>"Acostado en la orilla rueda… y cae. Se rompió: no recojas el vidrio con la mano, avisa. Déjalo en su estuche.",columna_cortada:()=>"La columna está cortada (tiene un hueco): marca varios grados de más. No midas con él: avisa."},Tf=["sacarlo_para_leer","medio_sumergido","paralaje","leer_antes","columna_cortada"],pw=["gas_antes","fuga","cerillo_consumido","calada","sopla","tocar_caliente","vaso_vacio"];Df.calentar_con_amarilla=()=>"La flama amarilla deja hollín negro en el vaso y casi no calienta: gira el collarín hasta que la flama sea azul.";function fb(i,e=!1){for(let t of Us){let n=(e||!Tf.includes(t.id))&&!!t.f(i);n&&!t.activo&&(t.cuenta&&(Xi.error(t.id),P.errores_de_cuidado++),!Tf.includes(t.id)&&!pw.includes(t.id)&&(Ft(Df[t.id]?.(i)||t.consecuencia),gn(30)),t.id==="toca_el_fondo"&&af("termometro"),t.id==="choque_termico"&&(P.estrellado=!0,Wn.crujido()),t.id==="paralaje"&&(P.errores_de_paralaje++,P.ojosMeta=0,Wn.pinza()),ht()),t.activo=n}}function Pn(){P.respondio=!1,P.anotando=!1,ht()}function wl(i,e=!1){if(P.sujeto!=="pinza")return;let t=+vr(i,0,Gu).toFixed(1);t!==P.alto&&(Math.floor(t/5)!==Math.floor(P.alto/5)&&Wn.trinquete(.3),t===0&&P.alto>0&&(af("termometro",{gan:.8}),gn(15)),P.alto=t,Pn(),e&&ht())}function mb(){_n||Mi||(P.sujeto==="mesa"?(P.guardado=!1,P.en_la_orilla=!1,P.alto=Gu,Du("pinza")):P.sujeto==="mano"?Du("pinza"):Bs()>0?(Du("mano"),Ft("Lo sacaste del agua: la columna ya empezó a bajar. Se lee dentro del líquido.",3500)):Nf(),Pn())}function Nf(){if(!(_n||Mi)){if(P.sujeto==="pinza"&&Bs()>0){Ft("Primero súbelo fuera del agua.");return}if(!P.enfriado_al_aire){Ft("Todavía está caliente: déjalo enfriar al aire antes de guardarlo.");return}P.en_la_orilla=!1,P.guardado=!0,P.estrellado=!1,P.sujeto!=="mesa"?Du("mesa"):ht()}}function gb(){_n||Mi||(P.guardado=!1,P.sujeto="mesa",P.en_la_orilla=!0,Mi={t0:performance.now()},ht())}function fw(){Mi=null,Wn.crujido(),gn(40),ht()}function Of(i=50,e=nb){if(P.vaso_estrellado){Ft("Está estrellado: no lo uses. Pon otro vaso en «Vaso».");return}if(P.volumen_del_vaso>=250){Ft("Ya tiene 250 mL: con más se derrama al hervir.");return}let t=Math.min(250,P.volumen_del_vaso+i),n=t-P.volumen_del_vaso;P.temperatura_del_agua=P.volumen_del_vaso>0?(P.temperatura_del_agua*P.volumen_del_vaso+e*n)/t:e,P.volumen_del_vaso=t,Wn.servir(),gn(8),Pn()}function hl(i){if(Rf()){Ft("Apaga el mechero antes de cambiar el agua.");return}P.vaso_estrellado=!1,P.hollin=!1,ya=0,P.anotaciones=[],P.minAnotado=-1,P.minuto=0,P.lecturas_anotadas=0,P.lecturas_en_ebullicion=0,i==="vaciar"?(P.volumen_del_vaso=0,P.hielo=0,P.temperatura_del_agua=P.ambiente):(P.volumen_del_vaso=200,P.temperatura_del_agua=ib[i],P.hielo=i==="hielo"?3:0),Wn.vidrio(),Pn()}function mw(i=!P.encendido){Wt.mechero(i),Uf(),Pn()}function Vu(i){P.ojosMeta=null,P.ojos=vr(Math.round((P.ojos+i)*10)/10,-120,120),Pn()}var _b={modo:"leer"};function Ki(i=!0,e="leer"){if($("respuesta").hidden=!i,!i){ht();return}_b.modo=e,$("respuesta-titulo").textContent=e==="anotar"?`Minuto ${Math.floor(P.minuto)}: ¿qué marca?`:"¿Qué temperatura marca?",$("respuesta-sub").textContent=e==="anotar"?"Anótala en tu tabla, con una décima. El reloj se detiene mientras escribes.":"Escríbela en grados Celsius, con una décima. El reloj se detiene mientras escribes.",$("respuesta-nota").hidden=!0,$("respuesta-valor").value="",Ou||$("respuesta-valor").focus()}function bb(i){var s;let e=parseFloat(String(i).replace(",",".").replace(/[^\d.\-]/g,"")),t=l=>{$("respuesta-nota").textContent=l,$("respuesta-nota").hidden=!1};if(!Number.isFinite(e))return t("Escribe la temperatura con números, por ejemplo 23.5"),!1;P.respuesta=e,P.respondio=!0,P.anotando=_b.modo==="anotar",P.respuestas_dadas++;let n=Ea();fb(n,!0);let r=Tf.map(l=>Us.find(o=>o.id===l&&o.activo)).find(Boolean);if(yi?.reto.activo&&Mb(n,{bloqueo:r?.id||null,v:e}),r)return P.respondio=!1,P.anotando=!1,t(Df[r.id](n)),gn(30),ht(),!1;if(((s=Xi.datos()).respuestas||(s.respuestas=[])).push({dif:+(e-n.lectura).toFixed(2),dif_agua:+(e-P.temperatura_del_agua).toFixed(2),reto:yi?.reto.activo?kt.id:null}),Xi.pasos(0),Ki(!1),yi?.reto.activo&&!P.anotando)return ht(),!0;let a=Math.abs(e-n.lectura);if(P.anotando){let l=Math.floor(P.minuto);l===P.minAnotado?Ft(`Ya anotaste el minuto ${l}: espera al siguiente.`):(P.anotaciones.push({m:l,t:e}),P.minAnotado=l,a<=1?(P.lecturas_anotadas++,n.hirviendo&&P.lecturas_en_ebullicion++,Ft(`Anotado: minuto ${l}, ${e.toFixed(1)} °C.`,2200)):Ft("Anotado, pero no coincide con la columna (± 1 °C): esa no cuenta. Revisa la raya de la punta."))}else a>.5?(Ft("No coincide con la columna: lee el número de abajo y cuenta las rayas hasta la punta."),P.respondio=!1):Ft(`¡Bien! Marca ${e.toFixed(1)} °C.`);return ht(),!0}function vb(){if(P.avisado=!0,Pn(),yi?.reto.activo){Mb(Ea(),{avisar:!0});return}Ft(P.columna_cortada?"Bien visto: la columna está cortada. Se reúne con golpecitos suaves, en vertical (lo hace el maestro).":P.estrellado?"Sí: el bulbo está estrellado. Pide otro termómetro.":"Revisa bien: este termómetro está entero.")}var $t=null,Cn=null,yi=null,Xi=null,Nu=[],kt=null,wf=null,Rn=null,pl=0,fl=[],gw={normal:{conocer:"#b-conocer",mirar:"#b-ocular",leer:"#b-responder",anotar:"#b-ocular",esperar:"#b-ocular"},ocular:{mirar:".t-campo",leer:"#o-responder",anotar:"#o-anotar",esperar:"#o-esperar",bajar:"#o-volver"}};function _w(){let{nota:i,...e}=yt.datos.arranque_usar||{};return{...QT,...yt.inicial,...e,anotaciones:[],modo:P.modo,conocer:P.conocer}}function Ff(i){_n=null,Mi=null;let{nota:e,inmersion_mm:t,temperaturas:n,...r}=i||{};Object.assign(P,_w(),r),t!==void 0&&(P.alto=t>0?+(Hu()-t).toFixed(1):Gu),P.real=P.temperatura_del_bulbo=Sl=El(),xi=[],ya=P.hollin?.5:0,cl=0,Wt?.reiniciar(P),Uf();for(let a of Us)a.activo=!1}function Uf(){if(Wt)for(let i of Object.keys(Is))P[i]=Wt.Q[i]}function bw(){Us=yt.errores.filter(a=>a.en_esta_pagina!==!1).map(a=>({...a,f:Rs(a.cuando)||(()=>!1),activo:!1}));let i=Us.filter(a=>a.cuenta).map(a=>a.id);Xi=y_("termometro-sesion-v1",i),window.__sesion=Xi;let e=Object.fromEntries([...yt.cuidado.antes,...yt.pasos,...yt.cuidado.despues].map(a=>[a.id,a])),t=Object.fromEntries([...yt.datos.guia,...yt.datos.cuidado.antes,...yt.datos.cuidado.despues].map(a=>[a.id,a])),n={leer:[["Escribir la temperatura",()=>Ki(!0,"leer")]],anotar:[["Anotar",()=>Ki(!0,"anotar")],["Esperar 1 min",Uu]],hervir:[["Anotar",()=>Ki(!0,"anotar")],["Esperar 1 min",Uu]],concluir:(t.concluir.opciones||[]).map((a,s)=>[t.concluir.textos_opciones?.[s]||a,()=>xb(a)]),guardado:[["En su estuche",Nf],["Acostado en la orilla",gb]]},r=()=>!P.encendido&&P.cerillo!=="encendido_en_la_boca"?"cerillo":"gas";fl=(yt.datos.orden_guiame||yt.pasos.map(a=>a.id)).map(a=>({...e[a],acciones:n[a]||null,...a==="gas"?{control:r}:{}})),$t=x_({pasos:fl,sesion:Xi,listo:"Mediste como en el laboratorio: bulbo dentro sin tocar el vaso, ojos a nivel, la curva hasta hervir y el termómetro frío en su estuche.",alListo:()=>{pl||(pl=setTimeout(()=>{pl=0,$t.G.paso>=fl.length&&yl(!1)},pb))}}),$t.llenarLista(),Cn=b_({partes:ut,parteDe:hb,parteEn:kf,camara:Et,lienzo:Ot.domElement,escena:$("escena"),zonaLibre:Mw,titulo:()=>Pf?.f[0]||"",activo:()=>P.modo==="normal",cambio:ht,grosor:9e-4}),Nu=yt.retos.map(a=>({...a,cond:a.condiciones.map(s=>({texto:s.texto,f:Rs(s.se_cumple)||(()=>!1)}))})),wf={empezar(){$t.G.activa&&yl(!1),Ff(kt.arranque),kt.temperaturas&&(P.temperatura_del_agua=kt.temperaturas[0],P.real=P.temperatura_del_bulbo=Sl=El(),xi=[]),P.modo==="normal"&&xr("completa"),ht()},alEmpezar(){Ft(`¡Reto! ${kt.texto}`),ht()}},yb(0),yi=E_({preguntas:yt.preguntas,sesion:Xi,abrirResumen:Al,vibrar:gn,reto:wf,perfecto:"¡Perfecto! Ahora demuéstralo con el termómetro.",repaso:"Repasa con «Conocer las partes» o sigue con el reto práctico."})}function xb(i){P.respuesta=i,Ft(i==="se_queda_igual"?"Así es: mientras hierve, el calor se usa en volver vapor el agua y la temperatura no sube.":"Mira tu tabla: los últimos puntos, ¿siguen subiendo?"),ht()}function yb(i){kt=Nu[i%Nu.length],kt.i=i%Nu.length,Object.assign(wf,{titulo:kt.titulo,texto:`${kt.texto} Debes cumplir: ${kt.condiciones.map(e=>e.texto.toLowerCase()).join("; ")}.`,boton:`Empezar reto (${kt.tiempo_s} s)`,limite:kt.tiempo_s*1e3,fueraDeTiempo:"Se acabó el tiempo. Recuerda: bulbo dentro sin tocar el vaso, ojos a la altura de la punta y esperar a que la columna se detenga.",bien:{leer_tres:"Tres lecturas bien y con los ojos a nivel. Así se lee un termómetro.",hervir:`El agua hirvió a ${P.ebullicion} °C y la temperatura se quedó quieta aunque la flama seguía.`,columna:"Bien: con la columna cortada marca de más. Se revisa antes de medir."}[kt.id]||"¡Logrado!"})}function Mb(i,{bloqueo:e=null,v:t=null,avisar:n=!1}={}){if(!yi?.reto.activo)return;let r=()=>kt.cond.find(l=>!l.f(Ea())),a=(l,o)=>{l?(yi.terminarReto(!0),yb(kt.i+1)):yi.terminarReto(!1,`Faltó: ${o.texto.toLowerCase()}.`,"condicion")};if(kt.id==="leer_tres"){if(P.errores_de_paralaje>0){a(!1,kt.cond[1]);return}if(e||t===null||P.anotando)return;if(Math.abs(t-i.lectura)>.5){Ft("No coincide: vuelve a leer la raya de la punta.");return}if(P.lecturas_bien++,P.lecturas_bien>=kt.temperaturas.length){let l=r();a(!l,l);return}P.respondio=!1,P.temperatura_del_agua=kt.temperaturas[P.lecturas_bien],P.real=P.temperatura_del_bulbo=Sl=El(),xi=[],P.ojos=80,Ft(`Bien. Siguiente vaso (${P.lecturas_bien+1} de 3): los ojos vuelven arriba.`);return}if(kt.id==="columna"){if(t!==null){a(!1,kt.cond[1]);return}if(n){let l=r();a(!l,l)}return}if(e||t===null||P.anotando)return;let s=r();a(!s,s)}function Al(i=!0){if($("resumen").hidden=!i,!i)return;let e=Xi.datos(),t=e.respuestas||[],n=M_(e,yt.resumenErrores.filter(([r])=>Us.some(a=>a.id===r)),yt.preguntas.length);n.push(["Lecturas escritas / diferencia media con la columna",t.length?`${t.length} / ${(t.reduce((r,a)=>r+Math.abs(a.dif),0)/t.length).toFixed(1)} °C`:"—"]),S_($("resumen-lista"),n),$("resumen-ok").focus()}function yl(i=!0){clearTimeout(pl),pl=0,Tl(),$t.reiniciar(i),$("pasos").hidden=!i,$("b-guia").setAttribute("aria-pressed",String(i)),i?(Ff(yt.datos.arranque_guia),$("ficha").hidden=!0,$("pista").hidden=!0,Cn.quitar(),P.modo==="normal"&&xr("completa")):$("pista").hidden=!1,ht()}function vw(i){let e=$t.actual(i);return e?{id:e.paso.id,control:e.control,texto:`Paso ${e.n} de ${e.de} · ${e.texto}`}:null}var xw={revisar:"estuche",sujetar:"estuche",agua:"completa",bajar:"completa",cerca:"completa",leer:"completa",cerillo:"mechero",boca:"mechero",gas:"mechero",azul:"mechero",apagar:"mechero",sacar:"completa",enfriar:"completa",guardado:"completa"},J_="";function yw(){let i=Rn?`${P.modo}:${$t.G.paso}`:"";if(i===J_)return;J_=i,Rn&&!Un.activo&&!$("ficha").hidden&&($("ficha").hidden=!0,Cn?.quitar());let e=Rn&&xw[Rn.id];e&&P.modo==="normal"&&!Un.activo&&(e!==Ml||Sa)&&xr(e)}function Sb(i){let e=dl[i.control]?.mallas;if(!e)return null;if(i.control!=="cerillo")return e;let t=i.id!=="cerillo"&&P.cerillo!=="guardado"?"mechero_cerillo":"mechero_caja_cerillos",n=e.filter(r=>r.userData.nodo===t);return n.length?n:e}function Bu(i,e=br.find(t=>t.nodo===i)){P.modo!=="normal"||!e||(Pf=e,__(e.f),$("pista").hidden=!0,Cn.seleccionar(e.nodo),$("etiqueta").textContent=e.f[0],(e.nodo==="termometro_cuerpo"||e.nodo==="termometro_columna")&&(P.revisado=!0,ht()))}function Rl(i=!P.conocer){P.conocer=i,$("b-conocer").setAttribute("aria-pressed",String(i)),$("conocer-banda").hidden=!i,$("pista").hidden=i||$t.G.activa,i||(Tb(!1),$("ficha").hidden=!0,Cn.quitar(),Pf=null)}var Un={activo:!1,i:0};function ju(i){Un.i=vr(i,0,br.length-1);let e=br[Un.i];Bu(e.nodo,e),$("rec-num").textContent=`${Un.i+1} de ${br.length}`,$("rec-ant").disabled=Un.i===0,$("rec-sig").disabled=Un.i===br.length-1;let t,n;if(e.punto)zt.updateMatrixWorld(!0),t=new w(...e.punto).applyMatrix4(zt.matrixWorld),n=.05;else{let r=Cn.caja();t=r.getCenter(new w),n=Math.min(.16,r.getSize(new w).length())}Sa=!1,ob({p:t.clone().addScaledVector(new w(.45,.4,1.1).normalize(),Math.max(Iu(Math.max(n*.55,.03))*1.35,.12)),t},900)}function Eb(){P.modo==="normal"&&(P.conocer||Rl(!0),Un.activo=!0,$("conocer-banda").hidden=!0,$("recorrido").hidden=!1,$("escena").classList.add("enfoque"),ju(0))}function Tb(i=!0){Un.activo&&(Un.activo=!1,$("recorrido").hidden=!0,$("escena").classList.remove("enfoque"),$("conocer-banda").hidden=!P.conocer,$("ficha").hidden=!0,Cn.quitar(),i&&xr("completa"))}function Mw(){let i=Ot.domElement.getBoundingClientRect(),e=0;for(let r of[$("vistas"),document.querySelector(".barra"),$("b-sonido")]){let a=r.getBoundingClientRect();a.height&&a.bottom<i.top+i.height*.6&&(e=Math.max(e,a.bottom-i.top+8))}let t=document.querySelector(".zona-conocer").getBoundingClientRect(),n=t.left>i.left+i.width/2||t.height===0?i.height:Math.min(i.height,t.top-i.top-8);return{r:i,arriba:e>i.height*.6?0:e,abajo:Math.max(n,e+60)}}var Bf=new Oi,$_=new ie;function wb(i){let e=Ot.domElement.getBoundingClientRect();$_.set((i.clientX-e.left)/e.width*2-1,-((i.clientY-e.top)/e.height)*2+1),Bf.setFromCamera($_,Et)}function kf(i){wb(i);let e=Bf.intersectObjects([...vl,...Ns],!1)[0];return e?br.some(t=>t.nodo===e.object.userData.nombre)?e.object.userData.nombre:hb(e.object):null}var yf=new w;function ml(i){wb(i);let e=Bf.intersectObjects([...vl,...Ns],!1),t=null;for(let n of e){let r=n.object.userData.nombre||If(n.object),a=iw(r);if(!a){if(!t)return null;break}let s={control:a,nombre:r,bulbo:!1};if(a==="termo"&&r?.startsWith("termometro")&&(zt.worldToLocal(yf.copy(n.point)),s.bulbo=yf.y<.022&&Math.abs(yf.x)<.02),!t)t=s;else if(t.control==="servir"&&a==="termo"){t=s;break}if(t.control!=="servir")break}return t}function vi(i){let e=Ot.domElement.getBoundingClientRect(),t=i.clone().project(Et);return{x:e.left+(t.x+1)/2*e.width,y:e.top+(1-t.y)/2*e.height}}function Sw(){zt.updateMatrixWorld(!0);let i=vi(zt.getWorldPosition(new w)),e=vi(zt.localToWorld(new w(0,.1,0)));return Math.max(.2,Math.hypot(e.x-i.x,e.y-i.y)/100)}var wt=null;function Ew(){let i=Ot.domElement;i.addEventListener("pointerdown",t=>{if(P.modo!=="normal"||wt)return;let n=P.conocer?null:ml(t);if(!n){wt={conocer:!0,x0:t.clientX,y0:t.clientY,id:t.pointerId};return}wt={...n,x0:t.clientX,y0:t.clientY,id:t.pointerId,movio:!1,alto0:P.alto,ppm:n.control==="termo"?Sw():1,t0:performance.now()},(n.control==="gas"||n.control==="aire"||n.control==="cerillo")&&(wt.mech=Wt.empezar(n.control,t)),n.bulbo&&Bs()<14&&!_n&&(P.dedo_en_bulbo=!0),ln.enabled=!1;try{i.setPointerCapture(t.pointerId)}catch{}ht()}),i.addEventListener("pointermove",t=>{!wt||wt.conocer||t.pointerId!==wt.id||(!wt.movio&&Math.hypot(t.clientX-wt.x0,t.clientY-wt.y0)>6&&(wt.movio=!0,P.sujeto==="pinza"&&(P.dedo_en_bulbo=!1)),wt.movio&&(wt.control==="termo"&&P.sujeto==="pinza"&&wl(wt.alto0-(t.clientY-wt.y0)/wt.ppm),wt.mech&&(Wt.mover(t),Pn())))});let e=t=>{if(!wt||t.pointerId!==wt.id)return;let n=wt;wt=null,ln.enabled=!0;let r=P.dedo_en_bulbo;if(P.dedo_en_bulbo=!1,ht(),n.mech&&Wt.soltar(),n.movio||Math.hypot(t.clientX-n.x0,t.clientY-n.y0)>6)return;if(n.conocer){let s=kf(t);s&&P.conocer&&Bu(s);return}if(r&&performance.now()-n.t0>450)return;let a=$t?.G.activa?Rn?.control:null;n.control==="termo"&&a==="conocer"&&!P.revisado?Bu("termometro_cuerpo"):n.control==="termo"&&(a==="mirar"||a==="leer"||a==="anotar")&&P.sujeto==="pinza"?zf():n.control==="termo"?mb():n.control==="servir"?Of():Wt.tocarPieza(n.control)&&Pn()};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",t=>{wt&&t.pointerId===wt.id&&(wt.mech&&Wt.soltar(),wt=null,P.dedo_en_bulbo=!1,ln.enabled=!0,ht())})}var bn=$("campo"),Tw=bn.getContext("2d"),gl=null;function ww(i){return{lectura:i.lectura,ojos:P.ojos,cortada:P.columna_cortada,estrellado:P.estrellado,anotaciones:P.anotaciones,minuto:P.minuto,calentando:i.calentando}}var Ab=D_({nombre:"la lectura de cerca del termómetro",lienzo:()=>bn,debeVerse:()=>P.modo==="ocular"&&bn.getBoundingClientRect().width>0,detalle:()=>`lado ${bn.width}×${bn.height}`}),Rb=N_({nombre:"la vista 3D del termómetro",lienzo:()=>Ot.domElement,debeVerse:()=>$("cargando").hidden});function Cb(){let i=bn.getBoundingClientRect(),e=xa.dprCampo(),t=Math.round((i.width||640)*e),n=Math.round((i.height||440)*e);(bn.width!==t||bn.height!==n)&&(bn.width=t,bn.height=n);let r=Ea();gl=df(Tw,t,n,ww(r)),gl.dpr=t/(i.width||640),$("ocular-info").textContent=`La columna marca ${r.lectura.toFixed(1)} grados. Tus ojos están ${Aw()}. ${P.anotaciones.length} lecturas en tu tabla; minuto ${Math.floor(P.minuto)}.`}var Aw=()=>Math.abs(P.ojos)<=5?"a la altura de la punta":`${Math.abs(Math.round(P.ojos))} mm ${P.ojos>0?"arriba":"abajo"} de la punta`;function Rw(){let i=null;bn.addEventListener("pointerdown",t=>{if(gl){i={id:t.pointerId,y:t.clientY};try{bn.setPointerCapture(t.pointerId)}catch{}}}),bn.addEventListener("pointermove",t=>{if(!i||t.pointerId!==i.id)return;let n=-(t.clientY-i.y)*gl.dpr/gl.ojosPx;i.y=t.clientY,Vu(n)});let e=t=>{!i||t.pointerId!==i.id||(i=null,P.ojos=Math.round(P.ojos),ht())};bn.addEventListener("pointerup",e),bn.addEventListener("pointercancel",e)}function zf(){P.modo!=="ocular"&&(P.modo="ocular",Tl(),P.conocer&&Rl(!1),Cn?.quitar(),$("escena").hidden=!0,$("ocular").hidden=!1,ht())}function Gf(){P.modo==="ocular"&&(P.modo="normal",Tl(),$("ocular").hidden=!0,$("escena").hidden=!1,bl(),ht())}function Cl(i=!0){if($("cajon").hidden=!i,!i)return;let e=(n,r,a,s,l)=>{let o=document.createElement("button");o.type="button",o.className="laminilla",o.dataset.muestra=n,o.setAttribute("aria-pressed",String(s));let c=document.createElement("strong");c.textContent=r;let u=document.createElement("span");return u.className="laminilla-ve",u.textContent=a,o.append(c,u),o.addEventListener("click",()=>{l(),Cl(!1)}),o},t=Object.fromEntries(yt.resultado.muestras.map(n=>[n.id,n]));$("cajon-lista").replaceChildren(e("vaciar","Vaciar el vaso","Tira el agua y empieza otra tabla.",P.volumen_del_vaso===0,()=>hl("vaciar")),e("llave",`${t.ambiente.nombre} (200 mL)`,"La de todos los días: ¿a cuánto estará?",!1,()=>hl("llave")),e("tibia",`${t.tibia.nombre} (200 mL)`,"Para practicar la lectura.",!1,()=>hl("tibia")),e("hielo",`${t.hielo.nombre} (200 mL)`,"Con flama: ¿sube la temperatura mientras se funde?",!1,()=>hl("hielo"))),$("cajon-cerrar").focus()}var ku={i:0};function Pl(i=!0){if($("foto-tarjeta").hidden=!i,!i)return;let e=yt.resultado.muestras.filter(r=>r.temperatura_C!=null),t=e[ku.i%e.length],n=$("foto-lectura");df(n.getContext("2d"),n.width,n.height,{lectura:t.temperatura_C,ojos:0},{tabla:!1}),$("foto-pie").textContent=`${t.nombre}: ${t.temperatura_C} °C`,$("foto-nota").textContent=(t.nota?t.nota.charAt(0).toUpperCase()+t.nota.slice(1)+". ":"")+yt.resultado.lectura.como_se_lee,$("foto-otra").textContent=`Otra lectura (${ku.i%e.length+1}/${e.length})`}function Cw(i){return Mi||P.en_la_orilla?"En la orilla de la mesa":P.sujeto==="mesa"?P.guardado?"En su estuche":"En la mesa":P.sujeto==="mano"?"En la mano, fuera del agua":i.toca==="fondo"?"Tocando el fondo":i.inmersion_mm>0?`${Math.round(i.inmersion_mm)} mm dentro del agua`:"En la pinza, fuera del agua"}function Pw(i){$("estado").textContent=`${Cw(i)} · marca ${i.lectura.toFixed(1)} °C${i.calentando?` · min ${Math.floor(P.minuto)}`:""}`,$("b-laminilla").textContent=`Vaso: ${Math.round(P.volumen_del_vaso)} mL${P.hielo>0?" con hielo":""}`,$("t-altura-txt").textContent=i.toca==="fondo"?"Toca el fondo":i.inmersion_mm>0?`${Math.round(i.inmersion_mm)} mm dentro`:"Fuera del agua",document.querySelector(".t-altura").hidden=P.sujeto!=="pinza"||P.modo!=="normal",$("v-ojos").textContent=Math.abs(P.ojos)<=5?"a nivel":`${Math.abs(Math.round(P.ojos))} mm ${P.ojos>0?"arriba":"abajo"}`,$("v-inmersion").textContent=i.toca==="fondo"?"toca el fondo":`${Math.round(i.inmersion_mm)} mm`,$("a-gas").textContent=P.llave>45?"Gas: cerrar":"Gas: abrir",$("a-aire").textContent=P.collarin>30?"Aire: cerrar":"Aire: abrir",$("a-acercar").disabled=P.cerillo!=="encendido_lejos",$("a-cerillo").disabled=P.cerillo!=="guardado"||P.encendido,$("o-anotar-txt").textContent=`Anotar (min ${Math.floor(P.minuto)})`}function Lw(i){return P.sujeto==="mesa"?"El termómetro está en la mesa: vuelve al montaje y tócalo para ponerlo en la pinza.":P.sujeto==="mano"?"Lo tienes en la mano: fuera del agua la columna baja. Regrésalo a la pinza para leer.":i.inmersion_mm<14?"El bulbo no está dentro del agua: vuelve al montaje y arrastra el termómetro hacia abajo.":i.ojos_a_nivel?i.estable?"Ojos a nivel y columna quieta: lee el número de abajo y cuenta las rayas hasta la punta.":"La columna todavía se mueve: espera.":"Pon los ojos a la altura de la punta de la columna: arrastra arriba o abajo en el dibujo."}var Z_=0;function Iw(i){let e=Math.min(100,i-(Z_||i));if(Z_=i,_l&&P.modo==="normal"&&_l.revisar(i),Mu("hervor",Mf(),.45),Wt&&$("respuesta").hidden&&(Wt.paso(e/1e3)&&(Wi=!0),Uf()),Xn()&&!Mf()&&P.temperatura_del_agua>75&&Math.random()<e/600&&Wn.hervor(),An){let r=Math.min(1,(i-An.t0)/An.dur),a=tb(r);Et.position.lerpVectors(An.p0,An.p1,a);let s=new w().lerpVectors(An.q0,An.q1,a);ln.target.copy(s),Et.lookAt(s),r>=1&&(An=null,Yp(ln)),Wi=!0}else P.modo==="normal"&&ln?.update()&&(Wi=!0);if((_n||Mi)&&(Wi=!0),yt&&dw(e,i)&&(Wi=!0),!Wi)return;Wi=!1;let t=Ea();$t&&(fb(t),$t.evaluar(t),Rn=$t.G.activa?vw(t):null,yw()),Pw(t),uw(i),P.modo==="normal"&&Ml==="columna"&&!Sa&&!An&&Cf(Fu("columna"));for(let[r,a]of Object.entries(dl)){let s=P.modo==="normal"&&Rn?.control===r;for(let l of a.mallas)l.visible=s}Fs?.apuntar(P.modo==="normal"&&Rn&&!Un.activo?Sb(Rn):null),document.querySelectorAll(".guiada").forEach(r=>r.classList.remove("guiada"));let n=Rn&&gw[P.modo==="ocular"?"ocular":"normal"][Rn.control];if(n&&document.querySelector(n)?.classList.add("guiada"),$("o-pista-guia").textContent=Rn?Rn.texto:Lw(t),Cn?.actual()&&(Cn.material.uniforms.uGrosor.value=9e-4+5e-4*(.5+.5*Math.sin(i/260))),Kp.value=Cn?.actual()&&P.modo==="normal"?1:0,P.modo==="ocular"){try{Cb()}catch(r){ti(r,"pintar la lectura")}Ab()}else Et.updateMatrixWorld(),Jo.value.copy(ew).transformDirection(Et.matrixWorldInverse),Ot.render(on,Et),xa.cuadro(i),Rb(i),Fs?.colocar(),Cn?.colocar(),Cn?.actual()&&(Wi=!0)}var Q_=!1;function Pb(){if(Q_)return;Q_=!0,$("b-sonido").hidden=!1,$("portada").hidden=!0,$("escena").hidden=!1,$("lienzo").appendChild(Ot.domElement),bl(),new ResizeObserver(()=>{bl(),_l?.limites(),P.modo==="normal"&&!Sa&&!An&&Cf(Fu(Ml))}).observe($("lienzo")),new ResizeObserver(ht).observe(bn),ln=new gu(Et,Ot.domElement),Object.assign(ln,{enableDamping:!0,enablePan:!1,minDistance:.08,maxDistance:2.4,maxPolarAngle:1.52,rotateSpeed:.8}),ln.addEventListener("start",()=>{Sa=!0}),Fs=N0({contenedor:$("escena"),camara:Et,lienzo:Ot.domElement}),_l=D0({camara:Et,controles:ln,lienzo:Ot.domElement,mallas:()=>vl,volver:()=>xr("completa"),lejos:()=>Math.max(...["completa","mechero","estuche"].map(e=>{let t=Fu(e);return t.p.distanceTo(t.t)})),marco:!0,cambio:ht,activo:()=>P.modo==="normal"&&!An&&!wt,libre:e=>!ml(e)&&!(P.conocer&&kf(e))}),xr("completa",!0),Ew(),Rw();let i=e=>{$("cargando").textContent="No se pudo cargar el montaje.",eb(e)};Promise.all([Promise.all(WT),qT]).then(([e,t])=>{yt=t,window.__termometro.L=yt,br=yt.datos.partes.map(r=>({key:r.id_ficha||r.nodo,nodo:r.nodo,f:[r.nombre,r.para_que,r.como,r.error],punto:r.punto})),ib={llave:yt.resultado.muestras.find(r=>r.id==="ambiente").temperatura_C,tibia:yt.resultado.muestras.find(r=>r.id==="tibia").temperatura_C,hielo:0};let n=new du().setMeshoptDecoder(F0);return Promise.all(e.map(r=>new Promise((a,s)=>n.parse(r,"",l=>a(l.scene),s)))).then(r=>{aw(r),bw(),Ff(null),$("cargando").hidden=!0,xr("completa",!0),ht(),Nw(),U_(on,xa.p.texturas),xa.p.contornoMin>0&&gf(on,xa.p.contornoMin),document.dispatchEvent(new Event("termometro-listo")),O0({clave:"termometro-bienvenida-v1",pieza:"el termómetro"})})}).catch(i),Ot.setAnimationLoop(e=>{try{Iw(e)}catch(t){eb(t),Wi=!0}})}var Dw=.14;function Nw(){on.traverse(i=>{if(!i.isMesh||i.material?.userData?.tipo!=="vidrio"||i.userData.cvVasoClaro||!i.material.uniforms?.uOpacidad)return;let e=i;for(;e&&!/^vaso/.test(e.name||"");)e=e.parent;if(!e)return;let t=i.material.clone();t.uniforms={...i.material.uniforms,uOpacidad:{value:Dw}},t.userData={...i.material.userData},i.material=t,i.userData.cvVasoClaro=!0})}function eb(i){ti(i,"termómetro")}$("empezar").addEventListener("click",Pb);document.querySelectorAll("#vistas button").forEach(i=>i.addEventListener("click",()=>xr(i.dataset.vista)));$("b-ocular").addEventListener("click",zf);$("o-volver").addEventListener("click",Gf);$("o-nivel").addEventListener("click",()=>{P.ojosMeta=null,P.ojos=0,Pn()});$("o-anotar").addEventListener("click",()=>Ki(!0,"anotar"));$("o-esperar").addEventListener("click",Uu);$("a-cerillo").addEventListener("click",()=>{Wt?.encenderCerillo(),Pn()});$("a-acercar").addEventListener("click",()=>{Wt?.acercarCerillo(),Pn()});$("a-gas").addEventListener("click",()=>{Wt?.gas(),Pn()});$("a-aire").addEventListener("click",()=>{Wt?.aire(),Pn()});$("a-servir").addEventListener("click",()=>Of());$("o-avisar").addEventListener("click",vb);$("o-verfoto").addEventListener("click",()=>{ku.i=0,Pl()});$("foto-otra").addEventListener("click",()=>{ku.i++,Pl()});$("foto-cerrar").addEventListener("click",()=>Pl(!1));$("b-laminilla").addEventListener("click",()=>Cl());$("cajon-cerrar").addEventListener("click",()=>Cl(!1));$("t-subir").addEventListener("click",()=>wl(P.alto+5,!0));$("t-bajar").addEventListener("click",()=>wl(P.alto-5,!0));document.querySelectorAll(".b-paso button").forEach(i=>i.addEventListener("click",()=>{i.dataset.ojos?Vu(+i.dataset.ojos*5):wl(P.alto+ +i.dataset.alto*5,!0)}));document.querySelector(".b-paso[data-control=mirar]").addEventListener("keydown",i=>{(i.key==="ArrowUp"||i.key==="ArrowDown")&&(i.preventDefault(),Vu(i.key==="ArrowUp"?5:-5))});$("b-responder").addEventListener("click",()=>Ki(!0,"leer"));$("o-responder").addEventListener("click",()=>Ki(!0,"leer"));$("respuesta-cerrar").addEventListener("click",()=>Ki(!1));$("respuesta-forma").addEventListener("submit",i=>{i.preventDefault(),bb($("respuesta-valor").value)});$("b-guia").addEventListener("click",()=>yl(!$t.G.activa));$("pasos-cerrar").addEventListener("click",()=>yl(!1));$("pasos-barra").addEventListener("click",()=>{let i=!$("pasos").classList.contains("desplegada");$("pasos").classList.toggle("desplegada",i),$("pasos-barra").setAttribute("aria-expanded",String(i))});$("pasos-min").addEventListener("click",()=>$("pasos").classList.add("minimizada"));$("pasos-pastilla").addEventListener("click",()=>$("pasos").classList.remove("minimizada"));$("b-conocer").addEventListener("click",()=>Rl());$("b-usar").addEventListener("click",()=>Rl(!1));$("b-recorrido").addEventListener("click",Eb);$("rec-ant").addEventListener("click",()=>ju(Un.i-1));$("rec-sig").addEventListener("click",()=>ju(Un.i+1));$("ficha-cerrar").addEventListener("click",()=>{Un.activo?Tb():($("ficha").hidden=!0,Cn.quitar())});$("b-prueba").addEventListener("click",()=>yi?.abrir(!0));$("prueba-cerrar").addEventListener("click",()=>yi?.abrir(!1));$("resumen-ok").addEventListener("click",()=>Al(!1));$("resumen-cerrar").addEventListener("click",()=>Al(!1));$("resumen-nueva").addEventListener("click",()=>{Xi.reiniciar(),Al(!0)});$("aviso-cerrar").addEventListener("click",Tl);$("b-sonido").addEventListener("click",()=>{let i=$0();$("b-sonido").dataset.activo=String(i),$("b-sonido").setAttribute("aria-label",i?"Silenciar":"Activar sonido")});addEventListener("keydown",i=>{i.key==="Escape"&&($("respuesta").hidden?$("cajon").hidden?$("foto-tarjeta").hidden?P.modo==="ocular"&&Gf():Pl(!1):Cl(!1):Ki(!1))});window.__termometro={sonda3d:()=>(Ot.render(on,Et),Rb(performance.now(),!0).ultima),campoDebe:()=>Ab.debe(),E:P,estado:Ea,abrirOcular:zf,cerrarOcular:Gf,sujetar:mb,guardarEnEstuche:Nf,dejarEnOrilla:gb,servir:Of,llenar:hl,mechero:mw,moverAlto:wl,moverOjos:Vu,esperarMinuto:Uu,responder:bb,avisar:vb,elegir:xb,abrirGuia:yl,abrirCajon:Cl,abrirFoto:Pl,abrirRespuesta:Ki,modoConocer:Rl,ficha:Bu,abrirRecorrido:Eb,irA:xr,irParte:ju,abrirResumen:Al,aviso:Ft,guia:()=>({activa:$t?.G.activa,paso:$t?.G.paso,de:fl.length,id:fl[$t?.G.paso]?.id||null,control:Rn?.control||null}),prueba:()=>yi,reto:()=>kt?.id,sesion:()=>JSON.parse(JSON.stringify(Xi.datos())),seleccion:()=>Cn?.actual()?.nombre||null,fichas:()=>br.length,puntoQue(i,e){for(let t=0;t<=70;t+=4)for(let n=0;n<(t?12:1);n++){let r=Math.round(i.x+t*Math.cos(n*Math.PI/6)),a=Math.round(i.y+t*Math.sin(n*Math.PI/6));if(document.elementFromPoint(r,a)!==Ot.domElement)continue;let s=ml({clientX:r,clientY:a});if(s&&e(s))return{x:r,y:a}}return i},pantalla(i){return Et.updateMatrixWorld(),zt.updateMatrixWorld(!0),i==="termo"?this.puntoQue(vi(zt.localToWorld(new w(0,.2,0))),e=>e.control==="termo"&&!e.bulbo):i==="bulbo"?this.puntoQue(vi(zt.localToWorld(new w(0,.008,0))),e=>e.bulbo):i==="vaso"?this.puntoQue(vi(new w(.03,Os+.03,.035)),e=>e.control==="servir"):i==="mechero"?this.puntoQue(vi(ut.mechero_canon.getWorldPosition(new w).add(new w(0,.06,0))),e=>e.control==="mechero"):i==="caja"?this.puntoQue(vi(ut.mechero_caja_cerillos.getWorldPosition(new w).add(new w(0,.008,0))),e=>e.control==="cerillo"):i==="cerillo"?this.puntoQue(vi(Wt.cabezaMundo()),e=>e.control==="cerillo"):i==="palanca"?this.puntoQue(vi(ut.mechero_llave_palanca.localToWorld(new w(.02,.004,0))),e=>e.control==="gas"):i==="collarin"?this.puntoQue(vi(ut.mechero_collarin.localToWorld(new w(0,.01,0))),e=>e.control==="aire"):i==="boca"?vi(Wt.puntoBoca().clone()):null},bajo:(i,e)=>ml({clientX:i,clientY:e}),aLaVista(){let i=Rn;if(!i||P.modo!=="normal")return null;let e=Sb(i);if(!e)return null;let t={servir:"vaso",gas:"palanca",aire:"collarin",cerillo:e[0]?.userData.nodo==="mechero_cerillo"?"cerillo":"caja",bajar:(i.id==="sacar","termo")}[i.control]||"termo",n=this.pantalla(t);if(!n)return null;let r={vaso:"servir",palanca:"gas",collarin:"aire",cerillo:"cerillo",caja:"cerillo"}[t]||"termo",a=Ot.domElement.getBoundingClientRect(),s=ml({clientX:n.x,clientY:n.y}),l=n.x>=a.left&&n.x<=a.right&&n.y>=a.top&&n.y<=a.bottom,o=s?.control===r,c=document.elementFromPoint(n.x,n.y)===Ot.domElement,u=1/0,h=-1/0,p=1/0,f=-1/0,d=new w;Et.updateMatrixWorld();for(let b of e){let v=b.geometry;if(!v?.attributes?.position)continue;v.boundingBox||v.computeBoundingBox();let x=v.boundingBox;if(!x.isEmpty()){b.updateWorldMatrix(!0,!1);for(let y=0;y<8;y++){d.set(y&1?x.max.x:x.min.x,y&2?x.max.y:x.min.y,y&4?x.max.z:x.min.z).applyMatrix4(b.matrixWorld).project(Et);let M=a.left+(d.x+1)/2*a.width,S=a.top+(1-d.y)/2*a.height;u=Math.min(u,M),h=Math.max(h,M),p=Math.min(p,S),f=Math.max(f,S)}}}let _=Fs?.el&&!Fs.el.hidden?Fs.el.getBoundingClientRect():null,g=_&&{x:_.left+_.width/2,y:_.bottom},m=g?g.x>=u-12&&g.x<=h+12&&g.y>=p-40&&g.y<=f:null;return{id:i.id,c:i.control,dentro:l,tocable:o,libre:c,flecha:m,punta:g&&[Math.round(g.x),Math.round(g.y)],pieza:[u,p,h,f].map(Math.round),x:Math.round(n.x),y:Math.round(n.y)}},listo:()=>!!$t,cambio:ht,sonido:_a,mq:()=>Wt,cam:()=>Et.position.toArray().map(i=>+i.toFixed(5)),irPaso(i){$t.G.paso=i,$t.G.marcados=i,ht()},camaraKit:()=>_l,ponerCam(i,e){Et.position.set(...i),e&&ln.target.set(...e),ln.update(),Sa=!0,ht()},objetivo:()=>ln.target.toArray(),viajando:()=>!!An,vista:()=>Ml,asentar(){P.real=P.temperatura_del_bulbo=Sl=El(),xi=[],P.estable=!0,ht()},pintarCampo:Cb,quieto:()=>P.estable&&!_n&&!Mi&&!An&&P.ojosMeta===null,medidas:()=>({telaY:Os,baseY:ol,pisoVaso:Wr,liquidoTope:Lf,agua:Hu(),pinza:ut.soporte_pinza.getWorldPosition(new w).toArray()})};Ou&&Ou!=="frio"&&Pb();
