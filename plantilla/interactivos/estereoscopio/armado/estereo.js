var dr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},pr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},bm=0,ou=1,_m=2;var mo=1,vm=2,qa=3,fr=0,$t=1,ln=2,Vr=0,go=1,bo=2,lu=3,cu=4,xm=5;var Xa=100,ym=101,Mm=102,Sm=103,Tm=104,Em=200,wm=201,Am=202,Rm=203,Cm=204,Pm=205,Lm=206,Im=207,Dm=208,Nm=209,Om=210,Fm=211,Um=212,Bm=213,zm=214,hu=0,uu=1,du=2,fc=3,pu=4,fu=5,mu=6,gu=7,km=0,Gm=1,Hm=2,yi=0,bu=1,_u=2,vu=3,xu=4,yu=5,Mu=6,Su=7;var _o=301,Ka=302,mc=303,gc=304,Ya=1e3,Ja=1001,bc=1002,ti=1003,_c=1004;var jr=1005;var cn=1006,$a=1007;var ni=1008;var ii=1009,Vm=1010,jm=1011,vo=1012,Tu=1013,mr=1014,Yi=1015,Mi=1016,Eu=1017,wu=1018,Wr=1020,Wm=35902,qm=35899,Xm=1021,Km=1022,Ji=1023,Za=1026,gr=1027,Ym=1028,Au=1029,qr=1030,Ru=1031;var Cu=1033,vc=33776,xc=33777,yc=33778,Mc=33779,Pu=35840,Lu=35841,Iu=35842,Du=35843,Nu=36196,Ou=37492,Fu=37496,Uu=37488,Bu=37489,Sc=37490,zu=37491,ku=37808,Gu=37809,Hu=37810,Vu=37811,ju=37812,Wu=37813,qu=37814,Xu=37815,Ku=37816,Yu=37817,Ju=37818,$u=37819,Zu=37820,Qu=37821,ed=36492,td=36494,nd=36495,id=36283,rd=36284,Tc=36285,ad=36286;var sd=2300,Ec=2301;var od=0,xo=1,Qa=2;var ld=0,Jm=1,Xr="",xn="srgb",yn="srgb-linear",cd="linear",Mt="srgb";var $m=512,Zm=513,Qm=514,hd=515,eg=516,tg=517,ud=518,dd=519;var pd="300 es",fd=2e3;function n_(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function i_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ng(){let i=Ea("canvas");return i.style.display="block",i}var Mf={},wa=null;function Fs(...i){let e="THREE."+i.shift();wa?wa("log",e,...i):console.log(e,...i)}function ig(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){let e="THREE."+(i=ig(i)).shift();if(wa)wa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){let e="THREE."+(i=ig(i)).shift();if(wa)wa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Or(...i){let e=i.join(" ");e in Mf||(Mf[e]=!0,Oe(...i))}function rg(i,e,t){return new Promise(function(n,r){setTimeout(function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}},t)})}var ag={[hu]:0,[du]:6,[pu]:4,[fc]:5,[uu]:1,[mu]:2,[gu]:7,[fu]:3},ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sf=1234567,Sa=Math.PI/180,Fr=180/Math.PI;function ri(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(sn[255&i]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[255&e]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[63&t|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[255&n]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function md(i,e){return(i%e+e)%e}function r_(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function a_(i,e,t){return i!==e?(t-i)/(e-i):0}function Ds(i,e,t){return(1-t)*i+t*e}function s_(i,e,t,n){return Ds(i,e,1-Math.exp(-t*n))}function o_(i,e=1){return e-Math.abs(md(i,2*e)-e)}function l_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)}function c_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)}function h_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function u_(i,e){return i+Math.random()*(e-i)}function d_(i){return i*(.5-Math.random())}function p_(i){i!==void 0&&(Sf=i);let e=Sf+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function f_(i){return i*Sa}function m_(i){return i*Fr}function g_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function b_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function __(i,e,t,n,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+n)/2),h=s((e+n)/2),u=a((e-n)/2),p=s((e-n)/2),f=a((n-e)/2),d=s((n-e)/2);switch(r){case"XYX":i.set(o*h,l*u,l*p,o*c);break;case"YZY":i.set(l*p,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*p,o*h,o*c);break;case"XZX":i.set(o*h,l*d,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*d,o*c);break;case"ZYZ":i.set(l*d,l*f,o*h,o*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function wc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bd(i,e){if(e.constructor===Float32Array)return i;let t=wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function _d(i,e){if(e.constructor===Float32Array)return i;let t=wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ai={DEG2RAD:Sa,RAD2DEG:Fr,generateUUID:ri,clamp:Ke,euclideanModulo:md,mapLinear:r_,inverseLerp:a_,lerp:Ds,damp:s_,pingpong:o_,smoothstep:l_,smootherstep:c_,randInt:h_,randFloat:u_,randFloatSpread:d_,seededRandom:p_,degToRad:f_,radToDeg:m_,isPowerOfTwo:g_,ceilPowerOfTwo:b_,floorPowerOfTwo:gd,setQuaternionFromProperEuler:__,normalize:_d,denormalize:bd},Sd=class Sd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sd.prototype.isVector2=!0;var ne=Sd,Ut=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],p=a[s+0],f=a[s+1],d=a[s+2],b=a[s+3];if(u!==b||l!==p||c!==f||h!==d){let g=l*p+c*f+h*d+u*b;g<0&&(p=-p,f=-f,d=-d,b=-b,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),v=Math.sin(_);m=Math.sin(m*_)/v,l=l*m+p*(o=Math.sin(o*_)/v),c=c*m+f*o,h=h*m+d*o,u=u*m+b*o}else{l=l*m+p*o,c=c*m+f*o,h=h*m+d*o,u=u*m+b*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,a,s){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=a[s],p=a[s+1],f=a[s+2],d=a[s+3];return e[t]=o*d+h*u+l*f-c*p,e[t+1]=l*d+h*p+c*u-o*f,e[t+2]=c*d+h*f+o*p-l*u,e[t+3]=h*d-o*u-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(a/2),p=l(n/2),f=l(r/2),d=l(a/2);switch(s){case"XYZ":this._x=p*h*u+c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u-p*f*d;break;case"YXZ":this._x=p*h*u+c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u+p*f*d;break;case"ZXY":this._x=p*h*u-c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u-p*f*d;break;case"ZYX":this._x=p*h*u-c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u+p*f*d;break;case"YZX":this._x=p*h*u+c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u-p*f*d;break;case"XZY":this._x=p*h*u-c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u+p*f*d;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=n+o+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(s-r)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(a+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(a-c)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(s-r)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-n*c,this._z=a*h+s*c+n*l-r*o,this._w=s*h-n*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,a=-a,s=-s,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Td=class Td{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*n),h=2*(o*t-a*r),u=2*(a*n-s*t);return this.x=t+l*c+s*u-o*h,this.y=n+l*h+o*c-a*u,this.z=r+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-n*l,this.z=n*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yh.copy(this).projectOnVector(e),this.sub(yh)}reflect(e){return this.sub(yh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Td.prototype.isVector3=!0;var w=Td,yh=new w,Tf=new Ut,Ed=class Ed{constructor(e,t,n,r,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c)}set(e,t,n,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],d=n[8],b=r[0],g=r[3],m=r[6],_=r[1],v=r[4],x=r[7],M=r[2],y=r[5],S=r[8];return a[0]=s*b+o*_+l*M,a[3]=s*g+o*v+l*y,a[6]=s*m+o*x+l*S,a[1]=c*b+h*_+u*M,a[4]=c*g+h*v+u*y,a[7]=c*m+h*x+u*S,a[2]=p*b+f*_+d*M,a[5]=p*g+f*v+d*y,a[8]=p*m+f*x+d*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-n*a*h+n*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,p=o*l-h*a,f=c*a-s*l,d=t*u+n*p+r*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/d;return e[0]=u*b,e[1]=(r*c-h*n)*b,e[2]=(o*n-r*s)*b,e[3]=p*b,e[4]=(h*t-r*l)*b,e[5]=(r*a-o*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(s*t-n*a)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return Or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mh.makeScale(e,t)),this}rotate(e){return Or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mh.makeRotation(-e)),this}translate(e,t){return Or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ed.prototype.isMatrix3=!0;var je=Ed,Mh=new je,Ef=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wf=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function v_(){let i={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(r,a,s){return this.enabled!==!1&&a!==s&&a&&s&&(this.spaces[a].transfer==="srgb"&&(r.r=Gi(r.r),r.g=Gi(r.g),r.b=Gi(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(r.r=Ta(r.r),r.g=Ta(r.g),r.b=Ta(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?"linear":this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yn]:{primaries:e,whitePoint:n,transfer:"linear",toXYZ:Ef,fromXYZ:wf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[xn]:{primaries:e,whitePoint:n,transfer:"srgb",toXYZ:Ef,fromXYZ:wf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),i}var et=v_();function Gi(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Ta(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var ua,Pl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ua===void 0&&(ua=Ea("canvas")),ua.width=e.width,ua.height=e.height;let r=ua.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ua}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ea("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*Gi(a[s]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Gi(t[n]/255)):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},x_=0,Aa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:x_++}),this.uuid=ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Sh(r[s].image)):a.push(Sh(r[s]))}else a=Sh(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function Sh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var y_=0,Th=new w,Ht=class i extends ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=ri(),this.name="",this.source=new Aa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Th).x}get height(){return this.source.getSize(Th).y}get depth(){return this.source.getSize(Th).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n:Oe(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null,Ht.DEFAULT_MAPPING=300,Ht.DEFAULT_ANISOTROPY=1;var wd=class wd{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],d=l[9],b=l[2],g=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-b)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+b)<.1&&Math.abs(d+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(f+1)/2,M=(m+1)/2,y=(h+p)/4,S=(u+b)/4,C=(d+g)/4;return v>x&&v>M?v<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(v),r=y/n,a=S/n):x>M?x<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(x),n=y/r,a=C/r):M<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(M),n=S/a,r=C/a),this.set(n,r,a,t),this}let _=Math.sqrt((g-d)*(g-d)+(u-b)*(u-b)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(g-d)/_,this.y=(u-b)/_,this.z=(p-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wd.prototype.isVector4=!0;var gt=wd,Ll=class extends ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=new Ht({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Aa(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends Ll{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Us=class extends Ht{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Il=class extends Ht{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var pc=class pc{constructor(e,t,n,r,a,s,o,l,c,h,u,p,f,d,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c,h,u,p,f,d,b,g)}set(e,t,n,r,a,s,o,l,c,h,u,p,f,d,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=a,m[5]=s,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=p,m[3]=f,m[7]=d,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/da.setFromMatrixColumn(e,0).length(),a=1/da.setFromMatrixColumn(e,1).length(),s=1/da.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let p=s*h,f=s*u,d=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+d*c,t[5]=p-b*c,t[9]=-o*l,t[2]=b-p*c,t[6]=d+f*c,t[10]=s*l}else if(e.order==="YXZ"){let p=l*h,f=l*u,d=c*h,b=c*u;t[0]=p+b*o,t[4]=d*o-f,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=f*o-d,t[6]=b+p*o,t[10]=s*l}else if(e.order==="ZXY"){let p=l*h,f=l*u,d=c*h,b=c*u;t[0]=p-b*o,t[4]=-s*u,t[8]=d+f*o,t[1]=f+d*o,t[5]=s*h,t[9]=b-p*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let p=s*h,f=s*u,d=o*h,b=o*u;t[0]=l*h,t[4]=d*c-f,t[8]=p*c+b,t[1]=l*u,t[5]=b*c+p,t[9]=f*c-d,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let p=s*l,f=s*c,d=o*l,b=o*c;t[0]=l*h,t[4]=b-p*u,t[8]=d*u+f,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+d,t[10]=p-b*u}else if(e.order==="XZY"){let p=s*l,f=s*c,d=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+b,t[5]=s*h,t[9]=f*u-d,t[2]=d*u-f,t[6]=o*h,t[10]=b*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(M_,e,S_)}lookAt(e,t,n){let r=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),nr.crossVectors(n,An),nr.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),nr.crossVectors(n,An)),nr.normalize(),el.crossVectors(An,nr),r[0]=nr.x,r[4]=el.x,r[8]=An.x,r[1]=nr.y,r[5]=el.y,r[9]=An.y,r[2]=nr.z,r[6]=el.z,r[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],d=n[2],b=n[6],g=n[10],m=n[14],_=n[3],v=n[7],x=n[11],M=n[15],y=r[0],S=r[4],C=r[8],L=r[12],A=r[1],H=r[5],D=r[9],U=r[13],G=r[2],W=r[6],q=r[10],O=r[14],j=r[3],oe=r[7],ce=r[11],Te=r[15];return a[0]=s*y+o*A+l*G+c*j,a[4]=s*S+o*H+l*W+c*oe,a[8]=s*C+o*D+l*q+c*ce,a[12]=s*L+o*U+l*O+c*Te,a[1]=h*y+u*A+p*G+f*j,a[5]=h*S+u*H+p*W+f*oe,a[9]=h*C+u*D+p*q+f*ce,a[13]=h*L+u*U+p*O+f*Te,a[2]=d*y+b*A+g*G+m*j,a[6]=d*S+b*H+g*W+m*oe,a[10]=d*C+b*D+g*q+m*ce,a[14]=d*L+b*U+g*O+m*Te,a[3]=_*y+v*A+x*G+M*j,a[7]=_*S+v*H+x*W+M*oe,a[11]=_*C+v*D+x*q+M*ce,a[15]=_*L+v*U+x*O+M*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],f=e[14],d=e[3],b=e[7],g=e[11],m=e[15],_=l*f-c*p,v=o*f-c*u,x=o*p-l*u,M=s*f-c*h,y=s*p-l*h,S=s*u-o*h;return t*(b*_-g*v+m*x)-n*(d*_-g*M+m*y)+r*(d*v-b*M+m*S)-a*(d*x-b*y+g*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],s=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(s*h-o*c)-n*(a*h-o*l)+r*(a*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],f=e[11],d=e[12],b=e[13],g=e[14],m=e[15],_=t*o-n*s,v=t*l-r*s,x=t*c-a*s,M=n*l-r*o,y=n*c-a*o,S=r*c-a*l,C=h*b-u*d,L=h*g-p*d,A=h*m-f*d,H=u*g-p*b,D=u*m-f*b,U=p*m-f*g,G=_*U-v*D+x*H+M*A-y*L+S*C;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/G;return e[0]=(o*U-l*D+c*H)*W,e[1]=(r*D-n*U-a*H)*W,e[2]=(b*S-g*y+m*M)*W,e[3]=(p*y-u*S-f*M)*W,e[4]=(l*A-s*U-c*L)*W,e[5]=(t*U-r*A+a*L)*W,e[6]=(g*x-d*S-m*v)*W,e[7]=(h*S-p*x+f*v)*W,e[8]=(s*D-o*A+c*C)*W,e[9]=(n*A-t*D-a*C)*W,e[10]=(d*y-b*x+m*_)*W,e[11]=(u*x-h*y-f*_)*W,e[12]=(o*L-s*H-l*C)*W,e[13]=(t*H-n*L+r*C)*W,e[14]=(b*v-d*M-g*_)*W,e[15]=(h*M-u*v+p*_)*W,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,p=a*c,f=a*h,d=a*u,b=s*h,g=s*u,m=o*u,_=l*c,v=l*h,x=l*u,M=n.x,y=n.y,S=n.z;return r[0]=(1-(b+m))*M,r[1]=(f+x)*M,r[2]=(d-v)*M,r[3]=0,r[4]=(f-x)*y,r[5]=(1-(p+m))*y,r[6]=(g+_)*y,r[7]=0,r[8]=(d+v)*S,r[9]=(g-_)*S,r[10]=(1-(p+b))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let s=da.set(r[0],r[1],r[2]).length(),o=da.set(r[4],r[5],r[6]).length(),l=da.set(r[8],r[9],r[10]).length();a<0&&(s=-s),Jn.copy(this);let c=1/s,h=1/o,u=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,t.setFromRotationMatrix(Jn),n.x=s,n.y=o,n.z=l,this}makePerspective(e,t,n,r,a,s,o=2e3,l=!1){let c=this.elements,h=2*a/(t-e),u=2*a/(n-r),p=(t+e)/(t-e),f=(n+r)/(n-r),d,b;if(l)d=a/(s-a),b=s*a/(s-a);else if(o===2e3)d=-(s+a)/(s-a),b=-2*s*a/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);d=-s/(s-a),b=-s*a/(s-a)}return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=2e3,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-r),p=-(t+e)/(t-e),f=-(n+r)/(n-r),d,b;if(l)d=1/(s-a),b=s/(s-a);else if(o===2e3)d=-2/(s-a),b=-(s+a)/(s-a);else{if(o!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);d=-1/(s-a),b=-a/(s-a)}return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};pc.prototype.isMatrix4=!0;var Be=pc,da=new w,Jn=new Be,M_=new w(0,0,0),S_=new w(1,1,1),nr=new w,el=new w,An=new w,Af=new Be,Rf=new Ut,Hi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],p=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ke(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Af.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Af,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rf.setFromEuler(this),this.setFromQuaternion(Rf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";var Ra=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},T_=0,Cf=new w,pa=new Ut,Ii=new Be,tl=new w,Ss=new w,E_=new w,w_=new Ut,Pf=new w(1,0,0),Lf=new w(0,1,0),If=new w(0,0,1),Df={type:"added"},A_={type:"removed"},fa={type:"childadded",child:null},Eh={type:"childremoved",child:null},Dt=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new w,t=new Hi,n=new Ut,r=new w(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Be},normalMatrix:{value:new je}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pa.setFromAxisAngle(e,t),this.quaternion.multiply(pa),this}rotateOnWorldAxis(e,t){return pa.setFromAxisAngle(e,t),this.quaternion.premultiply(pa),this}rotateX(e){return this.rotateOnAxis(Pf,e)}rotateY(e){return this.rotateOnAxis(Lf,e)}rotateZ(e){return this.rotateOnAxis(If,e)}translateOnAxis(e,t){return Cf.copy(e).applyQuaternion(this.quaternion),this.position.add(Cf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pf,e)}translateY(e){return this.translateOnAxis(Lf,e)}translateZ(e){return this.translateOnAxis(If,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?tl.copy(e):tl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Ss,tl,this.up):Ii.lookAt(tl,Ss,this.up),this.quaternion.setFromRotationMatrix(Ii),r&&(Ii.extractRotation(r.matrixWorld),pa.setFromRotationMatrix(Ii),this.quaternion.premultiply(pa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Df),fa.child=e,this.dispatchEvent(fa),fa.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(A_),Eh.child=e,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Df),fa.child=e,this.dispatchEvent(fa),fa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,e,E_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,w_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),p=s(e.skeletons),f=s(e.animations),d=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=r,n;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Dt.DEFAULT_UP=new w(0,1,0),Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},R_={type:"move"},Ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),m=this._getHandJoint(c,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,d=.005;c.inputState.pinching&&p>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(R_)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},sg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ir={h:0,s:0,l:0},nl={h:0,s:0,l:0};function wh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=et.workingColorSpace){if(e=md(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=wh(s,a,e+1/3),this.g=wh(s,a,e),this.b=wh(s,a,e-1/3)}return et.colorSpaceToWorking(this,r),this}setStyle(e,t="srgb"){function n(a){a!==void 0&&parseFloat(a)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=sg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Ta(e.r),this.g=Ta(e.g),this.b=Ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return et.workingToColorSpace(on.copy(this),e),65536*Math.round(Ke(255*on.r,0,255))+256*Math.round(Ke(255*on.g,0,255))+Math.round(Ke(255*on.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(on.copy(this),t);let n=on.r,r=on.g,a=on.b,s=Math.max(n,r,a),o=Math.min(n,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case n:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-n)/u+2;break;case a:l=(n-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e="srgb"){et.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,r=on.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(ir),this.setHSL(ir.h+e,ir.s+t,ir.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ir),e.getHSL(nl);let n=Ds(ir.h,nl.h,t),r=Ds(ir.s,nl.s,t),a=Ds(ir.l,nl.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Ne;Ne.NAMES=sg;var Bs=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$n=new w,Di=new w,Ah=new w,Ni=new w,ma=new w,ga=new w,Nf=new w,Rh=new w,Ch=new w,Ph=new w,Lh=new gt,Ih=new gt,Dh=new gt,Bi=class i{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),$n.subVectors(e,t),r.cross($n);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){$n.subVectors(r,t),Di.subVectors(n,t),Ah.subVectors(e,t);let s=$n.dot($n),o=$n.dot(Di),l=$n.dot(Ah),c=Di.dot(Di),h=Di.dot(Ah),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let p=1/u,f=(c*l-o*h)*p,d=(s*h-o*l)*p;return a.set(1-f-d,d,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ni)!==null&&Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,r,a,s,o,l){return this.getBarycoord(e,t,n,r,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ni.x),l.addScaledVector(s,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(e,t,n,r,a,s){return Lh.setScalar(0),Ih.setScalar(0),Dh.setScalar(0),Lh.fromBufferAttribute(e,t),Ih.fromBufferAttribute(e,n),Dh.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Lh,a.x),s.addScaledVector(Ih,a.y),s.addScaledVector(Dh,a.z),s}static isFrontFacing(e,t,n,r){return $n.subVectors(n,t),Di.subVectors(e,t),$n.cross(Di).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),.5*$n.cross(Di).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,s,o;ma.subVectors(r,n),ga.subVectors(a,n),Rh.subVectors(e,n);let l=ma.dot(Rh),c=ga.dot(Rh);if(l<=0&&c<=0)return t.copy(n);Ch.subVectors(e,r);let h=ma.dot(Ch),u=ga.dot(Ch);if(h>=0&&u<=h)return t.copy(r);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return s=l/(l-h),t.copy(n).addScaledVector(ma,s);Ph.subVectors(e,a);let f=ma.dot(Ph),d=ga.dot(Ph);if(d>=0&&f<=d)return t.copy(a);let b=f*c-l*d;if(b<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(n).addScaledVector(ga,o);let g=h*d-f*u;if(g<=0&&u-h>=0&&f-d>=0)return Nf.subVectors(a,r),o=(u-h)/(u-h+(f-d)),t.copy(r).addScaledVector(Nf,o);let m=1/(g+b+p);return s=b*m,o=p*m,t.copy(n).addScaledVector(ma,s).addScaledVector(ga,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bt=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Zn):Zn.fromBufferAttribute(a,s),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),il.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),il.copy(n.boundingBox)),il.applyMatrix4(e.matrixWorld),this.union(il)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ts),rl.subVectors(this.max,Ts),ba.subVectors(e.a,Ts),_a.subVectors(e.b,Ts),va.subVectors(e.c,Ts),rr.subVectors(_a,ba),ar.subVectors(va,_a),Lr.subVectors(ba,va);let t=[0,-rr.z,rr.y,0,-ar.z,ar.y,0,-Lr.z,Lr.y,rr.z,0,-rr.x,ar.z,0,-ar.x,Lr.z,0,-Lr.x,-rr.y,rr.x,0,-ar.y,ar.x,0,-Lr.y,Lr.x,0];return!!Nh(t,ba,_a,va,rl)&&(t=[1,0,0,0,1,0,0,0,1],!!Nh(t,ba,_a,va,rl)&&(al.crossVectors(rr,ar),t=[al.x,al.y,al.z],Nh(t,ba,_a,va,rl)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Zn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Oi=[new w,new w,new w,new w,new w,new w,new w,new w],Zn=new w,il=new bt,ba=new w,_a=new w,va=new w,rr=new w,ar=new w,Lr=new w,Ts=new w,rl=new w,al=new w,Ir=new w;function Nh(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){Ir.fromArray(i,a);let o=r.x*Math.abs(Ir.x)+r.y*Math.abs(Ir.y)+r.z*Math.abs(Ir.z),l=e.dot(Ir),c=t.dot(Ir),h=n.dot(Ir);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var GE=C_();function C_(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var zt=new w,sl=new ne,P_=0,_t=class extends ei{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:P_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?wc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sl.fromBufferAttribute(this,t),sl.applyMatrix3(e),this.setXY(t,sl.x,sl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_d(e,this.array)}};var zs=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ks=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var He=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}},L_=new bt,Es=new w,Oh=new w,Qt=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):L_.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);let t=Es.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(Es,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(Oh)),this.expandByPoint(Es.copy(e.center).sub(Oh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},I_=0,zn=new Be,Fh=new Dt,xa=new w,Rn=new bt,ws=new bt,Jt=new w,ut=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I_++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(n_(e)?ks:zs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new je().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return Fh.lookAt(e),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xa).negate(),this.translate(xa.x,xa.y,xa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];Rn.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new w,1/0);if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(Rn.min,ws.min),Rn.expandByPoint(Jt),Jt.addVectors(Rn.max,ws.max),Rn.expandByPoint(Jt)):(Rn.expandByPoint(ws.min),Rn.expandByPoint(ws.max))}Rn.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)Jt.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(Jt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Jt.fromBufferAttribute(o,c),l&&(xa.fromBufferAttribute(e,c),Jt.add(xa)),r=Math.max(r,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");s!==void 0&&s.count===n.count||(s=new _t(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new w,l[L]=new w;let h=new w,u=new w,p=new w,f=new ne,d=new ne,b=new ne,g=new w,m=new w;function _(L,A,H){c[L]=c[A]=c[H]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,A),p.fromBufferAttribute(n,H),f.fromBufferAttribute(a,L),d.fromBufferAttribute(a,A),b.fromBufferAttribute(a,H),u.sub(h),p.sub(h),d.sub(f),b.sub(f);let D=1/(d.x*b.y-b.x*d.y);isFinite(D)&&(g.copy(u).multiplyScalar(b.y).addScaledVector(p,-d.y).multiplyScalar(D),m.copy(p).multiplyScalar(d.x).addScaledVector(u,-b.x).multiplyScalar(D),o[L].add(g),o[A].add(g),o[H].add(g),l[L].add(m),l[A].add(m),l[H].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let L=0,A=v.length;L<A;++L){let H=v[L],D=H.start;for(let U=D,G=D+H.count;U<G;U+=3)_(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let x=new w,M=new w,y=new w,S=new w;function C(L){y.fromBufferAttribute(r,L),S.copy(y);let A=o[L];x.copy(A),x.sub(y.multiplyScalar(y.dot(A))).normalize(),M.crossVectors(S,A);let H=M.dot(l[L])<0?-1:1;s.setXYZW(L,x.x,x.y,x.z,H)}for(let L=0,A=n.count;L<A;++L)c[L]&&C(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new _t(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let r=new w,a=new w,s=new w,o=new w,l=new w,c=new w,h=new w,u=new w;if(e)for(let p=0,f=e.count;p<f;p+=3){let d=e.getX(p+0),b=e.getX(p+1),g=e.getX(p+2);r.fromBufferAttribute(t,d),a.fromBufferAttribute(t,b),s.fromBufferAttribute(t,g),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)r.fromBufferAttribute(t,p+0),a.fromBufferAttribute(t,p+1),s.fromBufferAttribute(t,p+2),h.subVectors(s,a),u.subVectors(r,a),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),f=0,d=0;for(let b=0,g=l.length;b<g;b++){f=o.isInterleavedBufferAttribute?l[b]*o.data.stride+o.offset:l[b]*h;for(let m=0;m<h;m++)p[d++]=c[f++]}return new _t(p,h,u)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],n);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let p=e(c[h],n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Of(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Of(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Of(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var pn=new w,La=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?wc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Fs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_d(e,this.data.array)}},Uh=new w,D_=new w,N_=new je,Cn=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Uh.subVectors(n,t).cross(D_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Uh),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||N_.getNormalMatrix(e),r=this.coplanarPoint(Uh).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var O_=0,vn=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:O_++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:Oe(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Cn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var HE=new w,VE=new w,jE=new w,WE=new ne,qE=new ne,XE=new Be,KE=new w,YE=new w,JE=new w,$E=new ne,ZE=new ne,QE=new ne;var ew=new w,tw=new w;var Fi=new w,Bh=new w,ol=new w,ll=new w,gi=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Bh.copy(e).add(t).multiplyScalar(.5),ol.copy(t).sub(e).normalize(),ll.copy(this.origin).sub(Bh);let a=.5*e.distanceTo(t),s=-this.direction.dot(ol),o=ll.dot(this.direction),l=-ll.dot(ol),c=ll.lengthSq(),h=Math.abs(1-s*s),u,p,f,d;if(h>0)if(u=s*l-o,p=s*o-l,d=a*h,u>=0)if(p>=-d)if(p<=d){let b=1/h;u*=b,p*=b,f=u*(u+s*p+2*o)+p*(s*u+p+2*l)+c}else p=a,u=Math.max(0,-(s*p+o)),f=-u*u+p*(p+2*l)+c;else p=-a,u=Math.max(0,-(s*p+o)),f=-u*u+p*(p+2*l)+c;else p<=-d?(u=Math.max(0,-(-s*a+o)),p=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+p*(p+2*l)+c):p<=d?(u=0,p=Math.min(Math.max(-a,-l),a),f=p*(p+2*l)+c):(u=Math.max(0,-(s*a+o)),p=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+p*(p+2*l)+c);else p=s>0?-a:a,u=Math.max(0,-(s*p+o)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Bh).addScaledVector(ol,p),f}intersectSphere(e,t){if(e.radius<0)return null;Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),r=Fi.dot(Fi)-n*n,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),h>=0?(a=(e.min.y-p.y)*h,s=(e.max.y-p.y)*h):(a=(e.max.y-p.y)*h,s=(e.min.y-p.y)*h),n>s||a>r?null:((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(o=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,r,a){let s=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-s.x,p=e.y-s.y,f=e.z-s.z,d=t.x-s.x,b=t.y-s.y,g=t.z-s.z,m=n.x-s.x,_=n.y-s.y,v=n.z-s.z,x=Math.abs(l),M=Math.abs(c),y=Math.abs(h),S,C,L,A,H,D,U,G,W,q,O,j;if(x>=M&&x>=y?(L=l,D=u,W=d,j=m,l>=0?(S=c,C=h,A=p,H=f,U=b,G=g,q=_,O=v):(S=h,C=c,A=f,H=p,U=g,G=b,q=v,O=_)):M>=y?(L=c,D=p,W=b,j=_,c>=0?(S=h,C=l,A=f,H=u,U=g,G=d,q=v,O=m):(S=l,C=h,A=u,H=f,U=d,G=g,q=m,O=v)):(L=h,D=f,W=g,j=v,h>=0?(S=l,C=c,A=u,H=p,U=d,G=b,q=m,O=_):(S=c,C=l,A=p,H=u,U=b,G=d,q=_,O=m)),L===0)return null;let oe=S/L,ce=C/L,Te=A-oe*D,$=H-ce*D,he=U-oe*W,de=G-ce*W,ue=q-oe*j,be=O-ce*j,fe=ue*de-be*he,ve=Te*be-$*ue,De=he*$-de*Te;if(r){if(fe<0||ve<0||De<0)return null}else if((fe<0||ve<0||De<0)&&(fe>0||ve>0||De>0))return null;let Fe=fe+ve+De;if(Fe===0)return null;let ae=1/L*(fe*D+ve*W+De*j);return(Fe>0?ae<0:ae>0)?null:this.at(ae/Fe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ff=new Be,Dr=new gi,cl=new Qt,Uf=new w,hl=new w,ul=new w,dl=new w,zh=new w,pl=new w,Bf=new w,fl=new w,Ct=class extends Dt{constructor(e=new ut,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){pl.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(zh.fromBufferAttribute(u,e),s?pl.addScaledVector(zh,h):pl.addScaledVector(zh.sub(t),h))}t.add(pl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(a),Dr.copy(e.ray).recast(e.near),cl.containsPoint(Dr.origin)===!1&&(Dr.intersectSphere(cl,Uf)===null||Dr.origin.distanceToSquared(Uf)>(e.far-e.near)**2))return;Ff.copy(a).invert(),Dr.copy(e.ray).applyMatrix4(Ff),n.boundingBox!==null&&Dr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Dr)}}_computeIntersections(e,t,n){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,p=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(s))for(let d=0,b=p.length;d<b;d++){let g=p[d],m=s[g.materialIndex];for(let _=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));_<v;_+=3)r=ml(this,m,e,n,c,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let d=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);d<b;d+=3)r=ml(this,s,e,n,c,h,u,o.getX(d),o.getX(d+1),o.getX(d+2)),r&&(r.faceIndex=Math.floor(d/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let d=0,b=p.length;d<b;d++){let g=p[d],m=s[g.materialIndex];for(let _=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));_<v;_+=3)r=ml(this,m,e,n,c,h,u,_,_+1,_+2),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let d=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);d<b;d+=3)r=ml(this,s,e,n,c,h,u,d,d+1,d+2),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}};function F_(i,e,t,n,r,a,s,o){let l;if(l=e.side===1?n.intersectTriangle(s,a,r,!0,o):n.intersectTriangle(r,a,s,e.side===0,o),l===null)return null;fl.copy(o),fl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(fl);return c<t.near||c>t.far?null:{distance:c,point:fl.clone(),object:i}}function ml(i,e,t,n,r,a,s,o,l,c){i.getVertexPosition(o,hl),i.getVertexPosition(l,ul),i.getVertexPosition(c,dl);let h=F_(i,e,t,n,hl,ul,dl,Bf);if(h){let u=new w;Bi.getBarycoord(Bf,hl,ul,dl,u),r&&(h.uv=Bi.getInterpolatedAttribute(r,o,l,c,u,new ne)),a&&(h.uv1=Bi.getInterpolatedAttribute(a,o,l,c,u,new ne)),s&&(h.normal=Bi.getInterpolatedAttribute(s,o,l,c,u,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new w,materialIndex:0};Bi.getNormal(hl,ul,dl,p.normal),h.face=p,h.barycoord=u}return h}var As=new gt,zf=new gt,kf=new gt,U_=new gt,Gf=new Be,gl=new w,kh=new Qt,Hf=new Be,Gh=new gi,Gs=class extends Ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new bt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,gl),this.boundingBox.expandByPoint(gl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,gl),this.boundingSphere.expandByPoint(gl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kh.copy(this.boundingSphere),kh.applyMatrix4(r),e.ray.intersectsSphere(kh)!==!1&&(Hf.copy(r).invert(),Gh.copy(e.ray).applyMatrix4(Hf),this.boundingBox!==null&&Gh.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Gh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():Oe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;zf.fromBufferAttribute(r.attributes.skinIndex,e),kf.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(As.copy(t),t.set(0,0,0,0)):(As.set(t.x,t.y,t.z,1),t.set(0,0,0)),As.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let s=kf.getComponent(a);if(s!==0){let o=zf.getComponent(a);Gf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(U_.copy(As).applyMatrix4(Gf),s)}}return t.isVector4&&(t.w=As.w),t.applyMatrix4(this.bindMatrixInverse)}},Ia=class extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Da=class extends Ht{constructor(e=null,t=1,n=1,r,a,s,o,l,c=1003,h=1003,u,p){super(null,s,o,l,c,h,r,a,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vf=new Be,B_=new Be,Hs=class i{constructor(e=[],t=[]){this.uuid=ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){Oe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){let o=e[a]?e[a].matrixWorld:B_;Vf.multiplyMatrices(o,t[a]),Vf.toArray(n,16*a)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Da(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let a=e.bones[n],s=t[a];s===void 0&&(Oe("Skeleton: No bone found with UUID:",a),s=new Ia),this.bones.push(s),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,a=t.length;r<a;r++){let s=t[r];e.bones.push(s.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},Vi=class extends _t{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ya=new Be,jf=new Be,bl=[],Wf=new bt,z_=new Be,Rs=new Ct,Cs=new Qt,Vs=class extends Ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vi(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,z_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ya),Wf.copy(e.boundingBox).applyMatrix4(ya),this.boundingBox.union(Wf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ya),Cs.copy(e.boundingSphere).applyMatrix4(ya),this.boundingSphere.union(Cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(n.length+1)+1;for(let s=0;s<n.length;s++)n[s]=r[a+s]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),e.ray.intersectsSphere(Cs)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ya),jf.multiplyMatrices(n,ya),Rs.matrixWorld=jf,Rs.raycast(e,bl);for(let s=0,o=bl.length;s<o;s++){let l=bl[s];l.instanceId=a,l.object=this,t.push(l)}bl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Vi(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Da(new Float32Array(r*this.count),r,this.count,1028,1015));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<n.length;c++)s+=n[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Nr=new Qt,k_=new ne(.5,.5),_l=new w,ji=class{constructor(e=new Cn,t=new Cn,n=new Cn,r=new Cn,a=new Cn,s=new Cn){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],p=a[6],f=a[7],d=a[8],b=a[9],g=a[10],m=a[11],_=a[12],v=a[13],x=a[14],M=a[15];if(r[0].setComponents(c-s,f-h,m-d,M-_).normalize(),r[1].setComponents(c+s,f+h,m+d,M+_).normalize(),r[2].setComponents(c+o,f+u,m+b,M+v).normalize(),r[3].setComponents(c-o,f-u,m-b,M-v).normalize(),n)r[4].setComponents(l,p,g,x).normalize(),r[5].setComponents(c-l,f-p,m-g,M-x).normalize();else if(r[4].setComponents(c-l,f-p,m-g,M-x).normalize(),t===2e3)r[5].setComponents(c+l,f+p,m+g,M+x).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);r[5].setComponents(l,p,g,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(e){Nr.center.set(0,0,0);let t=k_.distanceTo(e.center);return Nr.radius=.7071067811865476+t,Nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_l.x=r.normal.x>0?e.max.x:e.min.x,_l.y=r.normal.y>0?e.max.y:e.min.y,_l.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_l)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qf=new Be,js=class i{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];qf.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new ji),n[r].setFromProjectionMatrix(qf,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ji),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Yh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},nw=new Be,iw=new Ne(1,1,1),rw=new ji,aw=new js,sw=new bt,ow=new Qt,lw=new w,cw=new w,hw=new w,uw=new w,dw=new Yh,pw=new Ct;var lr=class extends vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Dl=new w,Nl=new w,Xf=new Be,Ps=new gi,vl=new Qt,Hh=new w,Kf=new w,Ur=class extends Dt{constructor(e=new ut,t=new lr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)Dl.fromBufferAttribute(t,r-1),Nl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Dl.distanceTo(Nl);e.setAttribute("lineDistance",new He(n,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vl.copy(n.boundingSphere),vl.applyMatrix4(r),vl.radius+=a,e.ray.intersectsSphere(vl)===!1)return;Xf.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(Xf);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,s.start),f=Math.min(h.count,s.start+s.count);for(let d=p,b=f-1;d<b;d+=c){let g=h.getX(d),m=h.getX(d+1),_=xl(this,e,Ps,l,g,m,d);_&&t.push(_)}if(this.isLineLoop){let d=h.getX(f-1),b=h.getX(p),g=xl(this,e,Ps,l,d,b,f-1);g&&t.push(g)}}else{let p=Math.max(0,s.start),f=Math.min(u.count,s.start+s.count);for(let d=p,b=f-1;d<b;d+=c){let g=xl(this,e,Ps,l,d,d+1,d);g&&t.push(g)}if(this.isLineLoop){let d=xl(this,e,Ps,l,f-1,p,f-1);d&&t.push(d)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function xl(i,e,t,n,r,a,s){let o=i.geometry.attributes.position;if(Dl.fromBufferAttribute(o,r),Nl.fromBufferAttribute(o,a),t.distanceSqToSegment(Dl,Nl,Hh,Kf)>n)return;Hh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Hh);return l<e.near||l>e.far?void 0:{distance:l,point:Kf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Yf=new w,Jf=new w,Br=class extends Ur{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)Yf.fromBufferAttribute(t,r),Jf.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Yf.distanceTo(Jf);e.setAttribute("lineDistance",new He(n,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ws=class extends Ur{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Na=class extends vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$f=new Be,Jh=new gi,yl=new Qt,Ml=new w,qs=class extends Dt{constructor(e=new ut,t=new Na){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(r),yl.radius+=a,e.ray.intersectsSphere(yl)===!1)return;$f.copy(r).invert(),Jh.copy(e.ray).applyMatrix4($f);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,s.start),p=Math.min(c.count,s.start+s.count);u<p;u++){let f=c.getX(u);Ml.fromBufferAttribute(h,f),Zf(Ml,f,l,r,e,t,this)}else for(let u=Math.max(0,s.start),p=Math.min(h.count,s.start+s.count);u<p;u++)Ml.fromBufferAttribute(h,u),Zf(Ml,u,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Zf(i,e,t,n,r,a,s){let o=Jh.distanceSqToPoint(i);if(o<t){let l=new w;Jh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var Xs=class extends Ht{constructor(e=[],t=301,n,r,a,s,o,l,c,h){super(e,t,n,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oa=class extends Ht{constructor(e,t,n,r,a,s,o,l,c){super(e,t,n,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wi=class extends Ht{constructor(e,t,n=1014,r,a,s,o=1003,l=1003,c,h=1026,u=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},r,a,s,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Aa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ks=class extends Wi{constructor(e,t=1014,n=301,r,a,s=1003,o=1003,l,c=1026){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,r,a,s,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ys=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zr=class i extends ut{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],p=0,f=0;function d(b,g,m,_,v,x,M,y,S,C,L){let A=x/S,H=M/C,D=x/2,U=M/2,G=y/2,W=S+1,q=C+1,O=0,j=0,oe=new w;for(let ce=0;ce<q;ce++){let Te=ce*H-U;for(let $=0;$<W;$++){let he=$*A-D;oe[b]=he*_,oe[g]=Te*v,oe[m]=G,c.push(oe.x,oe.y,oe.z),oe[b]=0,oe[g]=0,oe[m]=y>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push($/S),u.push(1-ce/C),O+=1}}for(let ce=0;ce<C;ce++)for(let Te=0;Te<S;Te++){let $=p+Te+W*ce,he=p+Te+W*(ce+1),de=p+(Te+1)+W*(ce+1),ue=p+(Te+1)+W*ce;l.push($,he,ue),l.push(he,de,ue),j+=6}o.addGroup(f,j,L),f+=j,p+=O}d("z","y","x",-1,-1,n,t,e,s,a,0),d("z","y","x",1,-1,n,t,-e,s,a,1),d("x","z","y",1,1,e,n,t,r,s,2),d("x","z","y",1,-1,e,n,-t,r,s,3),d("x","y","z",1,-1,e,t,n,r,a,4),d("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ol=class i extends ut{constructor(e=1,t=1,n=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let s=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,p=t,f=2*u+p,d=2*n+a,b=r+1,g=new w,m=new w;for(let _=0;_<=d;_++){let v=0,x=0,M=0,y=0;if(_<=n){let L=_/n,A=L*Math.PI/2;x=-h-e*Math.cos(A),M=e*Math.sin(A),y=-e*Math.cos(A),v=L*u}else if(_<=n+a){let L=(_-n)/a;x=L*t-h,M=e,y=0,v=u+L*p}else{let L=(_-n-a)/n,A=L*Math.PI/2;x=h+e*Math.sin(A),M=e*Math.cos(A),y=e*Math.sin(A),v=u+p+L*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===d&&(C=-.5/r);for(let L=0;L<=r;L++){let A=L/r,H=A*Math.PI*2,D=Math.sin(H),U=Math.cos(H);m.x=-M*U,m.y=x,m.z=M*D,o.push(m.x,m.y,m.z),g.set(-M*U,y,M*D),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+C,S)}if(_>0){let L=(_-1)*b;for(let A=0;A<r;A++){let H=L+A,D=L+A+1,U=_*b+A,G=_*b+A+1;s.push(H,D,U),s.push(D,G,U)}}}this.setIndex(s),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Fl=class i extends ut{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new w,h=new ne;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let f=n+u/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[p]/e+1)/2,h.y=(s[p+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new He(s,3)),this.setAttribute("normal",new He(o,3)),this.setAttribute("uv",new He(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Js=class i extends ut{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],u=[],p=[],f=[],d=0,b=[],g=n/2,m=0;function _(v){let x=d,M=new ne,y=new w,S=0,C=v===!0?e:t,L=v===!0?1:-1;for(let H=1;H<=r;H++)u.push(0,g*L,0),p.push(0,L,0),f.push(.5,.5),d++;let A=d;for(let H=0;H<=r;H++){let D=H/r*l+o,U=Math.cos(D),G=Math.sin(D);y.x=C*G,y.y=g*L,y.z=C*U,u.push(y.x,y.y,y.z),p.push(0,L,0),M.x=.5*U+.5,M.y=.5*G*L+.5,f.push(M.x,M.y),d++}for(let H=0;H<r;H++){let D=x+H,U=A+H;v===!0?h.push(U,U+1,D):h.push(U+1,U,D),S+=3}c.addGroup(m,S,v===!0?1:2),m+=S}(function(){let v=new w,x=new w,M=0,y=(t-e)/n;for(let S=0;S<=a;S++){let C=[],L=S/a,A=L*(t-e)+e;for(let H=0;H<=r;H++){let D=H/r,U=D*l+o,G=Math.sin(U),W=Math.cos(U);x.x=A*G,x.y=-L*n+g,x.z=A*W,u.push(x.x,x.y,x.z),v.set(G,y,W).normalize(),p.push(v.x,v.y,v.z),f.push(D,1-L),C.push(d++)}b.push(C)}for(let S=0;S<r;S++)for(let C=0;C<a;C++){let L=b[C][S],A=b[C+1][S],H=b[C+1][S+1],D=b[C][S+1];(e>0||C!==0)&&(h.push(L,A,D),M+=3),(t>0||C!==a-1)&&(h.push(A,H,D),M+=3)}c.addGroup(m,M,0),m+=M})(),s===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(p,3)),this.setAttribute("uv",new He(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ul=class i extends Js{constructor(e=1,t=1,n=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,n,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cr=class i extends ut{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let a=[],s=[];function o(f,d,b,g){let m=g+1,_=[];for(let v=0;v<=m;v++){_[v]=[];let x=f.clone().lerp(b,v/m),M=d.clone().lerp(b,v/m),y=m-v;for(let S=0;S<=y;S++)_[v][S]=S===0&&v===m?x:x.clone().lerp(M,S/y)}for(let v=0;v<m;v++)for(let x=0;x<2*(m-v)-1;x++){let M=Math.floor(x/2);x%2==0?(l(_[v][M+1]),l(_[v+1][M]),l(_[v][M])):(l(_[v][M+1]),l(_[v+1][M+1]),l(_[v+1][M]))}}function l(f){a.push(f.x,f.y,f.z)}function c(f,d){let b=3*f;d.x=e[b+0],d.y=e[b+1],d.z=e[b+2]}function h(f,d,b,g){g<0&&f.x===1&&(s[d]=f.x-1),b.x===0&&b.z===0&&(s[d]=g/2/Math.PI+.5)}function u(f){return Math.atan2(f.z,-f.x)}function p(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}(function(f){let d=new w,b=new w,g=new w;for(let m=0;m<t.length;m+=3)c(t[m+0],d),c(t[m+1],b),c(t[m+2],g),o(d,b,g,f)})(r),(function(f){let d=new w;for(let b=0;b<a.length;b+=3)d.x=a[b+0],d.y=a[b+1],d.z=a[b+2],d.normalize().multiplyScalar(f),a[b+0]=d.x,a[b+1]=d.y,a[b+2]=d.z})(n),(function(){let f=new w;for(let d=0;d<a.length;d+=3){f.x=a[d+0],f.y=a[d+1],f.z=a[d+2];let b=u(f)/2/Math.PI+.5,g=p(f)/Math.PI+.5;s.push(b,1-g)}(function(){let d=new w,b=new w,g=new w,m=new w,_=new ne,v=new ne,x=new ne;for(let M=0,y=0;M<a.length;M+=9,y+=6){d.set(a[M+0],a[M+1],a[M+2]),b.set(a[M+3],a[M+4],a[M+5]),g.set(a[M+6],a[M+7],a[M+8]),_.set(s[y+0],s[y+1]),v.set(s[y+2],s[y+3]),x.set(s[y+4],s[y+5]),m.copy(d).add(b).add(g).divideScalar(3);let S=u(m);h(_,y+0,d,S),h(v,y+2,b,S),h(x,y+4,g,S)}})(),(function(){for(let d=0;d<s.length;d+=6){let b=s[d+0],g=s[d+2],m=s[d+4],_=Math.max(b,g,m),v=Math.min(b,g,m);_>.9&&v<.1&&(b<.2&&(s[d+0]+=1),g<.2&&(s[d+2]+=1),m<.2&&(s[d+4]+=1))}})()})(),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(a.slice(),3)),this.setAttribute("uv",new He(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Bl=class i extends cr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Sl=new w,Tl=new w,Vh=new w,El=new Bi,Fa=class extends ut{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Sa*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),p=new Map,f=[];for(let d=0;d<l;d+=3){s?(c[0]=s.getX(d),c[1]=s.getX(d+1),c[2]=s.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:b,b:g,c:m}=El;if(b.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),El.getNormal(Vh),u[0]=`${Math.round(b.x*r)},${Math.round(b.y*r)},${Math.round(b.z*r)}`,u[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let v=(_+1)%3,x=u[_],M=u[v],y=El[h[_]],S=El[h[v]],C=`${x}_${M}`,L=`${M}_${x}`,A=p.get(L);A?(Vh.dot(A.normal)<=a&&(f.push(y.x,y.y,y.z),f.push(S.x,S.y,S.z)),p.set(L,null)):p.has(C)||p.set(C,{index0:c[_],index1:c[v],normal:Vh.clone()})}}for(let d of p.values())if(d){let{index0:b,index1:g}=d;Sl.fromBufferAttribute(o,b),Tl.fromBufferAttribute(o,g),f.push(Sl.x,Sl.y,Sl.z),f.push(Tl.x,Tl.y,Tl.z)}this.setAttribute("position",new He(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Oe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,a=n.length,s;s=t||e*n[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===s)return r/(a-1);let h=n[r];return(r+(s-h)/(n[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new ne:new w);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new w,r=[],a=[],s=[],o=new w,l=new Be;for(let f=0;f<=e;f++){let d=f/e;r[f]=this.getTangentAt(d,new w)}a[0]=new w,s[0]=new w;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),s[f]=s[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(Ke(r[f-1].dot(r[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,d))}s[f].crossVectors(r[f],a[f])}if(t===!0){let f=Math.acos(Ke(a[0].dot(a[e]),-1,1));f/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let d=1;d<=e;d++)a[d].applyMatrix4(l.makeRotationAxis(r[d],f*d)),s[d].crossVectors(r[d],a[d])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ua=class extends Ln{constructor(e=0,t=0,n=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ne){let n=t,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zl=class extends Ua{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function vd(){let i=0,e=0,t=0,n=0;function r(a,s,o,l){i=a,e=o,t=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let p=(s-a)/c-(o-a)/(c+h)+(o-s)/h,f=(o-s)/h-(l-s)/(h+u)+(l-o)/u;p*=h,f*=h,r(s,o,p,f)},calc:function(a){let s=a*a;return i+e*a+t*s+n*(s*a)}}}var Qf=new w,em=new w,jh=new vd,Wh=new vd,qh=new vd,kl=class extends Ln{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new w){let n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=r[(c-1)%a]:(em.subVectors(r[0],r[1]).add(r[0]),o=em);let u=r[c%a],p=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(Qf.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=Qf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(o.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(l),f);b<1e-4&&(b=1),d<1e-4&&(d=b),g<1e-4&&(g=b),jh.initNonuniformCatmullRom(o.x,u.x,p.x,l.x,d,b,g),Wh.initNonuniformCatmullRom(o.y,u.y,p.y,l.y,d,b,g),qh.initNonuniformCatmullRom(o.z,u.z,p.z,l.z,d,b,g)}else this.curveType==="catmullrom"&&(jh.initCatmullRom(o.x,u.x,p.x,l.x,this.tension),Wh.initCatmullRom(o.y,u.y,p.y,l.y,this.tension),qh.initCatmullRom(o.z,u.z,p.z,l.z,this.tension));return n.set(jh.calc(h),Wh.calc(h),qh.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new w().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tm(i,e,t,n,r){let a=.5*(n-e),s=.5*(r-t),o=i*i;return(2*t-2*n+a+s)*(i*o)+(-3*t+3*n-2*a-s)*o+a*i+t}function G_(i,e){let t=1-i;return t*t*e}function H_(i,e){return 2*(1-i)*i*e}function V_(i,e){return i*i*e}function Ns(i,e,t,n){return G_(i,e)+H_(i,t)+V_(i,n)}function j_(i,e){let t=1-i;return t*t*t*e}function W_(i,e){let t=1-i;return 3*t*t*i*e}function q_(i,e){return 3*(1-i)*i*i*e}function X_(i,e){return i*i*i*e}function Os(i,e,t,n,r){return j_(i,e)+W_(i,t)+q_(i,n)+X_(i,r)}var $s=class extends Ln{constructor(e=new ne,t=new ne,n=new ne,r=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ne){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(Os(e,r.x,a.x,s.x,o.x),Os(e,r.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gl=class extends Ln{constructor(e=new w,t=new w,n=new w,r=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new w){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(Os(e,r.x,a.x,s.x,o.x),Os(e,r.y,a.y,s.y,o.y),Os(e,r.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zs=class extends Ln{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hl=class extends Ln{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qs=class extends Ln{constructor(e=new ne,t=new ne,n=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ne){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(Ns(e,r.x,a.x,s.x),Ns(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends Ln{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(Ns(e,r.x,a.x,s.x),Ns(e,r.y,a.y,s.y),Ns(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return n.set(tm(o,l.x,c.x,h.x,u.x),tm(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ne().fromArray(r))}return this}},Vl=Object.freeze({__proto__:null,ArcCurve:zl,CatmullRomCurve3:kl,CubicBezierCurve:$s,CubicBezierCurve3:Gl,EllipseCurve:Ua,LineCurve:Zs,LineCurve3:Hl,QuadraticBezierCurve:Qs,QuadraticBezierCurve3:eo,SplineCurve:to}),jl=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let s=r[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Vl[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},no=class extends jl{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zs(this.currentPoint.clone(),new ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new Qs(this.currentPoint.clone(),new ne(e,t),new ne(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){let o=new $s(this.currentPoint.clone(),new ne(e,t),new ne(n,r),new ne(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new to(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,a,s,o,l),this}absellipse(e,t,n,r,a,s,o,l){let c=new Ua(e,t,n,r,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},io=class extends no{constructor(e){super(e),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new no().fromJSON(r))}return this}};function K_(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=og(i,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c;if(n&&(a=Q_(i,e,a,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let p=t;p<r;p+=t){let f=i[p],d=i[p+1];f<o&&(o=f),d<l&&(l=d),f>h&&(h=f),d>u&&(u=d)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ro(a,s,t,o,l,c,0),s}function og(i,e,t,n,r){let a;if(r===hv(i,e,t,n)>0)for(let s=e;s<t;s+=n)a=nm(s/n|0,i[s],i[s+1],a);else for(let s=t-n;s>=e;s-=n)a=nm(s/n|0,i[s],i[s+1],a);return a&&Ba(a,a.next)&&(so(a),a=a.next),a}function kr(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!Ba(n,n.next)&&It(n.prev,n,n.next)!==0)n=n.next;else{if(so(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function ro(i,e,t,n,r,a,s){if(!i)return;!s&&a&&rv(i,n,r,a);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(a?J_(i,n,r,a):Y_(i))e.push(l.i,i.i,c.i),so(i),i=c.next,o=c.next;else if((i=c)===o){s?s===1?ro(i=$_(kr(i),e),e,t,n,r,a,2):s===2&&Z_(i,e,t,n,r,a):ro(kr(i),e,t,n,r,a,1);break}}}function Y_(i){let e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;let r=e.x,a=t.x,s=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(r,a,s),u=Math.min(o,l,c),p=Math.max(r,a,s),f=Math.max(o,l,c),d=n.next;for(;d!==e;){if(d.x>=h&&d.x<=p&&d.y>=u&&d.y<=f&&Ls(r,o,a,l,s,c,d.x,d.y)&&It(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function J_(i,e,t,n){let r=i.prev,a=i,s=i.next;if(It(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,u=a.y,p=s.y,f=Math.min(o,l,c),d=Math.min(h,u,p),b=Math.max(o,l,c),g=Math.max(h,u,p),m=$h(f,d,e,t,n),_=$h(b,g,e,t,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=m&&x&&x.z<=_;){if(v.x>=f&&v.x<=b&&v.y>=d&&v.y<=g&&v!==r&&v!==s&&Ls(o,h,l,u,c,p,v.x,v.y)&&It(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=b&&x.y>=d&&x.y<=g&&x!==r&&x!==s&&Ls(o,h,l,u,c,p,x.x,x.y)&&It(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=b&&v.y>=d&&v.y<=g&&v!==r&&v!==s&&Ls(o,h,l,u,c,p,v.x,v.y)&&It(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=_;){if(x.x>=f&&x.x<=b&&x.y>=d&&x.y<=g&&x!==r&&x!==s&&Ls(o,h,l,u,c,p,x.x,x.y)&&It(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function $_(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Ba(n,r)&&cg(n,t,t.next,r)&&ao(n,r)&&ao(r,n)&&(e.push(n.i,t.i,r.i),so(t),so(t.next),t=i=r),t=t.next}while(t!==i);return kr(t)}function Z_(i,e,t,n,r,a){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&ov(s,o)){let l=hg(s,o);return s=kr(s,s.next),l=kr(l,l.next),ro(s,e,t,n,r,a,0),void ro(l,e,t,n,r,a,0)}o=o.next}s=s.next}while(s!==i)}function Q_(i,e,t,n){let r=[];for(let a=0,s=e.length;a<s;a++){let o=og(i,e[a]*n,a<s-1?e[a+1]*n:i.length,n,!1);o===o.next&&(o.steiner=!0),r.push(sv(o))}r.sort(ev);for(let a=0;a<r.length;a++)t=tv(r[a],t);return t}function ev(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function tv(i,e){let t=nv(i,e);if(!t)return e;let n=hg(t,i);return kr(n,n.next),kr(t,t.next)}function nv(i,e){let t=e,n=i.x,r=i.y,a,s=-1/0;if(Ba(i,t))return t;do{if(Ba(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&lg(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);ao(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&iv(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function iv(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function rv(i,e,t,n){let r=i;do r.z===0&&(r.z=$h(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,av(r)}function av(i){let e,t=1;do{let n,r=i;i=null;let a=null;for(e=0;r;){e++;let s=r,o=0;for(let c=0;c<t&&(o++,s=s.nextZ,s);c++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(n=r,r=r.nextZ,o--):(n=s,s=s.nextZ,l--),a?a.nextZ=n:i=n,n.prevZ=a,a=n;r=s}a.nextZ=null,t*=2}while(e>1);return i}function $h(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function sv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function lg(i,e,t,n,r,a,s,o){return(r-s)*(e-o)>=(i-s)*(a-o)&&(i-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(n-o)}function Ls(i,e,t,n,r,a,s,o){return!(i===s&&e===o)&&lg(i,e,t,n,r,a,s,o)}function ov(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!lv(i,e)&&(ao(i,e)&&ao(e,i)&&cv(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||Ba(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ba(i,e){return i.x===e.x&&i.y===e.y}function cg(i,e,t,n){let r=Al(It(i,e,t)),a=Al(It(i,e,n)),s=Al(It(t,n,i)),o=Al(It(t,n,e));return r!==a&&s!==o||!(r!==0||!wl(i,t,e))||!(a!==0||!wl(i,n,e))||!(s!==0||!wl(t,i,n))||!(o!==0||!wl(t,e,n))}function wl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Al(i){return i>0?1:i<0?-1:0}function lv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&cg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ao(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function cv(i,e){let t=i,n=!1,r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hg(i,e){let t=Zh(i.i,i.x,i.y),n=Zh(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function nm(i,e,t,n){let r=Zh(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function so(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hv(i,e,t,n){let r=0;for(let a=e,s=t-n;a<t;a+=n)r+=(i[s]-i[a])*(i[a+1]+i[s+1]),s=a;return r}var Qh=class{static triangulate(e,t,n=2){return K_(e,t,n)}},fi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];im(e),rm(n,e);let s=e.length;t.forEach(im);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,rm(n,t[l]);let o=Qh.triangulate(n,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function im(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function rm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Wl=class i extends ut{constructor(e=new io([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:uv,v,x,M,y,S,C=!1;if(m){v=m.getSpacedPoints(h),C=!0,p=!1;let ae=!!m.isCatmullRomCurve3&&m.closed;x=m.computeFrenetFrames(h,ae),M=new w,y=new w,S=new w}p||(g=0,f=0,d=0,b=0);let L=o.extractPoints(c),A=L.shape,H=L.holes;if(!fi.isClockWise(A)){A=A.reverse();for(let ae=0,pe=H.length;ae<pe;ae++){let N=H[ae];fi.isClockWise(N)&&(H[ae]=N.reverse())}}function D(ae){let pe=10000000000000001e-36,N=ae[0];for(let Q=1;Q<=ae.length;Q++){let T=Q%ae.length,E=ae[T],I=E.x-N.x,X=E.y-N.y,z=I*I+X*X,K=Math.max(Math.abs(E.x),Math.abs(E.y),Math.abs(N.x),Math.abs(N.y));z<=pe*K*K?(ae.splice(T,1),Q--):N=E}}D(A),H.forEach(D);let U=H.length,G=A;for(let ae=0;ae<U;ae++){let pe=H[ae];A=A.concat(pe)}function W(ae,pe,N){return pe||Ve("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(pe,N)}let q=A.length;function O(ae,pe,N){let Q,T,E,I=ae.x-pe.x,X=ae.y-pe.y,z=N.x-ae.x,K=N.y-ae.y,te=I*I+X*X,F=I*K-X*z;if(Math.abs(F)>Number.EPSILON){let re=Math.sqrt(te),ge=Math.sqrt(z*z+K*K),ye=pe.x-X/re,se=pe.y+I/re,qe=((N.x-K/ge-ye)*K-(N.y+z/ge-se)*z)/(I*K-X*z);Q=ye+I*qe-ae.x,T=se+X*qe-ae.y;let Se=Q*Q+T*T;if(Se<=2)return new ne(Q,T);E=Math.sqrt(Se/2)}else{let re=!1;I>Number.EPSILON?z>Number.EPSILON&&(re=!0):I<-Number.EPSILON?z<-Number.EPSILON&&(re=!0):Math.sign(X)===Math.sign(K)&&(re=!0),re?(Q=-X,T=I,E=Math.sqrt(te)):(Q=I,T=X,E=Math.sqrt(te/2))}return new ne(Q/E,T/E)}let j=[];for(let ae=0,pe=G.length,N=pe-1,Q=ae+1;ae<pe;ae++,N++,Q++)N===pe&&(N=0),Q===pe&&(Q=0),j[ae]=O(G[ae],G[N],G[Q]);let oe=[],ce,Te,$=j.concat();for(let ae=0,pe=U;ae<pe;ae++){let N=H[ae];ce=[];for(let Q=0,T=N.length,E=T-1,I=Q+1;Q<T;Q++,E++,I++)E===T&&(E=0),I===T&&(I=0),ce[Q]=O(N[Q],N[E],N[I]);oe.push(ce),$=$.concat(ce)}if(g===0)Te=fi.triangulateShape(G,H);else{let ae=[],pe=[];for(let N=0;N<g;N++){let Q=N/g,T=f*Math.cos(Q*Math.PI/2),E=d*Math.sin(Q*Math.PI/2)+b;for(let I=0,X=G.length;I<X;I++){let z=W(G[I],j[I],E);be(z.x,z.y,-T),Q===0&&ae.push(z)}for(let I=0,X=U;I<X;I++){let z=H[I];ce=oe[I];let K=[];for(let te=0,F=z.length;te<F;te++){let re=W(z[te],ce[te],E);be(re.x,re.y,-T),Q===0&&K.push(re)}Q===0&&pe.push(K)}}Te=fi.triangulateShape(ae,pe)}let he=Te.length,de=d+b;for(let ae=0;ae<q;ae++){let pe=p?W(A[ae],$[ae],de):A[ae];C?(y.copy(x.normals[0]).multiplyScalar(pe.x),M.copy(x.binormals[0]).multiplyScalar(pe.y),S.copy(v[0]).add(y).add(M),be(S.x,S.y,S.z)):be(pe.x,pe.y,0)}for(let ae=1;ae<=h;ae++)for(let pe=0;pe<q;pe++){let N=p?W(A[pe],$[pe],de):A[pe];C?(y.copy(x.normals[ae]).multiplyScalar(N.x),M.copy(x.binormals[ae]).multiplyScalar(N.y),S.copy(v[ae]).add(y).add(M),be(S.x,S.y,S.z)):be(N.x,N.y,u/h*ae)}for(let ae=g-1;ae>=0;ae--){let pe=ae/g,N=f*Math.cos(pe*Math.PI/2),Q=d*Math.sin(pe*Math.PI/2)+b;for(let T=0,E=G.length;T<E;T++){let I=W(G[T],j[T],Q);be(I.x,I.y,u+N)}for(let T=0,E=H.length;T<E;T++){let I=H[T];ce=oe[T];for(let X=0,z=I.length;X<z;X++){let K=W(I[X],ce[X],Q);C?be(K.x,K.y+v[h-1].y,v[h-1].x+N):be(K.x,K.y,u+N)}}}function ue(ae,pe){let N=ae.length;for(;--N>=0;){let Q=N,T=N-1;T<0&&(T=ae.length-1);for(let E=0,I=h+2*g;E<I;E++){let X=q*E,z=q*(E+1);ve(pe+Q+X,pe+T+X,pe+T+z,pe+Q+z)}}}function be(ae,pe,N){l.push(ae),l.push(pe),l.push(N)}function fe(ae,pe,N){De(ae),De(pe),De(N);let Q=r.length/3,T=_.generateTopUV(n,r,Q-3,Q-2,Q-1);Fe(T[0]),Fe(T[1]),Fe(T[2])}function ve(ae,pe,N,Q){De(ae),De(pe),De(Q),De(pe),De(N),De(Q);let T=r.length/3,E=_.generateSideWallUV(n,r,T-6,T-3,T-2,T-1);Fe(E[0]),Fe(E[1]),Fe(E[3]),Fe(E[1]),Fe(E[2]),Fe(E[3])}function De(ae){r.push(l[3*ae+0]),r.push(l[3*ae+1]),r.push(l[3*ae+2])}function Fe(ae){a.push(ae.x),a.push(ae.y)}(function(){let ae=r.length/3;if(p){let pe=0,N=q*pe;for(let Q=0;Q<he;Q++){let T=Te[Q];fe(T[2]+N,T[1]+N,T[0]+N)}pe=h+2*g,N=q*pe;for(let Q=0;Q<he;Q++){let T=Te[Q];fe(T[0]+N,T[1]+N,T[2]+N)}}else{for(let pe=0;pe<he;pe++){let N=Te[pe];fe(N[2],N[1],N[0])}for(let pe=0;pe<he;pe++){let N=Te[pe];fe(N[0]+q*h,N[1]+q*h,N[2]+q*h)}}n.addGroup(ae,r.length/3-ae,0)})(),(function(){let ae=r.length/3,pe=0;ue(G,pe),pe+=G.length;for(let N=0,Q=H.length;N<Q;N++){let T=H[N];ue(T,pe),pe+=T.length}n.addGroup(ae,r.length/3-ae,1)})()}this.setAttribute("position",new He(r,3)),this.setAttribute("uv",new He(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return dv(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Vl[r.type]().fromJSON(r)),new i(n,e.options)}},uv={generateTopUV:function(i,e,t,n,r){let a=e[3*t],s=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*r],h=e[3*r+1];return[new ne(a,s),new ne(o,l),new ne(c,h)]},generateSideWallUV:function(i,e,t,n,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],p=e[3*r],f=e[3*r+1],d=e[3*r+2],b=e[3*a],g=e[3*a+1],m=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new ne(s,1-l),new ne(c,1-u),new ne(p,1-d),new ne(b,1-m)]:[new ne(o,1-l),new ne(h,1-u),new ne(f,1-d),new ne(g,1-m)]}};function dv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ql=class i extends cr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Xl=class i extends ut{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ke(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,u=new w,p=new ne,f=new w,d=new w,b=new w,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=1*m,f.y=-g,f.z=0*m,b.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:b.normalize(),l.push(b.x,b.y,b.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=1*m,f.y=-g,f.z=0*m,d.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),l.push(f.x,f.y,f.z),b.copy(d)}for(let _=0;_<=t;_++){let v=n+_*h*r,x=Math.sin(v),M=Math.cos(v);for(let y=0;y<=e.length-1;y++){u.x=e[y].x*x,u.y=e[y].y,u.z=e[y].x*M,s.push(u.x,u.y,u.z),p.x=_/t,p.y=y/(e.length-1),o.push(p.x,p.y);let S=l[3*y+0]*x,C=l[3*y+1],L=l[3*y+0]*M;c.push(S,C,L)}}for(let _=0;_<t;_++)for(let v=0;v<e.length-1;v++){let x=v+_*e.length,M=x,y=x+e.length,S=x+e.length+1,C=x+1;a.push(M,y,C),a.push(S,C,y)}this.setIndex(a),this.setAttribute("position",new He(s,3)),this.setAttribute("uv",new He(o,2)),this.setAttribute("normal",new He(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Kl=class i extends cr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},hr=class i extends ut{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=e/o,p=t/l,f=[],d=[],b=[],g=[];for(let m=0;m<h;m++){let _=m*p-s;for(let v=0;v<c;v++){let x=v*u-a;d.push(x,-_,0),b.push(0,0,1),g.push(v/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let v=_+c*m,x=_+c*(m+1),M=_+1+c*(m+1),y=_+1+c*m;f.push(v,x,y),f.push(x,M,y)}this.setIndex(f),this.setAttribute("position",new He(d,3)),this.setAttribute("normal",new He(b,3)),this.setAttribute("uv",new He(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Yl=class i extends ut{constructor(e=.5,t=1,n=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,p=(t-e)/(r=Math.max(1,r)),f=new w,d=new ne;for(let b=0;b<=r;b++){for(let g=0;g<=n;g++){let m=a+g/n*s;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),d.x=(f.x/t+1)/2,d.y=(f.y/t+1)/2,h.push(d.x,d.y)}u+=p}for(let b=0;b<r;b++){let g=b*(n+1);for(let m=0;m<n;m++){let _=m+g,v=_,x=_+n+1,M=_+n+2,y=_+1;o.push(v,x,y),o.push(x,M,y)}}this.setIndex(o),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Jl=class i extends ut{constructor(e=new io([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,p=h.extractPoints(t),f=p.shape,d=p.holes;fi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=d.length;g<m;g++){let _=d[g];fi.isClockWise(_)===!0&&(d[g]=_.reverse())}let b=fi.triangulateShape(f,d);for(let g=0,m=d.length;g<m;g++){let _=d[g];f=f.concat(_)}for(let g=0,m=f.length;g<m;g++){let _=f[g];r.push(_.x,_.y,0),a.push(0,0,1),s.push(_.x,_.y)}for(let g=0,m=b.length;g<m;g++){let _=b[g],v=_[0]+u,x=_[1]+u,M=_[2]+u;n.push(v,x,M),l+=3}}this.setIndex(n),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(a,3)),this.setAttribute("uv",new He(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return pv(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}return new i(n,e.curveSegments)}};function pv(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var za=class i extends ut{constructor(e=1,t=32,n=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new w,p=new w,f=[],d=[],b=[],g=[];for(let m=0;m<=n;m++){let _=[],v=m/n,x=s+v*o,M=e*Math.cos(x),y=Math.sqrt(e*e-M*M),S=0;m===0&&s===0?S=.5/t:m===n&&l===Math.PI&&(S=-.5/t);for(let C=0;C<=t;C++){let L=C/t,A=r+L*a;u.x=-y*Math.cos(A),u.y=M,u.z=y*Math.sin(A),d.push(u.x,u.y,u.z),p.copy(u).normalize(),b.push(p.x,p.y,p.z),g.push(L+S,1-v),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let v=h[m][_+1],x=h[m][_],M=h[m+1][_],y=h[m+1][_+1];(m!==0||s>0)&&f.push(v,x,y),(m!==n-1||l<Math.PI)&&f.push(x,M,y)}this.setIndex(f),this.setAttribute("position",new He(d,3)),this.setAttribute("normal",new He(b,3)),this.setAttribute("uv",new He(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},$l=class i extends cr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Zl=class i extends ut{constructor(e=1,t=.4,n=12,r=48,a=2*Math.PI,s=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],h=[],u=[],p=new w,f=new w,d=new w;for(let b=0;b<=n;b++){let g=s+b/n*o;for(let m=0;m<=r;m++){let _=m/r*a;f.x=(e+t*Math.cos(g))*Math.cos(_),f.y=(e+t*Math.cos(g))*Math.sin(_),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),p.x=e*Math.cos(_),p.y=e*Math.sin(_),d.subVectors(f,p).normalize(),h.push(d.x,d.y,d.z),u.push(m/r),u.push(b/n)}}for(let b=1;b<=n;b++)for(let g=1;g<=r;g++){let m=(r+1)*b+g-1,_=(r+1)*(b-1)+g-1,v=(r+1)*(b-1)+g,x=(r+1)*b+g;l.push(m,_,x),l.push(_,v,x)}this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Ql=class i extends ut{constructor(e=1,t=.4,n=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:a,q:s},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new w,p=new w,f=new w,d=new w,b=new w,g=new w,m=new w;for(let v=0;v<=n;++v){let x=v/n*a*Math.PI*2;_(x,a,s,e,f),_(x+.01,a,s,e,d),g.subVectors(d,f),m.addVectors(d,f),b.crossVectors(g,m),m.crossVectors(b,g),b.normalize(),m.normalize();for(let M=0;M<=r;++M){let y=M/r*Math.PI*2,S=-t*Math.cos(y),C=t*Math.sin(y);u.x=f.x+(S*m.x+C*b.x),u.y=f.y+(S*m.y+C*b.y),u.z=f.z+(S*m.z+C*b.z),l.push(u.x,u.y,u.z),p.subVectors(u,f).normalize(),c.push(p.x,p.y,p.z),h.push(v/n),h.push(M/r)}}for(let v=1;v<=n;v++)for(let x=1;x<=r;x++){let M=(r+1)*(v-1)+(x-1),y=(r+1)*v+(x-1),S=(r+1)*v+x,C=(r+1)*(v-1)+x;o.push(M,y,C),o.push(y,S,C)}function _(v,x,M,y,S){let C=Math.cos(v),L=Math.sin(v),A=M/x*v,H=Math.cos(A);S.x=y*(2+H)*.5*C,S.y=y*(2+H)*L*.5,S.z=y*Math.sin(A)*.5}this.setIndex(o),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ec=class i extends ut{constructor(e=new eo(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new w,l=new w,c=new ne,h=new w,u=[],p=[],f=[],d=[];function b(g){h=e.getPointAt(g/t,h);let m=s.normals[g],_=s.binormals[g];for(let v=0;v<=r;v++){let x=v/r*Math.PI*2,M=Math.sin(x),y=-Math.cos(x);l.x=y*m.x+M*_.x,l.y=y*m.y+M*_.y,l.z=y*m.z+M*_.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let g=0;g<t;g++)b(g);b(a===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let m=0;m<=r;m++)c.x=g/t,c.y=m/r,f.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let m=1;m<=r;m++){let _=(r+1)*(g-1)+(m-1),v=(r+1)*g+(m-1),x=(r+1)*g+m,M=(r+1)*(g-1)+m;d.push(_,v,M),d.push(v,x,M)}})()})(),this.setIndex(d),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(p,3)),this.setAttribute("uv",new He(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Vl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},tc=class extends ut{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new w,a=new w;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],p=u.start;for(let f=p,d=p+u.count;f<d;f+=3)for(let b=0;b<3;b++){let g=o.getX(f+b),m=o.getX(f+(b+1)%3);r.fromBufferAttribute(s,g),a.fromBufferAttribute(s,m),am(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),am(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new He(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function am(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var fw=Object.freeze({__proto__:null,BoxGeometry:zr,CapsuleGeometry:Ol,CircleGeometry:Fl,ConeGeometry:Ul,CylinderGeometry:Js,DodecahedronGeometry:Bl,EdgesGeometry:Fa,ExtrudeGeometry:Wl,IcosahedronGeometry:ql,LatheGeometry:Xl,OctahedronGeometry:Kl,PlaneGeometry:hr,PolyhedronGeometry:cr,RingGeometry:Yl,ShapeGeometry:Jl,SphereGeometry:za,TetrahedronGeometry:$l,TorusGeometry:Zl,TorusKnotGeometry:Ql,TubeGeometry:ec,WireframeGeometry:tc});function Kr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(sm(r))r.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(sm(r[0])){let a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function hn(i){let e={};for(let t=0;t<i.length;t++){let n=Kr(i[t]);for(let r in n)e[r]=n[r]}return e}function sm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function fv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var ug={clone:Kr,merge:hn},mv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mv,this.fragmentShader=gv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Kr(e.uniforms),this.uniformsGroups=fv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(r.value);break;case"v2":this.uniforms[n].value=new ne().fromArray(r.value);break;case"v3":this.uniforms[n].value=new w().fromArray(r.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new je().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nc=class extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gr=class extends vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fn=class extends Gr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Or('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Or('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ic=class extends vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rc=class extends vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function or(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function Is(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function bv(i){let e=i.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,r){return i[n]-i[r]}),t}function om(i,e,t){let n=i.length,r=new i.constructor(n);for(let a=0,s=0;s!==n;++a){let o=t[a]*e;for(let l=0;l!==e;++l)r[s++]=i[o+l]}return r}function _v(i,e,t,n){let r=1,a=i[0];for(;a!==void 0&&a[n]===void 0;)a=i[r++];if(a===void 0)return;let s=a[n];if(s!==void 0)if(Array.isArray(s))do s=a[n],s!==void 0&&(e.push(a.time),t.push(...s)),a=i[r++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[n],s!==void 0&&(e.push(a.time),s.toArray(t,t.length)),a=i[r++];while(a!==void 0);else do s=a[n],s!==void 0&&(e.push(a.time),t.push(s)),a=i[r++];while(a!==void 0)}var bi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=r,r=t[++n],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=a,a=t[--n-1],e>=a)break e}s=n,n=0;break t}break n}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ac=class extends bi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:a=e,o=2*t-n;break;case 2402:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:s=e,l=2*n-t;break;case 2402:s=1,l=n+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,d=(n-t)/(r-t),b=d*d,g=b*d,m=-p*g+2*p*b-p*d,_=(1+p)*g+(-1.5-2*p)*b+(-.5+p)*d+1,v=(-1-f)*g+(1.5+f)*b+.5*d,x=f*g-f*b;for(let M=0;M!==o;++M)a[M]=m*s[h+M]+_*s[c+M]+v*s[l+M]+x*s[u+M];return a}},sc=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),u=1-h;for(let p=0;p!==o;++p)a[p]=s[c+p]*u+s[l+p]*h;return a}},oc=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},lc=class extends bi{interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-t)/(r-t),b=1-d;for(let g=0;g!==o;++g)a[g]=s[c+g]*b+s[l+g]*d;return a}let p=2*o,f=e-1;for(let d=0;d!==o;++d){let b=s[c+d],g=s[l+d],m=f*p+2*d,_=u[m],v=u[m+1],x=e*p+2*d,M=h[x],y=h[x+1],S=xv(n,t,_,M,r);a[d]=dg(S,b,v,y,g)}return a}};function dg(i,e,t,n,r){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*r}function vv(i,e,t,n,r){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(r-n)}function xv(i,e,t,n,r){let a=(i-e)/(r-e);for(let s=0;s<8;s++){let o=dg(a,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=vv(a,e,t,n,r);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var _n=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=or(t,this.TimeBufferType),this.values=or(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:or(e.times,Array),values:or(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Is(e.settings)&&(n.settings={inTangents:or(e.settings.inTangents,Array),outTangents:or(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Is(this.settings)&&(lm(this.settings.inTangents,e),lm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Is(this.settings)&&(cm(this.settings.inTangents,e),cm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,a=0,s=r-1;for(;a!==r&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&i_(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===2302,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,u=h-n,p=h+n;for(let f=0;f!==n;++f){let d=t[h+f];if(d!==t[u+f]||d!==t[p+f]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*n,u=s*n;for(let p=0;p!==n;++p)t[u+p]=t[h+p]}++s}}if(a>0){e[s]=e[a];for(let o=a*n,l=s*n,c=0;c!==n;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Is(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function lm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function cm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}_n.prototype.ValueTypeName="",_n.prototype.TimeBufferType=Float32Array,_n.prototype.ValueBufferType=Float32Array,_n.prototype.DefaultInterpolation=2301;var zi=class extends _n{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool",zi.prototype.ValueBufferType=Array,zi.prototype.DefaultInterpolation=2300,zi.prototype.InterpolantFactoryMethodLinear=void 0,zi.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends _n{constructor(e,t,n,r){super(e,t,n,r)}};oo.prototype.ValueTypeName="color";var qi=class extends _n{constructor(e,t,n,r){super(e,t,n,r)}};qi.prototype.ValueTypeName="number";var cc=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ut.slerpFlat(a,0,s,c-o,s,c,l);return a}},_i=class extends _n{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}};_i.prototype.ValueTypeName="quaternion",_i.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends _n{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string",ki.prototype.ValueBufferType=Array,ki.prototype.DefaultInterpolation=2300,ki.prototype.InterpolantFactoryMethodLinear=void 0,ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends _n{constructor(e,t,n,r){super(e,t,n,r)}};Xi.prototype.ValueTypeName="vector";var ka=class{constructor(e="",t=-1,n=[],r=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let s=0,o=n.length;s!==o;++s)t.push(Mv(n[s]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,s=n.length;a!==s;++a)t.push(_n.toJSON(n[a]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let a=t.length,s=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);let h=bv(l);l=om(l,1,h),c=om(c,1,h),r||l[0]!==0||(l.push(a),c.push(c[0])),s.push(new qi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(a);if(h&&h.length>1){let u=h[1],p=r[u];p||(r[u]=p=[]),p.push(c)}}let s=[];for(let o in r)s.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return s}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function yv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qi;case"vector":case"vector2":case"vector3":case"vector4":return Xi;case"color":return oo;case"quaternion":return _i;case"bool":case"boolean":return zi;case"string":return ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Mv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=yv(i.type);if(i.times===void 0){let n=[],r=[];_v(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return t=e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation),Is(i.settings)&&(t.settings={inTangents:or(i.settings.inTangents,Float32Array),outTangents:or(i.settings.outTangents,Float32Array)}),t}var mi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(hm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!hm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function hm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var hc=class{constructor(e,t,n){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],d=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pg=new hc,vi=class{constructor(e){this.manager=e!==void 0?e:pg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ui={},eu=class extends Error{constructor(e,t){super(e),this.response=t}},Ga=class extends vi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=mi.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),void setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);if(Ui[e]!==void 0)return void Ui[e].push({onLoad:t,onProgress:n,onError:r});Ui[e]=[],Ui[e].push({onLoad:t,onProgress:n,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(s).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ui[e],u=c.body.getReader(),p=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=p?parseInt(p):0,d=f!==0,b=0,g=new ReadableStream({start(m){(function _(){u.read().then(({done:v,value:x})=>{if(v)m.close();else{b+=x.byteLength;let M=new ProgressEvent("progress",{lengthComputable:d,loaded:b,total:f});for(let y=0,S=h.length;y<S;y++){let C=h[y];C.onProgress&&C.onProgress(M)}m.enqueue(x),_()}},v=>{m.error(v)})})()}});return new Response(g)}throw new eu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(u);return c.arrayBuffer().then(f=>p.decode(f))}}}).then(c=>{mi.add(`file:${e}`,c);let h=Ui[e];delete Ui[e];for(let u=0,p=h.length;u<p;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ui[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ui[e];for(let u=0,p=h.length;u<p;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ma=new WeakMap,uc=class extends vi{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=mi.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let u=Ma.get(s);u===void 0&&(u=[],Ma.set(s,u)),u.push({onLoad:t,onError:r})}return s}let o=Ea("img");function l(){h(),t&&t(this);let u=Ma.get(this)||[];for(let p=0;p<u.length;p++){let f=u[p];f.onLoad&&f.onLoad(this)}Ma.delete(this),a.manager.itemEnd(e)}function c(u){h(),r&&r(u),mi.remove(`image:${e}`);let p=Ma.get(this)||[];for(let f=0;f<p.length;f++){let d=p[f];d.onError&&d.onError(u)}Ma.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),mi.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var lo=class extends vi{constructor(e){super(e)}load(e,t,n,r){let a=new Ht,s=new uc(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,r),a}},Ha=class extends Dt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Xh=new Be,um=new w,dm=new w,Va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;um.setFromMatrixPosition(e.matrixWorld),t.position.copy(um),dm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Xh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xh,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,l=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Xh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Rl=new w,Cl=new Ut,pi=new w,ja=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Rl,Cl,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Cl,pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Rl,Cl,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Cl,pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},sr=new w,pm=new ne,fm=new ne,Ot=class extends ja{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Fr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Sa*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Fr*Math.atan(Math.tan(.5*Sa*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sr.x,sr.y).multiplyScalar(-e/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sr.x,sr.y).multiplyScalar(-e/sr.z)}getViewSize(e,t){return this.getViewBounds(e,pm,fm),t.subVectors(fm,pm)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Sa*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*n/c,r*=s.width/l,n*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tu=class extends Va{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*Fr*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;n===t.fov&&r===t.aspect&&a===t.far||(t.fov=n,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},co=class extends Ha{constructor(e,t,n=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=n,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new tu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},nu=class extends Va{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0}},ho=class extends Ha{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new nu}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Hr=class extends ja{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,s=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},iu=class extends Va{constructor(){super(new Hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},uo=class extends Ha{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new iu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ki=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Kh=new WeakMap,po=class extends vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Oe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Oe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=mi.get(`image-bitmap:${e}`);if(s!==void 0)return a.manager.itemStart(e),s.then?void s.then(c=>{Kh.has(s)===!0?(r&&r(Kh.get(s)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))}):void setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return mi.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Kh.set(l,c),mi.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});mi.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var mw=new Be,gw=new Be,bw=new Be;var Wa=class extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ot(-90,1,e,t);r.layers=this.layers,this.add(r);let a=new Ot(-90,1,e,t);a.layers=this.layers,this.add(a);let s=new Ot(-90,1,e,t);s.layers=this.layers,this.add(s);let o=new Ot(-90,1,e,t);o.layers=this.layers,this.add(o);let l=new Ot(-90,1,e,t);l.layers=this.layers,this.add(l);let c=new Ot(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,p,f),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},dc=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var _w=new w,vw=new Ut,xw=new w,yw=new w,Mw=new w;var Sw=new w,Tw=new Ut,Ew=new w,ww=new w;var Sv=new RegExp("[\\[\\]\\.:\\/]","g"),yd="[^\\[\\]\\.:\\/]",Tv="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",Ev=/((?:WC+[\/:])*)/.source.replace("WC",yd),wv=/(WCOD+)?/.source.replace("WCOD",Tv),Av=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yd),Rv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yd),Cv=new RegExp("^"+Ev+wv+Av+Rv+"$"),Pv=["material","materials","bones","map"],ru=class{constructor(e,t,n){let r=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sv,"")}static parseTrackName(e){let t=Cv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);Pv.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Oe("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0)return void Ve("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+r+" but it wasn't found.",e);let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=ru,yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray],yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Aw=new Float32Array(1);var mm=new Be,xi=class{constructor(e,t,n=0,r=1/0){this.ray=new gi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ra,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ve("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mm),this}intersectObject(e,t=!0,n=[]){return au(e,this,n,t),n.sort(gm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,a=e.length;r<a;r++)au(e[r],this,n,t);return n.sort(gm),n}};function gm(i,e){return i.distance-e.distance}function au(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let a=i.children;for(let s=0,o=a.length;s<o;s++)au(a[s],e,t,!0)}}var ur=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ke(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ke(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ad=class Ad{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=r,this}};Ad.prototype.isMatrix2=!0;var su=Ad,Rw=new ne;var Cw=new w,Pw=new w,Lw=new w,Iw=new w,Dw=new w,Nw=new w,Ow=new w;var Fw=new w;var Uw=new w,Bw=new Be,zw=new Be;var kw=new w,Gw=new Ne,Hw=new Ne;var Vw=new w,jw=new w,Ww=new w;var qw=new w,Xw=new ja;var Kw=new bt;var Yw=new w;var fo=class extends ei{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Md(i,e,t,n){let r=Lv(n);switch(t){case 1021:return i*e;case 1028:case 1029:return i*e/r.components*r.byteLength;case 1030:case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case 1023:case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lv(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ng(){let i=null,e=!1,t=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Ov(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let a=e.get(t);return void((!a||a.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(a,s){let o=a.array,l=a.usage,c=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(s,h),i.bufferData(s,o,l),a.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=i.HALF_FLOAT;else if(o instanceof Uint16Array)u=a.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(t,n));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){let l=s.array,c=s.updateRanges;if(i.bindBuffer(o,a),c.length===0)i.bufferSubData(o,0,l);else{c.sort((u,p)=>u.start-p.start);let h=0;for(let u=1;u<c.length;u++){let p=c[h],f=c[u];f.start<=p.start+p.count+1?p.count=Math.max(p.count,f.start+f.count-p.start):(++h,c[h]=f)}c.length=h+1;for(let u=0,p=c.length;u<p;u++){let f=c[u];i.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}s.clearUpdateRanges()}s.onUploadCallback()})(r.buffer,t,n),r.version=t.version}}}}var Fv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uv=`#ifdef USE_ALPHAHASH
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
#endif`,Bv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hv=`#ifdef USE_AOMAP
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
#endif`,Vv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jv=`#ifdef USE_BATCHING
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
#endif`,Wv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yv=`#ifdef USE_IRIDESCENCE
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
#endif`,Jv=`#ifdef USE_BUMPMAP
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
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ax=`#define PI 3.141592653589793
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
} // validated`,sx=`vec3 transformedNormal = objectNormal;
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
#endif`,ox=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",dx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,px=`#ifdef USE_ENVMAP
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
#endif`,fx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mx=`#ifdef USE_GRADIENTMAP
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
}`,Sx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Px=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ix=`PhysicalMaterial material;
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
#endif`,Dx=`uniform sampler2D dfgLUT;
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
}`,Nx=`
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
#endif`,Ox=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ux=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wx=`#if defined( USE_POINTS_UV )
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
#endif`,qx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`#ifdef USE_MORPHTARGETS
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
#endif`,Zx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ry=`#ifdef USE_NORMALMAP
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
#endif`,ay=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ly=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cy=`#ifdef OPAQUE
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
}`,uy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,py=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,my=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,by=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xy=`float getShadowMask() {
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
}`,yy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,My=`#ifdef USE_SKINNING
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
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,Ey=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ay=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ry=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cy=`#ifdef USE_TRANSMISSION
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
#endif`,Py=`#ifdef USE_TRANSMISSION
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ny=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Oy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fy=`uniform sampler2D t2D;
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
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,By=`uniform float backgroundBlurriness;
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
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ky=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`#include <common>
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
}`,Hy=`#if DEPTH_PACKING == 3200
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
}`,Vy=`#define DISTANCE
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
}`,jy=`#define DISTANCE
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
}`,Wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xy=`uniform float scale;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,Yy=`#include <common>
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
}`,Jy=`uniform vec3 diffuse;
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
}`,$y=`#define LAMBERT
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
}`,Zy=`#define LAMBERT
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
}`,Qy=`#define MATCAP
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
}`,e1=`#define MATCAP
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
}`,t1=`#define NORMAL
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
}`,n1=`#define NORMAL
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
}`,i1=`#define PHONG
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
}`,r1=`#define PHONG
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
}`,a1=`#define STANDARD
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
}`,s1=`#define STANDARD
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
}`,o1=`#define TOON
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
}`,l1=`#define TOON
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
}`,c1=`uniform float size;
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
}`,u1=`#include <common>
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
}`,d1=`uniform vec3 color;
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
}`,p1=`uniform float rotation;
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
}`,f1=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Fv,alphahash_pars_fragment:Uv,alphamap_fragment:Bv,alphamap_pars_fragment:zv,alphatest_fragment:kv,alphatest_pars_fragment:Gv,aomap_fragment:Hv,aomap_pars_fragment:Vv,batching_pars_vertex:jv,batching_vertex:Wv,begin_vertex:qv,beginnormal_vertex:Xv,bsdfs:Kv,iridescence_fragment:Yv,bumpmap_pars_fragment:Jv,clipping_planes_fragment:$v,clipping_planes_pars_fragment:Zv,clipping_planes_pars_vertex:Qv,clipping_planes_vertex:ex,color_fragment:tx,color_pars_fragment:nx,color_pars_vertex:ix,color_vertex:rx,common:ax,defaultnormal_vertex:sx,displacementmap_pars_vertex:ox,displacementmap_vertex:lx,emissivemap_fragment:cx,emissivemap_pars_fragment:hx,colorspace_fragment:ux,colorspace_pars_fragment:dx,envmap_fragment:px,envmap_common_pars_fragment:fx,envmap_pars_fragment:mx,envmap_pars_vertex:gx,envmap_physical_pars_fragment:Ax,envmap_vertex:bx,fog_vertex:_x,fog_pars_vertex:vx,fog_fragment:xx,fog_pars_fragment:yx,gradientmap_pars_fragment:Mx,lightmap_pars_fragment:Sx,lights_lambert_fragment:Tx,lights_lambert_pars_fragment:Ex,lights_pars_begin:wx,lights_toon_fragment:Rx,lights_toon_pars_fragment:Cx,lights_phong_fragment:Px,lights_phong_pars_fragment:Lx,lights_physical_fragment:Ix,lights_physical_pars_fragment:Dx,lights_fragment_begin:Nx,lights_fragment_maps:Ox,lights_fragment_end:Fx,lightprobes_pars_fragment:Ux,logdepthbuf_fragment:Bx,logdepthbuf_pars_fragment:zx,logdepthbuf_pars_vertex:kx,logdepthbuf_vertex:Gx,map_fragment:Hx,map_pars_fragment:Vx,map_particle_fragment:jx,map_particle_pars_fragment:Wx,metalnessmap_fragment:qx,metalnessmap_pars_fragment:Xx,morphinstance_vertex:Kx,morphcolor_vertex:Yx,morphnormal_vertex:Jx,morphtarget_pars_vertex:$x,morphtarget_vertex:Zx,normal_fragment_begin:Qx,normal_fragment_maps:ey,normal_pars_fragment:ty,normal_pars_vertex:ny,normal_vertex:iy,normalmap_pars_fragment:ry,clearcoat_normal_fragment_begin:ay,clearcoat_normal_fragment_maps:sy,clearcoat_pars_fragment:oy,iridescence_pars_fragment:ly,opaque_fragment:cy,packing:hy,premultiplied_alpha_fragment:uy,project_vertex:dy,dithering_fragment:py,dithering_pars_fragment:fy,roughnessmap_fragment:my,roughnessmap_pars_fragment:gy,shadowmap_pars_fragment:by,shadowmap_pars_vertex:_y,shadowmap_vertex:vy,shadowmask_pars_fragment:xy,skinbase_vertex:yy,skinning_pars_vertex:My,skinning_vertex:Sy,skinnormal_vertex:Ty,specularmap_fragment:Ey,specularmap_pars_fragment:wy,tonemapping_fragment:Ay,tonemapping_pars_fragment:Ry,transmission_fragment:Cy,transmission_pars_fragment:Py,uv_pars_fragment:Ly,uv_pars_vertex:Iy,uv_vertex:Dy,worldpos_vertex:Ny,background_vert:Oy,background_frag:Fy,backgroundCube_vert:Uy,backgroundCube_frag:By,cube_vert:zy,cube_frag:ky,depth_vert:Gy,depth_frag:Hy,distance_vert:Vy,distance_frag:jy,equirect_vert:Wy,equirect_frag:qy,linedashed_vert:Xy,linedashed_frag:Ky,meshbasic_vert:Yy,meshbasic_frag:Jy,meshlambert_vert:$y,meshlambert_frag:Zy,meshmatcap_vert:Qy,meshmatcap_frag:e1,meshnormal_vert:t1,meshnormal_frag:n1,meshphong_vert:i1,meshphong_frag:r1,meshphysical_vert:a1,meshphysical_frag:s1,meshtoon_vert:o1,meshtoon_frag:l1,points_vert:c1,points_frag:h1,shadow_vert:u1,shadow_frag:d1,sprite_vert:p1,sprite_frag:f1},Me={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Ti={basic:{uniforms:hn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:hn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:hn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:hn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:hn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Ne(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:hn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:hn([Me.points,Me.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:hn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:hn([Me.common,Me.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:hn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:hn([Me.sprite,Me.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:hn([Me.common,Me.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:hn([Me.lights,Me.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Ti.physical={uniforms:hn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Ac={r:0,b:0,g:0},m1=new Be,Og=new je;function g1(i,e,t,n,r,a){let s=new Ne(0),o,l,c=r===!0?0:1,h=null,u=0,p=null;function f(b){let g=b.isScene===!0?b.background:null;if(g&&g.isTexture){let m=b.backgroundBlurriness>0;g=e.get(g,m)}return g}function d(b,g){b.getRGB(Ac,xd(i)),t.buffers.color.setClear(Ac.r,Ac.g,Ac.b,g,a)}return{getClearColor:function(){return s},setClearColor:function(b,g=1){s.set(b),c=g,d(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,d(s,c)},render:function(b){let g=!1,m=f(b);m===null?d(s,c):m&&m.isColor&&(d(m,1),g=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(b,g){let m=f(g);m&&m.isCubeTexture?(l===void 0&&(l=new Ct(new zr(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Kr(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,v,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(m1.makeRotationFromEuler(g.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Og),l.material.toneMapped=et.getTransfer(m.colorSpace)!==Mt,h===m&&u===m.version&&p===i.toneMapping||(l.material.needsUpdate=!0,h=m,u=m.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new Ct(new hr(2,2),new tn({name:"BackgroundMaterial",uniforms:Kr(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,o.material.toneMapped=et.getTransfer(m.colorSpace)!==Mt,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),h===m&&u===m.version&&p===i.toneMapping||(o.material.needsUpdate=!0,h=m,u=m.version,p=i.toneMapping),o.layers.enableAll(),b.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function b1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null),a=r,s=!1;function o(m){return i.bindVertexArray(m)}function l(m){return i.deleteVertexArray(m)}function c(m){let _=[],v=[],x=[];for(let M=0;M<t;M++)_[M]=0,v[M]=0,x[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:v,attributeDivisors:x,object:m,attributes:{},index:null}}function h(){let m=a.newAttributes;for(let _=0,v=m.length;_<v;_++)m[_]=0}function u(m){p(m,0)}function p(m,_){let v=a.newAttributes,x=a.enabledAttributes,M=a.attributeDivisors;v[m]=1,x[m]===0&&(i.enableVertexAttribArray(m),x[m]=1),M[m]!==_&&(i.vertexAttribDivisor(m,_),M[m]=_)}function f(){let m=a.newAttributes,_=a.enabledAttributes;for(let v=0,x=_.length;v<x;v++)_[v]!==m[v]&&(i.disableVertexAttribArray(v),_[v]=0)}function d(m,_,v,x,M,y,S){S===!0?i.vertexAttribIPointer(m,_,v,M,y):i.vertexAttribPointer(m,_,v,x,M,y)}function b(){g(),s=!0,a!==r&&(a=r,o(a.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(m,_,v,x,M){let y=!1,S=(function(C,L,A,H){let D=H.wireframe===!0,U=n[L.id];U===void 0&&(U={},n[L.id]=U);let G=C.isInstancedMesh===!0?C.id:0,W=U[G];W===void 0&&(W={},U[G]=W);let q=W[A.id];q===void 0&&(q={},W[A.id]=q);let O=q[D];return O===void 0&&(O=c(i.createVertexArray()),q[D]=O),O})(m,x,v,_);a!==S&&(a=S,o(a.object)),y=(function(C,L,A,H){let D=a.attributes,U=L.attributes,G=0,W=A.getAttributes();for(let q in W)if(W[q].location>=0){let O=D[q],j=U[q];if(j===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),O===void 0||O.attribute!==j||j&&O.data!==j.data)return!0;G++}return a.attributesNum!==G||a.index!==H})(m,x,v,M),y&&(function(C,L,A,H){let D={},U=L.attributes,G=0,W=A.getAttributes();for(let q in W)if(W[q].location>=0){let O=U[q];O===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(O=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(O=C.instanceColor));let j={};j.attribute=O,O&&O.data&&(j.data=O.data),D[q]=j,G++}a.attributes=D,a.attributesNum=G,a.index=H})(m,x,v,M),M!==null&&e.update(M,i.ELEMENT_ARRAY_BUFFER),(y||s)&&(s=!1,(function(C,L,A,H){h();let D=H.attributes,U=A.getAttributes(),G=L.defaultAttributeValues;for(let W in U){let q=U[W];if(q.location>=0){let O=D[W];if(O===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(O=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(O=C.instanceColor)),O!==void 0){let j=O.normalized,oe=O.itemSize,ce=e.get(O);if(ce===void 0)continue;let Te=ce.buffer,$=ce.type,he=ce.bytesPerElement,de=$===i.INT||$===i.UNSIGNED_INT||O.gpuType===Tu;if(O.isInterleavedBufferAttribute){let ue=O.data,be=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,fe=O.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let ve=0;ve<q.locationSize;ve++)p(q.location+ve,ue.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ve=0;ve<q.locationSize;ve++)u(q.location+ve);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let ve=0;ve<q.locationSize;ve++)d(q.location+ve,oe/q.locationSize,$,j,be*he,(fe+oe/q.locationSize*ve)*he,de)}else{if(O.isInstancedBufferAttribute){for(let ue=0;ue<q.locationSize;ue++)p(q.location+ue,O.meshPerAttribute);C.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ue=0;ue<q.locationSize;ue++)u(q.location+ue);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let ue=0;ue<q.locationSize;ue++)d(q.location+ue,oe/q.locationSize,$,j,oe*he,oe/q.locationSize*ue*he,de)}}else if(G!==void 0){let j=G[W];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(q.location,j);break;case 3:i.vertexAttrib3fv(q.location,j);break;case 4:i.vertexAttrib4fv(q.location,j);break;default:i.vertexAttrib1fv(q.location,j)}}}}f()})(m,_,v,x),M!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:b,resetDefaultState:g,dispose:function(){b();for(let m in n){let _=n[m];for(let v in _){let x=_[v];for(let M in x){let y=x[M];for(let S in y)l(y[S].object),delete y[S];delete x[M]}}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let _=n[m.id];for(let v in _){let x=_[v];for(let M in x){let y=x[M];for(let S in y)l(y[S].object),delete y[S];delete x[M]}}delete n[m.id]},releaseStatesOfObject:function(m){for(let _ in n){let v=n[_],x=m.isInstancedMesh===!0?m.id:0,M=v[x];if(M!==void 0){for(let y in M){let S=M[y];for(let C in S)l(S[C].object),delete S[C];delete M[y]}delete v[x],Object.keys(v).length===0&&delete n[_]}}},releaseStatesOfProgram:function(m){for(let _ in n){let v=n[_];for(let x in v){let M=v[x];if(M[m.id]===void 0)continue;let y=M[m.id];for(let S in y)l(y[S].object),delete y[S];delete M[m.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:f}}function _1(i,e,t){let n;this.setMode=function(r){n=r},this.render=function(r,a){i.drawArrays(n,r,a),t.update(a,n,1)},this.renderInstances=function(r,a,s){s!==0&&(i.drawArraysInstanced(n,r,a,s),t.update(a,n,s))},this.renderMultiDraw=function(r,a,s){if(s===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,r,0,a,0,s);let o=0;for(let l=0;l<s;l++)o+=a[l];t.update(o,n,1)}}function v1(i,e,t,n){let r;function a(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=a(s);o!==s&&(Oe("WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&l===!1;return t.reversedDepthBuffer===!0&&l===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:a,textureFormatReadable:function(h){return h===Ji||n.convert(h)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let u=h===Mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==ii&&h!==Yi&&!u&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function x1(i){let e=this,t=null,n=0,r=!1,a=!1,s=new Cn,o=new je,l={value:null,needsUpdate:!1};function c(h,u,p,f){let d=h!==null?h.length:0,b=null;if(d!==0){if(b=l.value,f!==!0||b===null){let g=p+4*d,m=u.matrixWorldInverse;o.getNormalMatrix(m),(b===null||b.length<g)&&(b=new Float32Array(g));for(let _=0,v=p;_!==d;++_,v+=4)s.copy(h[_]).applyMatrix4(m,o),s.normal.toArray(b,v),b[v+3]=s.constant}l.value=b,l.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,b}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||r;return r=u,n=h.length,p},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,p){let f=h.clippingPlanes,d=h.clipIntersection,b=h.clipShadows,g=i.get(h);if(!r||f===null||f.length===0||a&&!b)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let m=a?0:n,_=4*m,v=g.clippingState||null;l.value=v,v=c(f,u,_,p);for(let x=0;x!==_;++x)v[x]=t[x];g.clippingState=v,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=m}}}Og.set(-1,0,0,0,1,0,0,0,1);var So=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Xs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new zr(5,5,5),a=new tn({name:"CubemapFromEquirect",uniforms:Kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:Vr});a.uniforms.tEquirect.value=t;let s=new Ct(r,a),o=t.minFilter;return t.minFilter===ni&&(t.minFilter=cn),new Wa(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}};var y1=new w,M1=new Ne,Cc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Wa(1,10,null),this._boxMesh=new Ct(new zr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){let{size:s=256,position:o=y1}=a,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(M1));let g=new Wa(n,r,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=d,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,gd(e))}_fromTexture(e,t){e.mapping===_o||e.mapping===Ka?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fg(e,!1,!1),n=Math.log2(e)-3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===_o||e.mapping===Ka?(this._cubemapMaterial===null&&(this._cubemapMaterial=gg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=S1(),this._integrationMaterial=T1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/16);for(let s=0;s<=n;s++){let o=i.lodToRoughness(s,n);if(s>n-3)a.roughness.value=o,this._renderCube(e,s,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=E1());let n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(a,0,n)}};function fg(i,e,t){return new So(i,{minFilter:ni,generateMipmaps:e,type:Mi,colorSpace:yn,depthBuffer:t})}function To(i,e,t){return new tn({name:i,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:$t,blending:Vr,depthTest:!1,depthWrite:!1})}function S1(){return To("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function T1(){return To("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function E1(){return To("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function mg(){return To("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gg(){return To("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function w1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(o,l){return l===mc?o.mapping=_o:l===gc&&(o.mapping=Ka),o}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,u=h===mc||h===gc,p=h===_o||h===Ka;if(u||p){let f=t.get(c),d=f!==void 0?f.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new Cc(i)),f=u?n.fromEquirectangular(c,f):n.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,t.set(c,f),f.texture;if(f!==void 0)return f.texture;{let b=c.image;return u&&b&&b.height>0||p&&b&&(function(g){let m=0,_=6;for(let v=0;v<_;v++)g[v]!==void 0&&m++;return m===_})(b)?(n===null&&(n=new Cc(i)),f=u?n.fromEquirectangular(c):n.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,t.set(c,f),c.addEventListener("dispose",s),f.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===mc||h===gc){if(e.has(c))return r(e.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let p=new So(u.height);return p.fromEquirectangularTexture(i,c),e.set(c,p),c.addEventListener("dispose",a),r(p.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function A1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Or("WebGLRenderer: "+n+" extension not supported."),r}}}function R1(i,e,t,n){let r={},a=new WeakMap,s=new FinalizationRegistry(h=>delete r[h]);function o(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);h.removeEventListener("dispose",o),delete r[h.id],s.unregister(h);let u=a.get(h);u&&(e.remove(u),a.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h){let u=h.index,p=h.attributes.position,f=0;if(p===void 0)return;let d=u!==null?u.array.length:p.array.length/3-1,b=new(p.count>=65535?ks:zs)(6*Math.ceil(d/3),1),g=b.array;if(u!==null){let _=u.array;f=u.version;for(let v=0,x=0;v<d;v+=3){let M=_[v+0],y=_[v+1],S=_[v+2];g[x++]=M,g[x++]=y,g[x++]=y,g[x++]=S,g[x++]=S,g[x++]=M}}else{f=p.version;for(let _=0,v=0;_<d;_+=3){let x=_+0,M=_+1,y=_+2;g[v++]=x,g[v++]=M,g[v++]=M,g[v++]=y,g[v++]=y,g[v++]=x}}b.version=f;let m=a.get(h);m&&e.remove(m),a.set(h,b)}return{get:function(h,u){return r[u.id]!==void 0||(u.addEventListener("dispose",o),r[u.id]=new WeakRef(u),s.register(u,u.id,u),t.memory.geometries++),u},update:function(h){let u=h.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER)},getWireframeAttribute:function(h){let u=a.get(h);if(u){let p=h.index;p!==null&&u.version<p.version&&c(h)}else c(h);return a.get(h)},dispose:function(){for(let h in r){let u=r[h].deref();u!==void 0&&l(u)}}}}function C1(i,e,t){let n,r,a;this.setMode=function(s){n=s},this.setIndex=function(s){r=s.type,a=s.bytesPerElement},this.render=function(s,o){i.drawElements(n,o,r,s*a),t.update(o,n,1)},this.renderInstances=function(s,o,l){l!==0&&(i.drawElementsInstanced(n,o,r,s*a,l),t.update(o,n,l))},this.renderMultiDraw=function(s,o,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,r,s,0,l);let c=0;for(let h=0;h<l;h++)c+=o[h];t.update(c,n,1)}}function P1(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:Ve("WebGLInfo: Unknown draw mode:",n)}}}}function L1(i,e,t){let n=new WeakMap,r=new gt;return{update:function(a,s,o){let l=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(s);if(u===void 0||u.count!==h){u!==void 0&&u.texture.dispose();let p=s.morphAttributes.position!==void 0,f=s.morphAttributes.normal!==void 0,d=s.morphAttributes.color!==void 0,b=s.morphAttributes.position||[],g=s.morphAttributes.normal||[],m=s.morphAttributes.color||[],_=0;p===!0&&(_=1),f===!0&&(_=2),d===!0&&(_=3);let v=s.attributes.position.count*_,x=1;v>e.maxTextureSize&&(x=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*x*4*h),y=new Us(M,v,x,h);y.type=Yi,y.needsUpdate=!0;let S=4*_;for(let C=0;C<h;C++){let L=b[C],A=g[C],H=m[C],D=v*x*4*C;for(let U=0;U<L.count;U++){let G=U*S;p===!0&&(r.fromBufferAttribute(L,U),M[D+G+0]=r.x,M[D+G+1]=r.y,M[D+G+2]=r.z,M[D+G+3]=0),f===!0&&(r.fromBufferAttribute(A,U),M[D+G+4]=r.x,M[D+G+5]=r.y,M[D+G+6]=r.z,M[D+G+7]=0),d===!0&&(r.fromBufferAttribute(H,U),M[D+G+8]=r.x,M[D+G+9]=r.y,M[D+G+10]=r.z,M[D+G+11]=H.itemSize===4?r.w:1)}}u={count:h,texture:y,size:new ne(v,x)},n.set(s,u),s.addEventListener("dispose",function C(){y.dispose(),n.delete(s),s.removeEventListener("dispose",C)})}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let d=0;d<l.length;d++)p+=l[d];let f=s.morphTargetsRelative?1:1-p;o.getUniforms().setValue(i,"morphTargetBaseInfluence",f),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function I1(i,e,t,n,r){let a=new WeakMap;function s(o){let l=o.target;l.removeEventListener("dispose",s),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(o){let l=r.render.frame,c=o.geometry,h=e.get(o,c);if(a.get(h)!==l&&(e.update(h),a.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),a.get(o)!==l&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),a.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;a.get(u)!==l&&(u.update(),a.set(u,l))}return h},dispose:function(){a=new WeakMap}}}var D1={[bu]:"LINEAR_TONE_MAPPING",[_u]:"REINHARD_TONE_MAPPING",[vu]:"CINEON_TONE_MAPPING",[xu]:"ACES_FILMIC_TONE_MAPPING",[Mu]:"AGX_TONE_MAPPING",[Su]:"NEUTRAL_TONE_MAPPING",[yu]:"CUSTOM_TONE_MAPPING"};function N1(i,e,t,n,r,a){let s=new Pn(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ut;h.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new He([0,2,0,0,2,0],2));let u=new nc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Ct(h,u),f=new Hr(-1,1,1,-1,0,1),d,b=null,g=null,m=!1,_=null,v=[],x=!1;this.setSize=function(M,y){s.setSize(M,y),o!==null&&o.setSize(M,y),l!==null&&l.setSize(M,y);for(let S=0;S<v.length;S++){let C=v[S];C.setSize&&C.setSize(M,y)}},this.setEffects=function(M){v=M,x=v.length>0&&v[0].isRenderPass===!0;let y=s.width,S=s.height;v.length>0&&o===null&&(o=new Pn(y,S,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(y,S,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));let C=r===!0&&v.some(L=>L.needsDepthTexture===!0);C!==(s.depthTexture!==null)&&(C===!0&&c===null&&(c=new Wi(y,S),a===!0&&(c.format=gr,c.type=Wr)),s.dispose(),s.depthTexture=C?c:null,s.resolveDepthBuffer=C,s.storeMultisampledDepthBuffer=C);for(let L=0;L<v.length;L++){let A=v[L];A.setSize&&A.setSize(y,S),C&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(M,y){if(m||M.toneMapping===yi&&v.length===0)return!1;if(_=y,y!==null){let S=y.width,C=y.height;s.width===S&&s.height===C||this.setSize(S,C)}return x===!1&&M.setRenderTarget(s),d=M.toneMapping,M.toneMapping=yi,!0},this.hasRenderPass=function(){return x},this.end=function(M,y){M.toneMapping=d,m=!0;let S=s,C=o;for(let L=0;L<v.length;L++){let A=v[L];A.enabled!==!1&&(A.render(M,C,S,y),A.needsSwap!==!1&&(S=C,C=C===o?l:o))}if(b!==M.outputColorSpace||g!==M.toneMapping){b=M.outputColorSpace,g=M.toneMapping,u.defines={},et.getTransfer(b)===Mt&&(u.defines.SRGB_TRANSFER="");let L=D1[g];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=S.texture,M.setRenderTarget(_),M.render(p,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Fg=new Ht,Ug=new Wi(1,1),Bg=new Ks(1),zg=new Us,kg=new Il,Gg=new Xs,bg=[],_g=[],vg=new Float32Array(16),xg=new Float32Array(9),yg=new Float32Array(4);function ts(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=bg[r];if(a===void 0&&(a=new Float32Array(r),bg[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Lc(i,e){let t=_g[e];t===void 0&&(t=new Int32Array(e),_g[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function O1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function F1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function U1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function B1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function z1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Vt(t,n))return;yg.set(n),i.uniformMatrix2fv(this.addr,!1,yg),jt(t,n)}}function k1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Vt(t,n))return;xg.set(n),i.uniformMatrix3fv(this.addr,!1,xg),jt(t,n)}}function G1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Vt(t,n))return;vg.set(n),i.uniformMatrix4fv(this.addr,!1,vg),jt(t,n)}}function H1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function V1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function j1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function W1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function q1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function X1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function K1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function Y1(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function Ic(i){return i.version===0&&(i.compareFunction=dd,i.needsUpdate=!0),i}function J1(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_2D_SHADOW?Ic(Ug):Fg,t.setTexture2D(e||a,r)}function $1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||kg,r)}function Z1(i,e,t){let n=this.cache,r=t.allocateTextureUnit(),a;n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),a=this.type===i.SAMPLER_CUBE_SHADOW?Ic(Bg):Gg,t.setTextureCube(e||a,r)}function Q1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||zg,r)}function eM(i){switch(i){case 5126:return O1;case 35664:return F1;case 35665:return U1;case 35666:return B1;case 35674:return z1;case 35675:return k1;case 35676:return G1;case 5124:case 35670:return H1;case 35667:case 35671:return V1;case 35668:case 35672:return j1;case 35669:case 35673:return W1;case 5125:return q1;case 36294:return X1;case 36295:return K1;case 36296:return Y1;case 35678:case 36198:case 36298:case 36306:case 35682:return J1;case 35679:case 36299:case 36307:return $1;case 35680:case 36300:case 36308:case 36293:return Z1;case 36289:case 36303:case 36311:case 36292:return Q1}}function tM(i,e){i.uniform1fv(this.addr,e)}function nM(i,e){let t=ts(e,this.size,2);i.uniform2fv(this.addr,t)}function iM(i,e){let t=ts(e,this.size,3);i.uniform3fv(this.addr,t)}function rM(i,e){let t=ts(e,this.size,4);i.uniform4fv(this.addr,t)}function aM(i,e){let t=ts(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sM(i,e){let t=ts(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function oM(i,e){let t=ts(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function lM(i,e){i.uniform1iv(this.addr,e)}function cM(i,e){i.uniform2iv(this.addr,e)}function hM(i,e){i.uniform3iv(this.addr,e)}function uM(i,e){i.uniform4iv(this.addr,e)}function dM(i,e){i.uniform1uiv(this.addr,e)}function pM(i,e){i.uniform2uiv(this.addr,e)}function fM(i,e){i.uniform3uiv(this.addr,e)}function mM(i,e){i.uniform4uiv(this.addr,e)}function gM(i,e,t){let n=this.cache,r=e.length,a=Lc(t,r),s;Vt(n,a)||(i.uniform1iv(this.addr,a),jt(n,a)),s=this.type===i.SAMPLER_2D_SHADOW?Ic(Ug):Fg;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function bM(i,e,t){let n=this.cache,r=e.length,a=Lc(t,r);Vt(n,a)||(i.uniform1iv(this.addr,a),jt(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||kg,a[s])}function _M(i,e,t){let n=this.cache,r=e.length,a=Lc(t,r),s;Vt(n,a)||(i.uniform1iv(this.addr,a),jt(n,a)),s=this.type===i.SAMPLER_CUBE_SHADOW?Ic(Bg):Gg;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function vM(i,e,t){let n=this.cache,r=e.length,a=Lc(t,r);Vt(n,a)||(i.uniform1iv(this.addr,a),jt(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||zg,a[s])}function xM(i){switch(i){case 5126:return tM;case 35664:return nM;case 35665:return iM;case 35666:return rM;case 35674:return aM;case 35675:return sM;case 35676:return oM;case 5124:case 35670:return lM;case 35667:case 35671:return cM;case 35668:case 35672:return hM;case 35669:case 35673:return uM;case 5125:return dM;case 36294:return pM;case 36295:return fM;case 36296:return mM;case 35678:case 36198:case 36298:case 36306:case 35682:return gM;case 35679:case 36299:case 36307:return bM;case 35680:case 36300:case 36308:case 36293:return _M;case 36289:case 36303:case 36311:case 36292:return vM}}var Pd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=eM(t.type)}},Ld=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xM(t.type)}},Id=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],n)}}},Rd=/(\w+)(\])?(\[|\.)?/g;function Mg(i,e){i.seq.push(e),i.map[e.id]=e}function yM(i,e,t){let n=i.name,r=n.length;for(Rd.lastIndex=0;;){let a=Rd.exec(n),s=Rd.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){Mg(t,c===void 0?new Pd(o,i,e):new Ld(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new Id(o),Mg(t,h)),t=h}}}var es=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let o=e.getActiveUniform(t,s);yM(o,e.getUniformLocation(t,o.name),this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function Sg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var MM=0;function SM(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}var Tg=new je;function TM(i){et._getMatrix(Tg,et.workingColorSpace,i);let e=`mat3( ${Tg.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case cd:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Eg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+SM(i.getShaderSource(e),s)}return r}function EM(i,e){let t=TM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wM={[bu]:"Linear",[_u]:"Reinhard",[vu]:"Cineon",[xu]:"ACESFilmic",[Mu]:"AgX",[Su]:"Neutral",[yu]:"Custom"};function AM(i,e){let t=wM[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rc=new w;function RM(){return et.getLuminanceCoefficients(Rc),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Rc.x.toFixed(4)}, ${Rc.y.toFixed(4)}, ${Rc.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function CM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mo).join(`
`)}function PM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function LM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(e,r),s=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function Mo(i){return i!==""}function wg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ag(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var IM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dd(i){return i.replace(IM,DM)}function DM(i,e){let t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dd(t)}var NM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rg(i){return i.replace(NM,OM)}function OM(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Cg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var FM={[mo]:"SHADOWMAP_TYPE_PCF",[qa]:"SHADOWMAP_TYPE_VSM"};function UM(i){return FM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var BM={[Ka]:"ENVMAP_MODE_REFRACTION"};function zM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":BM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kM={[km]:"ENVMAP_BLENDING_MULTIPLY",[Gm]:"ENVMAP_BLENDING_MIX",[Hm]:"ENVMAP_BLENDING_ADD"};function GM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":kM[i.combine]||"ENVMAP_BLENDING_NONE"}function HM(i,e,t,n){let r=i.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=UM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=zM(t),u=GM(t),p=CM(t),f=PM(a),d=r.createProgram(),b,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Mo).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Mo).join(`
`),g.length>0&&(g+=`
`)):(b=[Cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mo).join(`
`),g=[Cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?$e.tonemapping_pars_fragment:"",t.toneMapping!==yi?AM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,EM("linearToOutputTexel",t.outputColorSpace),RM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mo).join(`
`)),s=Dd(s),s=wg(s,t),s=Ag(s,t),o=Dd(o),o=wg(o,t),o=Ag(o,t),s=Rg(s),o=Rg(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+b+s,v=m+g+o,x=Sg(r,r.VERTEX_SHADER,_),M=Sg(r,r.FRAGMENT_SHADER,v);function y(A){if(i.debug.checkShaderErrors){let H=r.getProgramInfoLog(d)||"",D=r.getShaderInfoLog(x)||"",U=r.getShaderInfoLog(M)||"",G=H.trim(),W=D.trim(),q=U.trim(),O=!0,j=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,d,x,M);else{let oe=Eg(r,x,"vertex"),ce=Eg(r,M,"fragment");Ve("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+G+`
`+oe+`
`+ce)}else G!==""?Oe("WebGLProgram: Program Info Log:",G):W!==""&&q!==""||(j=!1);j&&(A.diagnostics={runnable:O,programLog:G,vertexShader:{log:W,prefix:b},fragmentShader:{log:q,prefix:g}})}r.deleteShader(x),r.deleteShader(M),S=new es(r,d),C=LM(r,d)}let S,C;r.attachShader(d,x),r.attachShader(d,M),t.index0AttributeName!==void 0?r.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d),this.getUniforms=function(){return S===void 0&&y(this),S},this.getAttributes=function(){return C===void 0&&y(this),C};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(d,37297)),L},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=MM++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=M,this}var VM=0,Nd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Od(e),t.set(e,n)),n}},Od=class{constructor(e){this.id=VM++,this.code=e,this.usedTimes=0}};function jM(i){return i===qr||i===Sc||i===Tc}function WM(i,e,t,n,r,a){let s=new Ra,o=new Nd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(d){return l.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,b,g,m,_,v){let x=m.fog,M=_.geometry,y=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?m.environment:null,S=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,C=e.get(d.envMap||y,S),L=p[d.type],A=n.precision;d.precision!==null&&(A=n.getMaxPrecision(d.precision),A!==d.precision&&Oe("WebGLProgram.getParameters:",d.precision,"not supported, using",A,"instead."));let H=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,D=H!==void 0?H.length:0,U,G,W,q,O=0;if(M.morphAttributes.position!==void 0&&(O=1),M.morphAttributes.normal!==void 0&&(O=2),M.morphAttributes.color!==void 0&&(O=3),L){let me=Ti[L];U=me.vertexShader,G=me.fragmentShader}else{U=d.vertexShader,G=d.fragmentShader;let me=o.getVertexShaderStage(d),Ae=o.getFragmentShaderStage(d);o.update(d,me,Ae),W=me.id,q=Ae.id}let j=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),ce=_.isInstancedMesh===!0,Te=_.isBatchedMesh===!0,$=!!d.map,he=!!d.matcap,de=!!C,ue=de&&C.isPMREMTexture===!0,be=!!d.aoMap,fe=!!d.lightMap,ve=!!d.bumpMap&&d.wireframe===!1,De=!!d.normalMap,Fe=!!d.displacementMap,ae=!!d.emissiveMap,pe=!!d.metalnessMap,N=!!d.roughnessMap,Q=d.anisotropy>0,T=d.clearcoat>0,E=d.diffuseRoughness>0,I=d.dispersion>0,X=d.retroreflectivity>0,z=d.iridescence>0,K=d.sheen>0,te=d.transmission>0,F=Q&&!!d.anisotropyMap,re=T&&!!d.clearcoatMap,ge=T&&!!d.clearcoatNormalMap,ye=T&&!!d.clearcoatRoughnessMap,se=E&&!!d.diffuseRoughnessMap,qe=z&&!!d.iridescenceMap,Se=z&&!!d.iridescenceThicknessMap,Re=K&&!!d.sheenColorMap,pt=K&&!!d.sheenRoughnessMap,nt=!!d.specularMap,xe=!!d.specularColorMap,ke=!!d.specularIntensityMap,Ue=te&&!!d.transmissionMap,Ze=te&&!!d.thicknessMap,it=!!d.gradientMap,Tt=!!d.alphaMap,vt=d.alphaTest>0,Ce=!!d.alphaHash,Qe=!!d.extensions,B=yi;d.toneMapped&&(j!==null&&j.isXRRenderTarget!==!0||(B=i.toneMapping));let Y=ue?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,le={shaderID:L,shaderType:d.type,shaderName:d.name,vertexShader:U,fragmentShader:G,defines:d.defines,customVertexShaderID:W,customFragmentShaderID:q,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:A,batching:Te,batchingColor:Te&&_._colorsTexture!==null,instancing:ce,instancingColor:ce&&_.instanceColor!==null,instancingMorph:ce&&_.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:$,matcap:he,envMap:de,envMapMode:de&&C.mapping,envMapPMREM:ue,envMapMaxLod:ue?Y.length-1:null,envMapSize:ue?Y[0].width:null,aoMap:be,lightMap:fe,bumpMap:ve,normalMap:De,displacementMap:Fe,emissiveMap:ae,normalMapObjectSpace:De&&d.normalMapType===Jm,normalMapTangentSpace:De&&d.normalMapType===ld,packedNormalMap:De&&d.normalMapType===ld&&jM(d.normalMap.format),metalnessMap:pe,roughnessMap:N,anisotropy:Q,anisotropyMap:F,clearcoat:T,clearcoatMap:re,clearcoatNormalMap:ge,clearcoatRoughnessMap:ye,diffuseRoughness:E,diffuseRoughnessMap:se,dispersion:I,retroreflection:X,iridescence:z,iridescenceMap:qe,iridescenceThicknessMap:Se,sheen:K,sheenColorMap:Re,sheenRoughnessMap:pt,specularMap:nt,specularColorMap:xe,specularIntensityMap:ke,transmission:te,transmissionMap:Ue,thicknessMap:Ze,gradientMap:it,opaque:d.transparent===!1&&d.blending===go&&d.alphaToCoverage===!1,alphaMap:Tt,alphaTest:vt,alphaHash:Ce,combine:d.combine,mapUv:$&&f(d.map.channel),aoMapUv:be&&f(d.aoMap.channel),lightMapUv:fe&&f(d.lightMap.channel),bumpMapUv:ve&&f(d.bumpMap.channel),normalMapUv:De&&f(d.normalMap.channel),displacementMapUv:Fe&&f(d.displacementMap.channel),emissiveMapUv:ae&&f(d.emissiveMap.channel),metalnessMapUv:pe&&f(d.metalnessMap.channel),roughnessMapUv:N&&f(d.roughnessMap.channel),anisotropyMapUv:F&&f(d.anisotropyMap.channel),clearcoatMapUv:re&&f(d.clearcoatMap.channel),clearcoatNormalMapUv:ge&&f(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&f(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(d.diffuseRoughnessMap.channel),iridescenceMapUv:qe&&f(d.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&f(d.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&f(d.sheenColorMap.channel),sheenRoughnessMapUv:pt&&f(d.sheenRoughnessMap.channel),specularMapUv:nt&&f(d.specularMap.channel),specularColorMapUv:xe&&f(d.specularColorMap.channel),specularIntensityMapUv:ke&&f(d.specularIntensityMap.channel),transmissionMapUv:Ue&&f(d.transmissionMap.channel),thicknessMapUv:Ze&&f(d.thicknessMap.channel),alphaMapUv:Tt&&f(d.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(De||Q),vertexNormals:!!M.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!M.attributes.uv&&($||Tt),fog:!!x,useFog:d.fog===!0,fogExp2:!!x&&x.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||M.attributes.normal===void 0&&De===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:_.isSkinnedMesh===!0,hasPositionAttribute:M.attributes.position!==void 0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:O,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:v.filter(me=>me.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&g.length>0,shadowMapType:i.shadowMap.type,toneMapping:B,decodeVideoTexture:$&&d.map.isVideoTexture===!0&&et.getTransfer(d.map.colorSpace)===Mt,decodeVideoTextureEmissive:ae&&d.emissiveMap.isVideoTexture===!0&&et.getTransfer(d.emissiveMap.colorSpace)===Mt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===ln,flipSided:d.side===$t,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Qe&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&d.extensions.multiDraw===!0||Te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le},getProgramCacheKey:function(d){let b=[];if(d.shaderID?b.push(d.shaderID):(b.push(d.customVertexShaderID),b.push(d.customFragmentShaderID)),d.defines!==void 0)for(let g in d.defines)b.push(g),b.push(d.defines[g]);return d.isRawShaderMaterial===!1&&((function(g,m){g.push(m.precision),g.push(m.outputColorSpace),g.push(m.envMapMode),g.push(m.envMapPMREM),g.push(m.envMapMaxLod),g.push(m.envMapSize),g.push(m.mapUv),g.push(m.alphaMapUv),g.push(m.lightMapUv),g.push(m.aoMapUv),g.push(m.bumpMapUv),g.push(m.normalMapUv),g.push(m.displacementMapUv),g.push(m.emissiveMapUv),g.push(m.metalnessMapUv),g.push(m.roughnessMapUv),g.push(m.anisotropyMapUv),g.push(m.clearcoatMapUv),g.push(m.clearcoatNormalMapUv),g.push(m.clearcoatRoughnessMapUv),g.push(m.diffuseRoughnessMapUv),g.push(m.iridescenceMapUv),g.push(m.iridescenceThicknessMapUv),g.push(m.sheenColorMapUv),g.push(m.sheenRoughnessMapUv),g.push(m.specularMapUv),g.push(m.specularColorMapUv),g.push(m.specularIntensityMapUv),g.push(m.transmissionMapUv),g.push(m.thicknessMapUv),g.push(m.combine),g.push(m.fogExp2),g.push(m.sizeAttenuation),g.push(m.morphTargetsCount),g.push(m.numSunLights),g.push(m.numDirLights),g.push(m.numPointLights),g.push(m.numSpotLights),g.push(m.numSpotLightMaps),g.push(m.numHemiLights),g.push(m.numRectAreaLights),g.push(m.numSunLightShadows),g.push(m.numDirLightShadows),g.push(m.numPointLightShadows),g.push(m.numSpotLightShadows),g.push(m.numSpotLightShadowsWithMaps),g.push(m.numLightProbes),g.push(m.numLightProbeGrids),g.push(m.shadowMapType),g.push(m.toneMapping),g.push(m.numClippingPlanes),g.push(m.numClipIntersection),g.push(m.depthPacking)})(b,d),(function(g,m){s.disableAll(),m.instancing&&s.enable(0),m.instancingColor&&s.enable(1),m.instancingMorph&&s.enable(2),m.matcap&&s.enable(3),m.envMap&&s.enable(4),m.normalMapObjectSpace&&s.enable(5),m.normalMapTangentSpace&&s.enable(6),m.clearcoat&&s.enable(7),m.iridescence&&s.enable(8),m.alphaTest&&s.enable(9),m.vertexColors&&s.enable(10),m.vertexAlphas&&s.enable(11),m.vertexUv1s&&s.enable(12),m.vertexUv2s&&s.enable(13),m.vertexUv3s&&s.enable(14),m.vertexTangents&&s.enable(15),m.anisotropy&&s.enable(16),m.alphaHash&&s.enable(17),m.batching&&s.enable(18),m.dispersion&&s.enable(19),m.retroreflection&&s.enable(24),m.diffuseRoughness&&s.enable(25),m.batchingColor&&s.enable(20),m.gradientMap&&s.enable(21),m.packedNormalMap&&s.enable(22),m.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),m.fog&&s.enable(0),m.useFog&&s.enable(1),m.flatShading&&s.enable(2),m.logarithmicDepthBuffer&&s.enable(3),m.reversedDepthBuffer&&s.enable(4),m.skinning&&s.enable(5),m.morphTargets&&s.enable(6),m.morphNormals&&s.enable(7),m.morphColors&&s.enable(8),m.premultipliedAlpha&&s.enable(9),m.shadowMapEnabled&&s.enable(10),m.doubleSided&&s.enable(11),m.flipSided&&s.enable(12),m.useDepthPacking&&s.enable(13),m.dithering&&s.enable(14),m.transmission&&s.enable(15),m.sheen&&s.enable(16),m.opaque&&s.enable(17),m.pointsUvs&&s.enable(18),m.decodeVideoTexture&&s.enable(19),m.decodeVideoTextureEmissive&&s.enable(20),m.alphaToCoverage&&s.enable(21),m.numLightProbeGrids>0&&s.enable(22),m.hasPositionAttribute&&s.enable(23),g.push(s.mask)})(b,d),b.push(i.outputColorSpace)),b.push(d.customProgramCacheKey),b.join()},getUniforms:function(d){let b=p[d.type],g;if(b){let m=Ti[b];g=ug.clone(m.uniforms)}else g=d.uniforms;return g},acquireProgram:function(d,b){let g=h.get(b);return g!==void 0?++g.usedTimes:(g=new HM(i,b,d,r),c.push(g),h.set(b,g)),g},releaseProgram:function(d){if(--d.usedTimes===0){let b=c.indexOf(d);c[b]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){o.remove(d)},programs:c,dispose:function(){o.dispose()}}}function qM(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function XM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Pg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lg(){let i=[],e=0,t=[],n=[],r=[];function a(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function s(o,l,c,h,u,p){let f=i[e];return f===void 0?(f={id:o.id,object:o,geometry:l,material:c,materialVariant:a(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:p},i[e]=f):(f.id=o.id,f.object=o,f.geometry=l,f.material=c,f.materialVariant=a(o),f.groupOrder=h,f.renderOrder=o.renderOrder,f.z=u,f.group=p),e++,f}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(o,l,c,h,u,p,f){f.reversedDepth===!0&&(u=-u);let d=s(o,l,c,h,u,p);c.transmission>0?n.push(d):c.transparent===!0?r.push(d):t.push(d)},unshift:function(o,l,c,h,u,p){let f=s(o,l,c,h,u,p);c.transmission>0?n.unshift(f):c.transparent===!0?r.unshift(f):t.unshift(f)},finish:function(){for(let o=e,l=i.length;o<l;o++){let c=i[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){t.length>1&&t.sort(o||XM),n.length>1&&n.sort(l||Pg),r.length>1&&r.sort(l||Pg)}}}function KM(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new Lg,i.set(e,[r])):t>=n.length?(r=new Lg,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function YM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new w,color:new Ne};break;case"SpotLight":t={position:new w,direction:new w,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new w,halfWidth:new w,halfHeight:new w}}return i[e.id]=t,t}}}function JM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3}}return i[e.id]=t,t}}}var $M=0;function ZM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function QM(i){let e=new YM,t=JM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new w);let r=new w,a=new Be,s=new Be;return{setup:function(o){let l=0,c=0,h=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let u=0,p=0,f=0,d=0,b=0,g=0,m=0,_=0,v=0,x=0,M=0,y=0,S=0,C=0;o.sort(ZM);for(let A=0,H=o.length;A<H;A++){let D=o[A],U=D.color,G=D.intensity,W=D.distance,q=null;if(D.shadow&&D.shadow.map&&(q=D.shadow.map.texture.format===qr?D.shadow.map.texture:D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)l+=U.r*G,c+=U.g*G,h+=U.b*G;else if(D.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(D.sh.coefficients[O],G);C++}else if(D.isSunLight){let O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,oe=t.get(D);oe.shadowIntensity=j.intensity,oe.shadowBias=j.bias,oe.shadowNormalBias=j.normalBias,oe.shadowRadius=j.radius,oe.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=oe,n.sunShadowMap[p]=q;let ce=j.getViewportCount();for(let Te=0;Te<ce;Te++)n.sunShadowMatrix[f+Te]=j.getMatrix(Te),n.sunShadowCascade[f+Te]=j._cascadeData[Te];f+=ce,p++}n.sun[u]=O,u++}else if(D.isDirectionalLight){let O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,oe=t.get(D);oe.shadowIntensity=j.intensity,oe.shadowBias=j.bias,oe.shadowNormalBias=j.normalBias,oe.shadowRadius=j.radius,oe.shadowMapSize=j.mapSize,n.directionalShadow[d]=oe,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=D.shadow.matrix,v++}n.directional[d]=O,d++}else if(D.isSpotLight){let O=e.get(D);O.position.setFromMatrixPosition(D.matrixWorld),O.color.copy(U).multiplyScalar(G),O.distance=W,O.coneCos=Math.cos(D.angle),O.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),O.decay=D.decay,n.spot[g]=O;let j=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,j.updateMatrices(D),D.castShadow&&S++),n.spotLightMatrix[g]=j.matrix,D.castShadow){let oe=t.get(D);oe.shadowIntensity=j.intensity,oe.shadowBias=j.bias,oe.shadowNormalBias=j.normalBias,oe.shadowRadius=j.radius,oe.shadowMapSize=j.mapSize,n.spotShadow[g]=oe,n.spotShadowMap[g]=q,M++}g++}else if(D.isRectAreaLight){let O=e.get(D);O.color.copy(U).multiplyScalar(G),O.halfWidth.set(.5*D.width,0,0),O.halfHeight.set(0,.5*D.height,0),n.rectArea[m]=O,m++}else if(D.isPointLight){let O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),O.distance=D.distance,O.decay=D.decay,D.castShadow){let j=D.shadow,oe=t.get(D);oe.shadowIntensity=j.intensity,oe.shadowBias=j.bias,oe.shadowNormalBias=j.normalBias,oe.shadowRadius=j.radius,oe.shadowMapSize=j.mapSize,oe.shadowCameraNear=j.camera.near,oe.shadowCameraFar=j.camera.far,n.pointShadow[b]=oe,n.pointShadowMap[b]=q,n.pointShadowMatrix[b]=D.shadow.matrix,x++}n.point[b]=O,b++}else if(D.isHemisphereLight){let O=e.get(D);O.skyColor.copy(D.color).multiplyScalar(G),O.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[_]=O,_++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let L=n.hash;L.sunLength===u&&L.directionalLength===d&&L.pointLength===b&&L.spotLength===g&&L.rectAreaLength===m&&L.hemiLength===_&&L.numSunShadows===p&&L.numDirectionalShadows===v&&L.numPointShadows===x&&L.numSpotShadows===M&&L.numSpotMaps===y&&L.numLightProbes===C||(n.sun.length=u,n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=b,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=f,n.sunShadowCascade.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+y-S,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=C,L.sunLength=u,L.directionalLength=d,L.pointLength=b,L.spotLength=g,L.rectAreaLength=m,L.hemiLength=_,L.numSunShadows=p,L.numDirectionalShadows=v,L.numPointShadows=x,L.numSpotShadows=M,L.numSpotMaps=y,L.numLightProbes=C,n.version=$M++)},setupView:function(o,l){let c=0,h=0,u=0,p=0,f=0,d=0,b=l.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let _=o[g];if(_.isSunLight){let v=n.sun[c];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(b),c++}else if(_.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(b),h++}else if(_.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(b),v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(b),p++}else if(_.isRectAreaLight){let v=n.rectArea[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(b),s.identity(),a.copy(_.matrixWorld),a.premultiply(b),s.extractRotation(a),v.halfWidth.set(.5*_.width,0,0),v.halfHeight.set(0,.5*_.height,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),f++}else if(_.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(b),u++}else if(_.isHemisphereLight){let v=n.hemi[d];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(b),d++}}},state:n}}function Ig(i){let e=new QM(i),t=[],n=[],r=[],a={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(s){a.camera=s,t.length=0,n.length=0,r.length=0},state:a,setupLights:function(){e.setup(t),r.sort((s,o)=>s.priority-o.priority||s.id-o.id)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){s.isLightProbeGrid?r.push(s):t.push(s)},pushShadow:function(s){n.push(s)}}}function eS(i){let e=new WeakMap;return{get:function(t,n=0){let r=e.get(t),a;return r===void 0?(a=new Ig(i),e.set(t,[a])):n>=r.length?(a=new Ig(i),r.push(a)):a=r[n],a},dispose:function(){e=new WeakMap}}}var tS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nS=`uniform sampler2D shadow_pass;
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
}`,iS=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],rS=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],Dg=new Be,yo=new w,Cd=new w;function aS(i,e,t){let n=new ji,r=new ne,a=new ne,s=new gt,o=new ic,l=new rc,c={},h=t.maxTextureSize,u={[fr]:$t,[$t]:fr,[ln]:ln},p=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:tS,fragmentShader:nS}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let d=new ut;d.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ct(d,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mo;let m=this.type;function _(y,S){let C=e.update(b);p.defines.VSM_SAMPLES!==y.blurSamples&&(p.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new Pn(r.x,r.y,{format:qr,type:Mi}):y.mapPass.width===y.map.width&&y.mapPass.height===y.map.height||y.mapPass.setSize(y.map.width,y.map.height),p.uniforms.shadow_pass.value=y.map.depthTexture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(S,null,C,p,b,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(S,null,C,f,b,null)}function v(y,S,C,L){let A=null,H=C.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(H!==void 0)A=H;else if(A=C.isPointLight===!0?l:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let D=A.uuid,U=S.uuid,G=c[D];G===void 0&&(G={},c[D]=G);let W=G[U];W===void 0&&(W=A.clone(),G[U]=W,S.addEventListener("dispose",M)),A=W}return A.visible=S.visible,A.wireframe=S.wireframe,A.side=L===qa?S.shadowSide!==null?S.shadowSide:S.side:S.shadowSide!==null?S.shadowSide:u[S.side],A.alphaMap=S.alphaMap,A.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,A.map=S.map,A.clipShadows=S.clipShadows,A.clippingPlanes=S.clippingPlanes,A.clipIntersection=S.clipIntersection,A.displacementMap=S.displacementMap,A.displacementScale=S.displacementScale,A.displacementBias=S.displacementBias,A.wireframeLinewidth=S.wireframeLinewidth,A.linewidth=S.linewidth,C.isPointLight===!0&&A.isMeshDistanceMaterial===!0&&(i.properties.get(A).light=C),A}function x(y,S,C,L,A,H){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&H===qa)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,y.matrixWorld);let U=e.update(y),G=y.material;if(Array.isArray(G)){let W=U.groups;for(let q=0,O=W.length;q<O;q++){let j=W[q],oe=G[j.materialIndex];if(oe&&oe.visible){let ce=v(y,oe,L,H);y.onBeforeShadow(i,y,S,C,U,ce,j),i.renderBufferDirect(C,null,U,ce,y,j),y.onAfterShadow(i,y,S,C,U,ce,j)}}}else if(G.visible){let W=v(y,G,L,H);y.onBeforeShadow(i,y,S,C,U,W,null),i.renderBufferDirect(C,null,U,W,y,null),y.onAfterShadow(i,y,S,C,U,W,null)}}let D=y.children;for(let U=0,G=D.length;U<G;U++)x(D[U],S,C,L,A,H)}function M(y){y.target.removeEventListener("dispose",M);for(let S in c){let C=c[S],L=y.target.uuid;L in C&&(C[L].dispose(),delete C[L])}}this.render=function(y,S,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===vm&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mo);let L=i.getRenderTarget(),A=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Vr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=m!==this.type;U&&S.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(W=>W.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,W=y.length;G<W;G++){let q=y[G],O=q.shadow;if(O===void 0){Oe("WebGLShadowMap:",q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let j=O.getFrameExtents();r.multiply(j),a.copy(O.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/j.x),r.x=a.x*j.x,O.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/j.y),r.y=a.y*j.y,O.mapSize.y=a.y));let oe=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=oe,O.map===null||U===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===qa){if(q.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Pn(r.x,r.y,{format:qr,type:Mi,minFilter:cn,magFilter:cn,generateMipmaps:!1}),O.map.texture.name=q.name+".shadowMap",O.map.depthTexture=new Wi(r.x,r.y,Yi),O.map.depthTexture.name=q.name+".shadowMapDepth",O.map.depthTexture.format=Za,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ti,O.map.depthTexture.magFilter=ti}else q.isPointLight?(O.map=new So(r.x),O.map.depthTexture=new Ks(r.x,mr)):(O.map=new Pn(r.x,r.y),O.map.depthTexture=new Wi(r.x,r.y,mr)),O.map.depthTexture.name=q.name+".shadowMap",O.map.depthTexture.format=Za,this.type===mo?(O.map.depthTexture.compareFunction=oe?ud:hd,O.map.depthTexture.minFilter=cn,O.map.depthTexture.magFilter=cn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ti,O.map.depthTexture.magFilter=ti);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget===!0||O.map.width===r.x&&O.map.height===r.y||O.map.setSize(r.x,r.y);let ce=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();q.isPointLight!==!0&&O.updateMatrices(q,C);let Te=4294967294&O.camera.layers.mask?O.camera.layers:C.layers;for(let $=0;$<ce;$++){let he=O.getCamera($);if(q.isPointLight){let de=O.camera,ue=O.matrix,be=q.distance||de.far;be!==de.far&&(de.far=be,de.updateProjectionMatrix()),yo.setFromMatrixPosition(q.matrixWorld),de.position.copy(yo),Cd.copy(de.position),Cd.add(iS[$]),de.up.copy(rS[$]),de.lookAt(Cd),de.updateMatrixWorld(),ue.makeTranslation(-yo.x,-yo.y,-yo.z),Dg.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Dg,de.coordinateSystem,de.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,$),i.clear();else{$===0&&(i.setRenderTarget(O.map),i.clear());let de=O.getViewport($);s.set(a.x*de.x,a.y*de.y,a.x*de.z,a.y*de.w),D.viewport(s)}n=O.getFrustum($),x(S,C,he,q,Te,this.type)}O.isPointLightShadow!==!0&&this.type===qa&&_(O,C),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(L,A,H)}}function sS(i,e){let t=new function(){let N=!1,Q=new gt,T=null,E=new gt(0,0,0,0);return{setMask:function(I){T===I||N||(i.colorMask(I,I,I,I),T=I)},setLocked:function(I){N=I},setClear:function(I,X,z,K,te){te===!0&&(I*=K,X*=K,z*=K),Q.set(I,X,z,K),E.equals(Q)===!1&&(i.clearColor(I,X,z,K),E.copy(Q))},reset:function(){N=!1,T=null,E.set(-1,0,0,0)}}},n=new function(){let N=!1,Q=!1,T=null,E=null,I=null;return{setReversed:function(X){if(Q!==X){let z=e.get("EXT_clip_control");X?z.clipControlEXT(z.LOWER_LEFT_EXT,z.ZERO_TO_ONE_EXT):z.clipControlEXT(z.LOWER_LEFT_EXT,z.NEGATIVE_ONE_TO_ONE_EXT),Q=X;let K=I;I=null,this.setClear(K)}},getReversed:function(){return Q},setTest:function(X){X?ue(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(X){T===X||N||(i.depthMask(X),T=X)},setFunc:function(X){if(Q&&(X=ag[X]),E!==X){switch(X){case hu:i.depthFunc(i.NEVER);break;case uu:i.depthFunc(i.ALWAYS);break;case du:i.depthFunc(i.LESS);break;case fc:i.depthFunc(i.LEQUAL);break;case pu:i.depthFunc(i.EQUAL);break;case fu:i.depthFunc(i.GEQUAL);break;case mu:i.depthFunc(i.GREATER);break;case gu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}E=X}},setLocked:function(X){N=X},setClear:function(X){I!==X&&(I=X,Q&&(X=1-X),i.clearDepth(X))},reset:function(){N=!1,T=null,E=null,I=null,Q=!1}}},r=new function(){let N=!1,Q=null,T=null,E=null,I=null,X=null,z=null,K=null,te=null;return{setTest:function(F){N||(F?ue(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(F){Q===F||N||(i.stencilMask(F),Q=F)},setFunc:function(F,re,ge){T===F&&E===re&&I===ge||(i.stencilFunc(F,re,ge),T=F,E=re,I=ge)},setOp:function(F,re,ge){X===F&&z===re&&K===ge||(i.stencilOp(F,re,ge),X=F,z=re,K=ge)},setLocked:function(F){N=F},setClear:function(F){te!==F&&(i.clearStencil(F),te=F)},reset:function(){N=!1,Q=null,T=null,E=null,I=null,X=null,z=null,K=null,te=null}}},a={},s=new WeakMap,o={},l={},c={},h=new WeakMap,u=[],p=null,f=!1,d=null,b=null,g=null,m=null,_=null,v=null,x=null,M=new Ne(0,0,0),y=0,S=!1,C=null,L=null,A=null,H=null,D=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,W=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=W>=1):q.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=W>=2);let O=null,j={},oe=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),Te=new gt().fromArray(oe),$=new gt().fromArray(ce);function he(N,Q,T,E){let I=new Uint8Array(4),X=i.createTexture();i.bindTexture(N,X),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let z=0;z<T;z++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,E,0,i.RGBA,i.UNSIGNED_BYTE,I):i.texImage2D(Q+z,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,I);return X}let de={};function ue(N){o[N]!==!0&&(i.enable(N),o[N]=!0)}function be(N){o[N]!==!1&&(i.disable(N),o[N]=!1)}de[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),r.setClear(0),ue(i.DEPTH_TEST),n.setFunc(fc),Fe(!1),ae(ou),ue(i.CULL_FACE),De(Vr);let fe={[Xa]:i.FUNC_ADD,[ym]:i.FUNC_SUBTRACT,[Mm]:i.FUNC_REVERSE_SUBTRACT};fe[Sm]=i.MIN,fe[Tm]=i.MAX;let ve={[Em]:i.ZERO,[wm]:i.ONE,[Am]:i.SRC_COLOR,[Cm]:i.SRC_ALPHA,[Om]:i.SRC_ALPHA_SATURATE,[Dm]:i.DST_COLOR,[Lm]:i.DST_ALPHA,[Rm]:i.ONE_MINUS_SRC_COLOR,[Pm]:i.ONE_MINUS_SRC_ALPHA,[Nm]:i.ONE_MINUS_DST_COLOR,[Im]:i.ONE_MINUS_DST_ALPHA,[Fm]:i.CONSTANT_COLOR,[Um]:i.ONE_MINUS_CONSTANT_COLOR,[Bm]:i.CONSTANT_ALPHA,[zm]:i.ONE_MINUS_CONSTANT_ALPHA};function De(N,Q,T,E,I,X,z,K,te,F){if(N!==Vr){if(f===!1&&(ue(i.BLEND),f=!0),N===xm)I=I||Q,X=X||T,z=z||E,Q===b&&I===_||(i.blendEquationSeparate(fe[Q],fe[I]),b=Q,_=I),T===g&&E===m&&X===v&&z===x||(i.blendFuncSeparate(ve[T],ve[E],ve[X],ve[z]),g=T,m=E,v=X,x=z),K.equals(M)!==!1&&te===y||(i.blendColor(K.r,K.g,K.b,te),M.copy(K),y=te),d=N,S=!1;else if(N!==d||F!==S){if(b===Xa&&_===Xa||(i.blendEquation(i.FUNC_ADD),b=Xa,_=Xa),F)switch(N){case go:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bo:i.blendFunc(i.ONE,i.ONE);break;case lu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",N)}else switch(N){case go:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lu:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cu:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",N)}g=null,m=null,v=null,x=null,M.set(0,0,0),y=0,d=N,S=F}}else f===!0&&(be(i.BLEND),f=!1)}function Fe(N){C!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),C=N)}function ae(N){N!==bm?(ue(i.CULL_FACE),N!==L&&(N===ou?i.cullFace(i.BACK):N===_m?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),L=N}function pe(N,Q,T){N?(ue(i.POLYGON_OFFSET_FILL),H===Q&&D===T||(H=Q,D=T,n.getReversed()&&(Q=-Q,T=-T),i.polygonOffset(Q,T))):be(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:r},enable:ue,disable:be,bindFramebuffer:function(N,Q){return c[N]!==Q&&(i.bindFramebuffer(N,Q),c[N]=Q,N===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=Q),N===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=Q),!0)},drawBuffers:function(N,Q){let T=u,E=!1;if(N){T=h.get(Q),T===void 0&&(T=[],h.set(Q,T));let I=N.textures;if(T.length!==I.length||T[0]!==i.COLOR_ATTACHMENT0){for(let X=0,z=I.length;X<z;X++)T[X]=i.COLOR_ATTACHMENT0+X;T.length=I.length,E=!0}}else T[0]!==i.BACK&&(T[0]=i.BACK,E=!0);E&&i.drawBuffers(T)},useProgram:function(N){return p!==N&&(i.useProgram(N),p=N,!0)},setBlending:De,setMaterial:function(N,Q){N.side===ln?be(i.CULL_FACE):ue(i.CULL_FACE);let T=N.side===$t;Q&&(T=!T),Fe(T),N.blending===go&&N.transparent===!1?De(Vr):De(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),n.setFunc(N.depthFunc),n.setTest(N.depthTest),n.setMask(N.depthWrite),t.setMask(N.colorWrite);let E=N.stencilWrite;r.setTest(E),E&&(r.setMask(N.stencilWriteMask),r.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),r.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),pe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:Fe,setCullFace:ae,setLineWidth:function(N){N!==A&&(G&&i.lineWidth(N),A=N)},setPolygonOffset:pe,setScissorTest:function(N){N?ue(i.SCISSOR_TEST):be(i.SCISSOR_TEST)},activeTexture:function(N){N===void 0&&(N=i.TEXTURE0+U-1),O!==N&&(i.activeTexture(N),O=N)},bindTexture:function(N,Q,T){T===void 0&&(T=O===null?i.TEXTURE0+U-1:O);let E=j[T];E===void 0&&(E={type:void 0,texture:void 0},j[T]=E),E.type===N&&E.texture===Q||(O!==T&&(i.activeTexture(T),O=T),i.bindTexture(N,Q||de[N]),E.type=N,E.texture=Q)},unbindTexture:function(){let N=j[O];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}},pixelStorei:function(N,Q){l[N]!==Q&&(i.pixelStorei(N,Q),l[N]=Q)},getParameter:function(N){return l[N]!==void 0?l[N]:i.getParameter(N)},updateUBOMapping:function(N,Q){let T=s.get(Q);T===void 0&&(T=new WeakMap,s.set(Q,T));let E=T.get(N);E===void 0&&(E=i.getUniformBlockIndex(Q,N.name),i.uniformBlockBinding(Q,E,E),T.set(N,E))},uniformBlockBinding:function(N,Q,T){let E=s.get(Q).get(N);a[E]!==T&&(i.bindBufferBase(i.UNIFORM_BUFFER,E,T),a[E]=T)},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(N){Ve("WebGLState:",N)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(N){Ve("WebGLState:",N)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}},scissor:function(N){Te.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Te.copy(N))},viewport:function(N){$.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),$.copy(N))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),o={},l={},O=null,j={},c={},a={},h=new WeakMap,u=[],p=null,f=!1,d=null,b=null,g=null,m=null,_=null,v=null,x=null,M=new Ne(0,0,0),y=0,S=!1,C=null,L=null,A=null,H=null,D=null,Te.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),r.reset()}}}function oS(i,e,t,n,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,u=new Set,p,f=new WeakMap,d=new Set,b=new FinalizationRegistry(T=>d.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,E){return g?new OffscreenCanvas(T,E):Ea("canvas")}function _(T,E,I){let X=1,z=Q(T);if((z.width>I||z.height>I)&&(X=I/Math.max(z.width,z.height)),X<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let K=Math.floor(X*z.width),te=Math.floor(X*z.height);p===void 0&&(p=m(K,te));let F=E?m(K,te):p;return F.width=K,F.height=te,F.getContext("2d").drawImage(T,0,0,K,te),Oe("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+K+"x"+te+")."),F}return"data"in T&&Oe("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),T}return T}function v(T){return T.generateMipmaps}function x(T){i.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(T,E,I,X,z,K=!1){if(T!==null){if(i[T]!==void 0)return i[T];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let te;X&&(te=e.get("EXT_texture_norm16"),te||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=E;if(E===i.RED&&(I===i.FLOAT&&(F=i.R32F),I===i.HALF_FLOAT&&(F=i.R16F),I===i.UNSIGNED_BYTE&&(F=i.R8),I===i.UNSIGNED_SHORT&&te&&(F=te.R16_EXT),I===i.SHORT&&te&&(F=te.R16_SNORM_EXT)),E===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(F=i.R8UI),I===i.UNSIGNED_SHORT&&(F=i.R16UI),I===i.UNSIGNED_INT&&(F=i.R32UI),I===i.BYTE&&(F=i.R8I),I===i.SHORT&&(F=i.R16I),I===i.INT&&(F=i.R32I)),E===i.RG&&(I===i.FLOAT&&(F=i.RG32F),I===i.HALF_FLOAT&&(F=i.RG16F),I===i.UNSIGNED_BYTE&&(F=i.RG8),I===i.UNSIGNED_SHORT&&te&&(F=te.RG16_EXT),I===i.SHORT&&te&&(F=te.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(F=i.RG8UI),I===i.UNSIGNED_SHORT&&(F=i.RG16UI),I===i.UNSIGNED_INT&&(F=i.RG32UI),I===i.BYTE&&(F=i.RG8I),I===i.SHORT&&(F=i.RG16I),I===i.INT&&(F=i.RG32I)),E===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(F=i.RGB8UI),I===i.UNSIGNED_SHORT&&(F=i.RGB16UI),I===i.UNSIGNED_INT&&(F=i.RGB32UI),I===i.BYTE&&(F=i.RGB8I),I===i.SHORT&&(F=i.RGB16I),I===i.INT&&(F=i.RGB32I)),E===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),I===i.UNSIGNED_INT&&(F=i.RGBA32UI),I===i.BYTE&&(F=i.RGBA8I),I===i.SHORT&&(F=i.RGBA16I),I===i.INT&&(F=i.RGBA32I)),E===i.RGB&&(I===i.UNSIGNED_SHORT&&te&&(F=te.RGB16_EXT),I===i.SHORT&&te&&(F=te.RGB16_SNORM_EXT),I===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),I===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),E===i.RGBA){let re=K?cd:et.getTransfer(z);I===i.FLOAT&&(F=i.RGBA32F),I===i.HALF_FLOAT&&(F=i.RGBA16F),I===i.UNSIGNED_BYTE&&(F=re===Mt?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT&&te&&(F=te.RGBA16_EXT),I===i.SHORT&&te&&(F=te.RGBA16_SNORM_EXT),I===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return F!==i.R16F&&F!==i.R32F&&F!==i.RG16F&&F!==i.RG32F&&F!==i.RGBA16F&&F!==i.RGBA32F||e.get("EXT_color_buffer_float"),F}function S(T,E){let I;return T?E===null||E===mr||E===Wr?I=i.DEPTH24_STENCIL8:E===Yi?I=i.DEPTH32F_STENCIL8:E===vo&&(I=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===mr||E===Wr?I=i.DEPTH_COMPONENT24:E===Yi?I=i.DEPTH_COMPONENT32F:E===vo&&(I=i.DEPTH_COMPONENT16),I}function C(T,E){return v(T)===!0||T.isFramebufferTexture&&T.minFilter!==ti&&T.minFilter!==cn?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function L(T){let E=new WeakRef(T);n.get(T).__ref=E,d.add(E),b.register(T,E,E)}function A(T){let E=n.get(T).__ref;E!==void 0&&(d.delete(E),b.unregister(E))}function H(T){U(T.target)}function D(T){G(T.target)}function U(T){T.removeEventListener("dispose",H),A(T),(function(E){let I=n.get(E);if(I.__webglInit===void 0)return;let X=E.source,z=f.get(X);if(z){let K=z[I.__cacheKey];K.usedTimes--,K.usedTimes===0&&W(E),Object.keys(z).length===0&&f.delete(X)}n.remove(E)})(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function G(T){T.removeEventListener("dispose",D),A(T),(function(E){let I=n.get(E);I.__depthDisposeCallback&&I.__depthDisposeCallback();let X=E.depthTexture;if(X&&X.renderTarget===E&&U(X),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(I.__webglFramebuffer[K]))for(let te=0;te<I.__webglFramebuffer[K].length;te++)i.deleteFramebuffer(I.__webglFramebuffer[K][te]);else i.deleteFramebuffer(I.__webglFramebuffer[K]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[K])}else{if(Array.isArray(I.__webglFramebuffer))for(let K=0;K<I.__webglFramebuffer.length;K++)i.deleteFramebuffer(I.__webglFramebuffer[K]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let K=0;K<I.__webglColorRenderbuffer.length;K++)I.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[K]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let z=E.textures;for(let K=0,te=z.length;K<te;K++){let F=n.get(z[K]);F.__webglTexture&&(i.deleteTexture(F.__webglTexture),s.memory.textures--),n.remove(z[K])}n.remove(E)})(T)}function W(T){let E=n.get(T);i.deleteTexture(E.__webglTexture);let I=T.source;delete f.get(I)[E.__cacheKey],s.memory.textures--}let q=0;function O(T,E){let I=n.get(T);if(T.isVideoTexture&&(function(X){let z=s.render.frame;h.get(X)!==z&&(h.set(X,z),X.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&I.__version!==T.version){let X=T.image;if(X===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else{if(X.complete!==!1)return void ue(I,T,E);Oe("WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(I.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+E)}function j(T,E){let I=n.get(T);T.version>0&&I.__version!==T.version?(function(X,z,K){if(z.image.length!==6)return;let te=he(X,z),F=z.source;t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+K);let re=n.get(F);if(F.version!==re.__version||te===!0){t.activeTexture(i.TEXTURE0+K);let ge=et.getPrimaries(et.workingColorSpace),ye=z.colorSpace===Xr?null:et.getPrimaries(z.colorSpace),se=z.colorSpace===Xr||ge===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,z.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,z.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let qe=z.isCompressedTexture||z.image[0].isCompressedTexture,Se=z.image[0]&&z.image[0].isDataTexture,Re=[];for(let Ce=0;Ce<6;Ce++)Re[Ce]=qe||Se?Se?z.image[Ce].image:z.image[Ce]:_(z.image[Ce],!0,r.maxCubemapSize),Re[Ce]=N(z,Re[Ce]);let pt=Re[0],nt=a.convert(z.format,z.colorSpace),xe=a.convert(z.type),ke=y(z.internalFormat,nt,xe,z.normalized,z.colorSpace),Ue=z.isVideoTexture!==!0,Ze=re.__version===void 0||te===!0,it=F.dataReady,Tt,vt=C(z,pt);if($(i.TEXTURE_CUBE_MAP,z),z.isDepthTexture){if(ke=S(z.format===gr,z.type),Ze)if(Ue)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ke,pt.width,pt.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ke,pt.width,pt.height,0,nt,xe,null)}else if(qe){Ue&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,vt,ke,pt.width,pt.height);for(let Ce=0;Ce<6;Ce++){Tt=Re[Ce].mipmaps;for(let Qe=0;Qe<Tt.length;Qe++){let B=Tt[Qe];z.format!==Ji?nt!==null?Ue?it&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Qe,0,0,B.width,B.height,nt,B.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Qe,ke,B.width,B.height,0,B.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?it&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Qe,0,0,B.width,B.height,nt,xe,B.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Qe,ke,B.width,B.height,0,nt,xe,B.data)}}}else{if(Tt=z.mipmaps,Ue&&Ze){Tt.length>0&&vt++;let Ce=Q(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,vt,ke,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(Se){Ue?it&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,Re[Ce].width,Re[Ce].height,nt,xe,Re[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ke,Re[Ce].width,Re[Ce].height,0,nt,xe,Re[Ce].data);for(let Qe=0;Qe<Tt.length;Qe++){let B=Tt[Qe].image[Ce].image;Ue?it&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Qe+1,0,0,B.width,B.height,nt,xe,B.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Qe+1,ke,B.width,B.height,0,nt,xe,B.data)}}else{Ue?it&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,nt,xe,Re[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ke,nt,xe,Re[Ce]);for(let Qe=0;Qe<Tt.length;Qe++){let B=Tt[Qe];Ue?it&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Qe+1,0,0,nt,xe,B.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Qe+1,ke,nt,xe,B.image[Ce])}}}v(z)&&z.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),re.__version=F.version,z.onUpdate&&z.onUpdate(z)}X.__version=z.version})(I,T,E):t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+E)}let oe={[Ya]:i.REPEAT,[Ja]:i.CLAMP_TO_EDGE,[bc]:i.MIRRORED_REPEAT},ce={[ti]:i.NEAREST,[_c]:i.NEAREST_MIPMAP_NEAREST,[jr]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[$a]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},Te={[$m]:i.NEVER,[dd]:i.ALWAYS,[Zm]:i.LESS,[hd]:i.LEQUAL,[Qm]:i.EQUAL,[ud]:i.GEQUAL,[eg]:i.GREATER,[tg]:i.NOTEQUAL};function $(T,E){if(E.type!==Yi||e.has("OES_texture_float_linear")!==!1||E.magFilter!==cn&&E.magFilter!==$a&&E.magFilter!==jr&&E.magFilter!==ni&&E.minFilter!==cn&&E.minFilter!==$a&&E.minFilter!==jr&&E.minFilter!==ni||Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,oe[E.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,oe[E.wrapT]),T!==i.TEXTURE_3D&&T!==i.TEXTURE_2D_ARRAY||i.texParameteri(T,i.TEXTURE_WRAP_R,oe[E.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ce[E.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ce[E.minFilter]),E.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Te[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ti||E.minFilter!==jr&&E.minFilter!==ni||E.type===Yi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let I=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function he(T,E){let I=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",H),L(E));let X=E.source,z=f.get(X);z===void 0&&(z={},f.set(X,z));let K=(function(te){let F=[];return F.push(te.wrapS),F.push(te.wrapT),F.push(te.wrapR||0),F.push(te.magFilter),F.push(te.minFilter),F.push(te.anisotropy),F.push(te.internalFormat),F.push(te.format),F.push(te.type),F.push(te.generateMipmaps),F.push(te.mipmapsAutoUpdate),F.push(te.premultiplyAlpha),F.push(te.flipY),F.push(te.unpackAlignment),F.push(te.colorSpace),F.join()})(E);if(K!==T.__cacheKey){z[K]===void 0&&(z[K]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,I=!0),z[K].usedTimes++;let te=z[T.__cacheKey];te!==void 0&&(z[T.__cacheKey].usedTimes--,te.usedTimes===0&&W(E)),T.__cacheKey=K,T.__webglTexture=z[K].texture}return I}function de(T,E,I){return Math.floor(Math.floor(T/I)/E)}function ue(T,E,I){let X=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(X=i.TEXTURE_3D);let z=he(T,E),K=E.source;t.bindTexture(X,T.__webglTexture,i.TEXTURE0+I);let te=n.get(K);if(K.version!==te.__version||z===!0){if(t.activeTexture(i.TEXTURE0+I),!(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)){let xe=et.getPrimaries(et.workingColorSpace),ke=E.colorSpace===Xr?null:et.getPrimaries(E.colorSpace),Ue=E.colorSpace===Xr||xe===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let F=_(E.image,!1,r.maxTextureSize);F=N(E,F);let re=a.convert(E.format,E.colorSpace),ge=a.convert(E.type),ye,se=y(E.internalFormat,re,ge,E.normalized,E.colorSpace,E.isVideoTexture);$(X,E);let qe=E.mipmaps,Se=E.isVideoTexture!==!0,Re=te.__version===void 0||z===!0,pt=K.dataReady,nt=C(E,F);if(E.isDepthTexture)se=S(E.format===gr,E.type),Re&&(Se?t.texStorage2D(i.TEXTURE_2D,1,se,F.width,F.height):t.texImage2D(i.TEXTURE_2D,0,se,F.width,F.height,0,re,ge,null));else if(E.isDataTexture)if(qe.length>0){Se&&Re&&t.texStorage2D(i.TEXTURE_2D,nt,se,qe[0].width,qe[0].height);for(let xe=0,ke=qe.length;xe<ke;xe++)ye=qe[xe],Se?pt&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ye.width,ye.height,re,ge,ye.data):t.texImage2D(i.TEXTURE_2D,xe,se,ye.width,ye.height,0,re,ge,ye.data);E.generateMipmaps=!1}else Se?(Re&&t.texStorage2D(i.TEXTURE_2D,nt,se,F.width,F.height),pt&&(function(xe,ke,Ue,Ze){let it=xe.updateRanges;if(it.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,ke.width,ke.height,Ue,Ze,ke.data);else{it.sort((B,Y)=>B.start-Y.start);let Tt=0;for(let B=1;B<it.length;B++){let Y=it[Tt],le=it[B],me=Y.start+Y.count,Ae=de(le.start,ke.width,4),ze=de(Y.start,ke.width,4);le.start<=me+1&&Ae===ze&&de(le.start+le.count-1,ke.width,4)===Ae?Y.count=Math.max(Y.count,le.start+le.count-Y.start):(++Tt,it[Tt]=le)}it.length=Tt+1;let vt=t.getParameter(i.UNPACK_ROW_LENGTH),Ce=t.getParameter(i.UNPACK_SKIP_PIXELS),Qe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,ke.width);for(let B=0,Y=it.length;B<Y;B++){let le=it[B],me=Math.floor(le.start/4),Ae=Math.ceil(le.count/4),ze=me%ke.width,k=Math.floor(me/ke.width),ct=Ae;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ze),t.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,ze,k,ct,1,Ue,Ze,ke.data)}xe.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,vt),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Qe)}})(E,F,re,ge)):t.texImage2D(i.TEXTURE_2D,0,se,F.width,F.height,0,re,ge,F.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Se&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,se,qe[0].width,qe[0].height,F.depth);for(let xe=0,ke=qe.length;xe<ke;xe++)if(ye=qe[xe],E.format!==Ji)if(re!==null)if(Se){if(pt)if(E.layerUpdates.size>0){let Ue=Md(ye.width,ye.height,E.format,E.type);for(let Ze of E.layerUpdates){let it=ye.data.subarray(Ze*Ue/ye.data.BYTES_PER_ELEMENT,(Ze+1)*Ue/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Ze,ye.width,ye.height,1,re,it)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ye.width,ye.height,F.depth,re,ye.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,se,ye.width,ye.height,F.depth,0,ye.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?pt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ye.width,ye.height,F.depth,re,ge,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,se,ye.width,ye.height,F.depth,0,re,ge,ye.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Se&&Re&&t.texStorage2D(i.TEXTURE_2D,nt,se,qe[0].width,qe[0].height);for(let xe=0,ke=qe.length;xe<ke;xe++)ye=qe[xe],E.format!==Ji?re!==null?Se?pt&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,ye.width,ye.height,re,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,se,ye.width,ye.height,0,ye.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?pt&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ye.width,ye.height,re,ge,ye.data):t.texImage2D(i.TEXTURE_2D,xe,se,ye.width,ye.height,0,re,ge,ye.data)}else if(E.isDataArrayTexture)if(Se){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,se,F.width,F.height,F.depth),pt)if(E.layerUpdates.size>0){let xe=Md(F.width,F.height,E.format,E.type);for(let ke of E.layerUpdates){let Ue=F.data.subarray(ke*xe/F.data.BYTES_PER_ELEMENT,(ke+1)*xe/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ke,F.width,F.height,1,re,ge,Ue)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,re,ge,F.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,se,F.width,F.height,F.depth,0,re,ge,F.data);else if(E.isData3DTexture)Se?(Re&&t.texStorage3D(i.TEXTURE_3D,nt,se,F.width,F.height,F.depth),pt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,re,ge,F.data)):t.texImage3D(i.TEXTURE_3D,0,se,F.width,F.height,F.depth,0,re,ge,F.data);else if(E.isFramebufferTexture){if(Re)if(Se)t.texStorage2D(i.TEXTURE_2D,nt,se,F.width,F.height);else{let xe=F.width,ke=F.height;for(let Ue=0;Ue<nt;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,se,xe,ke,0,re,ge,null),xe>>=1,ke>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let xe=i.canvas;if(xe.hasAttribute("layoutsubtree")||xe.setAttribute("layoutsubtree","true"),F.parentNode!==xe)return xe.appendChild(F),u.add(E),xe.onpaint=ke=>{let Ue=ke.changedElements;for(let Ze of u)Ue.includes(Ze.image)&&(Ze.needsUpdate=!0)},void xe.requestPaint();if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,F);else{let Ue=i.RGBA,Ze=i.RGBA,it=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ue,Ze,it,F)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(qe.length>0){if(Se&&Re){let xe=Q(qe[0]);t.texStorage2D(i.TEXTURE_2D,nt,se,xe.width,xe.height)}for(let xe=0,ke=qe.length;xe<ke;xe++)ye=qe[xe],Se?pt&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,re,ge,ye):t.texImage2D(i.TEXTURE_2D,xe,se,re,ge,ye);E.generateMipmaps=!1}else if(Se){if(Re){let xe=Q(F);t.texStorage2D(i.TEXTURE_2D,nt,se,xe.width,xe.height)}pt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,ge,F)}else t.texImage2D(i.TEXTURE_2D,0,se,re,ge,F);v(E)&&E.mipmapsAutoUpdate===!0&&x(X),te.__version=K.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function be(T,E,I,X,z,K){let te=a.convert(I.format,I.colorSpace),F=a.convert(I.type),re=y(I.internalFormat,te,F,I.normalized,I.colorSpace),ge=n.get(E),ye=n.get(I);if(ye.__renderTarget=E,!ge.__hasExternalTextures){let se=Math.max(1,E.width>>K),qe=Math.max(1,E.height>>K);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?t.texImage3D(z,K,re,se,qe,E.depth,0,te,F,null):t.texImage2D(z,K,re,se,qe,0,te,F,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),pe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,z,ye.__webglTexture,0,ae(E)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,z,ye.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(T,E,I){if(i.bindRenderbuffer(i.RENDERBUFFER,T),E.depthBuffer){let X=E.depthTexture,z=X&&X.isDepthTexture?X.type:null,K=S(E.stencilBuffer,z),te=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(E),K,E.width,E.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(E),K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,T)}else{let X=E.textures;for(let z=0;z<X.length;z++){let K=X[z],te=a.convert(K.format,K.colorSpace),F=a.convert(K.type),re=y(K.internalFormat,te,F,K.normalized,K.colorSpace);pe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(E),re,E.width,E.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(E),re,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,re,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(T,E,I){let X=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!E.depthTexture||!E.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=n.get(E.depthTexture);z.__renderTarget=E;let K=X?E.depthTexture.image[0]:E.depthTexture.image;z.__webglTexture&&K.width===E.width&&K.height===E.height||(K.width=E.width,K.height=E.height,E.depthTexture.needsUpdate=!0),X?j(E.depthTexture,0):O(E.depthTexture,0);let te=z.__webglTexture,F=ae(E),re=X?i.TEXTURE_CUBE_MAP_POSITIVE_X+I:i.TEXTURE_2D,ge=E.depthTexture.format===gr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Za)pe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,re,te,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,ge,re,te,0);else{if(E.depthTexture.format!==gr)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");pe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,re,te,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,ge,re,te,0)}}function De(T){let E=n.get(T),I=T.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==T.depthTexture){let X=T.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),X){let z=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,X.removeEventListener("dispose",z)};X.addEventListener("dispose",z),E.__depthDisposeCallback=z}E.__boundDepthTexture=X}if(T.depthTexture&&!E.__autoAllocateDepthBuffer)if(I)for(let X=0;X<6;X++)ve(E.__webglFramebuffer[X],T,X);else T.texture.mipmaps.length>0?ve(E.__webglFramebuffer[0],T,0):ve(E.__webglFramebuffer,T,0);else if(I){E.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[X]),E.__webglDepthbuffer[X]===void 0)E.__webglDepthbuffer[X]=i.createRenderbuffer(),fe(E.__webglDepthbuffer[X],T,!1);else{let z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,K)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),fe(E.__webglDepthbuffer,T,!1);else{let X=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,z)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let Fe=[];function ae(T){return Math.min(r.maxSamples,T.samples)}function pe(T){let E=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function N(T,E){let I=T.colorSpace,X=T.format,z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||I!==yn&&I!==Xr&&(et.getTransfer(I)===Mt?X===Ji&&z===ii||Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",I)),E}function Q(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=function(){let T=q;return T>=r.maxTextures&&Oe("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,T},this.resetTextureUnits=function(){q=0},this.getTextureUnits=function(){return q},this.setTextureUnits=function(T){q=T},this.setTexture2D=O,this.setTexture2DArray=function(T,E){let I=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&I.__version!==T.version?ue(I,T,E):(T.isExternalTexture&&(I.__webglTexture=T.sourceTexture?T.sourceTexture:null),t.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+E))},this.setTexture3D=function(T,E){let I=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&I.__version!==T.version?ue(I,T,E):t.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+E)},this.setTextureCube=j,this.rebindTextures=function(T,E,I){let X=n.get(T);E!==void 0&&be(X.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&De(T)},this.setupRenderTarget=function(T){let E=T.texture,I=n.get(T),X=n.get(E);T.addEventListener("dispose",D),L(T);let z=T.textures,K=T.isWebGLCubeRenderTarget===!0,te=z.length>1;if(te||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=E.version,s.memory.textures++),K){I.__webglFramebuffer=[];for(let F=0;F<6;F++)if(E.mipmaps.length>0){I.__webglFramebuffer[F]=[];for(let re=0;re<E.mipmaps.length;re++)I.__webglFramebuffer[F][re]=i.createFramebuffer()}else I.__webglFramebuffer[F]=i.createFramebuffer()}else{if(E.mipmaps.length>0){I.__webglFramebuffer=[];for(let F=0;F<E.mipmaps.length;F++)I.__webglFramebuffer[F]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(te)for(let F=0,re=z.length;F<re;F++){let ge=n.get(z[F]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),s.memory.textures++)}if(T.samples>0&&pe(T)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let F=0;F<z.length;F++){let re=z[F];I.__webglColorRenderbuffer[F]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[F]);let ge=a.convert(re.format,re.colorSpace),ye=a.convert(re.type),se=y(re.internalFormat,ge,ye,re.normalized,re.colorSpace,T.isXRRenderTarget===!0),qe=ae(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,se,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,I.__webglColorRenderbuffer[F])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(I.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),$(i.TEXTURE_CUBE_MAP,E);for(let F=0;F<6;F++)if(E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)be(I.__webglFramebuffer[F][re],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,re);else be(I.__webglFramebuffer[F],T,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);v(E)?x(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(te){for(let F=0,re=z.length;F<re;F++){let ge=z[F],ye=n.get(ge),se=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(se=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,ye.__webglTexture),$(se,ge),be(I.__webglFramebuffer,T,ge,i.COLOR_ATTACHMENT0+F,se,0),v(ge)&&x(se)}t.unbindTexture()}else{let F=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(F=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,X.__webglTexture),$(F,E),E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)be(I.__webglFramebuffer[re],T,E,i.COLOR_ATTACHMENT0,F,re);else be(I.__webglFramebuffer,T,E,i.COLOR_ATTACHMENT0,F,0);v(E)?x(F):E.mipmaps.length>0&&i.texParameteri(F,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&De(T)},this.updateRenderTargetMipmap=function(T){let E=T.textures;for(let I=0,X=E.length;I<X;I++){let z=E[I];if(v(z)&&z.mipmapsAutoUpdate===!0){let K=M(T),te=n.get(z).__webglTexture;t.bindTexture(K,te),x(K),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(pe(T)===!1){let E=T.textures,I=T.width,X=T.height,z=i.COLOR_BUFFER_BIT,K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=n.get(T),F=E.length>1;if(F)for(let re=0;re<E.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,te.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let re=0;re<E.length;re++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),F){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,te.__webglColorRenderbuffer[re]);let ge=n.get(E[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,I,X,0,0,I,X,z,i.NEAREST),l===!0&&(Fe.length=0,Fe.push(i.COLOR_ATTACHMENT0+re),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Fe.push(K),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),F)for(let re=0;re<E.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,te.__webglColorRenderbuffer[re]);let ge=n.get(E[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let E=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=be,this.useMultisampledRTT=pe,this.dispose=function(){for(let T of d){let E=T.deref();E!==void 0&&(E.isRenderTarget===!0?G(E):U(E))}d.clear(),u.clear()}}function lS(i,e){return{convert:function(t,n=Xr){let r,a=et.getTransfer(n);if(t===ii)return i.UNSIGNED_BYTE;if(t===Eu)return i.UNSIGNED_SHORT_4_4_4_4;if(t===wu)return i.UNSIGNED_SHORT_5_5_5_1;if(t===Wm)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===qm)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===Vm)return i.BYTE;if(t===jm)return i.SHORT;if(t===vo)return i.UNSIGNED_SHORT;if(t===Tu)return i.INT;if(t===mr)return i.UNSIGNED_INT;if(t===Yi)return i.FLOAT;if(t===Mi)return i.HALF_FLOAT;if(t===Xm)return i.ALPHA;if(t===Km)return i.RGB;if(t===Ji)return i.RGBA;if(t===Za)return i.DEPTH_COMPONENT;if(t===gr)return i.DEPTH_STENCIL;if(t===Ym)return i.RED;if(t===Au)return i.RED_INTEGER;if(t===qr)return i.RG;if(t===Ru)return i.RG_INTEGER;if(t===Cu)return i.RGBA_INTEGER;if(t===vc||t===xc||t===yc||t===Mc)if(a===Mt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===vc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===vc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===xc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===yc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Mc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Pu||t===Lu||t===Iu||t===Du){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Pu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Lu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Iu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Du)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Nu||t===Ou||t===Fu||t===Uu||t===Bu||t===Sc||t===zu){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Nu||t===Ou)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Fu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(t===Uu)return r.COMPRESSED_R11_EAC;if(t===Bu)return r.COMPRESSED_SIGNED_R11_EAC;if(t===Sc)return r.COMPRESSED_RG11_EAC;if(t===zu)return r.COMPRESSED_SIGNED_RG11_EAC}if(t===ku||t===Gu||t===Hu||t===Vu||t===ju||t===Wu||t===qu||t===Xu||t===Ku||t===Yu||t===Ju||t===$u||t===Zu||t===Qu){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===ku)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Gu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Hu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Vu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===ju)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Wu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===qu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Xu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Ku)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Yu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Ju)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===$u)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Zu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Qu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===ed||t===td||t===nd){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===ed)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===td)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===nd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===id||t===rd||t===Tc||t===ad){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===id)return r.COMPRESSED_RED_RGTC1_EXT;if(t===rd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Tc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===ad)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Wr?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var cS=`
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

}`,Fd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ys(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tn({vertexShader:cS,fragmentShader:hS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new hr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ud=class extends ei{constructor(e,t){super();let n=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,d=null,b=typeof XRWebGLBinding<"u",g=new Fd,m={},_=t.getContextAttributes(),v=null,x=null,M=[],y=[],S=new ne,C=null,L=null,A=new Ot;A.viewport=new gt;let H=new Ot;H.viewport=new gt;let D=[A,H],U=new dc,G=null,W=null;function q($){let he=y.indexOf($.inputSource);if(he===-1)return;let de=M[he];de!==void 0&&(de.update($.inputSource,$.frame,c||s),de.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",j);for(let $=0;$<M.length;$++){let he=y[$];he!==null&&(y[$]=null,M[$].disconnect(he))}G=null,W=null,g.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(v),f=null,p=null,u=null,r=null,x=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),L!==null){let $=L.camera;$.fov=L.fov,$.zoom=L.zoom,$.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}function j($){for(let he=0;he<$.removed.length;he++){let de=$.removed[he],ue=y.indexOf(de);ue>=0&&(y[ue]=null,M[ue].disconnect(de))}for(let he=0;he<$.added.length;he++){let de=$.added[he],ue=y.indexOf(de);if(ue===-1){for(let fe=0;fe<M.length;fe++){if(fe>=y.length){y.push(de),ue=fe;break}if(y[fe]===null){y[fe]=de,ue=fe;break}}if(ue===-1)break}let be=M[ue];be&&be.connect(de)}}function oe($,he){he===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(he.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let he=M[$];return he===void 0&&(he=new Ca,M[$]=he),he.getTargetRaySpace()},this.getControllerGrip=function($){let he=M[$];return he===void 0&&(he=new Ca,M[$]=he),he.getGripSpace()},this.getHand=function($){let he=M[$];return he===void 0&&(he=new Ca,M[$]=he),he.getHandSpace()},this.setFramebufferScaleFactor=function($){a=$,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",O),r.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,de=null,ue=null;_.depth&&(ue=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=_.stencil?gr:Za,de=_.stencil?Wr:mr);let be={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:a};u=this.getBinding(),p=u.createProjectionLayer(be),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new Pn(p.textureWidth,p.textureHeight,{format:Ji,type:ii,depthTexture:new Wi(p.textureWidth,p.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let he={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,he),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Pn(f.framebufferWidth,f.framebufferHeight,{format:Ji,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),Te.setContext(r),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function($){if(r===null)return;let he=$.near,de=$.far;g.texture!==null&&(g.depthNear>0&&(he=g.depthNear),g.depthFar>0&&(de=g.depthFar)),U.near=H.near=A.near=he,U.far=H.far=A.far=de,G===U.near&&W===U.far||(r.updateRenderState({depthNear:U.near,depthFar:U.far}),G=U.near,W=U.far),U.layers.mask=6|$.layers.mask,A.layers.mask=-5&U.layers.mask,H.layers.mask=-3&U.layers.mask;let ue=$.parent,be=U.cameras;oe(U,ue);for(let fe=0;fe<be.length;fe++)oe(be[fe],ue);U.projectionMatrix.copy(A.projectionMatrix),U.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&$.isPerspectiveCamera&&(L={camera:$,fov:$.fov,zoom:$.zoom}),(function(fe,ve,De){De===null?fe.matrix.copy(ve.matrixWorld):(fe.matrix.copy(De.matrixWorld),fe.matrix.invert(),fe.matrix.multiply(ve.matrixWorld)),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.updateMatrixWorld(!0),fe.projectionMatrix.copy(ve.projectionMatrix),fe.projectionMatrixInverse.copy(ve.projectionMatrixInverse),fe.isPerspectiveCamera&&(fe.fov=2*Fr*Math.atan(1/fe.projectionMatrix.elements[5]),fe.zoom=1)})($,U,ue)},this.getCamera=function(){return U},this.getFoveation=function(){if(p!==null||f!==null)return l},this.setFoveation=function($){l=$,p!==null&&(p.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function($){return m[$]};let ce=null,Te=new Ng;Te.setAnimationLoop(function($,he){if(h=he.getViewerPose(c||s),d=he,h!==null){let de=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ue=!1;de.length!==U.cameras.length&&(U.cameras.length=0,ue=!0);for(let fe=0;fe<de.length;fe++){let ve=de[fe],De=null;if(f!==null)De=f.getViewport(ve);else{let ae=u.getViewSubImage(p,ve);De=ae.viewport,fe===0&&(e.setRenderTargetTextures(x,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(x))}let Fe=D[fe];Fe===void 0&&(Fe=new Ot,Fe.layers.enable(fe),Fe.viewport=new gt,D[fe]=Fe),Fe.matrix.fromArray(ve.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(ve.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(De.x,De.y,De.width,De.height),fe===0&&(U.matrix.copy(Fe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ue===!0&&U.cameras.push(Fe)}let be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let fe=u.getDepthInformation(de[0]);fe&&fe.isValid&&fe.texture&&g.init(fe,r.renderState)}if(be&&be.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let fe=0;fe<de.length;fe++){let ve=de[fe].camera;if(ve){let De=m[ve];De||(De=new Ys,m[ve]=De);let Fe=u.getCameraImage(ve);De.sourceTexture=Fe}}}}for(let de=0;de<M.length;de++){let ue=y[de],be=M[de];ue!==null&&be!==void 0&&be.update(ue,he,c||s)}ce&&ce($,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),d=null}),this.setAnimationLoop=function($){ce=$},this.dispose=function(){}}},uS=new Be,Hg=new je;function dS(i,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function n(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===$t&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===$t&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a),o=s.envMap,l=s.envMapRotation;o&&(r.envMap.value=o,r.envMapRotation.value.setFromMatrix4(uS.makeRotationFromEuler(l)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&r.envMapRotation.value.premultiply(Hg),r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap&&(r.lightMap.value=a.lightMap,r.lightMapIntensity.value=a.lightMapIntensity,t(a.lightMap,r.lightMapTransform)),a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,xd(i)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isNodeMaterial?a.uniformsNeedUpdate=!1:a.isMeshBasicMaterial?n(r,a):a.isMeshLambertMaterial?(n(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshToonMaterial?(n(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(n(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a),a.envMap&&(r.envMapIntensity.value=a.envMapIntensity)):a.isMeshStandardMaterial?(n(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.diffuseRoughness>0&&(c.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===$t&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.retroreflectivity>0&&(c.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(n(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?n(r,a):a.isMeshDistanceMaterial?(n(r,a),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?n(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,u,p){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*p,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function pS(i,e,t,n){let r={},a={};function s(u,p,f,d){if((function(b,g,m,_){let v=b.value,x=g+"_"+m;if(Array.isArray(v)){_[x]===void 0&&(_[x]=[]);let M=_[x],y=!1;for(let S=0;S<v.length;S++)l(v[S],M,S)===!0&&(y=!0);return y}return l(v,_,x)})(u,p,f,d)===!0){let b=u.__offset,g=u.value;if(Array.isArray(g)){let m=0;for(let _=0;_<g.length;_++){let v=g[_],x=c(v,!0);o(v,u.__data,m),m+=x.storage/Float32Array.BYTES_PER_ELEMENT}}else o(g,u.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,u.__data)}}function o(u,p,f){typeof u=="number"||typeof u=="boolean"?p[f]=u:u.isMatrix3?(p[f]=u.elements[0],p[f+1]=u.elements[1],p[f+2]=u.elements[2],p[f+3]=0,p[f+4]=u.elements[3],p[f+5]=u.elements[4],p[f+6]=u.elements[5],p[f+7]=0,p[f+8]=u.elements[6],p[f+9]=u.elements[7],p[f+10]=u.elements[8],p[f+11]=0):ArrayBuffer.isView(u)?p.set(u.subarray(0,p.length-f),f):u.toArray(p,f)}function l(u,p,f){if(p[f]===void 0)return typeof u=="number"||typeof u=="boolean"?p[f]=u:ArrayBuffer.isView(u)?p[f]=u.slice():p[f]=u.clone(),!0;{let d=p[f];if(typeof u=="number"||typeof u=="boolean"){if(d!==u)return p[f]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(d.equals(u)===!1)return d.copy(u),!0}}return!1}function c(u,p){let f={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(f.boundary=4,f.storage=4):u.isVector2?(f.boundary=8,f.storage=8):u.isVector3||u.isColor?(f.boundary=16,f.storage=12):u.isVector4?(f.boundary=16,f.storage=16):u.isMatrix3?(f.boundary=16,f.storage=48):u.isMatrix4?(f.boundary=16,f.storage=64):u.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(f.boundary=16,f.storage=u.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",u),p===!0&&(f.boundary=16,f.storage=16*Math.ceil(f.storage/16)),f}function h(u){let p=u.target;p.removeEventListener("dispose",h),i.deleteBuffer(r[p.id]),delete r[p.id],delete a[p.id]}return{bind:function(u,p){let f=p.program;n.uniformBlockBinding(u,f,r[u.id])},update:function(u,p){let f=r[u.id];f===void 0&&((function(g){let m=g.uniforms,_=0,v=16;for(let M=0,y=m.length;M<y;M++){let S=Array.isArray(m[M])?m[M]:[m[M]];for(let C=0,L=S.length;C<L;C++){let A=S[C],H=Array.isArray(A.value)?A.value:[A.value],D=Array.isArray(m[M])||Array.isArray(A.value),U=_;for(let W=0,q=H.length;W<q;W++){let O=c(H[W],D),j=_%v,oe=j%O.boundary,ce=j+oe;_+=oe,ce!==0&&v-ce<O.storage&&(_+=v-ce),W===0&&(U=_),_+=O.storage}let G=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new G((_-U)/Float32Array.BYTES_PER_ELEMENT),A.__offset=U}}let x=_%v;x>0&&(_+=v-x),g.__size=_,g.__cache={}})(u),f=(function(g){let m=i.createBuffer(),_=g.__size,v=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,_,v),i.bindBuffer(i.UNIFORM_BUFFER,null),m})(u),r[u.id]=f,u.addEventListener("dispose",h));let d=p.program;n.updateUBOMapping(u,d);let b=e.render.frame;a[u.id]!==b&&((function(g){let m=r[g.id],_=g.uniforms,v=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let x=0,M=_.length;x<M;x++){let y=_[x];if(Array.isArray(y))for(let S=0,C=y.length;S<C;S++)s(y[S],x,S,v);else s(y,x,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),a[u.id]=b)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);r={},a={}}}}Hg.set(-1,0,0,0,1,0,0,0,1);var fS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function mS(){return Si===null&&(Si=new Da(fS,16,16,qr,Mi),Si.name="DFG_LUT",Si.minFilter=cn,Si.magFilter=cn,Si.wrapS=Ja,Si.wrapT=Ja,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var Pc=class{constructor(e={}){let{canvas:t=ng(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:f=ii}=e,d;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=s;let b=f,g=new Set([Cu,Ru,Au]),m=new Set([ii,mr,vo,Wr,Eu,wu]),_=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},M=null,y=null,S=[],C=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,H=!1,D=null,U=null,G=null,W=null;this._outputColorSpace=xn;let q=0,O=0,j=null,oe=-1,ce=null,Te=new gt,$=new gt,he=null,de=new Ne(0),ue=0,be=t.width,fe=t.height,ve=1,De=null,Fe=null,ae=new gt(0,0,be,fe),pe=new gt(0,0,be,fe),N=!1,Q=new ji,T=new js,E=!1,I=!1,X=new Be,z=new w,K=new gt,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},F=!1;function re(){return j===null?ve:1}let ge,ye,se,qe,Se,Re,pt,nt,xe,ke,Ue,Ze,it,Tt,vt,Ce,Qe,B,Y,le,me,Ae,ze,k=n;function ct(R,V){return t.getContext(R,V)}try{let R={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Kt,!1),t.addEventListener("webglcontextrestored",rn,!1),t.addEventListener("webglcontextcreationerror",la,!1),k===null){let V="webgl2";if(k=ct(V,R),k===null)throw ct(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xt()}catch(R){throw t.removeEventListener("webglcontextlost",Kt,!1),t.removeEventListener("webglcontextrestored",rn,!1),t.removeEventListener("webglcontextcreationerror",la,!1),Ve("WebGLRenderer: "+R.message),R}function xt(){ge=new A1(k),ge.init(),me=new lS(k,ge),ye=new v1(k,ge,e,me),se=new sS(k,ge),ye.reversedDepthBuffer&&p&&se.buffers.depth.setReversed(!0),U=k.createFramebuffer(),G=k.createFramebuffer(),W=k.createFramebuffer(),qe=new P1(k),Se=new qM,Re=new oS(k,ge,se,Se,ye,me,qe),pt=new w1(A),nt=new Ov(k),Ae=new b1(k,nt),xe=new R1(k,nt,qe,Ae),ke=new I1(k,xe,nt,Ae,qe),B=new L1(k,ye,Re),vt=new x1(Se),Ue=new WM(A,pt,ge,ye,Ae,vt),Ze=new dS(A,Se),it=new KM,Tt=new eS(ge),Qe=new g1(A,pt,se,ke,d,l),Ce=new aS(A,ke,ye),ze=new pS(k,qe,ye,se),Y=new _1(k,ge,qe),le=new C1(k,ge,qe),qe.programs=Ue.programs,A.capabilities=ye,A.extensions=ge,A.properties=Se,A.renderLists=it,A.shadowMap=Ce,A.state=se,A.info=qe}b!==ii&&(L=new N1(b,t.width,t.height,o,r,a));let Je=new Ud(A,k);function Kt(R){R.preventDefault(),Fs("WebGLRenderer: Context Lost."),H=!0}function rn(){Fs("WebGLRenderer: Context Restored."),H=!1;let R=qe.autoReset,V=Ce.enabled,J=Ce.autoUpdate,ie=Ce.needsUpdate,ee=Ce.type;xt(),qe.autoReset=R,Ce.enabled=V,Ce.autoUpdate=J,Ce.needsUpdate=ie,Ce.type=ee}function la(R){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ci(R){let V=R.target;V.removeEventListener("dispose",Ci),(function(J){(function(ie){let ee=Se.get(ie).programs;ee!==void 0&&(ee.forEach(function(_e){Ue.releaseProgram(_e)}),ie.isShaderMaterial&&Ue.releaseShaderCache(ie))})(J),Se.remove(J)})(V)}function On(R,V,J,ie){D!==null&&R.isNodeMaterial&&D.setObject(ie,R),E===!0&&vt.setState(R,J,!1),R.transparent===!0&&R.side===ln&&R.forceSinglePass===!1?(R.side=$t,R.needsUpdate=!0,Cr(R,V,ie),R.side=fr,R.needsUpdate=!0,Cr(R,V,ie),R.side=ln):Cr(R,V,ie)}this.xr=Je,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=ge.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ge.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(R){R!==void 0&&(ve=R,this.setSize(be,fe,!1))},this.getSize=function(R){return R.set(be,fe)},this.setSize=function(R,V,J=!0){Je.isPresenting?Oe("WebGLRenderer: Can't change size while VR device is presenting."):(be=R,fe=V,t.width=Math.floor(R*ve),t.height=Math.floor(V*ve),J===!0&&(t.style.width=R+"px",t.style.height=V+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,R,V))},this.getDrawingBufferSize=function(R){return R.set(be*ve,fe*ve).floor()},this.setDrawingBufferSize=function(R,V,J){be=R,fe=V,ve=J,t.width=Math.floor(R*J),t.height=Math.floor(V*J),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(b!==ii){if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(R||[])}else Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(R){return R.copy(Te)},this.getViewport=function(R){return R.copy(ae)},this.setViewport=function(R,V,J,ie){R.isVector4?ae.set(R.x,R.y,R.z,R.w):ae.set(R,V,J,ie),se.viewport(Te.copy(ae).multiplyScalar(re()).round())},this.getScissor=function(R){return R.copy(pe)},this.setScissor=function(R,V,J,ie){R.isVector4?pe.set(R.x,R.y,R.z,R.w):pe.set(R,V,J,ie),se.scissor($.copy(pe).multiplyScalar(re()).round())},this.getScissorTest=function(){return N},this.setScissorTest=function(R){se.setScissorTest(N=R)},this.setOpaqueSort=function(R){De=R},this.setTransparentSort=function(R){Fe=R},this.getClearColor=function(R){return R.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,J=!0){let ie=0;if(R){let ee=!1;if(j!==null){let _e=j.texture.format;ee=g.has(_e)}if(ee){let _e=j.texture.type,Ee=m.has(_e),we=Qe.getClearColor(),Le=Qe.getClearAlpha(),Ge=we.r,st=we.g,ht=we.b;Ee?(_[0]=Ge,_[1]=st,_[2]=ht,_[3]=Le,k.clearBufferuiv(k.COLOR,0,_)):(v[0]=Ge,v[1]=st,v[2]=ht,v[3]=Le,k.clearBufferiv(k.COLOR,0,v))}else ie|=k.COLOR_BUFFER_BIT}V&&(ie|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(ie|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&k.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Kt,!1),t.removeEventListener("webglcontextrestored",rn,!1),t.removeEventListener("webglcontextcreationerror",la,!1),Qe.dispose(),it.dispose(),Tt.dispose(),Re.dispose(),Se.dispose(),pt.dispose(),ke.dispose(),xe.dispose(),Ae.dispose(),ze.dispose(),Ue.dispose(),Je.dispose(),Je.removeEventListener("sessionstart",ms),Je.removeEventListener("sessionend",hi),an.stop()},this.renderBufferDirect=function(R,V,J,ie,ee,_e){V===null&&(V=te);let Ee=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,we=(function(at,At,Zt,We,Xe){At.isScene!==!0&&(At=te),Re.resetTextureUnits();let Xn=At.fog,mh=We.isMeshStandardMaterial||We.isMeshLambertMaterial||We.isMeshPhongMaterial?At.environment:null,_s=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:et.workingColorSpace,vs=We.isMeshStandardMaterial||We.isMeshLambertMaterial&&!We.envMap||We.isMeshPhongMaterial&&!We.envMap,di=pt.get(We.envMap||mh,vs),ca=We.vertexColors===!0&&!!Zt.attributes.color&&Zt.attributes.color.itemSize===4,Pi=!!Zt.attributes.tangent&&(!!We.normalMap||We.anisotropy>0),gh=!!Zt.morphAttributes.position,ha=!!Zt.morphAttributes.normal,e_=!!Zt.morphAttributes.color,bh=yi;We.toneMapped&&(j!==null&&j.isXRRenderTarget!==!0||(bh=A.toneMapping));let _f=Zt.morphAttributes.position||Zt.morphAttributes.normal||Zt.morphAttributes.color,t_=_f!==void 0?_f.length:0,Ye=Se.get(We),Li=y.state.lights;if(E===!0&&(I===!0||at!==ce)){let Et=at===ce&&We.id===oe;vt.setState(We,at,Et)}let Kn=!1,_h=!1;We.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Li.state.version||Xe.isBatchedMesh&&Ye.batching===!1?Kn=!0:Xe.isBatchedMesh||Ye.batching!==!0?Xe.isBatchedMesh&&Ye.batchingColor===!0&&Xe._colorsTexture===null||Xe.isBatchedMesh&&Ye.batchingColor===!1&&Xe._colorsTexture!==null||Xe.isInstancedMesh&&Ye.instancing===!1?Kn=!0:Xe.isInstancedMesh||Ye.instancing!==!0?Xe.isSkinnedMesh&&Ye.skinning===!1?Kn=!0:Xe.isSkinnedMesh||Ye.skinning!==!0?Xe.isInstancedMesh&&Ye.instancingColor===!0&&Xe.instanceColor===null||Xe.isInstancedMesh&&Ye.instancingColor===!1&&Xe.instanceColor!==null||Xe.isInstancedMesh&&Ye.instancingMorph===!0&&Xe.morphTexture===null||Xe.isInstancedMesh&&Ye.instancingMorph===!1&&Xe.morphTexture!==null||Ye.envMap!==di||We.fog===!0&&Ye.fog!==Xn?Kn=!0:Ye.numClippingPlanes===void 0||Ye.numClippingPlanes===vt.numPlanes&&Ye.numIntersection===vt.numIntersection?Ye.vertexAlphas!==ca||Ye.vertexTangents!==Pi||Ye.morphTargets!==gh||Ye.morphNormals!==ha||Ye.morphColors!==e_||Ye.morphTargetsCount!==t_||Ye.numLightProbeGrids!==bs(y.state.lightProbeGridArray)?Kn=!0:Ye.outputColorSpace===_s&&Ye.toneMapping===bh||(_h=!0):Kn=!0:Kn=!0:Kn=!0:Kn=!0:(Kn=!0,Ye.__version=We.version);let tr=Ye.currentProgram;Kn!==!0&&_h!==!0||(tr=_h===!0?(function(Et,Bn,Yn,ys,xf){let Pr=Se.get(Et),yf=Pr.currentProgram.id+","+ys+","+xf,Ms=Pr.programVariants.get(yf);return Ms===void 0?(Ms=Cr(Et,Bn,Yn),Pr.programVariants.set(yf,Ms)):(Pr.currentProgram=Ms,Pr.uniformsList=null,Pr.outputColorSpace=ys,Pr.toneMapping=xf),Ms})(We,At,Xe,_s,bh):Cr(We,At,Xe),D&&We.isNodeMaterial&&D.onUpdateProgram(We,tr,Ye));let vf=!1,xs=!1,vh=!1,Rt=tr.getUniforms(),Fn=Ye.uniforms;if(se.useProgram(tr.program)&&(vf=!0,xs=!0,vh=!0),We.id!==oe&&(oe=We.id,xs=!0),vf||ce!==at){se.buffers.depth.getReversed()&&at.reversedDepth!==!0&&(at._reversedDepth=!0,at.updateProjectionMatrix()),Rt.setValue(k,"projectionMatrix",at.projectionMatrix),Rt.setValue(k,"viewMatrix",at.matrixWorldInverse);let Et=Rt.map.cameraPosition;Et!==void 0&&Et.setValue(k,z.setFromMatrixPosition(at.matrixWorld)),ye.logarithmicDepthBuffer&&Rt.setValue(k,"logDepthBufFC",2/(Math.log(at.far+1)/Math.LN2)),(We.isMeshPhongMaterial||We.isMeshToonMaterial||We.isMeshLambertMaterial||We.isMeshBasicMaterial||We.isMeshStandardMaterial||We.isShaderMaterial)&&Rt.setValue(k,"isOrthographic",at.isOrthographicCamera===!0),ce!==at&&(ce=at,xs=!0,vh=!0)}if(Ye.needsLights&&(Li.state.sunShadowMap.length>0&&Rt.setValue(k,"sunShadowMap",Li.state.sunShadowMap,Re),Li.state.directionalShadowMap.length>0&&Rt.setValue(k,"directionalShadowMap",Li.state.directionalShadowMap,Re),Li.state.spotShadowMap.length>0&&Rt.setValue(k,"spotShadowMap",Li.state.spotShadowMap,Re),Li.state.pointShadowMap.length>0&&Rt.setValue(k,"pointShadowMap",Li.state.pointShadowMap,Re)),Xe.isSkinnedMesh){Rt.setOptional(k,Xe,"bindMatrix"),Rt.setOptional(k,Xe,"bindMatrixInverse");let Et=Xe.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),Rt.setValue(k,"boneTexture",Et.boneTexture,Re))}Xe.isBatchedMesh&&(Rt.setOptional(k,Xe,"batchingTexture"),Rt.setValue(k,"batchingTexture",Xe._matricesTexture,Re),Rt.setOptional(k,Xe,"batchingIdTexture"),Rt.setValue(k,"batchingIdTexture",Xe._indirectTexture,Re),Rt.setOptional(k,Xe,"batchingColorTexture"),Xe._colorsTexture!==null&&Rt.setValue(k,"batchingColorTexture",Xe._colorsTexture,Re));let xh=Zt.morphAttributes;if(xh.position===void 0&&xh.normal===void 0&&xh.color===void 0||B.update(Xe,Zt,tr),(xs||Ye.receiveShadow!==Xe.receiveShadow)&&(Ye.receiveShadow=Xe.receiveShadow,Rt.setValue(k,"receiveShadow",Xe.receiveShadow)),(We.isMeshStandardMaterial||We.isMeshLambertMaterial||We.isMeshPhongMaterial)&&We.envMap===null&&At.environment!==null&&(Fn.envMapIntensity.value=At.environmentIntensity),Fn.dfgLUT!==void 0&&(Fn.dfgLUT.value=mS()),xs){if(Rt.setValue(k,"toneMappingExposure",A.toneMappingExposure),Ye.needsLights&&(wn=vh,(Un=Fn).ambientLightColor.needsUpdate=wn,Un.lightProbe.needsUpdate=wn,Un.sunLights.needsUpdate=wn,Un.sunLightShadows.needsUpdate=wn,Un.directionalLights.needsUpdate=wn,Un.directionalLightShadows.needsUpdate=wn,Un.pointLights.needsUpdate=wn,Un.pointLightShadows.needsUpdate=wn,Un.spotLights.needsUpdate=wn,Un.spotLightShadows.needsUpdate=wn,Un.rectAreaLights.needsUpdate=wn,Un.hemisphereLights.needsUpdate=wn),Xn&&We.fog===!0&&Ze.refreshFogUniforms(Fn,Xn),Ze.refreshMaterialUniforms(Fn,We,ve,fe,y.state.transmissionRenderTarget[at.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Et=x,Bn=0;for(let Yn of y.state.lightProbeGridArray)Yn.texture!==null&&(Et.textures[Bn]=Yn.texture,Et.min[Bn]=Yn.boundingBox.min,Et.max[Bn]=Yn.boundingBox.max,Et.resolution[Bn]=Yn.resolution,Bn++);for(let Yn in Et)Et[Yn].length=Bn;Fn.probesSH.value=Et.textures,Fn.probesMin.value=Et.min,Fn.probesMax.value=Et.max,Fn.probesResolution.value=Et.resolution}es.upload(k,Zo(Ye),Fn,Re)}var Un,wn;if(We.isShaderMaterial&&We.uniformsNeedUpdate===!0&&(es.upload(k,Zo(Ye),Fn,Re),We.uniformsNeedUpdate=!1),We.isSpriteMaterial&&Rt.setValue(k,"center",Xe.center),Rt.setValue(k,"modelViewMatrix",Xe.modelViewMatrix),Rt.setValue(k,"normalMatrix",Xe.normalMatrix),Rt.setValue(k,"modelMatrix",Xe.matrixWorld),We.uniformsGroups!==void 0){let Et=We.uniformsGroups;for(let Bn=0,Yn=Et.length;Bn<Yn;Bn++){let ys=Et[Bn];ze.update(ys,tr),ze.bind(ys,tr)}}return tr})(R,V,J,ie,ee);se.setMaterial(ie,Ee);let Le=J.index,Ge=1;if(ie.wireframe===!0){if(Le=xe.getWireframeAttribute(J),Le===void 0)return;Ge=2}let st=J.drawRange,ht=J.attributes.position,Ie=st.start*Ge,rt=(st.start+st.count)*Ge;_e!==null&&(Ie=Math.max(Ie,_e.start*Ge),rt=Math.min(rt,(_e.start+_e.count)*Ge)),Le!==null?(Ie=Math.max(Ie,0),rt=Math.min(rt,Le.count)):ht!=null&&(Ie=Math.max(Ie,0),rt=Math.min(rt,ht.count));let Yt=rt-Ie;if(Yt<0||Yt===1/0)return;let Pt;Ae.setup(ee,ie,we,J,Le);let Lt=Y;if(Le!==null&&(Pt=nt.get(Le),Lt=le,Lt.setIndex(Pt)),ee.isMesh)ie.wireframe===!0?(se.setLineWidth(ie.wireframeLinewidth*re()),Lt.setMode(k.LINES)):Lt.setMode(k.TRIANGLES);else if(ee.isLine){let at=ie.linewidth;at===void 0&&(at=1),se.setLineWidth(at*re()),ee.isLineSegments?Lt.setMode(k.LINES):ee.isLineLoop?Lt.setMode(k.LINE_LOOP):Lt.setMode(k.LINE_STRIP)}else ee.isPoints?Lt.setMode(k.POINTS):ee.isSprite&&Lt.setMode(k.TRIANGLES);if(ee.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))Lt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let at=ee._multiDrawStarts,At=ee._multiDrawCounts,Zt=ee._multiDrawCount,We=Le?nt.get(Le).bytesPerElement:1,Xe=Se.get(ie).currentProgram.getUniforms();for(let Xn=0;Xn<Zt;Xn++)Xe.setValue(k,"_gl_DrawID",Xn),Lt.render(at[Xn]/We,At[Xn])}else if(ee.isInstancedMesh)Lt.renderInstances(Ie,Yt,ee.count);else if(J.isInstancedBufferGeometry){let at=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,At=Math.min(J.instanceCount,at);Lt.renderInstances(Ie,Yt,At)}else Lt.render(Ie,Yt)},this.compile=function(R,V,J=null){J===null&&(J=R),D!==null&&D.renderStart(R,V,J),y=Tt.get(J),y.init(V),C.push(y),J.traverseVisible(function(ee){ee.isLight&&ee.layers.test(V.layers)&&(y.pushLight(ee),ee.castShadow&&y.pushShadow(ee))}),R!==J&&R.traverseVisible(function(ee){ee.isLight&&ee.layers.test(V.layers)&&(y.pushLight(ee),ee.castShadow&&y.pushShadow(ee))}),y.setupLights(),D!==null&&D.updateLights(y.state.lightsArray),I=this.localClippingEnabled,E=vt.init(this.clippingPlanes,I),E===!0&&vt.setGlobalState(this.clippingPlanes,V),D!==null&&Ce.render(y.state.shadowsArray,J,V);let ie=new Set;return R.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let _e=ee.material;if(_e)if(Array.isArray(_e))for(let Ee=0;Ee<_e.length;Ee++){let we=_e[Ee];On(we,J,V,ee),ie.add(we)}else On(_e,J,V,ee),ie.add(_e)}),y=C.pop(),D!==null&&D.renderEnd(),ie},this.compileAsync=function(R,V,J=null){let ie=this.compile(R,V,J);return new Promise(ee=>{function _e(){ie.forEach(function(Ee){let we=Se.get(Ee).currentProgram;(we===void 0||we.isReady())&&ie.delete(Ee)}),ie.size!==0?setTimeout(_e,10):ee(R)}ge.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let ci=null;function ms(){an.stop()}function hi(){an.start()}let an=new Ng;function ui(R,V,J,ie){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){let _e=V.isArrayCamera?T:Q;if(!R.frustumCulled||R.intersectsFrustum(_e)){ie&&K.setFromMatrixPosition(R.matrixWorld).applyMatrix4(X);let Ee=ke.update(R),we=R.material;we.visible&&M.push(R,Ee,we,J,K.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){let _e=V.isArrayCamera?T:Q;if(!R.frustumCulled||R.intersectsFrustum(_e)){let Ee=ke.update(R),we=R.material;if(ie&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),K.copy(R.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),K.copy(Ee.boundingSphere.center)),K.applyMatrix4(R.matrixWorld).applyMatrix4(X)),Array.isArray(we)){let Le=Ee.groups;for(let Ge=0,st=Le.length;Ge<st;Ge++){let ht=Le[Ge],Ie=we[ht.materialIndex];Ie&&Ie.visible&&M.push(R,Ee,Ie,J,K.z,ht,V)}}else we.visible&&M.push(R,Ee,we,J,K.z,null,V)}}}let ee=R.children;for(let _e=0,Ee=ee.length;_e<Ee;_e++)ui(ee[_e],V,J,ie)}function Wn(R,V,J,ie){let{opaque:ee,transmissive:_e,transparent:Ee}=R;y.setupLightsView(J),E===!0&&vt.setGlobalState(A.clippingPlanes,J),ie&&se.viewport(Te.copy(ie)),ee.length>0&&En(ee,V,J),_e.length>0&&En(_e,V,J),Ee.length>0&&En(Ee,V,J),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function qn(R,V,J,ie){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[ie.id]===void 0){let ht=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[ie.id]=new Pn(1,1,{generateMipmaps:!0,type:ht?Mi:ii,minFilter:ni,samples:Math.max(4,ye.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let ee=y.state.transmissionRenderTarget[ie.id],_e=ie.viewport||Te;ee.setSize(_e.z*A.transmissionResolutionScale,_e.w*A.transmissionResolutionScale);let Ee=A.getRenderTarget(),we=A.getActiveCubeFace(),Le=A.getActiveMipmapLevel();A.setRenderTarget(ee),A.getClearColor(de),ue=A.getClearAlpha(),ue<1&&A.setClearColor(16777215,.5),A.clear(),F&&Qe.render(J);let Ge=A.toneMapping;A.toneMapping=yi;let st=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),y.setupLightsView(ie),E===!0&&vt.setGlobalState(A.clippingPlanes,ie),En(R,J,ie),Re.updateMultisampleRenderTarget(ee),Re.updateRenderTargetMipmap(ee),ge.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let Ie=0,rt=V.length;Ie<rt;Ie++){let Yt=V[Ie],{object:Pt,geometry:Lt,material:at,group:At}=Yt;if(at.side===ln&&Pt.layers.test(ie.layers)){let Zt=at.side;at.side=$t,at.needsUpdate=!0,gs(Pt,J,ie,Lt,at,At),at.side=Zt,at.needsUpdate=!0,ht=!0}}ht===!0&&(Re.updateMultisampleRenderTarget(ee),Re.updateRenderTargetMipmap(ee))}A.setRenderTarget(Ee,we,Le),A.setClearColor(de,ue),st!==void 0&&(ie.viewport=st),A.toneMapping=Ge}function En(R,V,J){let ie=V.isScene===!0?V.overrideMaterial:null;for(let ee=0,_e=R.length;ee<_e;ee++){let Ee=R[ee],{object:we,geometry:Le,group:Ge}=Ee,st=Ee.material;st.allowOverride===!0&&ie!==null&&(st=ie),we.layers.test(J.layers)&&gs(we,V,J,Le,st,Ge)}}function gs(R,V,J,ie,ee,_e){D!==null&&ee.isNodeMaterial&&D.setObject(R,ee),R.onBeforeRender(A,V,J,ie,ee,_e),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ee.onBeforeRender(A,V,J,ie,R,_e),ee.transparent===!0&&ee.side===ln&&ee.forceSinglePass===!1?(ee.side=$t,ee.needsUpdate=!0,A.renderBufferDirect(J,V,ie,ee,R,_e),ee.side=fr,ee.needsUpdate=!0,A.renderBufferDirect(J,V,ie,ee,R,_e),ee.side=ln):A.renderBufferDirect(J,V,ie,ee,R,_e),R.onAfterRender(A,V,J,ie,ee,_e)}function bs(R){let V=0;for(let J of R)J.texture!==null&&V++;return V}function Cr(R,V,J){V.isScene!==!0&&(V=te);let ie=Se.get(R),ee=y.state.lights,_e=y.state.shadowsArray,Ee=ee.state.version,we=Ue.getParameters(R,ee.state,_e,V,J,y.state.lightProbeGridArray),Le=Ue.getProgramCacheKey(we),Ge=ie.programs;ie.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,ie.fog=V.fog;let st=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ie.envMap=pt.get(R.envMap||ie.environment,st),ie.envMapRotation=ie.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Ge===void 0&&(R.addEventListener("dispose",Ci),Ge=new Map,ie.programs=Ge,ie.programVariants=new Map);let ht=Ge.get(Le);if(ht!==void 0){if(ie.currentProgram===ht&&ie.lightsStateVersion===Ee)return Qo(R,we),ht}else we.uniforms=Ue.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,J,we),R.onBeforeCompile(we,A),ht=Ue.acquireProgram(we,Le),Ge.set(Le,ht),ie.uniforms=we.uniforms;let Ie=ie.uniforms;return(R.isShaderMaterial||R.isRawShaderMaterial)&&R.clipping!==!0||(Ie.clippingPlanes=vt.uniform),Qo(R,we),ie.needsLights=(function(rt){return rt.isMeshLambertMaterial||rt.isMeshToonMaterial||rt.isMeshPhongMaterial||rt.isMeshStandardMaterial||rt.isShadowMaterial||rt.isShaderMaterial&&rt.lights===!0})(R),ie.lightsStateVersion=Ee,ie.needsLights&&(Ie.ambientLightColor.value=ee.state.ambient,Ie.lightProbe.value=ee.state.probe,Ie.sunLights.value=ee.state.sun,Ie.sunLightShadows.value=ee.state.sunShadow,Ie.directionalLights.value=ee.state.directional,Ie.directionalLightShadows.value=ee.state.directionalShadow,Ie.spotLights.value=ee.state.spot,Ie.spotLightShadows.value=ee.state.spotShadow,Ie.rectAreaLights.value=ee.state.rectArea,Ie.ltc_1.value=ee.state.rectAreaLTC1,Ie.ltc_2.value=ee.state.rectAreaLTC2,Ie.pointLights.value=ee.state.point,Ie.pointLightShadows.value=ee.state.pointShadow,Ie.hemisphereLights.value=ee.state.hemi,Ie.sunShadowMatrix.value=ee.state.sunShadowMatrix,Ie.sunShadowCascade.value=ee.state.sunShadowCascade,Ie.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ie.spotLightMatrix.value=ee.state.spotLightMatrix,Ie.spotLightMap.value=ee.state.spotLightMap,Ie.pointShadowMatrix.value=ee.state.pointShadowMatrix),ie.numLightProbeGrids=bs(y.state.lightProbeGridArray),ie.currentProgram=ht,ie.uniformsList=null,ht}function Zo(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=es.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Qo(R,V){let J=Se.get(R);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function bf(R){let V=Se.get(R);return V.__readFormat===R.format&&V.__readType===R.type||(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=ye.textureFormatReadable(R.format),V.__typeReadable=ye.textureTypeReadable(R.type)),V}an.setAnimationLoop(function(R){ci&&ci(R)}),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(R){ci=R,Je.setAnimationLoop(R),R===null?an.stop():an.start()},Je.addEventListener("sessionstart",ms),Je.addEventListener("sessionend",hi),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0)return void Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(H===!0)return;D!==null&&D.renderStart(R,V);let J=Je.enabled===!0&&Je.isPresenting===!0,ie=L!==null&&(j===null||J)&&L.begin(A,j);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Je.enabled!==!0||Je.isPresenting!==!0||L!==null&&L.isCompositing()!==!1||(Je.cameraAutoUpdate===!0&&Je.updateCamera(V),V=Je.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,V,j),y=Tt.get(R,C.length),y.init(V),y.state.textureUnits=Re.getTextureUnits(),C.push(y),X.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?T.setFromArrayCamera(V):Q.setFromProjectionMatrix(X,fd,V.reversedDepth),I=this.localClippingEnabled,E=vt.init(this.clippingPlanes,I),M=it.get(R,S.length),M.init(),S.push(M),this.info.render.frame++,Je.enabled===!0&&Je.isPresenting===!0){let _e=A.xr.getDepthSensingMesh();_e!==null&&ui(_e,V,-1/0,A.sortObjects)}ui(R,V,0,A.sortObjects),M.finish(),D!==null&&D.updateLights(y.state.lightsArray),A.sortObjects===!0&&M.sort(De,Fe),F=Je.enabled===!1||Je.isPresenting===!1||Je.hasDepthSensing()===!1,F&&Qe.addToRenderList(M,R),this.info.autoReset===!0&&this.info.reset(),E===!0&&vt.beginShadows();let ee=y.state.shadowsArray;if(Ce.render(ee,R,V),E===!0&&vt.endShadows(),(ie&&L.hasRenderPass())===!1){let _e=M.opaque,Ee=M.transmissive;if(y.setupLights(),V.isArrayCamera){let we=V.cameras;if(Ee.length>0)for(let Le=0,Ge=we.length;Le<Ge;Le++)qn(_e,Ee,R,we[Le]);F&&Qe.render(R);for(let Le=0,Ge=we.length;Le<Ge;Le++){let st=we[Le];Wn(M,R,st,st.viewport)}}else Ee.length>0&&qn(_e,Ee,R,V),F&&Qe.render(R),Wn(M,R,V)}j!==null&&O===0&&(Re.updateMultisampleRenderTarget(j),Re.updateRenderTargetMipmap(j)),ie&&L.end(A),R.isScene===!0&&R.onAfterRender(A,R,V),Ae.resetDefaultState(),oe=-1,ce=null,C.pop(),C.length>0?(y=C[C.length-1],Re.setTextureUnits(y.state.textureUnits),E===!0&&vt.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,S.pop(),M=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(R,V,J){let ie=Se.get(R);ie.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Se.get(R.texture).__webglTexture=V,Se.get(R.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:J,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let J=Se.get(R);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,J=0){j=R,q=V,O=J;let ie=null,ee=!1,_e=!1;if(R){let Ee=Se.get(R);if(Ee.__useDefaultFramebuffer!==void 0)return se.bindFramebuffer(k.FRAMEBUFFER,Ee.__webglFramebuffer),Te.copy(R.viewport),$.copy(R.scissor),he=R.scissorTest,se.viewport(Te),se.scissor($),se.setScissorTest(he),void(oe=-1);if(Ee.__webglFramebuffer===void 0)Re.setupRenderTarget(R);else if(Ee.__hasExternalTextures)Re.rebindTextures(R,Se.get(R.texture).__webglTexture,Se.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ge=R.depthTexture;if(Ee.__boundDepthTexture!==Ge){if(Ge!==null&&Se.has(Ge)&&(R.width!==Ge.image.width||R.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(R)}}let we=R.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(_e=!0);let Le=Se.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(ie=Array.isArray(Le[V])?Le[V][J]:Le[V],ee=!0):ie=R.samples>0&&Re.useMultisampledRTT(R)===!1?Se.get(R).__webglMultisampledFramebuffer:Array.isArray(Le)?Le[J]:Le,Te.copy(R.viewport),$.copy(R.scissor),he=R.scissorTest}else Te.copy(ae).multiplyScalar(ve).floor(),$.copy(pe).multiplyScalar(ve).floor(),he=N;if(J!==0&&(ie=U),se.bindFramebuffer(k.FRAMEBUFFER,ie)&&se.drawBuffers(R,ie),se.viewport(Te),se.scissor($),se.setScissorTest(he),ee){let Ee=Se.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ee.__webglTexture,J)}else if(_e){let Ee=V;for(let we=0;we<R.textures.length;we++){let Le=Se.get(R.textures[we]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+we,Le.__webglTexture,J,Ee)}}else if(R!==null&&J!==0){let Ee=Se.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ee.__webglTexture,J)}oe=-1},this.readRenderTargetPixels=function(R,V,J,ie,ee,_e,Ee,we=0){if(!R||!R.isWebGLRenderTarget)return void Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Se.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ee!==void 0&&(Le=Le[Ee],Array.isArray(Le)&&(Le=Le[0])),Le){se.bindFramebuffer(k.FRAMEBUFFER,Le);try{let Ge=R.textures[we],st=Ge.format,ht=Ge.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+we);let Ie=bf(Ge);if(Ie.__formatReadable===!1)return void Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)return void Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");V>=0&&V<=R.width-ie&&J>=0&&J<=R.height-ee&&k.readPixels(V,J,ie,ee,me.convert(st),me.convert(ht),_e)}finally{let Ge=j!==null?Se.get(j).__webglFramebuffer:null;se.bindFramebuffer(k.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(R,V,J,ie,ee,_e,Ee,we=0){if(!R||!R.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Se.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ee!==void 0&&(Le=Le[Ee],Array.isArray(Le)&&(Le=Le[0])),Le){if(V>=0&&V<=R.width-ie&&J>=0&&J<=R.height-ee){se.bindFramebuffer(k.FRAMEBUFFER,Le);let Ge=R.textures[we],st=Ge.format,ht=Ge.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+we);let Ie=bf(Ge);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,rt),k.bufferData(k.PIXEL_PACK_BUFFER,_e.byteLength,k.STREAM_READ),k.readPixels(V,J,ie,ee,me.convert(st),me.convert(ht),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Yt=j!==null?Se.get(j).__webglFramebuffer:null;se.bindFramebuffer(k.FRAMEBUFFER,Yt);let Pt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await rg(k,Pt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,rt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,_e),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(rt),k.deleteSync(Pt),_e}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,V=null,J=0){let ie=Math.pow(2,-J),ee=Math.floor(R.image.width*ie),_e=Math.floor(R.image.height*ie),Ee=V!==null?V.x:0,we=V!==null?V.y:0;Re.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,Ee,we,ee,_e),se.unbindTexture()},this.copyTextureToTexture=function(R,V,J=null,ie=null,ee=0,_e=0){let Ee,we,Le,Ge,st,ht,Ie,rt,Yt,Pt=R.isCompressedTexture?R.mipmaps[_e]:R.image;if(J!==null)Ee=J.max.x-J.min.x,we=J.max.y-J.min.y,Le=J.isBox3?J.max.z-J.min.z:1,Ge=J.min.x,st=J.min.y,ht=J.isBox3?J.min.z:0;else{let di=Math.pow(2,-ee);Ee=Math.floor(Pt.width*di),we=Math.floor(Pt.height*di),Le=R.isDataArrayTexture?Pt.depth:R.isData3DTexture?Math.floor(Pt.depth*di):1,Ge=0,st=0,ht=0}ie!==null?(Ie=ie.x,rt=ie.y,Yt=ie.z):(Ie=0,rt=0,Yt=0);let Lt=me.convert(V.format),at=me.convert(V.type),At;V.isData3DTexture?(Re.setTexture3D(V,0),At=k.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Re.setTexture2DArray(V,0),At=k.TEXTURE_2D_ARRAY):(Re.setTexture2D(V,0),At=k.TEXTURE_2D),se.activeTexture(k.TEXTURE0),se.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,V.flipY),se.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),se.pixelStorei(k.UNPACK_ALIGNMENT,V.unpackAlignment);let Zt=se.getParameter(k.UNPACK_ROW_LENGTH),We=se.getParameter(k.UNPACK_IMAGE_HEIGHT),Xe=se.getParameter(k.UNPACK_SKIP_PIXELS),Xn=se.getParameter(k.UNPACK_SKIP_ROWS),mh=se.getParameter(k.UNPACK_SKIP_IMAGES);se.pixelStorei(k.UNPACK_ROW_LENGTH,Pt.width),se.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Pt.height),se.pixelStorei(k.UNPACK_SKIP_PIXELS,Ge),se.pixelStorei(k.UNPACK_SKIP_ROWS,st),se.pixelStorei(k.UNPACK_SKIP_IMAGES,ht);let _s=R.isDataArrayTexture||R.isData3DTexture,vs=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let di=Se.get(R),ca=Se.get(V),Pi=Se.get(di.__renderTarget),gh=Se.get(ca.__renderTarget);se.bindFramebuffer(k.READ_FRAMEBUFFER,Pi.__webglFramebuffer),se.bindFramebuffer(k.DRAW_FRAMEBUFFER,gh.__webglFramebuffer);for(let ha=0;ha<Le;ha++)_s&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Se.get(R).__webglTexture,ee,ht+ha),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Se.get(V).__webglTexture,_e,Yt+ha)),k.blitFramebuffer(Ge,st,Ge+Ee,st+we,Ie,rt,Ie+Ee,rt+we,k.DEPTH_BUFFER_BIT,k.NEAREST);se.bindFramebuffer(k.READ_FRAMEBUFFER,null),se.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(ee!==0||R.isRenderTargetTexture||Se.has(R)){let di=Se.get(R),ca=Se.get(V);se.bindFramebuffer(k.READ_FRAMEBUFFER,G),se.bindFramebuffer(k.DRAW_FRAMEBUFFER,W);for(let Pi=0;Pi<Le;Pi++)_s?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,di.__webglTexture,ee,ht+Pi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,di.__webglTexture,ee),vs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ca.__webglTexture,_e,Yt+Pi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ca.__webglTexture,_e),ee!==0?k.blitFramebuffer(Ge,st,Ge+Ee,st+we,Ie,rt,Ie+Ee,rt+we,k.COLOR_BUFFER_BIT,k.NEAREST):vs?k.copyTexSubImage3D(At,_e,Ie,rt,Yt+Pi,Ge,st,Ee,we):k.copyTexSubImage2D(At,_e,Ie,rt,Ge,st,Ee,we);se.bindFramebuffer(k.READ_FRAMEBUFFER,null),se.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else vs?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(At,_e,Ie,rt,Yt,Ee,we,Le,Lt,at,Pt.data):V.isCompressedArrayTexture?k.compressedTexSubImage3D(At,_e,Ie,rt,Yt,Ee,we,Le,Lt,Pt.data):k.texSubImage3D(At,_e,Ie,rt,Yt,Ee,we,Le,Lt,at,Pt):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,_e,Ie,rt,Ee,we,Lt,at,Pt.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,_e,Ie,rt,Pt.width,Pt.height,Lt,Pt.data):k.texSubImage2D(k.TEXTURE_2D,_e,Ie,rt,Ee,we,Lt,at,Pt);se.pixelStorei(k.UNPACK_ROW_LENGTH,Zt),se.pixelStorei(k.UNPACK_IMAGE_HEIGHT,We),se.pixelStorei(k.UNPACK_SKIP_PIXELS,Xe),se.pixelStorei(k.UNPACK_SKIP_ROWS,Xn),se.pixelStorei(k.UNPACK_SKIP_IMAGES,mh),_e===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&k.generateMipmap(At),se.unbindTexture()},this.initRenderTarget=function(R){Se.get(R).__webglFramebuffer===void 0&&Re.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Re.setTextureCube(R,0):R.isData3DTexture?Re.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Re.setTexture2DArray(R,0):Re.setTexture2D(R,0),se.unbindTexture()},this.resetState=function(){q=0,O=0,j=null,se.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fd}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};function Bd(i,e){if(e===od)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Qa||e===xo){let t=i.getIndex();if(t===null){let a=[],s=i.getAttribute("position");if(s!==void 0){for(let o=0;o<s.count;o++)a.push(o);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Qa)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Vg(i){let e=new Map,t=new Map,n=i.clone();return jg(i,n,function(r,a){e.set(a,r),t.set(r,a)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let a=r,s=e.get(r),o=s.skeleton.bones;a.skeleton=s.skeleton.clone(),a.bindMatrix.copy(s.bindMatrix),a.skeleton.bones=o.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),n}function jg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)jg(i.children[n],e.children[n],t)}var Dc=class extends vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Wd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new np(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new rp(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Nc(t,tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Nc(t,tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ap(t)})}load(e,t,n,r){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=Ki.extractUrlBase(e);s=Ki.resolveURL(c,this.path)}else s=Ki.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new Ga(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,s,function(h){t(h),a.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let a,s={},o={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Yg){try{s[tt.KHR_BINARY_GLTF]=new sp(e)}catch(u){r&&r(u);return}a=JSON.parse(s[tt.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new pp(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,s[u.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){let u=a.extensionsUsed[h],p=a.extensionsRequired||[];switch(u){case tt.KHR_MATERIALS_UNLIT:s[u]=new Vd;break;case tt.KHR_DRACO_MESH_COMPRESSION:s[u]=new op(a,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:s[u]=new lp;break;case tt.KHR_MESH_QUANTIZATION:s[u]=new cp;break;default:p.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(s),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,a){n.parse(e,t,r,a)})}};function gS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Nt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Hd=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,h=new Ne(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],yn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new uo(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ho(h),c.distance=u;break;case"spot":c=new co(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ei(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,a=n.json.nodes[e],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Vd=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return en}extendParams(e,t,n){let r=[];e.color=new Ne(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],yn),e.opacity=s[3]}a.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",a.baseColorTexture,xn))}return Promise.all(r)}},jd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Wd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let a=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ne(a,a)}return Promise.all(r)}},qd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},Xd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Kd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},Yd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let a=n.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],yn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,xn)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},Jd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},$d=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let a=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(a[0],a[1],a[2],yn),Promise.all(r)}},Zd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Qd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let a=n.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(a[0],a[1],a[2],yn),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,xn)),Promise.all(r)}},ep=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},tp=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},np=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let a=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,s)}},ip=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,s.source,l)}},rp=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,a=r.textures[e];if(!a.extensions||!a.extensions[t])return null;let s=a.extensions[t],o=r.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,s.source,l)}},Nc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,h=r.count,u=r.byteStride,p=new Uint8Array(o,l,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(h,u,p,r.mode,r.filter).then(function(f){return f.buffer}):s.ready.then(function(){let f=new ArrayBuffer(h*u);return s.decodeGltfBuffer(new Uint8Array(f),h,u,p,r.mode,r.filter),f})})}else return null}},ap=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==kn.TRIANGLES&&c.mode!==kn.TRIANGLE_STRIP&&c.mode!==kn.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=n.extensions[this.name].attributes,o=[],l={};for(let c in s)o.push(this.parser.getDependency("accessor",s[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],p=c[0].count,f=[];for(let d of u){let b=new Be,g=new w,m=new Ut,_=new w(1,1,1),v=new Vs(d.geometry,d.material,p);for(let M=0;M<p;M++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&_.fromBufferAttribute(l.SCALE,M),v.setMatrixAt(M,b.compose(g,m,_));let x=null;for(let M in l)if(M==="_COLOR_0"){let y=l[M];v.instanceColor=new Vi(y.array,y.itemSize,y.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(x===null){let S=v.geometry;x=new ut,x.name=S.name;for(let C in S.attributes)x.setAttribute(C,S.attributes[C]);for(let C in S.morphAttributes)x.morphAttributes[C]=S.morphAttributes[C];S.index!==null&&x.setIndex(S.index),x.morphTargetsRelative=S.morphTargetsRelative;for(let C of S.groups)x.addGroup(C.start,C.count,C.materialIndex);S.boundingBox!==null&&(x.boundingBox=S.boundingBox.clone()),S.boundingSphere!==null&&(x.boundingSphere=S.boundingSphere.clone()),x.drawRange.start=S.drawRange.start,x.drawRange.count=S.drawRange.count,x.userData=Object.assign({},S.userData),v.geometry=x}let y=l[M];x.setAttribute(M,new Vi(y.array,y.itemSize,y.normalized))}Dt.prototype.copy.call(v,d),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Yg="glTF",Eo=12,Wg={JSON:1313821514,BIN:5130562},sp=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Eo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Yg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Eo,a=new DataView(e,Eo),s=0;for(;s<r;){let o=a.getUint32(s,!0);s+=4;let l=a.getUint32(s,!0);if(s+=4,l===Wg.JSON){let c=new Uint8Array(e,Eo+s,o);this.content=n.decode(c)}else if(l===Wg.BIN){let c=Eo+s;this.body=e.slice(c,c+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},op=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,o={},l={},c={};for(let h in s){let u=up[h]||h.toLowerCase();o[u]=s[h]}for(let h in e.attributes){let u=up[h]||h.toLowerCase();if(s[h]!==void 0){let p=n.accessors[e.attributes[h]],f=is[p.componentType];c[u]=f.name,l[u]=p.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(u,p){r.decodeDracoFile(h,function(f){for(let d in f.attributes){let b=f.attributes[d],g=l[d];g!==void 0&&(b.normalized=g)}u(f)},o,c,yn,p)})})}},lp=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},cp=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},Oc=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r*3+r;for(let s=0;s!==r;s++)t[s]=n[a+s];return t}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=r-t,u=(n-t)/h,p=u*u,f=p*u,d=e*c,b=d-c,g=-2*f+3*p,m=f-p,_=1-g,v=m-p+u;for(let x=0;x!==o;x++){let M=s[b+x+o],y=s[b+x+l]*h,S=s[d+x+o],C=s[d+x]*h;a[x]=_*M+v*y+g*S+m*C}return a}},bS=new Ut,hp=class extends Oc{interpolate_(e,t,n,r){let a=super.interpolate_(e,t,n,r);return bS.fromArray(a).normalize().toArray(a),a}},kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},is={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},qg={9728:ti,9729:cn,9984:_c,9985:$a,9986:jr,9987:ni},Xg={33071:Ja,33648:bc,10497:Ya},zd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},up={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},br={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},_S={CUBICSPLINE:void 0,LINEAR:Ec,STEP:sd},kd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function vS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Gr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:fr})),i.DefaultMaterial}function Yr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ei(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function xS(i,e,t){let n=!1,r=!1,a=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(a=!0),n&&r&&a)break}if(!n&&!r&&!a)return Promise.resolve(i);let s=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let p=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;s.push(p)}if(r){let p=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(p)}if(a){let p=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(p)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],p=c[2];return n&&(i.morphAttributes.position=h),r&&(i.morphAttributes.normal=u),a&&(i.morphAttributes.color=p),i.morphTargetsRelative=!0,i})}function yS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function MS(i){let e,t=i.extensions&&i.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Gd(t.attributes):e=i.indices+":"+Gd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Gd(i.targets[n]);return e}function Gd(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function dp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function SS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var TS=new Be,pp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new gS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,a=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,s=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||a&&s<98?(this.textureLoader=new lo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new po(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ga(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let o={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:n,userData:{}};return Yr(a,o,r),Ei(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){let s=t[r].joints;for(let o=0,l=s.length;o<l;o++)e[s[o]].isBone=!0}for(let r=0,a=e.length;r<a;r++){let s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),a=(s,o)=>{let l=this.associations.get(s);l!=null&&this.associations.set(o,l);for(let[c,h]of s.children.entries())a(h,o.children[c])};return a(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let a=e(t[r]);a&&n.push(a)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(a,s){n.load(Ki.resolveURL(t.uri,r.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let s=zd[r.type],o=is[r.componentType],l=r.normalized===!0,c=new o(r.count*s);return Promise.resolve(new _t(c,s,l))}let a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(s){let o=s[0],l=zd[r.type],c=is[r.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,p=r.byteOffset||0,f=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,d=r.normalized===!0,b,g;if(f&&f!==u){let m=Math.floor(p/f),_="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,v=t.cache.get(_);v||(b=new c(o,m*f,r.count*f/h),v=new Pa(b,f/h),t.cache.add(_,v)),g=new La(v,l,p%f/h,d)}else o===null?b=new c(r.count*l):b=new c(o,p,r.count*l),g=new _t(b,l,d);if(r.sparse!==void 0){let m=zd.SCALAR,_=is[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,M=new _(s[1],v,r.sparse.count*m),y=new c(s[2],x,r.sparse.count*l);o!==null&&(g=new _t(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,C=M.length;S<C;S++){let L=M[S];if(g.setX(L,y[S*l]),l>=2&&g.setY(L,y[S*l+1]),l>=3&&g.setZ(L,y[S*l+2]),l>=4&&g.setW(L,y[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=d}return g})}loadTexture(e){let t=this.json,n=this.options,a=t.textures[e].source,s=t.images[a],o=this.textureLoader;if(s.uri){let l=n.manager.getHandler(s.uri);l!==null&&(o=l)}return this.loadTextureImage(e,a,o)}loadTextureImage(e,t,n){let r=this,a=this.json,s=a.textures[e],o=a.images[t],l=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=s.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let p=(a.samplers||{})[s.sampler]||{};return h.magFilter=qg[p.magFilter]||cn,h.minFilter=qg[p.minFilter]||ni,h.wrapS=Xg[p.wrapS]||Ya,h.wrapT=Xg[p.wrapT]||Ya,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ti&&h.minFilter!==cn,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(p=>p.clone());let s=r.images[e],o=self.URL||self.webkitURL,l=s.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&s.bufferView!==void 0)h=n.getDependency("bufferView",s.bufferView).then(function(p){return new Promise(function(f,d){t.parse(p,f,d)})});else{if(s.bufferView!==void 0)l=n.getDependency("bufferView",s.bufferView).then(function(p){c=!0;let f=new Blob([p],{type:s.mimeType});return l=o.createObjectURL(f),l});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(p){return new Promise(function(f,d){let b=f;t.isImageBitmapLoader===!0&&(b=function(g){let m=new Ht(g);m.needsUpdate=!0,f(m)}),t.load(Ki.resolveURL(p,a.path),b,void 0,d)})})}let u=h.then(function(p){return c===!0&&o.revokeObjectURL(l),Ei(p,s),p.userData.mimeType=s.mimeType||SS(s.uri),p}).catch(function(p){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),p});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let a=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),a.extensions[tt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=a.associations.get(s);s=a.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),a.associations.set(s,l)}}return r!==void 0&&(s.colorSpace=r),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Na,vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new lr,vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||a||s){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),a&&(l.vertexColors=!0),s&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Gr}loadMaterial(e){let t=this,n=this.json,r=this.extensions,a=n.materials[e],s,o={},l=a.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){let u=r[tt.KHR_MATERIALS_UNLIT];s=u.getMaterialType(),c.push(u.extendParams(o,a,t))}else{let u=a.pbrMetallicRoughness||{};if(o.color=new Ne(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let p=u.baseColorFactor;o.color.setRGB(p[0],p[1],p[2],yn),o.opacity=p[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,xn)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),s=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(e,o)})))}a.doubleSided===!0&&(o.side=ln);let h=a.alphaMode||kd.OPAQUE;if(h===kd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===kd.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==en&&(c.push(t.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new ne(1,1),a.normalTexture.scale!==void 0)){let u=a.normalTexture.scale;o.normalScale.set(u,u)}if(a.occlusionTexture!==void 0&&s!==en&&(c.push(t.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==en){let u=a.emissiveFactor;o.emissive=new Ne().setRGB(u[0],u[1],u[2],yn)}return a.emissiveTexture!==void 0&&s!==en&&c.push(t.assignTexture(o,"emissiveMap",a.emissiveTexture,xn)),Promise.all(c).then(function(){let u=new s(o);return a.name&&(u.name=a.name),Ei(u,a),t.associations.set(u,{materials:e}),a.extensions&&Yr(r,u,a),u})}createUniqueName(e){let t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function a(o){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Kg(l,o,t)})}let s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=MS(c),u=r[h];if(u)s.push(u.promise);else{let p;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?p=a(c):p=Kg(new ut,c,t),c.mode===kn.TRIANGLE_STRIP?p=p.then(f=>Bd(f,xo)):c.mode===kn.TRIANGLE_FAN&&(p=p.then(f=>Bd(f,Qa))),r[h]={primitive:c,promise:p},s.push(p)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,r=this.extensions,a=n.meshes[e],s=a.primitives,o=[];for(let l=0,c=s.length;l<c;l++){let h=s[l].material===void 0?vS(this.cache):this.getDependency("material",s[l].material);o.push(h)}return o.push(t.loadGeometries(s)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,d=h.length;f<d;f++){let b=h[f],g=s[f],m,_=c[f];if(g.mode===kn.TRIANGLES||g.mode===kn.TRIANGLE_STRIP||g.mode===kn.TRIANGLE_FAN||g.mode===void 0){let v=a.isSkinnedMesh===!0,x=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");v&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=v&&x?new Gs(b,_):new Ct(b,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===kn.LINES)m=new Br(b,_);else if(g.mode===kn.LINE_STRIP)m=new Ur(b,_);else if(g.mode===kn.LINE_LOOP)m=new Ws(b,_);else if(g.mode===kn.POINTS)m=new qs(b,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&yS(m,a),m.name=t.createUniqueName(a.name||"mesh_"+e),Ei(m,a),g.extensions&&Yr(r,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,d=u.length;f<d;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return a.extensions&&Yr(r,u[0],a),u[0];let p=new Qn;a.extensions&&Yr(r,p,a),t.associations.set(p,{meshes:e});for(let f=0,d=u.length;f<d;f++)p.add(u[f]);return p})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ot(ai.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Hr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ei(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,a=t.joints.length;r<a;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let a=r.pop(),s=r,o=[],l=[];for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u){o.push(u);let p=new Be;a!==null&&p.fromArray(a.array,c*16),l.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Hs(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],a=r.name?r.name:"animation_"+e,s=[],o=[],l=[],c=[],h=[];for(let u=0,p=r.channels.length;u<p;u++){let f=r.channels[u],d=r.samplers[f.sampler],b=f.target,g=b.node,m=r.parameters!==void 0?r.parameters[d.input]:d.input,_=r.parameters!==void 0?r.parameters[d.output]:d.output;b.node!==void 0&&(s.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(d),h.push(b))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let p=u[0],f=u[1],d=u[2],b=u[3],g=u[4],m=[];for(let v=0,x=p.length;v<x;v++){let M=p[v],y=f[v],S=d[v],C=b[v],L=g[v];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let A=n._createAnimationTracks(M,y,S,C,L);if(A)for(let H=0;H<A.length;H++)m.push(A[H])}let _=new ka(a,void 0,m);return Ei(_,r),_})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(a){let s=n._getNodeRef(n.meshCache,r.mesh,a);return r.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),s})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],a=n._loadNodeShallow(e),s=[],o=r.children||[];for(let c=0,h=o.length;c<h;c++)s.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([a,Promise.all(s),l]).then(function(c){let h=c[0],u=c[1],p=c[2];p!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(p,TS)});for(let f=0,d=u.length;f<d;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,d=u[0];h.pivot=new w().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],d.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],s=a.name?r.createUniqueName(a.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),a.camera!==void 0&&o.push(r.getDependency("camera",a.camera).then(function(c){return r._getNodeRef(r.cameraCache,a.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(a.isBone===!0?h=new Ia:c.length>1?h=new Qn:c.length===1?h=c[0]:h=new Dt,h!==c[0])for(let u=0,p=c.length;u<p;u++)h.add(c[u]);if(a.name&&(h.userData.name=a.name,h.name=s),Ei(h,a),a.extensions&&Yr(n,h,a),a.matrix!==void 0){let u=new Be;u.fromArray(a.matrix),h.applyMatrix4(u)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);if(!r.associations.has(h))r.associations.set(h,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){let u=r.associations.get(h);r.associations.set(h,{...u})}return r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,a=new Qn;n.name&&(a.name=r.createUniqueName(n.name)),Ei(a,n),n.extensions&&Yr(t,a,n);let s=n.nodes||[],o=[];for(let l=0,c=s.length;l<c;l++)o.push(r.getDependency("node",s[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let p=l[h];p.parent!==null?a.add(Vg(p)):a.add(p)}let c=h=>{let u=new Map;for(let[p,f]of r.associations)(p instanceof vn||p instanceof Ht)&&u.set(p,f);return h.traverse(p=>{let f=r.associations.get(p);f!=null&&u.set(p,f)}),u};return r.associations=c(a),a})}_createAnimationTracks(e,t,n,r,a){let s=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}br[a.path]===br.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(br[a.path]){case br.weights:h=qi;break;case br.rotation:h=_i;break;case br.translation:case br.scale:h=Xi;break;default:n.itemSize===1?h=qi:h=Xi;break}let u=r.interpolation!==void 0?_S[r.interpolation]:Ec,p=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let b=new h(l[f]+"."+br[a.path],t.array,p,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),s.push(b)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=dp(t.constructor),r=new Float32Array(t.length);for(let a=0,s=t.length;a<s;a++)r[a]=t[a]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof _i?hp:Oc;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ES(i,e,t){let n=e.attributes,r=new bt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new w(l[0],l[1],l[2]),new w(c[0],c[1],c[2])),o.normalized){let h=dp(is[o.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let o=new w,l=new w;for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u.POSITION!==void 0){let p=t.json.accessors[u.POSITION],f=p.min,d=p.max;if(f!==void 0&&d!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(d[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(d[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(d[2]))),p.normalized){let b=dp(is[p.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let s=new Qt;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=s}function Kg(i,e,t){let n=e.attributes,r=[];function a(s,o){return t.getDependency("accessor",s).then(function(l){i.setAttribute(o,l)})}for(let s in n){let o=up[s]||s.toLowerCase();o in i.attributes||r.push(a(n[s],o))}if(e.indices!==void 0&&!i.index){let s=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(s)}return et.workingColorSpace!==yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),Ei(i,e),ES(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?xS(i,e.targets,t):i})}var Jg={type:"change"},mp={type:"start"},Zg={type:"end"},Fc=new gi,$g=new Cn,wS=Math.cos(70*ai.DEG2RAD),Wt=new w,Mn=2*Math.PI,dt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},fp=1e-6,Uc=class extends fo{constructor(e,t=null){super(e,t),this.state=dt.NONE,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:dr.ROTATE,MIDDLE:dr.DOLLY,RIGHT:dr.PAN},this.touches={ONE:pr.ROTATE,TWO:pr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new Ut,this._lastTargetPosition=new w,this._quat=new Ut().setFromUnitVectors(e.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ur,this._sphericalDelta=new ur,this._scale=1,this._panOffset=new w,this._rotateStart=new ne,this._rotateEnd=new ne,this._rotateDelta=new ne,this._panStart=new ne,this._panEnd=new ne,this._panDelta=new ne,this._dollyStart=new ne,this._dollyEnd=new ne,this._dollyDelta=new ne,this._dollyDirection=new w,this._mouse=new ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=RS.bind(this),this._onPointerDown=AS.bind(this),this._onPointerUp=CS.bind(this),this._onContextMenu=FS.bind(this),this._onMouseWheel=IS.bind(this),this._onKeyDown=DS.bind(this),this._onTouchStart=NS.bind(this),this._onTouchMove=OS.bind(this),this._onMouseDown=PS.bind(this),this._onMouseMove=LS.bind(this),this._interceptControlDown=US.bind(this),this._interceptControlUp=BS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=dt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Jg),this.update(),this.state=dt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Wt.copy(t).sub(this.target),Wt.applyQuaternion(this._quat),this._spherical.setFromVector3(Wt),this.autoRotate&&this.state===dt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Mn:n>Math.PI&&(n-=Mn),r<-Math.PI?r+=Mn:r>Math.PI&&(r-=Mn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=s!=this._spherical.radius}if(Wt.setFromSpherical(this._spherical),Wt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Wt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let o=Wt.length();s=this._clampDistance(o*this._scale);let l=o-s;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){let o=new w(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;let c=new w(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),s=Wt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(Fc.origin.copy(this.object.position),Fc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Fc.direction))<wS?this.object.lookAt(this.target):($g.setFromNormalAndCoplanarPoint(this.object.up,this.target),Fc.intersectPlane($g,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>fp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>fp||this._lastTargetPosition.distanceToSquared(this.target)>fp?(this.dispatchEvent(Jg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Mn/60*this.autoRotateSpeed*e:Mn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Wt.setFromMatrixColumn(t,0),Wt.multiplyScalar(-e),this._panOffset.add(Wt)}_panUp(e,t){this.screenSpacePanning===!0?Wt.setFromMatrixColumn(t,1):(Wt.setFromMatrixColumn(t,0),Wt.crossVectors(this.object.up,Wt)),Wt.multiplyScalar(e),this._panOffset.add(Wt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Wt.copy(r).sub(this.target);let a=Wt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/n.clientHeight,this.object.matrix),this._panUp(2*t*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,a=t-n.top,s=n.width,o=n.height;this._mouse.x=r/s*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),a=.5*(e.pageY+n.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(s,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function AS(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function RS(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function CS(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Zg),this.state=dt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function PS(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case dr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=dt.DOLLY;break;case dr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=dt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=dt.ROTATE}break;case dr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=dt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=dt.PAN}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(mp)}function LS(i){switch(this.state){case dt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case dt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case dt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function IS(i){this.enabled===!1||this.enableZoom===!1||this.state!==dt.NONE||(i.preventDefault(),this.dispatchEvent(mp),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Zg))}function DS(i){this.enabled!==!1&&this._handleKeyDown(i)}function NS(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case pr.ROTATE:if(this.enableRotate===!1){this.state=dt.NONE;break}this._handleTouchStartRotate(i),this.state=dt.TOUCH_ROTATE;break;case pr.PAN:if(this.enablePan===!1){this.state=dt.NONE;break}this._handleTouchStartPan(i),this.state=dt.TOUCH_PAN;break;default:this.state=dt.NONE}break;case 2:switch(this.touches.TWO){case pr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=dt.TOUCH_DOLLY_PAN;break;case pr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=dt.TOUCH_DOLLY_ROTATE;break;default:this.state=dt.NONE}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(mp)}function OS(i){switch(this._trackPointer(i),this.state){case dt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case dt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case dt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case dt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=dt.NONE}}function FS(i){this.enabled!==!1&&i.preventDefault()}function US(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function BS(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Qg=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?o(e):o(i),a,s=WebAssembly.instantiate(r,{}).then(function(m){a=m.instance,a.exports.__wasm_call_ctors()});function o(m){for(var _=new Uint8Array(m.length),v=0;v<m.length;++v){var x=m.charCodeAt(v);_[v]=x>96?x-97:x>64?x-39:x+4}for(var M=0,v=0;v<m.length;++v)_[M++]=_[v]<60?n[_[v]]:(_[v]-60)*64+_[++v];return _.buffer.slice(0,M)}function l(m,_,v,x,M,y,S){var C=m.exports.sbrk,L=x+3&-4,A=C(L*M),H=C(y.length),D=new Uint8Array(m.exports.memory.buffer);D.set(y,H);var U=_(A,x,M,H,y.length);if(U==0&&S&&S(A,L,M),v.set(D.subarray(A,A+x*M)),C(A-C(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],p=0;function f(m){var _={object:new Worker(m),pending:0,requests:{}};return _.object.onmessage=function(v){var x=v.data;_.pending-=x.count,_.requests[x.id][x.action](x.value),delete _.requests[x.id]},_}function d(m){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),v=new Blob([_],{type:"text/javascript"}),x=URL.createObjectURL(v),M=u.length;M<m;++M)u[M]=f(x);for(var M=m;M<u.length;++M)u[M].object.postMessage({});u.length=m,URL.revokeObjectURL(x)}function b(m,_,v,x,M){for(var y=u[0],S=1;S<u.length;++S)u[S].pending<y.pending&&(y=u[S]);return new Promise(function(C,L){var A=new Uint8Array(v),H=++p;y.pending+=m,y.requests[H]={resolve:C,reject:L},y.object.postMessage({id:H,count:m,size:_,source:A,mode:x,filter:M},[A.buffer])})}function g(m){var _=m.data;self.ready.then(function(v){if(!_.id)return self.close();try{var x=new Uint8Array(_.count*_.size);l(v,v.exports[_.mode],x,_.count,_.size,_.source,v.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:x},[x.buffer])}catch(M){self.postMessage({id:_.id,count:_.count,action:"reject",value:M})}})}return{ready:s,supported:!0,useWorkers:function(m){d(m)},decodeVertexBuffer:function(m,_,v,x,M){l(a,a.exports.meshopt_decodeVertexBuffer,m,_,v,x,a.exports[c[M]])},decodeIndexBuffer:function(m,_,v,x){l(a,a.exports.meshopt_decodeIndexBuffer,m,_,v,x)},decodeIndexSequence:function(m,_,v,x){l(a,a.exports.meshopt_decodeIndexSequence,m,_,v,x)},decodeGltfBuffer:function(m,_,v,x,M,y){l(a,a.exports[h[M]],m,_,v,x,a.exports[c[y]])},decodeGltfBufferAsync:function(m,_,v,x,M){return u.length>0?b(m,_,v,h[x],c[M]):s.then(function(){var y=new Uint8Array(m*_);return l(a,a.exports[h[x]],y,m,_,v,a.exports[c[M]]),y})}}})();var n0=`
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
}`,i0=`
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
}`,r0=`
uniform float uGrosor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.xyz += normalize(normalMatrix * normal) * uGrosor;
  gl_Position = projectionMatrix * mv;
}`,a0=`
uniform vec3 uColor;
void main() { gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
}`,zS=`
attribute vec3 aColor; attribute float aGrosor; attribute float aRadio;
uniform float uMinRadio;
varying vec3 vColor;
void main() {
  vColor = aColor;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.xyz += normalize(normalMatrix * normal) * aGrosor;
  gl_Position = aRadio < uMinRadio ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;
}`,kS=`
varying vec3 vColor;
void main() { gl_FragColor = vec4(vColor, 1.0);
  #include <colorspace_fragment>
}`,GS=`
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
}`,HS=`
uniform vec3 uColor; uniform float uOpacidad;
varying vec3 vN; varying vec3 vV; varying float vY;
void main() {
  float c = abs(dot(normalize(vN), normalize(vV)));                // el centro brilla más que el borde
  gl_FragColor = vec4(uColor * (0.55 + 0.65 * c), uOpacidad * (0.35 + 0.65 * c));
  #include <colorspace_fragment>
}`,VS={value:0},Jr={value:new w},Ao={value:0},gp=new Map,s0=new Ne("#fff3c4"),Bc=new Ne("#c9c2ae"),jS={led:null};function WS(i){let e=new Ne("#"+i),t={};return e.getHSL(t,xn),new Ne().setHSL(t.h,Math.min(1,t.s*.9+.08),t.l*.24,xn)}var wo=!1;function o0(i=!0){wo=!!i}var qS={FFF4D6:.35,FFFAEE:.25,"2B2D33":.6,"4A4D55":.5,"1F2024":.5};function l0(i){let e=i.userData||{},t=e.cv_tipo||"toon",n=e.cv_hex||"888888";if(gp.has(i.name))return gp.get(i.name);let r;if(t==="flama"||t==="luz")r=new tn({vertexShader:GS,fragmentShader:HS,transparent:!0,depthWrite:!1,blending:bo,side:ln,uniforms:{uColor:{value:new Ne("#"+n)},uOpacidad:{value:e.cv_opacidad??(t==="flama"?.8:.9)},uTiempo:VS,uOndula:{value:t==="flama"?1:0}}});else if(t==="plano"||t==="led")r=new en({color:"#"+n}),t==="led"&&(jS.led=r,r.color.copy(Bc));else{let a=n==="2B2D33",s=n==="FFF4D6";r=new tn({vertexShader:n0,fragmentShader:i0,uniforms:{uColor:{value:new Ne("#"+n)},uSol:Jr,uSombra:{value:new w(...t==="coral"?[.78,.78,.78]:s?[.7,.66,.74]:a?[.62,.64,.82]:[.5,.53,.72])},uLuz:{value:a?1.45:s?1:1.12},uMetal:{value:t==="metal"?1:0},uGris:{value:e.cv_gris||0},uOpacidad:{value:t==="vidrio"?.32:t==="liquido"?e.cv_opacidad??.55:1},uAtenuar:Ao,...wo?{uPapel:{value:t==="toon"?qS[n]??.2:0}}:{}},...wo?{defines:{GRANO:1}}:{},transparent:t==="vidrio"||t==="liquido",depthWrite:t!=="vidrio"&&t!=="liquido",side:ln})}return t==="liquido"&&(r.userData.renderOrder=-1),r.userData.tipo=t,r.userData.hex=n,gp.set(i.name,r),r}function $r(i,e,t=null){let n=new Ct(i.geometry,t||new tn({vertexShader:r0,fragmentShader:a0,side:$t,uniforms:{uGrosor:{value:e},uColor:{value:WS(i.material.userData.hex)}}}));return n.raycast=()=>{},t||(n.userData.cvContorno=!0),i.add(n),n}var XS=new Set(["toon","metal","coral"]),e0=new Map;function t0(i){let e=e0.get(i);return e||(e=new en({visible:!1,side:i.side}),e.name=i.name,e.userData=i.userData,e0.set(i,e)),e}function c0(i,{cuerpoDe:e=()=>null,sinJuntar:t=()=>!1}={}){i.updateMatrixWorld(!0);let n=new Map;i.traverse(d=>{if(!d.isMesh||d.isSkinnedMesh||d.userData.cvContorno||d.userData.cvJunta||d.morphTargetInfluences?.length)return;let b=d.geometry,g=d.material,m=g?.userData?.tipo;if(!b?.attributes?.position||!b.attributes.normal||Array.isArray(g))return;let _=XS.has(m)&&g.isShaderMaterial&&g.uniforms.uOpacidad?.value===1&&!g.transparent?"toon":m==="plano"&&g.isMeshBasicMaterial&&!g.map&&!g.transparent?"plano":null;if(!_||t(d))return;let v=e(d)||i;for(let M=d;M&&M!==v;M=M.parent)if(!M.visible||M.userData?.cv_detalle||/_detalle/.test(M.name))return;let x=n.get(v);x||n.set(v,x={toon:[],plano:[]}),x[_].push(d)});let r=new Be,a=new Be,s=new je,o=new w,l=new w,c=(d,b)=>{let g=0,m=0;for(let L of b){let A=L.geometry;g+=A.attributes.position.count,m+=A.index?A.index.count:A.attributes.position.count}let _=new Float32Array(g*3),v=new Float32Array(g*3),x=g>65535?new Uint32Array(m):new Uint16Array(m),M=[];r.copy(d.matrixWorld).invert();let y=0,S=0;for(let L of b){let A=L.geometry,H=A.attributes.position,D=A.attributes.normal,U=H.count,G=A.index,W=G?G.count:U;a.multiplyMatrices(r,L.matrixWorld),s.getNormalMatrix(a);let q=a.determinant()<0;for(let O=0;O<U;O++)o.fromBufferAttribute(H,O).applyMatrix4(a),_[(y+O)*3]=o.x,_[(y+O)*3+1]=o.y,_[(y+O)*3+2]=o.z,o.fromBufferAttribute(D,O).applyMatrix3(s).normalize(),v[(y+O)*3]=o.x,v[(y+O)*3+1]=o.y,v[(y+O)*3+2]=o.z;for(let O=0;O+2<W;O+=3){let j=G?G.getX(O):O,oe=G?G.getX(O+1):O+1,ce=G?G.getX(O+2):O+2;x[S+O]=y+j,x[S+O+1]=y+(q?ce:oe),x[S+O+2]=y+(q?oe:ce)}M.push({o:L,a:y,n:U}),y+=U,S+=W}let C=new ut;return C.setAttribute("position",new _t(_,3)),C.setAttribute("normal",new _t(v,3)),C.setIndex(new _t(x,1)),C.computeBoundingSphere(),C.computeBoundingBox(),{geo:C,tramos:M,nv:g}},h=(d,b,g,m)=>{let _=new Ct(b,g);return _.name=m,_.userData.cvJunta=!0,_.raycast=()=>{},d.add(_),_},u=0,p=0,f=performance.now();for(let[d,b]of n){let g=b.toon.map(_=>[_,_.children.find(v=>v.userData.cvContorno)]).filter(([,_])=>_),m=b.toon.length>1&&g.length===b.toon.length?c(d,b.toon):null;if(g.length>1){let _=m||c(d,g.map(([A])=>A)),{tramos:v,nv:x}=_,M=_.geo;m&&(M=new ut,M.setAttribute("position",m.geo.attributes.position),M.setAttribute("normal",m.geo.attributes.normal),M.setIndex(m.geo.index),M.boundingSphere=m.geo.boundingSphere.clone(),M.boundingBox=m.geo.boundingBox.clone());let y=new Float32Array(x*3),S=new Float32Array(x),C=new Float32Array(x);v.forEach(({o:A,a:H,n:D},U)=>{let G=g[U][1],W=G.material.uniforms.uColor.value,q=G.material.uniforms.uGrosor.value;A.geometry.boundingSphere||A.geometry.computeBoundingSphere(),A.getWorldScale(l);let O=A.geometry.boundingSphere.radius*Math.max(l.x,l.y,l.z);for(let j=H;j<H+D;j++)y[j*3]=W.r,y[j*3+1]=W.g,y[j*3+2]=W.b,S[j]=q,C[j]=O;A.remove(G),G.material.dispose()}),M.setAttribute("aColor",new _t(y,3)),M.setAttribute("aGrosor",new _t(S,1)),M.setAttribute("aRadio",new _t(C,1));let L=h(d,M,new tn({vertexShader:zS,fragmentShader:kS,side:$t,uniforms:{uMinRadio:{value:0}}}),"cv_junta_contorno");L.userData.cvContornoJunto=!0,u+=g.length,p+=1}if(b.toon.length>1){let{geo:_,tramos:v,nv:x}=m||c(d,b.toon),M=new Float32Array(x*3),y=new Uint8Array(x*4),S=new Uint8Array(x*4),C=L=>Math.max(0,Math.min(255,Math.round(L*255)));for(let{o:L,a:A,n:H}of v){let D=L.material.uniforms,U=D.uColor.value,G=D.uSombra.value,W=[C(G.x),C(G.y),C(G.z),D.uMetal.value>.5?255:0],q=[C(D.uLuz.value/2),C(D.uGris.value),C(D.uPapel?.value??0),0];for(let O=A;O<A+H;O++)M[O*3]=U.r,M[O*3+1]=U.g,M[O*3+2]=U.b,y.set(W,O*4),S.set(q,O*4)}_.setAttribute("aColor",new _t(M,3)),_.setAttribute("aSombra",new _t(y,4,!0)),_.setAttribute("aPar",new _t(S,4,!0)),h(d,_,new tn({vertexShader:n0,fragmentShader:i0,side:ln,defines:{JUNTO:1,...wo?{GRANO:1}:{}},uniforms:{uSol:Jr,uOpacidad:{value:1},uAtenuar:Ao,uElegida:{value:0},...wo?{uPapel:{value:1}}:{}}}),"cv_junta");for(let L of b.toon)L.material=t0(L.material);u+=b.toon.length,p+=1}if(b.plano.length>1){let{geo:_,tramos:v,nv:x}=c(d,b.plano),M=new Float32Array(x*3);for(let{o:y,a:S,n:C}of v){let L=y.material.color;for(let A=S;A<S+C;A++)M[A*3]=L.r,M[A*3+1]=L.g,M[A*3+2]=L.b}_.setAttribute("color",new _t(M,3)),h(d,_,new en({vertexColors:!0,side:b.plano[0].material.side}),"cv_junta_plano");for(let y of b.plano)y.material=t0(y.material);u+=b.plano.length,p+=1}}for(let d=i;d;d=d.parent)d.userData&&delete d.userData.cvDetalles;return{antes:u,despues:p,ms:Math.round(performance.now()-f)}}function rs(i="#a8323e"){return new tn({vertexShader:r0,fragmentShader:a0,side:$t,depthWrite:!1,uniforms:{uGrosor:{value:.0018},uColor:{value:new Ne(i)}}})}var Pe=null,Gn=null,Po=null,Sp=null,Ro=null,gn=!1,m0=!1,g0="codice-volumen",ea=(()=>{try{let i=parseFloat(localStorage.getItem(g0));return i>=0&&i<=1?i:.6}catch{return .6}})();var b0=i=>i*i*1.1;function KS(i){ea=Math.min(1,Math.max(0,i));try{localStorage.setItem(g0,String(ea))}catch{}Po&&Po.gain.setTargetAtTime(b0(ea),Pe.currentTime,.03);let e=document.getElementById("volumen");e&&+e.value!==Math.round(ea*100)&&(e.value=String(Math.round(ea*100)))}var _0=()=>gn;function v0(){if(!Pe){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;Pe=new i,Gn=Pe.createGain(),Gn.gain.value=0;let e=Pe.createBiquadFilter(),t=Pe.createBiquadFilter(),n=Pe.createDynamicsCompressor();e.type="highshelf",e.frequency.value=2500,e.gain.value=-8,t.type="lowpass",t.frequency.value=5e3,t.Q.value=.6,n.threshold.value=-20,n.knee.value=10,n.ratio.value=8,n.attack.value=.002,n.release.value=.2,Po=Pe.createGain(),Po.gain.value=b0(ea),Gn.connect(e).connect(t).connect(n).connect(Po).connect(Pe.destination);let r=Pe.sampleRate,a=Pe.createBuffer(1,r,r),s=a.getChannelData(0);for(let o=0;o<r;o++)s[o]=Math.random()*2-1;Sp=a}gn=!gn,gn&&(Pe.resume?.(),rT()),Gn.gain.setTargetAtTime(gn?1:0,Pe.currentTime,.015),R0();for(let i of Object.keys(Tp))w0(i);return gn}var x0=new URL("./sonidos/",new URL("../../kit/sonido.js",import.meta.url).href),YS=["perilla","interruptor","clic","vidrio","agua","flama","hervor"],ss={},Tp={},Io={},JS=.2;function $S(i){let e=i.getChannelData(0),t=Math.max(1,Math.round(i.sampleRate*.03)),n=0;for(let r=0;r+t<=e.length;r+=t>>1){let a=0;for(let s=r;s<r+t;s++)a+=e[s]*e[s];n=Math.max(n,Math.sqrt(a/t))}return n>1e-4?Math.min(4,JS/n):1}var y0={},Co={};function ZS(i){let e=i.getChannelData(0),t=i.sampleRate,n=Math.max(1,Math.round(t*.005)),r=Math.floor(e.length/n),a=new Float32Array(r),s=0;for(let p=0;p<r;p++){let f=0;for(let d=p*n;d<(p+1)*n;d++)f+=e[d]*e[d];a[p]=Math.sqrt(f/n),s=Math.max(s,a[p])}let o=s*.02,l=18,c=[],h=-1,u=0;for(let p=0;p<=r;p++)if(p<r&&a[p]>o)h<0&&(h=p),u=0;else if(h>=0&&(++u>=l||p===r)){let d=p-u+1;(d-h)*.005>=.012&&c.push([Math.max(0,h-1)*.005,(d-h+3)*.005]),h=-1,u=0}return c.length>1?c:null}function QS(i){let e=y0[i];if(!e)return null;let t=Math.floor(Math.random()*(e.length-1));return t>=(Co[i]??-1)&&Co[i]!==void 0&&t++,Co[i]=t%e.length,e[Co[i]]}var eT=new URL("../",new URL("../../kit/sonido.js",import.meta.url).href),tT="codice-sonidos-elegidos",M0={},nT=i=>i.includes("/")?new URL(i+".mp3",eT):new URL(i+".mp3",x0),kc=i=>M0[i]||Do[i]?.archivo;function iT(){let i={};try{i=JSON.parse(localStorage.getItem(tT)||"{}")||{}}catch{}return fetch(new URL("elecciones.json",x0)).then(e=>e.ok?e.json():{}).catch(()=>({})).then(e=>{M0={...e.elecciones||{},...i}})}var vp=!1,S0=null;function xp(i){return!i||ss[i]||bp[i]?bp[i]:bp[i]=fetch(nT(i)).then(e=>e.ok?e.arrayBuffer():Promise.reject()).then(e=>new Promise((t,n)=>Pe.decodeAudioData(e,t,n))).then(e=>{ss[i]=e,Io[i]=$S(e);let t=ZS(e);t&&(y0[i]=t),(window.__sonidosReales||(window.__sonidosReales=[])).push(i);for(let n of Object.keys(Tp))w0(n)}).catch(()=>{})}var bp={};function rT(){if(!(vp||!Pe)){vp=!0;for(let i of YS)xp(i);(S0=iT()).then(()=>{for(let i of Object.keys(Do))xp(kc(i))})}}var Do={};function T0(i,e){for(let[t,n]of Object.entries(e))Do[`${i}/${t}`]={gan:.7,cada:70,varia:.06,...n},vp&&Pe&&(S0||Promise.resolve()).then(()=>xp(kc(`${i}/${t}`)))}var h0=1;function No(i,e=1){let t=Do[i];if(!t)return;if(t.continuo){E0(i,e);return}if(!mn(i,t.cada))return;nn(i);let n=Math.min(1,Math.max(0,e)),r=1-t.varia/2+Math.random()*t.varia;t.varia&&Math.abs(r-h0)<t.varia*.15&&(r+=(r<1?1:-1)*t.varia*.3),h0=r,!wi(kc(i),{gan:t.gan*(.45+.55*n)*(t.varia?.88+Math.random()*.24:1),tono:r,toma:!0})&&t.respaldo&&d0[t.respaldo]&&(yp[t.respaldo]=-1e9,d0[t.respaldo](n))}var Lo={},_p={},zc=0;function aT(i){if(_p[i])return _p[i];let e=ss[i];if(!e||e.duration<.6)return null;let t=e.sampleRate,n=e.getChannelData(0),r=Math.round(t*.06),a=n.length-2*r,s=Math.min(Math.round(t*.25),a>>2),o=a-s,l=Pe.createBuffer(1,o,t),c=l.getChannelData(0);for(let h=0;h<o;h++)c[h]=n[r+h];for(let h=0;h<s;h++){let u=h/s;c[h]=n[r+h]*Math.sin(u*Math.PI/2)+n[r+o+h]*Math.cos(u*Math.PI/2)}return _p[i]=l}function E0(i,e=.5){let t=Do[i];if(!t||!gn||!Pe||Pe.state==="closed")return;let n=Math.min(1,Math.max(0,e)),r=Pe.currentTime,a=Lo[i];if(!a){let s=kc(i),o=aT(s),l=Pe.createBufferSource(),c=Pe.createGain();if(l.loop=!0,o)l.buffer=o,l.connect(c),a={f:l,g:c,real:!0,k:Io[s]||1};else{let h=Pe.createBiquadFilter();l.buffer=Sp,h.type="bandpass",h.frequency.value=t.tono||900,h.Q.value=1.1,l.connect(h).connect(c),a={f:l,g:c,real:!1,k:.35}}c.gain.setValueAtTime(1e-4,r),c.connect(Gn),l.start(r,Math.random()*(a.real?l.buffer.duration*.9:.5)),Lo[i]=a,nn("roce:"+i)}a.t=performance.now(),a.v=n,a.g.gain.setTargetAtTime(t.gan*a.k*(.12+.88*Math.pow(n,.7)),r,.04),a.f.playbackRate.setTargetAtTime(.78+.5*n,r,.06),zc||(zc=setInterval(sT,50))}function sT(){let i=performance.now();for(let[e,t]of Object.entries(Lo)){let n=i-t.t;if(n>110&&!t.baja?(t.baja=!0,t.g.gain.setTargetAtTime(1e-4,Pe.currentTime,.05)):n<=110&&(t.baja=!1),n>600||!gn){try{t.f.stop()}catch{}t.g.disconnect(),delete Lo[e]}}Object.keys(Lo).length||(clearInterval(zc),zc=0)}var u0={};function Gc(i,e,t){let n=performance.now(),r=Math.min(.12,Math.max(.008,(n-(u0[i]??n-16))/1e3));u0[i]=n,e&&E0(i,Math.abs(e)/r/t)}function wi(i,{gan:e=1,tono:t=1,desde:n=0,dur:r=0,cuando:a=0,toma:s=!1}={}){let o=ss[i];if(!o)return!1;if(_r>=A0)return!0;e*=Io[i]||1;let l=Pe.currentTime+a,c=Pe.createBufferSource(),h=Pe.createGain();c.buffer=o,c.playbackRate.value=t,_r++,c.onended=()=>{_r--};let u=s?QS(i):null;if(u){let p=u[1]/t;return h.gain.setValueAtTime(e,l),h.gain.setValueAtTime(e,l+Math.max(0,p-.012)),h.gain.linearRampToValueAtTime(1e-4,l+p),c.connect(h).connect(Gn),c.start(l,u[0],u[1]+.01),(window.__tomas||(window.__tomas=[])).push(`${i}#${Co[i]}`),!0}return r?(h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(e,l+.04),h.gain.setValueAtTime(e,l+r-.08),h.gain.linearRampToValueAtTime(1e-4,l+r)):h.gain.value=e,c.connect(h).connect(Gn),r?c.start(l,n,r+.02):c.start(l,n),!0}function w0(i){let e=Tp[i];if(!e||!Pe)return;let t=gn&&e.on&&ss[i];if(t&&!e.nodo){let n=Pe.createBufferSource(),r=Pe.createGain(),a=ss[i];n.buffer=a,n.loop=!0,n.loopStart=.15,n.loopEnd=Math.max(.3,a.duration-.15),r.gain.setValueAtTime(1e-4,Pe.currentTime),r.gain.setTargetAtTime(e.vol*.6*(Io[i]||1),Pe.currentTime,.12),n.connect(r).connect(Gn),n.start(0,.15),e.nodo={f:n,g:r},nn("bucle:"+i)}else if(t&&e.nodo)e.nodo.g.gain.setTargetAtTime(e.vol*.6*(Io[i]||1),Pe.currentTime,.12);else if(!t&&e.nodo){let{f:n,g:r}=e.nodo;e.nodo=null,r.gain.setTargetAtTime(1e-4,Pe.currentTime,.08),n.stop(Pe.currentTime+.5)}}function nn(i){(window.__sonidos||(window.__sonidos=[])).push(i)}var A0=8,yp={},_r=0;function oT(i,e){let t=performance.now();return t-(yp[i]??-1e9)<e?!1:(yp[i]=t,!0)}function un(i,{f:e=2e3,q:t=3,dur:n=.03,gan:r=.4,tipo:a="bandpass"}={}){let s=Pe.createBufferSource(),o=Pe.createBiquadFilter(),l=Pe.createGain();s.buffer=Sp,o.type=a,o.frequency.value=e,o.Q.value=t,l.gain.setValueAtTime(r,i),l.gain.exponentialRampToValueAtTime(1e-4,i+n),s.connect(o).connect(l).connect(Gn),_r++,s.onended=()=>{_r--},s.start(i,Math.random()*.5,n+.02)}function Zr(i,{f:e=800,dur:t=.06,gan:n=.2,forma:r="sine"}={}){let a=Pe.createOscillator(),s=Pe.createGain();a.type=r,a.frequency.value=e,s.gain.setValueAtTime(n,i),s.gain.exponentialRampToValueAtTime(1e-4,i+t),a.connect(s).connect(Gn),_r++,a.onended=()=>{_r--},a.start(i),a.stop(i+t+.02)}var mn=(i,e=90)=>gn&&Pe&&Pe.state!=="closed"&&_r<A0&&oT(i,e),d0={revolver(){if(!mn("revolver",150)||(nn("revolver"),wi("clic",{gan:.8,tono:.8})))return;let i=Pe.currentTime;un(i,{f:2600,q:5,dur:.025,gan:.55}),Zr(i,{f:950,dur:.045,gan:.18,forma:"triangle"}),un(i+.035,{f:3400,q:6,dur:.015,gan:.2})},trinquete(i=.5){if(!mn("trinquete",45)||(nn("trinquete"),wi("perilla",{gan:.2+.25*Math.min(1,i),tono:.92+Math.random()*.16})))return;let e=Pe.currentTime;un(e,{f:3200+Math.random()*600,q:7,dur:.012,gan:.06+.14*Math.min(1,i)})},interruptor(){if(!mn("interruptor",90)||(nn("interruptor"),wi("interruptor",{gan:.8})))return;let i=Pe.currentTime;un(i,{f:1800,q:2,dur:.02,gan:.5}),Zr(i,{f:180,dur:.05,gan:.25}),un(i+.012,{f:4200,q:4,dur:.012,gan:.2})},pinza(){if(!mn("pinza",120)||(nn("pinza"),wi("clic",{gan:.6,tono:1.15})))return;let i=Pe.currentTime;un(i,{f:3e3,q:4,dur:.02,gan:.5}),Zr(i,{f:1250,dur:.07,gan:.12,forma:"triangle"}),un(i+.02,{f:5200,q:5,dur:.01,gan:.15})},vidrio(){if(!mn("vidrio",200)||(nn("vidrio"),wi("vidrio",{gan:.6})))return;let i=Pe.currentTime;un(i,{f:3200,q:3,dur:.02,gan:.15,tipo:"bandpass"});for(let[e,t,n]of[[2390,.06,.35],[3710,.035,.25]])Zr(i+.003,{f:e,dur:n,gan:t});un(i+.06,{f:3e3,q:6,dur:.012,gan:.05})},crujido(){if(!mn("crujido",500))return;nn("crujido");let i=Pe.currentTime;for(let e=0;e<14;e++){let t=.02*e+Math.random()*.025;un(i+t,{f:1600+Math.random()*1800,q:1.5,dur:.01+Math.random()*.02,gan:.1+Math.random()*.15,tipo:"bandpass"})}Zr(i,{f:2400,dur:.18,gan:.03})},pesa(){if(!mn("pesa",90)||(nn("pesa"),wi("clic",{gan:.7,tono:.95+Math.random()*.1})))return;let i=Pe.currentTime;un(i,{f:1500,q:4,dur:.018,gan:.45}),Zr(i,{f:620,dur:.05,gan:.14,forma:"triangle"})},tope(i=.6){if(!mn("tope",120))return;nn("tope");let e=Pe.currentTime;un(e,{f:700,q:1.2,dur:.04,gan:.25+.35*Math.min(1,i),tipo:"lowpass"}),Zr(e,{f:140,dur:.07,gan:.2*Math.min(1,i)})},gota(i=.5){if(!mn("gota",70))return;nn("gota");let e=Pe.currentTime,t=Pe.createOscillator(),n=Pe.createGain(),r=900+900*i;t.type="sine",t.frequency.setValueAtTime(r,e),t.frequency.exponentialRampToValueAtTime(r*2.2,e+.05),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.18,e+.005),n.gain.exponentialRampToValueAtTime(1e-4,e+.07),t.connect(n).connect(Gn),t.start(e),t.stop(e+.09)},verter(i=.5){if(!mn("verter",100)||(nn("verter"),wi("agua",{gan:.25+.35*Math.min(1,i),desde:.3+Math.random()*1.6,dur:.32})))return;let e=Pe.currentTime,t=Math.min(1,i);un(e,{f:600+500*t,q:.8,dur:.16,gan:.05+.12*t,tipo:"bandpass"}),Math.random()<.35&&this.gota(.2+Math.random()*.5)},hervor(){if(!mn("hervor",250))return;nn("hervor");let i=Pe.currentTime;for(let e=0;e<3;e++)un(i+Math.random()*.25,{f:300+Math.random()*500,q:3,dur:.03,gan:.12,tipo:"bandpass"})},servir(){if(mn("servir",1200)&&(nn("servir"),!wi("agua",{gan:.6,desde:.25,dur:1.4})))for(let i=0;i<6;i++)un(Pe.currentTime+i*.12,{f:700+Math.random()*500,q:.8,dur:.16,gan:.12,tipo:"bandpass"})},vertido(){if(!mn("vertido",400))return;nn("vertido");let i=Pe.currentTime;un(i,{f:1200,q:.7,dur:.25,gan:.2,tipo:"bandpass"})}};function Ep(i){m0=i,R0()}function R0(){if(!Pe)return;let i=gn&&m0;if(i&&!Ro){let e=Pe.createOscillator(),t=Pe.createOscillator(),n=Pe.createBiquadFilter(),r=Pe.createGain();e.type="sawtooth",e.frequency.value=120,t.type="sine",t.frequency.value=240,n.type="lowpass",n.frequency.value=420,r.gain.setValueAtTime(0,Pe.currentTime),r.gain.linearRampToValueAtTime(.012,Pe.currentTime+.3),e.connect(n),t.connect(n),n.connect(r).connect(Gn),e.start(),t.start(),Ro={o:e,o2:t,g:r},nn("zumbido")}else if(!i&&Ro){let e=Ro,t=Pe.currentTime;Ro=null,e.g.gain.setTargetAtTime(0,t,.05),e.o.stop(t+.3),e.o2.stop(t+.3)}}function Hc(i=10){(window.__vibraciones||(window.__vibraciones=[])).push(i);try{navigator.vibrate?.(i)}catch{}}var as=!1,p0=0;function Qr(i){as=i,clearTimeout(p0),i&&(p0=setTimeout(()=>Qr(!1),6e3)),Mp()}function Mp(){let i=document.getElementById("b-sonido"),e=document.getElementById("volumen")?.parentElement;if(!i||!e)return;let t=gn&&as&&!i.hidden;if(e.hidden=!t,!t)return;let n=i.getBoundingClientRect(),r=e.offsetWidth||220;e.style.top=`${Math.round(n.bottom+6)}px`,e.style.left=`${Math.round(Math.max(8,Math.min(innerWidth-r-8,n.right-r)))}px`}function f0(){let i=document.getElementById("b-sonido");if(!i||document.getElementById("volumen"))return;let e=document.createElement("div"),t=document.createElement("label"),n=document.createElement("input"),r=document.createElement("button");e.className="volumen",e.hidden=!0,e.setAttribute("role","group"),e.setAttribute("aria-label","Sonido"),t.textContent="Volumen",t.htmlFor="volumen",n.type="range",n.id="volumen",n.min="0",n.max="100",n.step="5",n.value=String(Math.round(ea*100)),n.setAttribute("aria-label","Volumen del sonido"),n.addEventListener("input",()=>{KS(+n.value/100),Qr(!0)}),n.addEventListener("change",()=>{mn("prueba-volumen",250)&&wi("clic",{gan:.7})}),r.type="button",r.id="volumen-silenciar",r.textContent="Silenciar",r.addEventListener("click",()=>i.click()),e.append(t,n,r),i.after(e),i.addEventListener("click",a=>{if(gn&&!as){a.stopImmediatePropagation(),a.preventDefault(),Qr(!0);return}if(gn&&as){Qr(!1);return}setTimeout(()=>Qr(gn),0)},!0),addEventListener("pointerdown",a=>{let s=a.target;as&&!e.contains(s)&&!i.contains(s)&&Qr(!1)},!0),addEventListener("keydown",a=>{a.key==="Escape"&&as&&Qr(!1)}),new MutationObserver(Mp).observe(i,{attributes:!0,attributeFilter:["hidden","data-activo"]}),addEventListener("resize",Mp)}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",f0):f0());var C0={abs:Math.abs,min:Math.min,max:Math.max,piso:(i,e=1)=>Math.floor(i/e+1e-9)*e,limitar:(i,e,t)=>Math.min(t,Math.max(e,i))},lT=new Set(["y","o","no"]),P0="A-Za-z_áéíóúñÁÉÍÓÚÑ",wp=`\\w${P0.slice(7)}`,cT=new RegExp(`\\s*(?:(\\d+(?:\\.\\d+)?)(?:\\s*(?:°C|mL|mm|cm|mg|kg|g|L|N)(?![${wp}])|(?![${wp}.]))|([${P0}\\d][${wp}]*)|(==|!=|<=|>=|[<>+\\-−*×/(),±]))`,"y");function hT(i){let e=[],t=cT,n,r=0;for(i=i.trim();r<i.length;){if(t.lastIndex=r,n=t.exec(i),!n||n[0].length===0)return null;for(n[1]!==void 0?e.push({n:+n[1]}):n[2]!==void 0?e.push(lT.has(n[2])?{p:n[2]}:{id:n[2]}):e.push({op:n[3]==="−"?"-":n[3]==="×"?"*":n[3]}),r=t.lastIndex;r<i.length&&/\s/.test(i[r]);)r++}return e}function Ap(i){if(typeof i!="string")return null;let e=hT(i);if(!e||!e.length)return null;let t=0,n=!1,r=()=>e[t],a=(g,m)=>e[t]&&e[t][g]===m;function s(){let g=o();for(;a("p","o");){t++;let m=o(),_=g;g=v=>_(v)||m(v)}return g}function o(){let g=l();for(;a("p","y");){t++;let m=l(),_=g;g=v=>_(v)&&m(v)}return g}function l(){let g=c();if(!a("id","durante"))return g;t++;let m=e[t++],_=m?.id&&/^(\d+(?:\.\d+)?)s$/.exec(m.id);if(_)m={n:+_[1]};else{if(!m||m.n===void 0||!a("id","s"))throw 0;t++}n=!0;let v=null;return x=>{let M=x.__t??globalThis.performance.now();return g(x)?(v??(v=M),M-v>=m.n*1e3):(v=null,!1)}}function c(){if(a("p","no")){t++;let g=c();return m=>!g(m)}return h()}function h(){let g=p(),m=r();if(a("id","entre")){t++;let _=p();if(!a("p","y"))throw 0;t++;let v=p();return x=>{let M=g(x);return M>=_(x)-1e-9&&M<=v(x)+1e-9}}if(m&&["==","!=","<",">","<=",">="].includes(m.op)){t++;let _=p(),v=m.op,x=u();if(x&&(v==="=="||v==="!="))return v==="=="?y=>Math.abs(g(y)-_(y))<=x(y)+1e-9:y=>Math.abs(g(y)-_(y))>x(y)+1e-9;if(x)throw 0;let M=(y,S)=>typeof y=="number"&&typeof S=="number"?Math.abs(y-S)<1e-9:y===S;return{"==":y=>M(g(y),_(y)),"!=":y=>!M(g(y),_(y)),"<":y=>g(y)<_(y)-1e-9,">":y=>g(y)>_(y)+1e-9,"<=":y=>g(y)<=_(y)+1e-9,">=":y=>g(y)>=_(y)-1e-9}[v]}return g}function u(){if(a("op","±"))return t++,p();if(a("op","(")&&e[t+1]?.op==="±"){t+=2;let g=p();if(!a("op",")"))throw 0;return t++,g}return null}function p(){let g=f();for(;a("op","+")||a("op","-");){let m=e[t++].op,_=f(),v=g;g=m==="+"?x=>v(x)+_(x):x=>v(x)-_(x)}return g}function f(){let g=d();for(;a("op","*")||a("op","/");){let m=e[t++].op,_=d(),v=g;g=m==="*"?x=>v(x)*_(x):x=>v(x)/_(x)}return g}function d(){if(a("op","-")){t++;let g=d();return m=>-g(m)}return b()}function b(){let g=e[t++];if(!g)throw 0;if(g.n!==void 0)return()=>g.n;if(g.op==="("){let m=s();if(!a("op",")"))throw 0;return t++,m}if(g.id!==void 0){if(a("op","(")&&C0[g.id]){let _=C0[g.id];t++;let v=[];if(!a("op",")"))for(v.push(s());a("op",",");)t++,v.push(s());if(!a("op",")"))throw 0;return t++,x=>_(...v.map(M=>M(x)))}let m=g.id;return m==="verdadero"||m==="true"?()=>!0:m==="falso"||m==="false"?()=>!1:m==="null"||m==="nulo"?()=>null:_=>m in _?_[m]:m}throw 0}try{let g=s();return t!==e.length?null:(g.durante=n,g)}catch{return null}}var Rp=["secundaria","prepa","examen"],uT=["id","nombre","modelo","variables","partes","controles","guia","cuidado","errores","resultado","prueba"];async function I0(i,e){let t=await fetch(i);if(!t.ok)throw new Error(`No se pudo leer ${i} (${t.status})`);return fT(await t.json(),e)}function L0(i){let e=i.split(/[.:;]/)[0].trim().split(/\s+/);return e.length>5?`${e.slice(0,5).join(" ")}…`:e.join(" ")}var dT=(i="")=>/±\s*[\d.]+\s*(°C|mL|mm|cm|mg|kg|g|L|N)(?![\wáéíóúñ])/.exec(i)?.[1]||"";function pT(){let i=typeof location<"u"?new URLSearchParams(location.search).get("nivel"):null;return Rp.includes(i)?i:"secundaria"}function fT(i,{hechos:e={},formulas:t={},cuando:n={},nivel:r=pT()}={}){let a=uT.filter(S=>!(S in i)),s=[],o=Rp.indexOf(r),l=S=>Rp.indexOf(S.nivel||"secundaria")<=o,c=Object.fromEntries((i.variables||[]).map(S=>[S.id,S.inicial])),h=(i.derivadas||[]).map(S=>{let C=t[S.id]||Ap(S.formula);return!C&&S.la_calcula!=="pagina"&&s.push(`derivada ${S.id}: ${S.formula}`),[S.id,C]});function u(S){let C={...S};for(let[L,A]of h)A&&(C[L]=A(C));return C}let p=(S,C,L,A)=>{if(L)return L;let H=Ap(C);if(!H)return s.push(`${A} ${S}: ${C}`),null;let D=U=>!!H(u(U));return D.durante=H.durante,D},f=Object.fromEntries((i.controles||[]).map(S=>[S.nodo,S.id])),d=(S,C,L)=>{let A=S.id||`${L}${C+1}`,H=p(A,S.se_cumple,e[A],"paso"),D=(S.textos||[]).map((q,O)=>({f:p(`${A}.textos${O+1}`,q.si,null,"texto"),texto:q.texto})).filter(q=>q.f),U=S.pide_respuesta,G=typeof U=="object"&&U?U:{},W=U?{variable:G.variable||"respuesta",unidad:G.unidad??dT(S.se_cumple),etiqueta:G.etiqueta||S.titulo||L0(S.texto),opciones:G.opciones||S.opciones||null,boton:G.boton||null}:null;return{id:A,titulo:S.titulo||L0(S.texto),corto:S.corto,apunta:S.apunta||null,texto:D.length?q=>D.find(O=>O.f(q))?.texto??S.texto:S.texto,control:S.control||(S.apunta?f[S.apunta]||S.apunta:null),hecho:H||(()=>!1),manual:!H,cadaCuadro:!!H?.durante,pide:W}},b=(i.errores||[]).map(S=>({...S,cuenta:S.cuenta_como_error!==!1,f:S.en_esta_pagina===!1?null:p(S.id,S.cuando,n[S.id],"error")})),g=(i.prueba?.retos||[]).filter(l).map(S=>({...S,arranque:S.arranque||{},condiciones:(S.condiciones||[]).map((C,L)=>{let A=typeof C=="string",H=A?C:C.texto,D=!A&&C.se_cumple?p(`${S.id}.${L+1}`,C.se_cumple,null,"reto"):null;return{...A?{}:C,texto:H,f:D,manual:!D}})})),m=(i.guia||[]).map((S,C)=>d(S,C,"paso")),_={antes:(i.cuidado?.antes||[]).map((S,C)=>d(S,C,"antes")),despues:(i.cuidado?.despues||[]).map((S,C)=>d(S,C,"despues")),seguridad:i.cuidado?.seguridad||[]},v=Object.fromEntries([..._.antes,...m,..._.despues].map(S=>[S.id,S])),x=i.orden_guiame||null;for(let S of x||[])v[S]||a.push(`orden_guiame: ${S}`);let{nota:M,...y}=i.arranque_guia||{};return{datos:i,faltan:a,sinEntender:s,id:i.id,nombre:i.nombre,corto:i.nombre_corto||i.nombre,inicial:c,derivar:u,fichas:Object.fromEntries((i.partes||[]).map(S=>[S.nodo,[S.nombre,S.para_que,S.como,S.error]])),orden:(i.partes||[]).map(S=>S.nodo),alias:Object.fromEntries((i.partes||[]).flatMap(S=>(S.otros_nodos||[]).map(C=>[C,S.nodo]))),controles:i.controles||[],controlDe:f,pasos:m,cuidado:_,guiame:x?x.filter(S=>v[S]).map(S=>v[S]):m,arranqueGuia:y,errores:b,resumenErrores:b.filter(S=>S.cuenta).map(S=>[S.id,S.etiqueta||S.id]),preguntas:(i.prueba?.preguntas||[]).filter(l).map(S=>[S.pregunta,S.opciones,S.correcta,S.porque]),retos:g,resultado:i.resultado||{},niveles:i.niveles||{}}}var Hn=i=>document.getElementById(i),Pp=()=>innerWidth<600,vr=i=>!!i&&!i.hidden&&i.getClientRects().length>0,Oo={guia:0,conocer:0,avisos:0},Vc=()=>{let i=Hn("pasos");return vr(i)&&!i.classList.contains("minimizada")},jc=()=>vr(Hn("conocer-banda"))||Hn("b-conocer")?.getAttribute("aria-pressed")==="true";function D0(){let i=Hn("pasos");!Pp()||!Vc()||!Hn("pasos-pastilla")||(i.classList.add("minimizada"),Oo.guia++)}function mT(){if(!Pp()||!jc())return;let i=Hn("b-conocer");i?.getAttribute("aria-pressed")==="true"?(i.click(),Oo.conocer++):vr(Hn("ficha"))&&(Hn("ficha").hidden=!0,Oo.conocer++)}var gT="button, summary, input, select, output, [role=status], [role=slider], [role=toolbar], .lectura, .estado, .barra-estado";function Cp(i){if(!Pp()||!vr(i)||i.closest(".portada, dialog, .cajon"))return;let e=i.offsetParent;if(!e)return;i.style.top="";let t=e.getBoundingClientRect(),n=i.getBoundingClientRect(),r=[...e.querySelectorAll(gT)].filter(o=>!i.contains(o)&&!o.closest(".aviso")&&vr(o)&&!o.closest("[hidden]")).map(o=>o.getBoundingClientRect()).filter(o=>o.width>0&&o.height>0&&o.right>n.left&&o.left<n.right),a=o=>r.some(l=>l.bottom>o-4&&l.top<o+n.height+4);if(!a(n.top))return;let s=t.bottom-n.height-8;for(let o=8;o<=t.height;o+=8)for(let l of[n.top+o,n.top-o])if(!(l<t.top+4||l>s||a(l))){i.style.top=`${Math.round(l-t.top)}px`,Oo.avisos++;return}}var N0=!1;function bT(){if(N0||typeof document>"u"||/[?&]paneles=no\b/.test(location.search))return;N0=!0,window.__paneles=Oo,document.addEventListener("scroll",e=>{let t=e.target;if(!t||!t.classList||!t.classList.contains("cajon-panel"))return;let n=t.querySelector(":scope > .cerrar");n&&(n.style.top=`${t.scrollTop+12}px`)},!0);let i=()=>{let e=Hn("pasos"),t=Hn("conocer-banda"),n=Hn("ficha"),r={guia:Vc(),conocer:jc(),ficha:vr(n)},a=()=>{let l={guia:Vc(),conocer:jc(),ficha:vr(n)};l.guia&&!r.guia?mT():(l.conocer&&!r.conocer||l.ficha&&!r.ficha||l.guia&&(l.conocer||l.ficha))&&D0(),r={guia:Vc(),conocer:jc(),ficha:vr(n)}},s=new MutationObserver(a);for(let l of[e,t,n,Hn("b-conocer")])l&&s.observe(l,{attributes:!0,attributeFilter:["hidden","class","aria-pressed"]});let o=l=>{l.__paneles||(l.__paneles=!0,new MutationObserver(()=>Cp(l)).observe(l,{attributes:!0,attributeFilter:["hidden"],childList:!0,characterData:!0,subtree:!0}),Cp(l))};document.querySelectorAll(".aviso").forEach(o),new MutationObserver(l=>{for(let c of l)for(let h of c.addedNodes)h.nodeType===1&&(h.matches?.(".aviso")&&o(h),h.querySelectorAll?.(".aviso").forEach(o))}).observe(document.body,{childList:!0,subtree:!0}),addEventListener("resize",()=>{a(),document.querySelectorAll(".aviso").forEach(Cp)}),a()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i,{once:!0}):i()}bT();var _T=(i,e,t)=>i.x0<e.x1+t&&i.x1>e.x0-t&&i.y0<e.y1+t&&i.y1>e.y0-t;function O0(i,{zona:e,primero:t=[],sep:n=4,margen:r=3,lugares:a=null}={}){let s=e||{x0:-1/0,y0:-1/0,x1:1/0,y1:1/0},o=d=>t.includes(d.id),l=[...i].sort((d,b)=>o(b)-o(d)||d.x-b.x||d.y-b.y),c=d=>[d.y+n,d.y-n-d.h,d.y+n+d.h+2,d.y-n-2*d.h-2].map(b=>({x:d.x-d.w/2,y:b})),h=d=>(a||c)(d).map((b,g)=>{let m=Math.min(Math.max(b.x,s.x0),Math.max(s.x0,s.x1-d.w));return{x:m,y:b.y,lugar:g,x0:m,y0:b.y,x1:m+d.w,y1:b.y+d.h}}),u=[],p={},f=!1;for(let d of l){let b=h(d),g=b.filter(_=>_.y0>=s.y0&&_.y1<=s.y1),m=(g.length?g:b).find(_=>u.every(v=>!_T(_,v,r)));if(m)u.push(m),p[d.id]={x:m.x,y:m.y,lugar:m.lugar};else if(o(d)){let _=g[0]||b[0];u.push(_),p[d.id]={x:_.x,y:_.y,lugar:_.lugar},f=!0}else p[d.id]=null,f=!0}if(f)for(let d of i)o(d)||(p[d.id]=null);return p}var F0=!1;function vT({cada:i=120}={}){if(F0||typeof document>"u"||/[?&]rotulos=no\b/.test(location.search))return;F0=!0;let e=document.createElement("style");e.textContent=".rotulo.kit-encimado { visibility: hidden !important; }",document.head.append(e);let t=null,n=0;addEventListener("pointerdown",s=>{t={x:s.clientX,y:s.clientY,t:performance.now()}},!0);let r=window.__rotulos={vistos:0,corridos:0,escondidos:0};function a(s){if(requestAnimationFrame(a),s-n<i)return;n=s;let o=document.getElementById("rotulos");if(!o||o.hidden||!o.getClientRects().length)return;let l=o.getBoundingClientRect(),c=[],h=new Map,u=0;for(let d of o.querySelectorAll(".rotulo")){if(d.hidden||d.style.display==="none"){d.classList.remove("kit-encimado");continue}let b=d.getBoundingClientRect();if(!b.width||!b.height)continue;let g=d.__kx||0,m=d.__ky||0,_="r"+u++;c.push({id:_,x:b.left-g+b.width/2,y:b.top-m,w:b.width,h:b.height}),h.set(_,d)}if(r.vistos=c.length,r.corridos=0,r.escondidos=0,!c.length)return;let p=[];for(let d of c)h.get(d.id).matches(".elegida, .del-paso, [data-elegida]")&&p.push(d.id);if(t&&s-t.t<4e3){let d=null,b=90;for(let g of c){let m=Math.hypot(g.x-t.x,g.y-20-t.y);m<b&&(b=m,d=g.id)}d&&!p.includes(d)&&p.push(d)}let f=O0(c,{zona:{x0:l.left+2,y0:l.top,x1:l.right-2,y1:l.bottom},primero:p,margen:2,lugares:d=>[0,1,2,3].map(b=>({x:d.x-d.w/2,y:d.y+b*(d.h+3)}))});for(let d of c){let b=h.get(d.id),g=f[d.id];if(b.classList.toggle("kit-encimado",!g),!g){r.escondidos++;continue}let m=Math.round(g.x-(d.x-d.w/2)),_=Math.round(g.y-d.y);(m||_)&&r.corridos++,(m!==(b.__kx||0)||_!==(b.__ky||0))&&(b.__kx=m,b.__ky=_,b.style.translate=m||_?`${m}px ${_}px`:"")}}requestAnimationFrame(a)}vT();var Ai=i=>document.getElementById(i),U0=(i,e,t)=>Math.min(t,Math.max(e,i));function B0(i){Ai("ficha-titulo").textContent=i[0],Ai("ficha-sirve").textContent=i[1],Ai("ficha-uso").textContent=i[2],Ai("ficha-error").textContent=i[3],Ai("ficha").hidden=!1}function z0({partes:i,parteDe:e,parteEn:t,camara:n,lienzo:r,escena:a,zonaLibre:s,titulo:o,activo:l=()=>!0,cambio:c=()=>{},grosor:h=.0015}){let u=rs(),p=new lr({color:u.uniforms.uColor.value}),f=null,d={nombre:null,t:0,i:0,f:.4};function b(x){if(f?.nombre===x)return;g();let M=i[x];if(!M)return;let y=[];M.traverse(A=>{A.isMesh&&A.material.userData?.tipo&&e(A)===x&&y.push(A)});let S=[],C=new Map;for(let A of y){if(A.material.userData.tipo==="vidrio"){let H=new Br(new Fa(A.geometry,30),p);H.renderOrder=3,A.add(H),S.push(H)}else{let H=$r(A,h,u);H.renderOrder=3,S.push(H)}if(A.material.isShaderMaterial){if(!C.has(A.material)){let H=A.material.clone();H.uniforms.uSol=Jr,H.uniforms.uAtenuar={value:0},C.set(A.material,H)}A.userData.materialOriginal=A.material,A.material=C.get(A.material)}}let L=[];M.traverse(A=>{A.userData?.cvJunta&&A.material.uniforms?.uElegida&&e(A)===x&&(A.material.uniforms.uElegida.value=1,L.push(A))}),f={nombre:x,base:y,extras:S,juntas:L},Ai("etiqueta").textContent=o(x),c()}function g(){if(f){for(let x of f.extras)x.parent?.remove(x),x.isLineSegments&&x.geometry.dispose();for(let x of f.juntas)x.material.uniforms.uElegida.value=0;for(let x of f.base)x.userData.materialOriginal&&(x.material.dispose(),x.material=x.userData.materialOriginal,delete x.userData.materialOriginal);f=null,Ai("etiqueta").hidden=!0,Ai("etiqueta-linea").toggleAttribute("hidden",!0)}}function m(x,M){let y=1/0,S=1/0,C=-1/0,L=-1/0;for(let A=0;A<8;A++){let H=new w(A&1?x.max.x:x.min.x,A&2?x.max.y:x.min.y,A&4?x.max.z:x.min.z).project(n),D=(H.x+1)/2*M.width,U=(1-H.y)/2*M.height;y=Math.min(y,D),C=Math.max(C,D),S=Math.min(S,U),L=Math.max(L,U)}return{x0:y,y0:S,x1:C,y1:L}}function _(){let x=new bt;for(let M of f.base)x.expandByObject(M);return x}function v(){let x=Ai("etiqueta"),M=Ai("etiqueta-linea");if(!f||!l()){x.hidden=!0,M.toggleAttribute("hidden",!0);return}let y=_(),S=y.getCenter(new w).project(n),{r:C,arriba:L,abajo:A}=s(),H=a.getBoundingClientRect(),D=(S.x+1)/2*C.width,U=(1-S.y)/2*C.height;if(S.z>1||D<0||D>C.width||U<0||U>C.height){x.hidden=!0,M.toggleAttribute("hidden",!0);return}x.hidden=!1,M.toggleAttribute("hidden",!1);let G=x.offsetWidth,W=x.offsetHeight,q=8,O=26,j=m(y,C),oe=(Fe,ae)=>Fe+d.f*(ae-Fe),ce=[{lx:j.x1+O+G/2,ly:U,aire:C.width-q-(j.x1+O+G),dx:oe(D,j.x1),dy:U},{lx:j.x0-O-G/2,ly:U,aire:j.x0-O-G-q,dx:oe(D,j.x0),dy:U},{lx:D,ly:j.y0-O-W/2,aire:j.y0-O-W-L,dx:D,dy:oe(U,j.y0)},{lx:D,ly:j.y1+O+W/2,aire:A-(j.y1+O+W),dx:D,dy:oe(U,j.y1)}],Te=Fe=>[U0(Fe.lx,G/2+q,C.width-G/2-q),U0(Fe.ly,L+W/2,Math.max(L+W/2,A-W/2))],$=performance.now();if(d.nombre!==f.nombre||$-d.t>250){let Fe=z=>{let[K,te]=Te(z);return[-.4,0,.4].every(F=>!t({clientX:C.left+K+F*G,clientY:C.top+te}))},ae=(z,K)=>K.aire>z.aire?K:z,pe=ce.map((z,K)=>({q:z,i:K})).filter(z=>z.q.aire>=0),N=pe.filter(z=>Fe(z.q)),Q=z=>z.find(K=>K.i<2)||(z.length?z.reduce((K,te)=>ae(K.q,te.q)===te.q?te:K):null),T=Q(N)||Q(pe);d.i=T?T.i:ce.indexOf(ae(ae(ce[0],ce[1]),ae(ce[2],ce[3])));let E=ce[d.i],I=d.i===0?j.x1:d.i===1?j.x0:D,X=d.i<2?U:d.i===2?j.y0:j.y1;d.f=[.4,.6,.2,0,.8].find(z=>t({clientX:C.left+D+z*(I-D),clientY:C.top+U+z*(X-U)})===f.nombre)??.4,d.nombre=f.nombre,d.t=$,ce[d.i]={...E,dx:D+d.f*(I-D),dy:U+d.f*(X-U)}}let he=ce[d.i],[de,ue]=Te(he);x.dataset.lado=String(ce.indexOf(he));let be=C.left-H.left,fe=C.top-H.top;x.style.left=`${be+de}px`,x.style.top=`${fe+ue}px`;let ve=M.querySelector("line"),De=M.querySelector("circle");ve.setAttribute("x1",String(de)),ve.setAttribute("y1",String(ue)),ve.setAttribute("x2",String(he.dx)),ve.setAttribute("y2",String(he.dy)),De.setAttribute("cx",he.dx),De.setAttribute("cy",he.dy)}return{seleccionar:b,quitar:g,colocar:v,caja:_,rectPantalla:m,material:u,actual:()=>f}}function xT(i){let e=/-?\d+(?:[.,]\d+)?|-?[.,]\d+/.exec(String(i).replace(/\s+/g,""));return e?parseFloat(e[0].replace(",",".")):NaN}function Wc(i,e){let t=document.createElement("form");t.className="kit-respuesta",t.noValidate=!0;let n=document.createElement("p");n.className="kit-respuesta-nota",n.setAttribute("role","alert"),n.hidden=!0;let r=u=>{n.textContent=u||"",n.hidden=!u},a=u=>{let p=e(u);return typeof p=="string"?r(p):p!==!1&&(r(""),t.reset()),p};if(i.opciones?.length){let u=document.createElement("div");u.className="kit-respuesta-ops",u.setAttribute("role","group"),u.setAttribute("aria-label",i.etiqueta);for(let p of i.opciones){let f=document.createElement("button");f.type="button",f.className="boton",f.textContent=String(p),f.dataset.valor=String(p),f.addEventListener("click",()=>a(p)),u.append(f)}return t.append(u,n),t.addEventListener("submit",p=>p.preventDefault()),t}let s=document.createElement("label");s.className="kit-respuesta-campo";let o=document.createElement("span");o.className="kit-respuesta-etiqueta",o.textContent=i.etiqueta;let l=document.createElement("input");l.type="text",l.inputMode="decimal",l.autocomplete="off",l.placeholder="0.0",l.setAttribute("aria-label",i.unidad?`${i.etiqueta} en ${i.unidad}`:i.etiqueta),l.className="kit-respuesta-valor";let c=document.createElement("span");c.className="kit-respuesta-unidad",c.textContent=i.unidad||"",s.append(o,l,c);let h=document.createElement("button");return h.type="submit",h.className="boton principal",h.textContent=i.boton||"Responder",t.append(s,h,n),t.addEventListener("submit",u=>{u.preventDefault();let p=xT(l.value);if(!Number.isFinite(p)){r(`Escribe el número${i.unidad?` en ${i.unidad}`:""}, por ejemplo 12.4`),l.focus();return}a(p)}),t}var xr=i=>document.getElementById(i),k0=(i,e)=>typeof i?.texto=="function"?i.texto(e):i?.texto??"";function G0({pasos:i,sesion:e,listo:t,alListo:n,alCambiarPaso:r,responder:a,arranque:s,aplicar:o}){let l={activa:!1,paso:0,marcados:0,usado:{}};function c(f){l.activa=f,l.paso=0,l.marcados=0,l.usado={};let d=xr("paso-acciones");d&&(d.dataset.paso=""),f&&o&&o({...s||{}})}function h(f){if(!l.activa)return;for(;l.paso<i.length&&i[l.paso].hecho(f);)l.paso++;let d=Math.min(l.paso+1,i.length),b=l.paso>=i.length;xr("paso-num").textContent=b?"¡Listo!":`Paso ${d} de ${i.length}`,b&&n?.(),xr("paso-texto").textContent=b?t:k0(i[l.paso],f);let g=b?null:i[l.paso],m=g?.acciones,_=xr("paso-acciones");if(_.dataset.paso!==String(b?-1:l.paso)){_.dataset.paso=String(b?-1:l.paso);let v=(m||[]).map(([x,M])=>{let y=document.createElement("button");return y.type="button",y.className="boton",y.textContent=x,y.addEventListener("click",M),y});g?.pide&&a&&v.push(Wc(g.pide,x=>a(g.pide.variable,x,g))),_.replaceChildren(...v),_.hidden=!v.length}l.paso>l.marcados&&(e?.pasos(l.paso-l.marcados),l.marcados=l.paso),xr("pasos-barra-txt").textContent=`${d}/${i.length}`,xr("pasos-relleno").style.width=`${Math.min(l.paso,i.length)/i.length*100}%`,xr("pasos-pastilla").textContent=b?"¡Listo!":`Paso ${d} · ${i[l.paso].titulo}`,r?.(l.paso),document.querySelectorAll("#pasos-lista li").forEach((v,x)=>{v.dataset.estado=x<l.paso?"hecho":x===l.paso?"actual":"",v.setAttribute("aria-label",`${x+1}. ${i[x].titulo}${x<l.paso?" (hecho)":""}`)})}function u(f){let d=i[l.paso];return d?{paso:d,n:l.paso+1,de:i.length,texto:k0(d,f),control:typeof d.control=="function"?d.control(f):d.control,sentido:d.sentido?.(f)??0,cadaCuadro:!!d.cadaCuadro}:null}function p(f=xr("pasos-lista")){f.replaceChildren(...i.map((d,b)=>{let g=document.createElement("li");return g.textContent=d.titulo,g.dataset.corto=d.corto||d.titulo,g.dataset.k=String(b),g}))}return{G:l,reiniciar:c,evaluar:h,actual:u,llenarLista:p,pasos:i}}var qc=i=>{let e=Math.ceil(i/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function H0(i,e=[]){let t=()=>({inicio:Date.now(),pasos:0,errores:Object.fromEntries(e.map(a=>[a,0])),preguntas:{bien:0,total:0},examenes:[],retos:[]}),n=null;try{n=JSON.parse(localStorage.getItem(i))}catch{}(!n||typeof n!="object"||!n.errores)&&(n=t());let r=()=>{try{localStorage.setItem(i,JSON.stringify(n))}catch{}};return{datos:()=>n,pasos(a){n.pasos+=a,r()},error(a){n.errores[a]=(n.errores[a]||0)+1,r()},pregunta(a){n.preguntas.total++,a&&n.preguntas.bien++,r()},examen(a,s){n.examenes.push({bien:a,de:s}),r()},reto(a){n.retos.push(a),r()},anotar(a,s){(n[a]||(n[a]=[])).push(s),r()},guardar:r,reiniciar(){n=t(),r()}}}function V0(i,e,t){let n=Math.max(0,Math.round((Date.now()-i.inicio)/6e4)),r=i.retos.filter(o=>o.ok),a=r.length?Math.min(...r.map(o=>o.ms)):null,s=i.examenes[i.examenes.length-1];return[["Tiempo de la sesión",n<1?"menos de 1 min":`${n} min`],["Pasos de Guíame completados",String(i.pasos)],...e.map(([o,l])=>[l,String(i.errores[o]||0)]),["Preguntas contestadas bien",`${i.preguntas.bien} de ${i.preguntas.total}`],[`Último examen (${t} preguntas)`,s?`${s.bien} de ${s.de}`:"—"],["Retos: intentos / logrados",`${i.retos.length} / ${r.length}`],["Mejor tiempo del reto",a===null?"—":qc(a)]]}function j0(i,e){i.replaceChildren(...e.map(([t,n])=>{let r=document.createElement("div"),a=document.createElement("dt"),s=document.createElement("dd");return a.textContent=t,s.textContent=n,r.append(a,s),r}))}var si=i=>document.getElementById(i);function Vn(i,e,t=!1){let n=document.createElement("button");return n.type="button",n.className="boton"+(t?" principal":""),n.textContent=i,n.addEventListener("click",e),n}function W0({preguntas:i,reto:e,retos:t,sesion:n,abrirResumen:r,perfecto:a,repaso:s,vibrar:o=()=>{},aplicar:l,barajar:c=!1,campo:h=null}){let u={i:0,aciertos:0},p={activo:!1,t0:0,reloj:0,i:0},f=t?.length?t:e?[e]:[],d=()=>f[p.i],b=new Proxy({},{get:(U,G)=>d()?.[G]});function g(U=!0,G="preguntas"){si("prueba").hidden=!U,U&&(G==="preguntas"&&(u.i=0,u.aciertos=0,m()),si("prueba-cerrar").focus())}function m(){let[U,G,W,q]=i[u.i],O=si("prueba-cuerpo"),j=document.createElement("p");j.className="prueba-num",j.textContent=`Pregunta ${u.i+1} de ${i.length}`;let oe=document.createElement("p");oe.className="prueba-pregunta",oe.textContent=U,oe.id="prueba-q";let ce=document.createElement("div");ce.className="prueba-ops",ce.setAttribute("role","group"),ce.setAttribute("aria-labelledby","prueba-q");let Te=document.createElement("p");Te.className="prueba-explica",Te.hidden=!0;let $=document.createElement("div");$.className="prueba-botones";let he=G.map((de,ue)=>ue);if(c)for(let de=he.length-1;de>0;de--){let ue=Math.floor(Math.random()*(de+1));[he[de],he[ue]]=[he[ue],he[de]]}he.forEach(de=>{let ue=G[de],be=document.createElement("button");be.type="button",be.className="prueba-op",be.textContent=ue,be.dataset.k=String(de),be.addEventListener("click",()=>{let fe=de===W;fe&&u.aciertos++,n?.pregunta(fe),ce.querySelectorAll("button").forEach(De=>{De.disabled=!0,+De.dataset.k===W&&(De.dataset.estado="bien")}),fe||(be.dataset.estado="mal"),Te.textContent=(fe?"¡Correcto! ":`No: es «${G[W]}». `)+q,Te.hidden=!1;let ve=u.i===i.length-1;$.replaceChildren(Vn(ve?"Ver resultado":"Siguiente",()=>{ve?_():(u.i++,m())},!0)),$.querySelector("button").focus()}),ce.appendChild(be)}),$.append(Vn("Saltar al reto",v)),u.i===0&&r&&$.append(Vn("Resumen de la sesión",()=>{g(!1),r(!0)})),O.replaceChildren(j,oe,ce,Te,$)}function _(){n?.examen(u.aciertos,i.length);let U=document.createElement("p");U.className="prueba-resultado",U.textContent=`${u.aciertos} de ${i.length} bien`;let G=document.createElement("p");G.className="prueba-explica",G.textContent=u.aciertos===i.length?a:s;let W=document.createElement("div");W.className="prueba-botones",W.append(Vn("Reto práctico",v,!0),Vn("Repetir preguntas",()=>g(!0))),si("prueba-cuerpo").replaceChildren(U,G,W)}function v(){let U=document.createElement("p");U.className="prueba-pregunta",U.textContent=b.titulo;let G=document.createElement("p");G.className="prueba-explica",G.textContent=b.texto;let W=document.createElement("div");W.className="prueba-botones",W.append(Vn(b.boton,A,!0));let q=[U,G,W];if(f.length>1){let O=document.createElement("p");O.className="prueba-num",O.textContent=`Reto ${p.i+1} de ${f.length}`,q.unshift(O),W.append(Vn("Otro reto",()=>{L(p.i+1),v()}))}si("prueba-cuerpo").replaceChildren(...q)}let x=null,M=null,y=document.documentElement;function S(){M?.disconnect(),M=null,x?.remove(),x=null,y.style.removeProperty("--reto-alto")}function C(){S();let U=d(),G=U?.pide;if(!h||!G)return;x=document.createElement("section"),x.id="kit-reto-campo",x.className="kit-reto-campo",x.setAttribute("aria-label","Respuesta del reto");let W=document.createElement("p");W.className="paso-texto",W.textContent=U.datos?.texto||U.texto;let q=document.createElement("div");q.className="kit-reto-respuesta",q.append(Wc({etiqueta:G.etiqueta,unidad:G.unidad,opciones:G.opciones,boton:G.boton||"Listo"},j=>h.alResponder(G.variable,j,U))),x.append(W,q),(h.contenedor||document.querySelector(".acciones")||document.body).prepend(x);let O=()=>{x&&y.style.setProperty("--reto-alto",`${x.offsetHeight+10}px`)};O(),typeof ResizeObserver=="function"&&(M=new ResizeObserver(O),M.observe(x))}function L(U){return!p.activo&&f.length&&(p.i=(U%f.length+f.length)%f.length),d()}function A(){g(!1),l&&d().arranque&&l({...d().arranque}),d().empezar?.(d()),Object.assign(p,{activo:!0,t0:performance.now()}),si("reto-reloj").hidden=!1,clearInterval(p.reloj),p.reloj=setInterval(()=>{let U=b.limite-(performance.now()-p.t0);si("reto-reloj").textContent=`Reto · ${qc(Math.max(0,U))}`,si("reto-reloj").classList.toggle("poco",U<2e4),U<=0&&D(!1,b.fueraDeTiempo,"tiempo")},250),C(),d().alEmpezar?.(d())}function H(U,{final:G=!1}={}){if(!p.activo)return null;let W=(d().condiciones||[]).find(q=>q.f&&!q.f(U));return W?G?(D(!1,`Faltó: ${W.texto.charAt(0).toLowerCase()}${W.texto.slice(1)}.`,"condicion"),!1):null:(D(!0),!0)}function D(U,G="",W=U?"logrado":"tiempo"){if(!p.activo)return;let q=performance.now()-p.t0;p.activo=!1,clearInterval(p.reloj),si("reto-reloj").hidden=!0,S();let O=d();n?.reto({ok:U,ms:Math.round(q),motivo:W,...O.id?{reto:O.id}:{}});let j=document.createElement("p");j.className="prueba-resultado",j.textContent=U?`¡Lo lograste en ${qc(q)}!`:"Esta vez no";let oe=document.createElement("p");oe.className="prueba-explica",oe.textContent=U?typeof O.bien=="function"?O.bien(q):O.bien:G;let ce=document.createElement("div");ce.className="prueba-botones",U&&f.length>1?ce.append(Vn("Siguiente reto",()=>{L(p.i+1),v()},!0),Vn("Repetir reto",A)):ce.append(Vn("Repetir reto",A,!0)),ce.append(Vn("Cerrar",()=>g(!1))),n&&r&&ce.append(Vn("Resumen de la sesión",()=>{g(!1),r(!0)})),si("prueba-cuerpo").replaceChildren(j,oe,ce),si("prueba").hidden=!1,ce.querySelector("button").focus(),U&&o(30)}return{abrir:g,mostrarReto:v,empezarReto:A,terminarReto:D,revisar:H,irReto:L,actual:d,retos:f,reto:p,estado:u,campo:()=>x}}var yT=(i,e,t)=>Math.min(t,Math.max(e,i));function q0(i,e,t){let n=(o,l,c)=>{let h=o*Math.PI/180,u=f=>(50+f*Math.sin(h)).toFixed(2),p=f=>(50-f*Math.cos(h)).toFixed(2);return`<line x1="${u(l)}" y1="${p(l)}" x2="${u(c)}" y2="${p(c)}"/>`},r="",a="";if(e.continua)for(let o=0;o<24;o++)r+=n(o*15,42.5,o%6?45.5:48);else for(let o=0;o<=10;o++)r+=n(-135+27*o,42.5,o%5?45.5:48.5);for(let o=0;o<20;o++)a+=n(o*18,31,35.5);let s=document.createElement("div");return s.className="perilla",s.dataset.control=e.id,s.tabIndex=0,s.setAttribute("role","slider"),s.setAttribute("aria-label",e.aria),s.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="aro" cx="50" cy="50" r="48"/><g class="marca">${r}</g>
      <g class="giro"><circle class="cuerpo" cx="50" cy="50" r="38"/><g class="moleteado">${a}</g><line class="indice" x1="50" y1="16" x2="50" y2="28"/></g>
      <circle class="centro" cx="50" cy="50" r="7"/></svg><span class="perilla-nombre">${e.nombre}</span><span class="perilla-valor"></span>`,i.appendChild(s),MT(s,e.id,t),s}function MT(i,e,t){let n=null,r=()=>{n=null,i.classList.remove("activa")};i.addEventListener("pointerdown",a=>{if(n||!t.activo())return;a.preventDefault();let s=i.querySelector("svg").getBoundingClientRect(),o=s.left+s.width/2,l=s.top+s.height/2,c=performance.now();n={id:a.pointerId,cx:o,cy:l,x0:a.clientX,y0:a.clientY,uy:a.clientY,a:Math.atan2(a.clientY-l,a.clientX-o),t:c,tu:c,v:0,circulo:!1,movio:!1},t.empezar?.(e,"mano"),i.classList.add("activa");try{i.setPointerCapture(a.pointerId)}catch{}}),i.addEventListener("pointermove",a=>{if(!n||a.pointerId!==n.id||!t.activo())return;let s=performance.now(),o=Math.max(1,s-n.tu),l=Math.atan2(a.clientY-n.cy,a.clientX-n.cx);if(!n.movio&&Math.hypot(a.clientX-n.x0,a.clientY-n.y0)>6){n.movio=!0;let c=n.x0-n.cx,h=n.y0-n.cy,u=Math.hypot(c,h),p=a.clientX-n.x0,f=a.clientY-n.y0;n.circulo=u>20&&Math.abs(-h*p+c*f)>1.2*Math.abs(c*p+h*f)}if(n.movio){let c;if(n.circulo){let h=l-n.a;h>Math.PI&&(h-=2*Math.PI),h<-Math.PI&&(h+=2*Math.PI),c=h*45}else c=n.uy-a.clientY;t.mover(e,c),n.v=n.v*.6+c/o*.4}n.a=l,n.uy=a.clientY,n.tu=s}),i.addEventListener("pointerup",a=>{if(!n||a.pointerId!==n.id)return;let s=n;if(r(),!s.movio){t.tocar&&performance.now()-s.t<700&&t.tocar(e);return}performance.now()-s.tu<80&&Math.abs(s.v)>.05&&t.soltar?.(e,s.v)}),i.addEventListener("pointercancel",a=>{n&&a.pointerId===n.id&&r()}),i.addEventListener("lostpointercapture",a=>{n&&a.pointerId===n.id&&setTimeout(()=>{n&&n.id===a.pointerId&&r()},0)}),i.addEventListener("wheel",a=>{t.activo()&&(a.preventDefault(),t.empezar?.(e,"rueda"),t.mover(e,yT(-a.deltaY*(a.deltaMode===1?8:.25),-40,40)))},{passive:!1}),i.addEventListener("keydown",a=>{let s={ArrowUp:6,ArrowRight:6,ArrowDown:-6,ArrowLeft:-6}[a.key];s?(a.preventDefault(),t.empezar?.(e,"tecla"),t.mover(e,s)):t.tocar&&(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),t.tocar(e))})}function Xc(i,e,t,n){i.querySelector(".giro").setAttribute("transform",`rotate(${e.toFixed(1)} 50 50)`),i.querySelector(".perilla-valor").textContent=t,i.setAttribute("aria-valuetext",n)}var X0=i=>typeof i=="number"&&Number.isFinite(i);var Fo=1e-6;function K0(i,e,t,n){let r=!1;X0(n)&&i[1]<n+e&&(i[1]=n+e,r=!0);for(let a=0;a<2;a++){let s=!1;for(let o=0;o<t.length;o++){let l=t[o];if(!l)continue;let c=l.y+l.alto+e-i[1],h=i[1]-(l.y-e);if(!(c>Fo)||!(h>Fo))continue;let u=i[0]-l.x,p=i[2]-l.z,f,d=0,b=0;if(l.tipo===0){let m=l.hx+e-Math.abs(u),_=l.hz+e-Math.abs(p);if(!(m>Fo)||!(_>Fo))continue;m<_?(f=m,d=u<0?-1:1):(f=_,b=p<0?-1:1)}else{let m=Math.sqrt(u*u+p*p);if(f=l.r+e-m,!(f>Fo))continue;m>1e-9?(d=u/m,b=p/m):d=1}let g=!X0(n)||l.y-e>=n+e;c<=f&&(c<=h||!g)?i[1]+=c:g&&h<f&&h<c?i[1]-=h:(i[0]+=d*f,i[2]+=b*f),s=r=!0}if(!s)break}return r}var ST=[new w(0,1,0),new w(1,.35,0).normalize(),new w(-.3,.4,1).normalize()],TT=["#vistas",".barra","#pasos","#b-sonido"],ET=[".acciones","#pista",".zona-conocer","#reto-reloj","#kit-reto-campo","#pasos"],Y0=["#pasos"];function J0({camara:i,controles:e,lienzo:t,mallas:n,lejos:r,volver:a,activo:s=()=>!0,libre:o=()=>!0,margen:l=1.25,pegado:c=.028,marco:h=!1,cambio:u=()=>{}}){let p={a:0,b:0,ta:0,tb:0,t:-1e9,puesto:!1,aspecto:0};function f(){let B=t.getBoundingClientRect();if(!B.width||!B.height)return null;let Y=k=>{let ct=document.querySelector(k);if(!ct||ct.hidden||ct.closest("[hidden]"))return null;let xt=ct.getBoundingClientRect(),Je=B.left+B.width*.3,Kt=B.right-B.width*.3;return xt.width&&xt.height&&xt.right>Je&&xt.left<Kt&&xt.bottom>B.top&&xt.top<B.bottom?xt:null},le=B.top+B.height*.5,me=k=>(k.top+k.bottom)/2,Ae=k=>{let ct=0,xt=B.height;for(let Je of TT){let Kt=Y0.includes(Je);if(Kt&&!k)continue;let rn=Y(Je);rn&&(Kt?me(rn)<le:rn.top-B.top<B.height*.5)&&(ct=Math.max(ct,rn.bottom-B.top+6))}for(let Je of ET){let Kt=Y0.includes(Je);if(Kt&&!k)continue;let rn=Y(Je);rn&&(Kt?me(rn)>=le:rn.bottom-B.top>B.height*.5)&&(xt=Math.min(xt,rn.top-B.top-6))}return{a:ct,b:xt}},ze=Ae(!0);return ze.b-ze.a<B.height*.3&&(ze=Ae(!1)),ze.b-ze.a<B.height*.3?{a:0,b:B.height}:ze}function d(){let B=t.clientWidth,Y=t.clientHeight;if(!(!B||!Y)){if(p.a<=.5&&Math.abs(p.b-Y)<=.5)i.clearViewOffset(),i.aspect=B/Y,p.puesto=!1;else{let le=Math.max(1,p.b-p.a);i.aspect=B/le,i.setViewOffset(B,le,0,-p.a,B,Y),p.puesto=!0}p.aspecto=i.aspect,i.updateProjectionMatrix(),u()}}function b(B){if(B-p.t>160){p.t=B;let Ae=f();Ae&&(p.b||(p.a=Ae.a,p.b=Ae.b),p.ta=Ae.a,p.tb=Ae.b)}let Y=(Ae,ze)=>Math.abs(Ae-ze)<.5,le=Y(p.a,p.ta)?p.ta:p.a+(p.ta-p.a)*.22,me=Y(p.b,p.tb)?p.tb:p.b+(p.tb-p.b)*.22;(le!==p.a||me!==p.b||Math.abs(i.aspect-p.aspecto)>1e-6)&&(p.a=le,p.b=me,d())}function g(){p.a=0,p.b=0,p.t=-1e9,p.puesto&&(i.clearViewOffset(),p.puesto=!1)}let m=new xi,_=new w,v=new w,x=new bt,M={rescates:0,sacadas:0,cajasRotas:0,dobles:0,encuadres:0,agarres:0,selecciones:0},y=!1,S=0,C=0,L=-1e9,A=null,H=null,D=-1/0,U=null,G=-1/0,W=[0,0,0];e.zoomToCursor=!0,t.addEventListener("pointerdown",B=>{e.enablePan=B.pointerType==="mouse"},{capture:!0});let q=new w(1e9,0,0);function O(){e.maxDistance=Math.max(e.minDistance*2,r()*l)}function j(B,Y,le){v.subVectors(Y,B);let me=v.length();return m.set(B,v.divideScalar(me)),m.near=0,m.far=me,m.intersectObjects(le,!1).length}function oe(B=n(),Y=i.position){if(!B.length)return!1;for(let le of ST)if(_.copy(Y).addScaledVector(le,4),j(_,Y,B)<=j(Y,_,B))return!1;return!0}function ce(B=n()){return B.length?(i.getWorldDirection(v),m.set(i.position,v),m.near=0,m.far=c,m.intersectObjects(B,!1).length>0):!1}function Te(){let B=n(),Y=new bt,le=new w,me=new xi,Ae={dentro:null,pegada:null};for(let ze of B){if(Y.setFromObject(ze),Y.isEmpty())continue;let k=Y.max.x-Y.min.x>.03&&Y.max.z-Y.min.z>.03;Y.getCenter(le),me.set(le.clone().setY(Y.max.y+.05),new w(0,-1,0));let ct=me.intersectObject(ze,!1)[0];me.set(le.clone().setY(Y.min.y-.05),new w(0,1,0));let xt=me.intersectObject(ze,!1)[0];if(ct){if(!Ae.pegada&&k&&(Ae.pegada={p:[ct.point.x+5e-4,ct.point.y+.012,ct.point.z],t:[ct.point.x,ct.point.y-.2,ct.point.z]}),!Ae.dentro&&xt&&ct.point.y-xt.point.y>.004){let Je=ct.point.clone().lerp(xt.point,.5);oe(B,Je)&&(Ae.dentro={p:Je.toArray(),t:[Je.x+.1,Je.y-.08,Je.z+.08]})}if(Ae.dentro&&Ae.pegada)break}}return Ae}let $=(B,Y)=>!!o({clientX:B,clientY:Y}),he=()=>i.position.distanceTo(e.target);function de(B){if(h&&b(B),A){pt(B);return}if(B-L>2e3){L=B,x.makeEmpty();for(let le of n())x.expandByObject(le);x.isEmpty()?D=-1/0:(D=x.min.y,x.expandByScalar(x.getSize(_).length()*.1),x.min.y=D)}if(!x.isEmpty()&&!(Number.isFinite(x.min.lengthSq())&&Number.isFinite(x.max.lengthSq()))&&(x.makeEmpty(),D=-1/0,M.cajasRotas++),x.isEmpty()||e.target.clamp(x.min,x.max),U){let le=null;try{le=U()}catch{}Array.isArray(le)&&(W[0]=i.position.x,W[1]=i.position.y,W[2]=i.position.z,K0(W,Math.max(.012,(i.near||.01)*1.5),le,G)&&(i.position.set(W[0],W[1],W[2]),i.lookAt(e.target),M.sacadas++,u()))}if(y||!s()||B-S<220||(S=B,q.distanceToSquared(i.position)<1e-10&&!C))return;q.copy(i.position);let Y=n();ue()||oe(Y)||ce(Y)?++C>=2&&(C=0,M.rescates++,a()):C=0}let ue=()=>i.position.y<D-1e-4;e.addEventListener("start",()=>{y=!0,A=null}),e.addEventListener("end",()=>{y=!1,q.set(1e9,0,0)});let be=new Set,fe=null,ve=null;t.addEventListener("pointerdown",B=>{be.add(B.pointerId),fe=be.size===1?{x:B.clientX,y:B.clientY,t:performance.now(),id:B.pointerId}:null,be.size>1&&(ve=null)});let De=B=>{be.delete(B.pointerId),fe?.id===B.pointerId&&(fe=null)};t.addEventListener("pointercancel",De),t.addEventListener("pointerup",B=>{let Y=fe;De(B);let le=performance.now();if(!Y||Y.id!==B.pointerId||le-Y.t>300||Math.hypot(B.clientX-Y.x,B.clientY-Y.y)>10){ve=null;return}let me=B.pointerType==="mouse";if(ve&&le-ve.t<380&&Math.hypot(B.clientX-ve.x,B.clientY-ve.y)<36){if(ve=null,H?.ocupada())return;if(!me&&E){F();return}if(!me&&Q(B.clientX,B.clientY)){re(B.clientX,B.clientY);return}let Ae=me?Re(B.clientX,B.clientY):null;(Ae||o(B))&&setTimeout(()=>{s()!==!1&&(Ae?nt(Ae):(M.dobles++,a()))},0);return}ve={x:B.clientX,y:B.clientY,t:le}});let Fe=20,ae=rs("#2f7fd0"),pe=()=>document.getElementById("b-conocer")?.getAttribute("aria-pressed")==="true",N=(B,Y)=>document.elementFromPoint(B,Y)===t,Q=(B,Y)=>!pe()&&!$(B,Y),T=null,E=null,I=new Set;function X(B,Y){for(let le=5;le<=Fe;le+=5)for(let me=0;me<12;me++){let Ae=B+le*Math.cos(me*Math.PI/6),ze=Y+le*Math.sin(me*Math.PI/6);if(N(Ae,ze)&&Q(Ae,ze))return[Ae,ze]}return null}function z(B,Y,le,me,Ae=Y.timeStamp){let ze=new PointerEvent(B,{pointerId:Y.pointerId,pointerType:Y.pointerType,isPrimary:Y.isPrimary,clientX:le,clientY:me,button:Y.button,buttons:B==="pointerup"||B==="pointercancel"?0:1,pressure:Y.pressure,width:Y.width,height:Y.height,bubbles:!0,cancelable:!0,composed:!0});Object.defineProperty(ze,"timeStamp",{value:Ae}),t.dispatchEvent(ze)}let K=B=>{B.stopImmediatePropagation(),B.cancelable&&B.preventDefault()},te=B=>B.isTrusted&&B.pointerType!=="mouse";function F(){if(E){for(let B of E.hulls)B.removeFromParent();E=null,u()}}function re(B,Y){let le=t.getBoundingClientRect();m.near=0,m.far=1/0,m.setFromCamera(new ne((B-le.left)/le.width*2-1,-(Y-le.top)/le.height*2+1),i);let me=m.intersectObjects(n(),!1)[0];if(!me)return;F();let Ae=Se(me.object);E={o:Ae,malla:me.object,local:me.object.worldToLocal(me.point.clone()),hulls:[]},Ae.traverse(ze=>{ze.isMesh&&ze.visible&&ze.material?.visible!==!1&&ze.raycast===Ct.prototype.raycast&&E.hulls.push($r(ze,.0018,ae))});for(let ze of E.hulls)ze.renderOrder=3;M.selecciones++,u()}function ge(){let B=E.malla.localToWorld(E.local.clone()).project(i),Y=t.getBoundingClientRect();return B.z>1?null:[Y.left+(B.x+1)/2*Y.width,Y.top+(1-B.y)/2*Y.height]}addEventListener("pointerdown",B=>{if(!te(B)||(I.add(B.pointerId),B.target!==t)||H?.atiende(B))return;if(I.size>1){if(T&&!T.espera&&!T.movio&&z("pointercancel",T.ev0,T.ev0.clientX+T.dx,T.ev0.clientY+T.dy),T&&(T.espera||!T.movio)){let Ae=T;T=null,z("pointerdown",Ae.ev0,Ae.ev0.clientX,Ae.ev0.clientY)}return}let Y=B.clientX,le=B.clientY;if(Q(Y,le))return;let me=X(Y,le);if(me){K(B),M.agarres++,T={ev0:B,dx:me[0]-Y,dy:me[1]-le,espera:!1},z("pointerdown",B,me[0],me[1]);return}E&&(K(B),T={ev0:B,dx:0,dy:0,espera:!0})},!0),addEventListener("pointermove",B=>{if(!(!T||!te(B)||B.pointerId!==T.ev0.pointerId)){if(K(B),!T.movio&&Math.hypot(B.clientX-T.ev0.clientX,B.clientY-T.ev0.clientY)>6&&(T.movio=!0),T.espera){if(Math.hypot(B.clientX-T.ev0.clientX,B.clientY-T.ev0.clientY)<=6)return;let Y=E&&ge();if(!Y){T=null;return}T.espera=!1,T.dx=Y[0]-T.ev0.clientX,T.dy=Y[1]-T.ev0.clientY,M.agarres++,z("pointerdown",T.ev0,Y[0],Y[1],B.timeStamp)}z("pointermove",B,B.clientX+T.dx,B.clientY+T.dy)}},!0);let ye=B=>{if(!te(B)||(I.delete(B.pointerId),!T||B.pointerId!==T.ev0.pointerId))return;K(B);let Y=T;if(T=null,Y.espera){B.type==="pointerup"&&F();return}z(B.type,B,B.clientX+Y.dx,B.clientY+Y.dy)};addEventListener("pointerup",ye,!0),addEventListener("pointercancel",ye,!0);let se=new bt,qe=B=>se.setFromObject(B).isEmpty()?0:se.getSize(_).length();function Se(B){se.makeEmpty();for(let me of n())se.expandByObject(me);let Y=se.isEmpty()?0:se.getSize(_).length(),le=B;for(;le.parent&&!le.parent.isScene;)le=le.parent;if(Y&&qe(le)>Y*.6)for(le=B;le.parent&&!le.parent.isScene&&qe(le.parent)<Y*.3;)le=le.parent;return le}function Re(B,Y){let le=t.getBoundingClientRect();m.near=0,m.far=1/0,m.setFromCamera(new ne((B-le.left)/le.width*2-1,-(Y-le.top)/le.height*2+1),i);let me=m.intersectObjects(n(),!1)[0];return me?Se(me.object):null}function pt(B){let Y=A;Y.inicio==null&&(Y.inicio=B);let le=Y.dur?Math.min(1,(B-Y.inicio)/Y.dur):1,me=1-Math.pow(1-le,3);i.position.lerpVectors(Y.p0,Y.p,me),e.target.lerpVectors(Y.t0,Y.t,me),i.lookAt(e.target),le>=1&&(A=null,Lp(e)),u()}function nt(B){let Y=Ce({objetos:[B],margen:.8});if(!Y)return;let le=Math.max(Y.d,e.minDistance*1.02),me=i.position.clone().sub(e.target).normalize();M.encuadres++,xe({p:Y.t.clone().addScaledVector(me,le),t:Y.t})}function xe(B,Y=450){e.dispatchEvent({type:"start"}),e.dispatchEvent({type:"end"}),A={p0:i.position.clone(),t0:e.target.clone(),p:B.p.clone(),t:B.t.clone(),inicio:null,dur:Y},u()}function ke(B){let Y=t.getBoundingClientRect(),le=1/0,me=1/0,Ae=-1/0,ze=-1/0;i.updateMatrixWorld();for(let k of vt([B])){Ze.copy(k).project(i);let ct=Y.left+(Ze.x+1)/2*Y.width,xt=Y.top+(1-Ze.y)/2*Y.height;le=Math.min(le,ct),Ae=Math.max(Ae,ct),me=Math.min(me,xt),ze=Math.max(ze,xt)}return[le,me,Ae,ze]}let Ue=new Ot,Ze=new w,it=new bt;function Tt(B=[]){let Y=t.getBoundingClientRect(),le=f()||{a:0,b:Y.height};for(let me of B)for(let Ae of document.querySelectorAll(me)){if(Ae.hidden||Ae.closest("[hidden]"))continue;let ze=Ae.getBoundingClientRect();!ze.width||!ze.height||ze.bottom<=Y.top||ze.top>=Y.bottom||((ze.top+ze.bottom)/2<Y.top+Y.height/2?le.a=Math.max(le.a,ze.bottom-Y.top+6):le.b=Math.min(le.b,ze.top-Y.top-6))}return le.b-le.a<Y.height*.3?{a:0,b:Y.height}:le}let vt=B=>{let Y=[];for(let le of B)if(le&&(it.setFromObject(le),!it.isEmpty()))for(let me=0;me<8;me++)Y.push(new w(me&1?it.max.x:it.min.x,me&2?it.max.y:it.min.y,me&4?it.max.z:it.min.z));return Y};function Ce({objetos:B=n(),dir:Y=null,margen:le=.92,evitar:me=[]}={}){let Ae=vt(B);if(!Ae.length)return null;let ze=new bt().setFromPoints(Ae),k=ze.getCenter(new w),ct=Y?new w(...Y).normalize():i.position.clone().sub(e.target).normalize(),xt=t.clientWidth,Je=t.clientHeight,Kt=Tt(me),rn=Math.max(1,Kt.b-Kt.a);Ue.fov=i.fov,Ue.aspect=xt/rn,Ue.near=.005,Ue.far=50,Ue.updateProjectionMatrix();let la=hi=>{let an=qn=>(Ue.position.copy(hi).addScaledVector(ct,qn),Ue.lookAt(hi),Ue.updateMatrixWorld(),Ae.every(En=>(Ze.copy(En).project(Ue),Ze.z<1&&Math.abs(Ze.x)<=le&&Math.abs(Ze.y)<=le))),ui=.02,Wn=20;for(let qn=0;qn<36;qn++){let En=(ui+Wn)/2;an(En)?Wn=En:ui=En}return an(Wn),Wn},Ci=k.clone(),On=la(Ci);for(let hi=0;hi<4;hi++){let an=1/0,ui=-1/0,Wn=1/0,qn=-1/0;for(let Qo of Ae)Ze.copy(Qo).project(Ue),an=Math.min(an,Ze.x),ui=Math.max(ui,Ze.x),Wn=Math.min(Wn,Ze.y),qn=Math.max(qn,Ze.y);let En=(an+ui)/2,gs=(Wn+qn)/2;if(Math.abs(En)<.01&&Math.abs(gs)<.01)break;let bs=2*Math.tan(ai.degToRad(Ue.fov)/2)*On,Cr=new w().setFromMatrixColumn(Ue.matrixWorld,0),Zo=new w().setFromMatrixColumn(Ue.matrixWorld,1);Ci.addScaledVector(Cr,En*bs*Ue.aspect/2).addScaledVector(Zo,gs*bs/2),On=la(Ci)}let ci=h?f()||{a:0,b:Je}:{a:0,b:Je},ms=Math.max(1,ci.b-ci.a);if(Math.abs(Kt.a-ci.a)>.5||Math.abs(Kt.b-ci.b)>.5){On=On*ms/rn;let hi=new w().setFromMatrixColumn(Ue.matrixWorld,1),an=2*Math.tan(ai.degToRad(i.fov)/2)*On;Ci.addScaledVector(hi,((Kt.a+Kt.b)/2-(ci.a+ci.b)/2)/ms*an)}return On*1.02>e.maxDistance&&(e.maxDistance=On*1.05),{p:Ci.clone().addScaledVector(ct,On),t:Ci,d:On}}function Qe({objetos:B=n(),evitar:Y=[],holgura:le=2}={}){let me=t.getBoundingClientRect(),Ae=Tt(Y),ze=[];i.updateMatrixWorld();for(let k of B)if(k)for(let ct of vt([k])){Ze.copy(ct).project(i);let xt=(Ze.x+1)/2*me.width,Je=(1-Ze.y)/2*me.height;if(Ze.z>1||xt<-le||xt>me.width+le||Je<Ae.a-le||Je>Ae.b+le){ze.push(k.name||"(sin nombre)");break}}return ze}return O(),Object.assign(M,{limites:O,revisar:de,sinMarco:g,dentro:oe,pegada:ce,bajoLaMesa:ue,suelo:()=>D,posesDePrueba:Te,libreEn:$,distancia:he,marco:()=>({a:p.a,b:p.b}),medirMarco:f,verTodo:Ce,cortadas:Qe,mallas:n,objetoDe:Se,objetoEn:Re,pantallaDe:ke,ir:xe,viajando:()=>!!A,seleccion:()=>E?.o.name??null,soltarSeleccion:F,conMano:B=>{H=B},conSolidos:(B,Y)=>{U=typeof B=="function"?B:null,G=typeof Y=="number"?Y:-1/0}})}var f2=new ur,m2=new w;function Lp(i){let e=i.object,t=e.position.clone(),n=i.target.clone(),r=i.enableDamping;i.enableDamping=!1,i.update(),e.position.copy(t),i.target.copy(n),i.update(),e.lookAt(n),i.enableDamping=r}var $i=new Ot;function Ip(i,e,t,n=.9){let r=new bt;for(let p of e)p&&r.expandByObject(p);if(r.isEmpty())return null;let a=r.getCenter(new w),s=new w(...t).normalize(),o=[];for(let p=0;p<8;p++)o.push(new w(p&1?r.max.x:r.min.x,p&2?r.max.y:r.min.y,p&4?r.max.z:r.min.z));$i.fov=i.fov,$i.aspect=i.aspect,$i.near=.005,$i.far=20,$i.updateProjectionMatrix();let l=new w,c=p=>($i.position.copy(a).addScaledVector(s,p),$i.lookAt(a),$i.updateMatrixWorld(),o.every(f=>(l.copy(f).project($i),l.z<1&&Math.abs(l.x)<=n&&Math.abs(l.y)<=n))),h=.02,u=5;for(let p=0;p<32;p++){let f=(h+u)/2;c(f)?u=f:h=f}return{p:a.clone().addScaledVector(s,u),t:a,d:u}}function $0(i){let e=new Set,t=!1;i.addEventListener("pointerdown",r=>{t||(r.isPrimary&&e.clear(),e.add(r.pointerId))},!0);let n=r=>e.delete(r.pointerId);return addEventListener("pointerup",n,!0),addEventListener("pointercancel",n,!0),{reenviando:()=>t,otros:r=>[...e].some(a=>a!==r.pointerId),pasarAOrbita({id:r,x:a,y:s},o="touch"){t=!0;try{i.dispatchEvent(new PointerEvent("pointerdown",{pointerId:r,pointerType:o,isPrimary:!0,clientX:a,clientY:s,button:0,buttons:1,bubbles:!0,cancelable:!0}))}catch{}finally{t=!1}}}}function Z0(i,e){return Object.fromEntries(e.map(t=>[t,i[t]]))}var Np=40,_2=new xi,v2=new ne,yr=new w,x2=new bt,y2=new Qt;var Dp=new w,Q0=new w;function eb(i,e,t){if(i.updateMatrixWorld(),yr.copy(t).applyMatrix4(i.matrixWorldInverse).z>=0)return 0;let n=e.getBoundingClientRect();return Q0.setFromMatrixColumn(i.matrixWorld,0).normalize().multiplyScalar(.01),yr.copy(t).project(i),Dp.copy(t).add(Q0).project(i),Math.hypot((Dp.x-yr.x)/2*n.width,(Dp.y-yr.y)/2*n.height)/.01}function tb(i,e,t){let n=e.getBoundingClientRect();return yr.copy(t).project(i),yr.z>1?null:{x:n.left+(yr.x+1)/2*n.width,y:n.top+(1-yr.y)/2*n.height}}function nb(i,e=null){if(!i.length)return null;let t=n=>e!=null&&(Array.isArray(e)?e.includes(n.id):n.id===e)?0:1;return[...i].sort((n,r)=>{if(t(n)!==t(r))return t(n)-t(r);if(!!n.directo!=!!r.directo)return n.directo?-1:1;if(n.directo){let a=n.tamPx||0,s=r.tamPx||0;return Math.abs(a-s)>.15*Math.max(a,s)?a-s:(n.dist??0)-(r.dist??0)}return(n.distPx??0)-(r.distPx??0)})[0]}var ib=new Set,rb=window.__avisosError||(window.__avisosError=[]),Op="",Zi=null,os=null,wT=/ResizeObserver loop|^Script error\.?$|AbortError|The play\(\) request was interrupted|NotAllowedError/,AT=i=>i==null?"error desconocido":typeof i=="string"?i:`${i.name&&i.name!=="Error"?`${i.name}: `:""}${i.message||String(i)}`;function qt(i,e=""){let t=AT(i),n=`${e?`${e}: `:""}${t}`.slice(0,160);return(window.__errores||(window.__errores=[])).push(t),ib.has(n)||(ib.add(n),console.error(`[${Op||"kit"}] ${e}`,i),wT.test(t))?!1:(rb.push(n),sb(),!0)}function ab(i=""){if(Op=i,window.__avisosInstalados)return;window.__avisosInstalados=!0,addEventListener("error",t=>{let n=t.target;if(n&&n!==window&&n.nodeType===1){let r=n.currentSrc||n.src||n.href||"";r&&qt(`no cargó ${String(r).split("/").pop().split("?")[0]}`,"carga");return}qt(t.error||t.message||"error","página")},!0),addEventListener("unhandledrejection",t=>qt(t.reason,"promesa"));let e=0;addEventListener("webglcontextlost",()=>{clearTimeout(e),e=setTimeout(()=>qt("la vista 3D se apagó y no volvió (contexto WebGL perdido)","3D"),4e3)},!0),addEventListener("webglcontextrestored",()=>clearTimeout(e),!0)}function sb(){if(!document.body){addEventListener("DOMContentLoaded",sb,{once:!0});return}if(!Zi){document.getElementById("aviso-error")?.remove(),Zi=document.createElement("div"),Zi.id="aviso-error",Zi.setAttribute("role","alert"),Zi.style.cssText="position:fixed;left:8px;right:8px;top:8px;z-index:2147483000;max-width:560px;margin:0 auto;padding:10px 12px;background:#fff8e6;color:#3a2a10;border:2px solid #b3541e;border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.35);font:14px/1.35 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;";let e=document.createElement("strong");e.textContent="Algo falló en este dispositivo. Toma captura de pantalla y mándala.",e.style.cssText="display:block;margin:0 34px 6px 0;",os=document.createElement("div"),os.style.cssText="font:12px/1.35 ui-monospace,Menlo,Consolas,monospace;word-break:break-word;max-height:30vh;overflow:auto;";let t=document.createElement("button");t.type="button",t.textContent="✕",t.setAttribute("aria-label","Cerrar el aviso"),t.style.cssText="position:absolute;top:4px;right:4px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:18px;cursor:pointer;",t.addEventListener("click",()=>{Zi.hidden=!0}),Zi.append(e,os,t),document.body.append(Zi)}os.textContent="";for(let e of rb.slice(-4)){let t=document.createElement("div");t.textContent=`• ${e}`,os.append(t)}let i=document.createElement("div");i.style.opacity=".75",i.textContent=`${Op||"instrumento"} · ${RT()}`,os.append(i),Zi.hidden=!1}function RT(){let i=navigator.userAgent||"",e=/(?:iPhone OS|CPU OS) ([\d_]+)/.exec(i),t=/Android [\d.]+/.exec(i)?.[0]||(e?`iOS ${e[1].replace(/_/g,".")}`:/Windows|Mac OS X|Linux|CrOS/.exec(i)?.[0]||"?"),n=/(CriOS|FxiOS|EdgA?|SamsungBrowser|Firefox|Chrome)\/[\d]+/.exec(i)?.[0]||/Version\/[\d.]+.*Safari/.exec(i)?.[0]?.replace(/Version\/([\d.]+).*/,"Safari/$1")||"?";return`${t} · ${n} · ${innerWidth}×${innerHeight} @${+(devicePixelRatio||1).toFixed(2)}`}var ob=1.25,Fp=160,Kc=i=>i>=.5?1.25:ob;function lb({holgura:i=1.25,cuadros:e=160}={}){ob=Math.max(1,i),Fp=Math.max(8,e|0)}var ls=new Map,Up=0;function CT(i,e){let t=ls.get(i);if(!t&&(t={img:new Image,listo:!1,uso:0},t.img.decoding="async",t.img.onload=()=>{t.listo=!0,e?.()},t.img.onerror=()=>{t.falla=!0,qt(`no cargó un cuadro de la foto (${i.split("/").slice(-3,-2)[0]||"mosaico"})`,"carga")},t.img.src=i,ls.set(i,t),ls.size>Fp)){let n=[...ls.entries()].sort((r,a)=>r[1].uso-a[1].uso).slice(0,ls.size-Fp);for(let[r,a]of n)a.uso<Up&&(a.img.onerror=null,a.img.src="",ls.delete(r))}return t.uso=Up,t}function cb(i,e){let t={dir:i,listo:!1,info:null,vista:null,w:0,h:0},n=i.split("/").pop();return fetch(`${i}/info.json`).then(r=>{if(!r.ok)throw new Error(`HTTP ${r.status}`);return r.json()}).then(r=>{t.info=r,t.w=r.w,t.h=r.h;let a=new Image;a.decoding="async",a.onload=()=>{t.vista=a,t.listo=!0,e?.()},a.onerror=()=>{t.falla=!0,qt(`no cargó la foto (${n})`,"carga")},a.src=`${i}/vista.webp`}).catch(r=>{t.falla=!0,qt(`no cargó la foto (${n}): ${r?.message||r}`,"carga")}),t.nivel=r=>{let{niveles:a}=t.info;for(let s=a.length-1;s>=0;s--)if(r*2**a[s].n<=Kc(r))return a[s];return a[0]||null},t.dibujar=(r,{z:a,ox:s,oy:o,W:l,H:c,fx:h=1,fy:u=1,nitidez:p=1,sinVista:f=!1})=>{if(!t.listo)return!1;Up++;let d=a*p,b=2**t.info.vista.n;if(r.save(),r.translate(s,o),r.scale(h,u),f||r.drawImage(t.vista,0,0,t.vista.width*b*a,t.vista.height*b*a),d*b<=Kc(d))return r.restore(),!0;let g=t.nivel(d);if(!g)return r.restore(),!0;let m=2**g.n,_=t.info.tam,v=[(0-s)/(h*a),(l-s)/(h*a)],x=[(0-o)/(u*a),(c-o)/(u*a)],M=Math.max(0,Math.min(...v)),y=Math.min(t.w,Math.max(...v)),S=Math.max(0,Math.min(...x)),C=Math.min(t.h,Math.max(...x));if(y<=M||C<=S)return r.restore(),!0;let L=Math.floor(M/m/_),A=Math.min(g.cols-1,Math.floor(y/m/_)),H=Math.floor(S/m/_),D=Math.min(g.filas-1,Math.floor(C/m/_));for(let U=L;U<=A;U++)for(let G=H;G<=D;G++){let W=CT(`${i}/${g.n}/${U}-${G}.webp`,e);if(!W.listo)continue;let q=U*_*m*a,O=G*_*m*a;r.drawImage(W.img,q,O,W.img.naturalWidth*m*a+.5,W.img.naturalHeight*m*a+.5)}return r.restore(),!0},t}var Yc=["ligera","media","alta"],Jc={ligera:{dpr:1,antialias:!1,contornoMin:.006,dprCampo:1,grano:!1,sombras:!1,lejos:.6,texturas:512,holgura:2,cuadros:24},media:{dpr:1.5,antialias:!0,contornoMin:0,dprCampo:1.5,grano:!0,sombras:!1,lejos:1.5,texturas:1024,holgura:1.5,cuadros:80},alta:{dpr:2,antialias:!0,contornoMin:0,dprCampo:2,grano:!0,sombras:!0,lejos:1/0,texturas:2048,holgura:1.25,cuadros:160}},PT=1e3/24,LT=1e3/12,IT=45,DT=250,NT=3e3;function OT(i){try{let e=i?.getExtension("WEBGL_debug_renderer_info");return String(e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):i?.getParameter(i.RENDERER)||"")}catch{return""}}var FT=/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i,UT=/mali-(4|t[6-8])|adreno \(tm\) (3\d\d|4[0-2]\d|50\d)|powervr (sgx|rogue ge8)|intel.*hd graphics( [2-5]\d{2,3})?\b/i;function BT(){try{let i=document.createElement("canvas");i.width=i.height=1;let e=i.getContext("webgl2")||i.getContext("webgl");return e&&queueMicrotask(()=>e.getExtension("WEBGL_lose_context")?.loseContext()),e}catch{return null}}function zT({gl:i,nav:e=globalThis.navigator||{}}={}){let t=OT(i),n=e.deviceMemory,r=e.hardwareConcurrency||4,a=!!e.connection?.saveData,s="alta",o="equipo con memoria y tarjeta suficientes";return FT.test(t)?(s="ligera",o=`dibujo por software (${t})`):n&&n<=2?(s="ligera",o=`memoria de ${n} GB`):UT.test(t)?(s="ligera",o=`tarjeta de gama baja (${t})`):(n&&n<=4||r<=4||a)&&(s="media",o=a?"ahorro de datos":n&&n<=4?`memoria de ${n} GB`:`${r} núcleos`),{nivel:s,razon:o,gpu:t,mem:n??null,nucleos:r}}function hb({renderer:i,alCambiar:e,buscar:t=globalThis.location?.search||""}={}){let n=new URLSearchParams(t).get("calidad"),r=Yc.includes(n)?n:null,a=zT({gl:i?.getContext?.()||BT()}),s={nivel:r||a.nivel,forzada:!!r,deteccion:a,historia:[{nivel:r||a.nivel,razon:r?"?calidad= en el enlace":a.razon,t:0}],get p(){return Jc[s.nivel]},dpr(d=globalThis.devicePixelRatio||1){return Math.min(d,Jc[s.nivel].dpr)},dprCampo(d=globalThis.devicePixelRatio||1){return Math.min(d,Jc[s.nivel].dprCampo)},poner:u,bajar:p,cuadro:f,cps:0},o=0,l=[],c=0;function h(d=!1){let b=Jc[s.nivel];if(lb({holgura:b.holgura,cuadros:b.cuadros}),!d)try{e?.(b,s)}catch(g){console.warn("calidad:",g)}}function u(d,b=""){return!Yc.includes(d)||d===s.nivel?!1:(s.nivel=d,s.historia.push({nivel:d,razon:b,t:Math.round(performance.now())}),h(),!0)}function p(d="cuadros lentos"){let b=Yc.indexOf(s.nivel);return b>0?u(Yc[b-1],d):!1}function f(d=performance.now()){let b=d-o;if(o=d,!(b>0)||b>DT||(l.push(b),l.length<IT))return;let g=[...l].sort((_,v)=>_-v),m=g[g.length>>1];s.cps=Math.round(1e3/m),l=[],!(s.forzada||d-c<NT)&&(m>LT&&s.nivel!=="ligera"?(c=d,u("ligera",`${s.cps} cuadros por segundo`)):m>PT&&(c=d,p(`${s.cps} cuadros por segundo`)))}return h(!0),globalThis.__calidad=s,s}function ub(i,e){let t=0;return i?.traverse?.(n=>{for(let r of[].concat(n.material||[]))for(let a of["map","normalMap","roughnessMap","emissiveMap","aoMap"]){let s=r[a],o=s?.image,l=o?.width||0,c=o?.height||0;if(!l||Math.max(l,c)<=e||s.userData?.cvLimitada)continue;let h=e/Math.max(l,c),u=document.createElement("canvas");u.width=Math.max(1,Math.round(l*h)),u.height=Math.max(1,Math.round(c*h)),u.getContext("2d").drawImage(o,0,0,u.width,u.height),s.image=u,s.userData={...s.userData,cvLimitada:!0},s.needsUpdate=!0,t++}}),t}function Bp(i,e){let t=0;return i?.traverse?.(n=>{if(n.userData?.cvContornoJunto){n.material.uniforms.uMinRadio.value=e>0?e:0;return}if(!n.userData?.cvContorno)return;let r=n.geometry;if(!r)return;r.boundingSphere||r.computeBoundingSphere();let a=n.scale.clone();n.getWorldScale(a);let s=r.boundingSphere.radius*Math.max(a.x,a.y,a.z),o=!(e>0&&s<e);n.visible!==o&&(n.visible=o),o||t++}),t}function db(i,e,t){var r,a;if(!i||!e)return;if(!i.userData.cvDetalles||i.userData.cvDetallesN!==i.children.length){let s=[];i.traverse(o=>{(o.userData?.cv_detalle||/_detalle/.test(o.name))&&s.push(o)}),i.userData.cvDetalles=s,i.userData.cvDetallesN=i.children.length}let n=e.position;for(let s of i.userData.cvDetalles)(r=s.userData).cvVisible??(r.cvVisible=s.visible),s.visible=s.userData.cvVisible&&(t===1/0||s.getWorldPosition((a=s.userData).cvPos||(a.cvPos=s.position.clone())).distanceTo(n)<t)}function pb({contenedor:i,camara:e,lienzo:t}){let n=document.createElement("div");n.className="kit-senal",n.hidden=!0,n.setAttribute("aria-hidden","true"),n.innerHTML='<svg viewBox="0 0 40 48"><path d="M20 4v30M8 24l12 14 12-14"/></svg>',i.appendChild(n);let r=new w,a=[],s=[],o=null,l=null,c=0;function h(b){l=null,cancelAnimationFrame(c),delete n.dataset.viaja,o=b&&b.length?b:null,o||(n.hidden=!0)}function u(b){let g=typeof b=="function"?b():b;if(!g)return null;if(g.getBoundingClientRect){if(g.hidden||g.closest?.("[hidden]"))return null;let m=g.getBoundingClientRect();return m.width||m.height?{x:m.left+m.width/2,y:m.top}:null}return Number.isFinite(g.x)&&Number.isFinite(g.y)?g:null}function p(b,{hacia:g=null,ciclo:m=1700}={}){if(o=null,cancelAnimationFrame(c),l=b?{que:b,hacia:g,ciclo:m,t0:performance.now()}:null,!l){n.hidden=!0,delete n.dataset.viaja;return}n.dataset.viaja=g?"1":"0";let _=()=>{l&&(f(),c=requestAnimationFrame(_))};_()}function f(b=performance.now()){let g=u(l.que),m=l.hacia?u(l.hacia):null;if(!g){n.hidden=!0;return}let _=g.x,v=g.y-6;if(m){let y=(b-l.t0)%l.ciclo/l.ciclo,S=Math.min(1,Math.max(0,(y-.15)/.6)),C=S*S*(3-2*S);_=g.x+(m.x-g.x)*C,v=g.y-6+(m.y-g.y)*C}let x=(n.parentElement||i).getBoundingClientRect(),M=22;_=Math.min(x.right-M,Math.max(x.left+M,_)),v=Math.min(x.bottom-4,Math.max(x.top+50,v)),n.hidden=!1,n.style.left=`${_-x.left}px`,n.style.top=`${v-x.top}px`,n.style.setProperty("--giro","0deg")}function d(){if(l){f();return}if(!o||!e||!t){n.hidden=!0;return}a.length=0;for(let A of o)A.traverse(H=>{var G;let D=H.geometry;if(!D?.attributes?.position)return;D.boundingBox||D.computeBoundingBox();let U=D.boundingBox;if(!U.isEmpty()){H.updateWorldMatrix(!0,!1);for(let W=0;W<8;W++){let q=s[G=a.length]||(s[G]=new w);a.push(q.set(W&1?U.max.x:U.min.x,W&2?U.max.y:U.min.y,W&4?U.max.z:U.min.z).applyMatrix4(H.matrixWorld))}}});if(!a.length){n.hidden=!0;return}let b=t.getBoundingClientRect(),g=(n.parentElement||i).getBoundingClientRect();if(!b.width||!b.height){n.hidden=!0;return}let m=1/0,_=-1/0,v=1/0,x=-1/0,M=0;for(let A of a){if(r.copy(A).project(e),r.z>1){M++;continue}let H=(r.x+1)/2*b.width,D=(1-r.y)/2*b.height;m=Math.min(m,H),_=Math.max(_,H),v=Math.min(v,D),x=Math.max(x,D)}if(M===a.length){n.hidden=!0;return}let y=(m+_)/2,S=Math.max(v-10,(v+x)/2-24),C=0,L=30;if(y<L||y>b.width-L||S<L+26||S>b.height-L){let A=b.width/2,H=b.height/2,D=Math.min(b.width-L,Math.max(L,y)),U=Math.min(b.height-L,Math.max(L+26,S));(D!==y||U!==S+0)&&(C=Math.atan2(S-H,y-A)*180/Math.PI-90),y=D,S=U}n.hidden=!1,n.style.left=`${b.left-g.left+y}px`,n.style.top=`${b.top-g.top+S}px`,n.style.setProperty("--giro",`${C}deg`)}return{apuntar:h,apuntar2D:p,colocar:d,el:n,en2D:()=>!!l}}function Zc(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var Ft=Math.PI*2,$c=(()=>{let i=Zc(11),e=[{o:[.28,-1.15],a:[-.55,-1.05,-1.35],l:[1.05,1,.95]},{o:[.3,-.55],a:[.15,.55,.75],l:[1.15,1.1,1]},{o:[.28,0],a:[.75,1.15,1.35],l:[1.35,1.35,1.2]}],t=Array.from({length:70},()=>{let n=i()<.6,r=i()*Ft,a=Math.sqrt(i());return n?[Math.cos(r)*.85*a,2.1+Math.sin(r)*1.1*a,r]:[Math.cos(r)*.55*a,-2.25+Math.sin(r)*.55*a,r]});return{patas:e,pelos:t}})();function fb(i,e,t,n){let[r,a]=[e.o[0]*t,e.o[1]];return i.beginPath(),i.moveTo(r,a),e.a.forEach((s,o)=>{r+=Math.cos(s)*e.l[o]*t,a+=Math.sin(s)*e.l[o],i.lineTo(r,a)}),i.lineWidth=n,i.stroke(),[r,a]}function kT(i,e){i.beginPath(),i.moveTo(.22*e,-2.75),i.lineTo(.95*e,-3.35),i.quadraticCurveTo(1*e,-3.75,.7*e,-4.3),i.lineWidth=.11,i.stroke(),i.beginPath(),i.ellipse(.66*e,-4.36,.09,.16,.4*e,0,Ft),i.fill()}function GT(i,e,t){i.lineCap=i.lineJoin="round";let n=e==="trasluz";if(t===0){i.strokeStyle=i.fillStyle=n?"#000":"#4a3128";for(let a of[1,-1]){for(let s of $c.patas)fb(i,s,a,.13);kT(i,a)}if(!n){i.strokeStyle="rgba(230,200,190,.35)";for(let a of[1,-1])for(let s of $c.patas)fb(i,s,a,.035)}return}let r=(a,s,o,l,c,h)=>{if(i.beginPath(),a(),n){i.fillStyle="#000",i.fill();return}let u=i.createRadialGradient(l-h*.35,c-h*.4,h*.1,l,c,h*1.15);u.addColorStop(0,s),u.addColorStop(1,o),i.fillStyle=u,i.fill()};r(()=>i.ellipse(0,2.15,.92,1.18,0,0,Ft),"#6c6870","#1f1c22",0,2.15,1.1),r(()=>i.ellipse(0,.95,.3,.26,0,0,Ft),"#c0722a","#6a3510",0,.95,.3),r(()=>i.ellipse(0,.55,.22,.24,0,0,Ft),"#c0722a","#6a3510",0,.55,.25),r(()=>{i.moveTo(0,-1.55),i.bezierCurveTo(.5,-1.5,.48,-.75,.33,-.45),i.bezierCurveTo(.26,-.1,.32,.2,.18,.38),i.lineTo(-.18,.38),i.bezierCurveTo(-.32,.2,-.26,-.1,-.33,-.45),i.bezierCurveTo(-.48,-.75,-.5,-1.5,0,-1.55)},"#f7c04a","#c27a18",0,-.6,.9),r(()=>{i.moveTo(-.62,-1.75),i.quadraticCurveTo(-.72,-2.4,-.55,-2.85),i.lineTo(.55,-2.85),i.quadraticCurveTo(.72,-2.4,.62,-1.75),i.quadraticCurveTo(0,-1.55,-.62,-1.75)},"#f59a3a","#b0501a",0,-2.3,.75),i.strokeStyle=i.fillStyle=n?"#000":"#5a2a12";for(let a of[1,-1])i.beginPath(),i.moveTo(.42*a,-2.82),i.quadraticCurveTo(.45*a,-3.15,.08*a,-3.18),i.lineWidth=.12,i.stroke();if(n){i.strokeStyle="#000",i.lineWidth=.025;for(let[a,s,o]of $c.pelos)i.beginPath(),i.moveTo(a,s),i.lineTo(a+Math.cos(o)*.22,s+Math.sin(o)*.22),i.stroke();return}i.fillStyle="#1b0d08";for(let a of[1,-1])i.beginPath(),i.ellipse(.6*a,-2.25,.11,.17,0,0,Ft),i.fill();i.fillStyle="rgba(255,255,255,.6)";for(let a of[1,-1])i.beginPath(),i.arc(.58*a,-2.31,.035,0,Ft),i.fill();i.strokeStyle="rgba(60,20,8,.55)",i.lineWidth=.02;for(let a=-5;a<=5;a++)i.beginPath(),i.moveTo(a*.1,-2.75),i.quadraticCurveTo(a*.12,-2.25,a*.09,-1.8),i.stroke();for(let a=-3;a<=3;a++)i.beginPath(),i.moveTo(a*.09,-1.45),i.lineTo(a*.07,-.5),i.stroke();i.strokeStyle="rgba(255,225,190,.55)",i.lineWidth=.022;for(let[a,s,o]of $c.pelos)i.beginPath(),i.moveTo(a,s),i.lineTo(a+Math.cos(o)*.18,s+Math.sin(o)*.18),i.stroke();i.fillStyle="rgba(255,240,220,.5)",i.beginPath(),i.ellipse(-.3,1.75,.22,.4,-.3,0,Ft),i.fill()}var mb=(()=>{let i=Zc(23),e=[],t=[];for(let n=-7;n<=7;n++){let r=n*1.6+i()*.4;e.push([[r,2],[r+1.4,-.5+i()*.4],[r+2.2,-3+i()]])}for(let n=0;n<260;n++){let r=(i()-.5)*26,a=-4.2+i()*10,s=-Math.PI/2+(i()-.5)*1.6,o=.5+i()*1.1;t.push([r,a,s,o])}return{venas:e,pelos:t}})(),_b=i=>-4.4+Math.sin(i*.9)*.35+Math.sin(i*2.3)*.12;function gb(i){i.beginPath(),i.moveTo(-14,14);for(let e=-14;e<=14;e+=.25)i.lineTo(e,_b(e));i.lineTo(14,14),i.closePath()}function HT(i,e,t){let n=e==="trasluz";if(t===0){if(gb(i),i.fillStyle=n?"#9fd45e":"#4a7f2a",i.fill(),i.save(),gb(i),i.clip(),!n){i.fillStyle="rgba(255,255,255,.05)";for(let r=0;r<400;r++){let a=r*37%280/10-14,s=r*53%190/10-4.5;i.beginPath(),i.arc(a,s,.15,0,Ft),i.fill()}}i.strokeStyle=n?"rgba(40,80,20,.75)":"rgba(170,210,110,.6)",i.lineWidth=.55,i.beginPath(),i.moveTo(-14,2.2),i.quadraticCurveTo(0,1.7,14,2.3),i.stroke(),i.lineWidth=.22;for(let r of mb.venas)i.beginPath(),i.moveTo(...r[0]),i.quadraticCurveTo(...r[1],...r[2]),i.stroke();i.lineWidth=.06;for(let r=-14;r<14;r+=.9)for(let a=-4;a<9;a+=.9)i.beginPath(),i.moveTo(r,a),i.lineTo(r+.9,a+.15),i.lineTo(r+.75,a+.9),i.stroke();i.restore();return}i.lineCap="round";for(let[r,a,s,o]of mb.pelos){let l=Math.max(a,_b(r)+.05);i.strokeStyle=n?"rgba(30,50,20,.8)":"rgba(236,242,224,.85)",i.lineWidth=.05,i.beginPath(),i.moveTo(r,l),i.quadraticCurveTo(r+Math.cos(s)*o*.5+.15,l+Math.sin(s)*o*.5,r+Math.cos(s)*o,l+Math.sin(s)*o),i.stroke()}}var VT=(()=>{let i=Zc(37),e=[],t=[[0,0,.4],[2.6,-1.2,1.9],[-2.4,.9,2.6],[1,2.5,1.1],[-1.2,-2.6,.2]];for(let[n,r,a]of t)e.push({x:n,y:r,a,l:1.9+i()*.2,w:1.25+i()*.12});for(;e.length<26;){let n=(i()-.5)*16,r=(i()-.5)*12;e.some(a=>Math.hypot(a.x-n,a.y-r)<2.3)||e.push({x:n,y:r,a:i()*Ft,l:1.85+i()*.3,w:1.2+i()*.15})}for(let n of e)n.manchas=Array.from({length:16},()=>[(i()-.5)*n.l,(i()-.5)*n.w,.08+i()*.28,.05+i()*.12,i()*Ft,i()<.45?"#2a211b":i()<.6?"#d9d2c4":"#5b5047"]);return e})();function jT(i,e){for(let t of VT){if(i.save(),i.translate(t.x,t.y),i.rotate(t.a),e==="trasluz"){i.beginPath(),i.ellipse(0,0,t.l/2,t.w/2,0,0,Ft),i.fillStyle="#000",i.fill(),i.restore();continue}i.beginPath(),i.ellipse(.12,.16,t.l/2,t.w/2,0,0,Ft),i.fillStyle="rgba(0,0,0,.25)",i.fill(),i.beginPath(),i.ellipse(0,0,t.l/2,t.w/2,0,0,Ft),i.fillStyle="#7c7066",i.fill(),i.save(),i.clip();for(let[r,a,s,o,l,c]of t.manchas)i.beginPath(),i.ellipse(r,a,s,o,l,0,Ft),i.fillStyle=c,i.fill();let n=i.createRadialGradient(-t.l*.18,-t.w*.2,.05,0,0,t.l/2);n.addColorStop(0,"rgba(255,255,255,.38)"),n.addColorStop(.5,"rgba(255,255,255,0)"),n.addColorStop(1,"rgba(0,0,0,.35)"),i.fillStyle=n,i.fillRect(-t.l,-t.w,t.l*2,t.w*2),i.restore(),i.beginPath(),i.ellipse(t.l/2-.12,0,.09,.14,0,0,Ft),i.fillStyle="#e8e0cf",i.fill(),i.restore()}}var cs=(()=>{let i=Zc(53),e=[[0,0,1.25],[-6.2,5.4,1.1],[6.6,-5,1.15]],t=[],n=[];for(let[r,a,s]of e){let o=r===0?46:30;for(let l=0;l<o;l++){let c=i()*Ft,h=Math.sqrt(i())*s*.8,u=.9+i()*2.1;t.push({x:r+Math.cos(c)*h,y:a+Math.sin(c)*h,a:c+(i()-.5)*.9,l:u,w:.035+i()*.025,c:i()<.5?"#d8c27a":"#c9a95c"})}}for(let r=0;r<900;r++)n.push([(i()-.5)*26,(i()-.5)*22,.05+i()*.05]);return{areolas:e,glo:t,puntos:n,espina:{x:.2,y:-.1,a:-.62,l:9.2,w:.28}}})();function bb(i,e,t){let n=e.x+Math.cos(e.a)*e.l,r=e.y+Math.sin(e.a)*e.l;if(i.strokeStyle=e.c,i.lineWidth=e.w,i.beginPath(),i.moveTo(e.x,e.y),i.lineTo(n,r),i.stroke(),!!t){i.lineWidth=e.w*.45;for(let a=.45;a<.98;a+=.09){let s=e.x+Math.cos(e.a)*e.l*a,o=e.y+Math.sin(e.a)*e.l*a,l=a*100%2<1?1:-1,c=e.a+Math.PI-l*.5;i.beginPath(),i.moveTo(s,o),i.lineTo(s+Math.cos(c)*.07,o+Math.sin(c)*.07),i.stroke()}}}function WT(i,e,t){if(e==="trasluz"){if(t===0)i.fillStyle="#000",i.fillRect(-13,-11,26,22);else{i.strokeStyle="#000";for(let u of cs.glo)bb(i,{...u,c:"#000"},!1)}return}if(i.lineCap="round",t===0){let u=i.createLinearGradient(-13,-11,13,11);u.addColorStop(0,"#7fa14e"),u.addColorStop(1,"#5d8338"),i.fillStyle=u,i.fillRect(-13,-11,26,22),i.fillStyle="rgba(225,235,200,.55)";for(let[p,f,d]of cs.puntos)i.beginPath(),i.arc(p,f,d,0,Ft),i.fill();for(let[p,f,d]of cs.areolas){let b=i.createRadialGradient(p,f,d*.8,p,f,d*2.2);b.addColorStop(0,"rgba(40,60,20,.35)"),b.addColorStop(1,"rgba(40,60,20,0)"),i.fillStyle=b,i.beginPath(),i.arc(p,f,d*2.2,0,Ft),i.fill()}return}for(let[u,p,f]of cs.areolas){i.beginPath(),i.arc(u+.12,p+.14,f,0,Ft),i.fillStyle="rgba(0,0,0,.25)",i.fill();let d=i.createRadialGradient(u-f*.3,p-f*.3,.1,u,p,f);d.addColorStop(0,"#d9b98a"),d.addColorStop(1,"#9c7748"),i.beginPath(),i.arc(u,p,f,0,Ft),i.fillStyle=d,i.fill()}for(let u of cs.glo)bb(i,u,!0);let a=cs.espina,s=a.x+Math.cos(a.a)*a.l,o=a.y+Math.sin(a.a)*a.l,l=-Math.sin(a.a),c=Math.cos(a.a);i.beginPath(),i.moveTo(a.x+l*a.w+.25,a.y+c*a.w+.3),i.lineTo(s+.25,o+.3),i.lineTo(a.x-l*a.w+.25,a.y-c*a.w+.3),i.fillStyle="rgba(0,0,0,.2)",i.fill(),i.beginPath(),i.moveTo(a.x+l*a.w,a.y+c*a.w),i.lineTo(s,o),i.lineTo(a.x-l*a.w,a.y-c*a.w),i.closePath();let h=i.createLinearGradient(a.x+l*a.w,a.y+c*a.w,a.x-l*a.w,a.y-c*a.w);h.addColorStop(0,"#f4efe0"),h.addColorStop(1,"#b9b19a"),i.fillStyle=h,i.fill()}function Uo(i,e,t){return(n,r)=>{let a=n.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,r==="trasluz"?"rgba(0,0,0,.85)":i),a.addColorStop(.7,r==="trasluz"?"rgba(0,0,0,.7)":i),a.addColorStop(1,"rgba(0,0,0,0)"),n.save(),n.scale(e,t),n.fillStyle=a,n.beginPath(),n.arc(0,0,1,0,Ft),n.fill(),n.restore()}}var dn={hormiga:{nombre:"Hormiga obrera",corto:"Hormiga",opaca:!0,alto:1.6,limite:4.5,capas:[.3,1.35],pintar:GT,ve:["Toda la hormiga: cabeza, tórax, cintura y gáster, con sus 6 patas y las antenas dobladas (acodadas).","La cabeza o el gáster: ojos compuestos, mandíbulas, pelos finos; las patas quedan fuera de foco."],luz:"arriba",placa:"blanca"},hoja:{nombre:"Hoja con pelos en estrella (envés)",corto:"Hoja",opaca:!1,alto:.6,limite:8,capas:[.12,.55],pintar:HT,ve:["Una nervadura de la hoja y, sobre ella, muchos pelitos claros.","Los pelos uno por uno: tienen forma de estrella, con varias puntas que salen del mismo lugar."],luz:"abajo",placa:"cristal"},chia:{nombre:"Semillas de chía",corto:"Chía",opaca:!0,alto:.9,limite:6,capas:[.85],pintar:jT,ve:["Varias semillas ovaladas, jaspeadas de café, gris y blanco.","Una semilla: el jaspeado y el puntito claro de un extremo (el hilo)."],luz:"arriba",placa:"blanca"},nopal:{nombre:"Penca de nopal (areolas)",corto:"Nopal",opaca:!0,alto:3.9,limite:7,capas:[3,3.9],pintar:WT,ve:["La piel verde de la penca con sus areolas: cojincitos cafés de donde salen las espinas amarillas.","Una areola de cerca: el cojín café afelpado y las espinas finas que salen hacia todos lados."],luz:"arriba",placa:"blanca"},abeja:{nombre:"Abeja de las calabazas",corto:"Abeja",opaca:!0,alto:4.2,limite:9,capas:[1.2,3.6],pintar:Uo("#c9a04a",6.5,4),deFoto:!0,ve:["Parte de la abeja: es más grande que el campo; recórrela para ver cabeza, tórax peludo, alas y abdomen rayado.","Los pelos ramificados donde se pega el polen, los ojos compuestos o las venas de las alas."],luz:"arriba",placa:"blanca"},catarina:{nombre:"Catarina manchada",corto:"Catarina",opaca:!0,alto:2.8,limite:3,capas:[1.1,2.6],pintar:Uo("#d8624a",2.2,2.8),deFoto:!0,ve:["La catarina entera: dos alas duras (élitros) rosadas con manchas negras que se juntan en una línea al centro.","Los puntitos hundidos de los élitros y su brillo; las orillas quedan fuera de foco porque es abombada."],luz:"arriba",placa:"blanca"},escarabajo:{nombre:"Escarabajo de dos manchas",corto:"Escarabajo",opaca:!0,alto:1.8,limite:3.5,capas:[.5,1.6],pintar:Uo("#3f5f8f",3,1.6),deFoto:!0,ve:["El escarabajo entero: cuenta sus 6 patas y sus 2 antenas; los élitros son azules.","Los pelitos y puntos de los élitros, las uñas de las patas o los segmentos de una antena."],luz:"arriba",placa:"blanca"},pluma:{nombre:"Pluma de paloma",corto:"Pluma",opaca:!1,alto:.5,limite:6,capas:[.3],pintar:Uo("#d9d9d4",6,4),deFoto:!0,ve:["El raquis (el eje) y, saliendo de él, las barbas, todas paralelas.","Las bárbulas: los pelitos que enganchan una barba con la otra, como un cierre."],luz:"arriba",placa:"negra"},musgo:{nombre:"Musgo y liquen",corto:"Musgo",opaca:!0,alto:5,limite:5,capas:[2.5],pintar:Uo("#9fb04a",5,3),deFoto:!0,ve:["Dos seres vivos distintos: el musgo, de hojitas puntiagudas, y el liquen, que se ramifica como coral.","Las hojitas del musgo una por una, o las ramitas del liquen con su superficie harinosa."],luz:"arriba",placa:"negra"}};function zp(i,e,t,n){let r=dn[e];e==="hormiga"||e==="hoja"||e==="nopal"?r.pintar(i,t,n):r.pintar(i,t)}var Hp="codice-lienzo-seguro",qT=4096,XT=()=>{try{return localStorage.getItem(Hp)==="1"}catch{return!1}},Gp=new URLSearchParams(location.search).get("seguro");if(Gp==="0")try{localStorage.removeItem(Hp)}catch{}var Bo={activo:Gp==="1"||Gp!=="0"&&XT(),porVigia:!1};function xb(){Bo.activo=!0,Bo.porVigia=!0;try{localStorage.setItem(Hp,"1")}catch{}}function Qc(i,e=Bo.activo){return i.getContext("2d",e?{willReadFrequently:!0}:void 0)}var vb=i=>Math.max(1,Math.min(qT,Math.round(i)));function Mr(i,e=i){let t=document.createElement("canvas");return t.width=vb(i),t.height=vb(e),Qc(t,!0),t}function yb(i){i&&(i.width=0,i.height=0)}var kp=null;function KT(i,e=.6){try{if(!i||!i.width||!i.height)return null;kp||(kp=Mr(16,16));let t=Qc(kp,!0),n=Math.min(i.width,i.height)*e;t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-over",t.globalAlpha=1,t.imageSmoothingEnabled=!0,t.fillStyle="#000",t.fillRect(0,0,16,16),t.drawImage(i,(i.width-n)/2,(i.height-n)/2,n,n,0,0,16,16);let r=t.getImageData(0,0,16,16).data,a=0,s=0,o=255;for(let l=0;l<r.length;l+=4){let c=(r[l]+r[l+1]+r[l+2])/3;a+=c,c>s&&(s=c),c<o&&(o=c)}return{media:a/256,max:s,min:o}}catch{return null}}var YT=(i,e=14)=>!!i&&i.max<=e;function Mb({nombre:i,lienzo:e,debeVerse:t,detalle:n,alFallar:r,espera:a=450}){let s=0,o=0,l=!0,c={fallas:0,ultima:null},h=()=>{s=0;let p=!1;try{p=!!t()}catch{return}if(!p||!l)return;let f=e(),d=KT(f);if(c.ultima=d,!YT(d)||(c.fallas=++o,o>2))return;let b="";try{b=n?.()||""}catch{}qt(`${i} quedó en negro${o>1?" también en modo seguro":""}${b?` (${b})`:""}`,o>1?"campo, 2.ª vez":"campo");try{r?.(o)}catch(g){qt(g,"modo seguro")}},u=()=>{clearTimeout(s);try{l=!!t()}catch{l=!1}s=setTimeout(h,a)};return u.ahora=()=>{l=!0,h()},u.estado=c,u.debe=()=>{try{return!!t()}catch{return!1}},u}function Sb({nombre:i,lienzo:e,debeVerse:t=()=>!0,detalle:n}){let r=0,a=0,s=0,o=!1,l={revisiones:0,planas:0,ultima:null},c=(h=performance.now(),u=!1)=>{if(r||(r=h),o||!u&&(a>=3||h-r<[2e3,4e3,14e3][a]))return l;r=h;try{if(!t())return l;let p=e();if(!p||!p.width||p.getBoundingClientRect().width<2)return l;let f=p.getContext("webgl2")||p.getContext("webgl");if(!f||f.isContextLost())return l;let d=[255,255,255,255],b=[0,0,0,0],g=f.drawingBufferWidth,m=f.drawingBufferHeight,_=new Uint8Array(Math.max(g,m)*4),v=M=>{for(let y=0;y<M*4;y++){let S=y&3;_[y]<d[S]&&(d[S]=_[y]),_[y]>b[S]&&(b[S]=_[y])}};for(let M=0;M<12;M++)f.readPixels(0,Math.floor(m*(M+.5)/12),g,1,f.RGBA,f.UNSIGNED_BYTE,_),v(g),f.readPixels(Math.floor(g*(M+.5)/12),0,1,m,f.RGBA,f.UNSIGNED_BYTE,_),v(m);let x=b.every((M,y)=>M-d[y]<=4);if(a++,l.revisiones=a,l.ultima={plano:x,alfa:b[3]},!x)return s=0,l;if(l.planas++,++s>=2){o=!0;let M="";try{M=n?.()||""}catch{}qt(`${i} quedó vacía${M?` (${M})`:""}`,"3D")}}catch{}return l};return c.estado=l,c}var th={hormiga:{mosaico:"fotos/mosaicos/hormiga",mm:9.9,cuerpo:{x:-.33,y:.04,rx:4,ry:1.4},baja:1.05},chia:{mosaico:"fotos/mosaicos/chia",mm:23,repetir:!0},hoja:{mosaico:"fotos/mosaicos/hoja",mm:4.93,repetir:!0},nopal:{mosaico:"fotos/mosaicos/nopal",mm:60,repetir:!0,inicio:{sx:7.3,sy:-.5}},abeja:{mosaico:"fotos/mosaicos/abeja",mm:20,cuerpo:{x:-.6,y:-.3,rx:6.6,ry:3.4},baja:2.4},catarina:{mosaico:"fotos/mosaicos/catarina",mm:5.5,cuerpo:{x:0,y:0,rx:1.5,ry:2},baja:1.5},escarabajo:{mosaico:"fotos/mosaicos/escarabajo",mm:6.8,cuerpo:{x:.1,y:.4,rx:2.7,ry:1},baja:1.1},pluma:{mosaico:"fotos/mosaicos/pluma",mm:12,repetir:!0},musgo:{mosaico:"fotos/mosaicos/musgo",mm:10}},JT=9,Tr=new Map,zo=Mr;function Tb(i,e,t){let n={estado:"cargando",F:i},r=a=>{let s=a.naturalWidth,o=a.naturalHeight;n.pxmm=s/i.mm,n.pxmmTodo=n.m.w/i.mm,n.ancho=i.mm,n.alto=o/n.pxmm;let l;if(i.repetir){l=zo(2*s,2*o);let c=l.getContext("2d");for(let[h,u]of[[1,1],[-1,1],[1,-1],[-1,-1]])c.setTransform(h,0,0,u,h<0?2*s:0,u<0?2*o:0),c.drawImage(a,0,0)}else l=zo(s,o),l.getContext("2d").drawImage(a,0,0);n.niveles=[l],n.estado="lista",t?.()};return n.m=cb(e,()=>{n.estado==="cargando"?r(n.m.vista):t?.()}),n}function Vp(i,e){let t=th[i];if(!t)return null;let n=Tr.get(i);if(n)return n.estado==="lista"?n:null;if(t.pila){n={estado:"cargando",F:t},Tr.set(i,n);let r=()=>{if(n.estado==="cargando"&&n.pila.every(a=>a.estado==="lista")){let a=n.pila[0];Object.assign(n,{estado:"lista",m:a.m,pxmm:a.pxmm,pxmmTodo:a.pxmmTodo,ancho:a.ancho,alto:a.alto})}n.estado==="lista"&&e?.()};return n.pila=t.pila.map(a=>Tb(t,a.mosaico,r)),null}return Tr.set(i,Tb(t,t.mosaico,e)),null}function jp(i){let e=Tr.get(i);return e?.estado==="lista"?{img:e.m.vista,ancho:e.ancho,alto:e.alto}:null}function $T(i,e){e=Math.max(0,Math.min(JT-1,e));for(let t=i.niveles.length;t<=e;t++){let n=i.niveles[t-1],r=zo(n.width*Math.SQRT1_2,n.height*Math.SQRT1_2),a=r.getContext("2d");a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(n,0,0,r.width,r.height),i.niveles.push(r)}return i.niveles[e]}function Eb(i,e){let t=Tr.get(i);return!t||t.estado!=="lista"?null:t.F.repetir?{x:Math.max(t.ancho/2-e/2,t.ancho*.35),y:Math.max(t.alto/2-e/2,t.alto*.35)}:{x:t.ancho/2,y:t.alto/2}}function eh(i,e,t,n,r,a,s){let o=n/e.pxmm,l=Math.min(1,o/(1+s/1.6)),c=Math.round(-2*Math.log2(l)),h=$T(e,c),u=h.width/e.niveles[0].width,p=o/u;i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="low";let f=t/2+r*n-e.ancho/2*n,d=t/2+a*n-e.alto/2*n;if(e.F.repetir){let x=h.width*p,M=h.height*p;for(let y=Math.floor(-f/x);f+y*x<t;y++)for(let S=Math.floor(-d/M);d+S*M<t;S++)i.drawImage(h,f+y*x,d+S*M,x+.5,M+.5)}else i.drawImage(h,f,d,h.width*p,h.height*p);let b=n/e.pxmmTodo,g=1/(1+s/1.6);if(b*g*2**e.m.info.vista.n<=Kc(b*g))return;let m=e.ancho*n,_=e.alto*n,v={z:b,W:t,H:t,nitidez:g,sinVista:!0};if(!e.F.repetir){e.m.dibujar(i,{...v,ox:f,oy:d});return}for(let x=Math.floor(-f/m);x<=Math.floor((t-f)/m);x++)for(let M=Math.floor(-d/_);M<=Math.floor((t-d)/_);M++){let y=x&1?-1:1,S=M&1?-1:1;e.m.dibujar(i,{...v,ox:f+(y<0?x+1:x)*m,oy:d+(S<0?M+1:M)*_,fx:y,fy:S})}}function Wp(i,e){let t=Tr.get(i);return t?.estado==="lista"?Math.max(1,Math.min(12,t.pxmmTodo/e)):1}var Sr=zo(8,8),ta=zo(8,8);function ZT(i,e,t,n,r,a,s,o){let l=e.F.pila,c=l.length,h=0;for(;h<c-2&&s>l[h+1].z;)h++;let u=l[h],p=l[Math.min(c-1,h+1)],f=p.z>u.z?Math.min(1,Math.max(0,(s-u.z)/(p.z-u.z))):0;if(f<.995&&eh(i,e.pila[h],t,n,r,a,o(u.z)),f>.005){let d=ta.getContext("2d");d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,t,t),eh(d,e.pila[h+1],t,n,r,a,o(p.z)),i.globalAlpha=f<.995?f:1,i.drawImage(ta,0,0),i.globalAlpha=1}}function nh(i,e,{D:t,esc:n,sx:r,sy:a,blur:s,luz:o,fondo:l,brillo:c=1,foco:h=0,borrosoZ:u=null}){let p=Tr.get(e);if(!p||p.estado!=="lista")return!1;let f=p.F;Sr.width!==t&&(Sr.width=Sr.height=t,ta.width=ta.height=t);let d=Sr.getContext("2d");if(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.clearRect(0,0,t,t),p.pila&&u?ZT(d,p,t,n,r,a,h,u):eh(d,p.pila?p.pila[p.pila.length-1]:p,t,n,r,a,s(f.cuerpo?-f.baja:0)),f.cuerpo){let b=ta.getContext("2d");b.setTransform(1,0,0,1,0,0),b.globalCompositeOperation="source-over",b.clearRect(0,0,t,t),eh(b,p,t,n,r,a,s(0)),b.globalCompositeOperation="destination-in";let g=t/2+(r+f.cuerpo.x)*n,m=t/2+(a+f.cuerpo.y)*n;b.setTransform(f.cuerpo.rx*n,0,0,f.cuerpo.ry*n,g,m);let _=b.createRadialGradient(0,0,.72,0,0,1);_.addColorStop(0,"#000"),_.addColorStop(1,"rgba(0,0,0,0)"),b.fillStyle=_,b.beginPath(),b.arc(0,0,1,0,Math.PI*2),b.fill(),b.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="destination-out",d.drawImage(ta,0,0),d.globalCompositeOperation="source-over",d.drawImage(ta,0,0)}return i.save(),i.setTransform(1,0,0,1,0,0),o==="arriba"?(i.globalCompositeOperation="source-over",i.fillStyle=l,i.fillRect(0,0,t,t),i.drawImage(Sr,0,0),c<1&&(i.fillStyle=`rgba(0,0,0,${1-c})`,i.fillRect(0,0,t,t))):o==="silueta"?(d.globalCompositeOperation="source-in",d.fillStyle="#050505",d.fillRect(0,0,t,t),i.fillStyle=l,i.fillRect(0,0,t,t),i.drawImage(Sr,0,0)):(i.fillStyle=l,i.fillRect(0,0,t,t),i.globalCompositeOperation="multiply",i.drawImage(Sr,0,0),i.globalCompositeOperation="screen",i.globalAlpha=.25,i.drawImage(Sr,0,0)),i.restore(),!0}var ih=i=>Tr.get(i)?.estado==="lista";T0("estereoscopio",{enfoque:{archivo:"cremallera",gan:.45,continuo:!0,tono:650},selector:{archivo:"selector-aumentos",gan:.8,cada:150,varia:0,respaldo:"revolver"},tubos:{archivo:"tubos",gan:.4,continuo:!0,tono:900},dioptrias:{archivo:"anillo-dioptrias",gan:.32,continuo:!0,tono:2e3},interruptor:{archivo:"boton-luz",gan:.8,cada:90,varia:0,respaldo:"interruptor"},placa:{archivo:"placa",gan:.6,cada:200,varia:0,respaldo:"vidrio"},pinzas:{archivo:"pinza-platina",gan:.6,cada:120,respaldo:"pinza"}});ab("estereoscopio");var QT=i=>import("./parte-55UPHPA7.js").then(e=>e.bienvenida(i)).catch(e=>qt(e,"bienvenida")),Z=i=>document.getElementById(i),li=(i,e,t)=>Math.min(t,Math.max(e,i)),wb=i=>i*i*(3-2*i),sh=new URLSearchParams(location.search).get("captura"),eE=fetch("estereoscopio.glb").then(i=>{if(!i.ok)throw new Error("modelo");return i.arrayBuffer()}),tE=I0("estereoscopio.json"),oh=55.4,ef=18,Bb={2:2,4:.8},ra=i=>20/i,P={aumento:2,altura:72,ipd:70,dioptria:2.5,luz_arriba:!1,luz_abajo:!1,placa:"blanca",muestra:"hormiga",lupa:1,ojo:"ninguno",ojo_alumno:60,sx:0,sy:0,mancha:!1,limpio:!1,funda:!1,modo:"normal",conocer:!1,selVis:0,placaGiro:0},nE={...P},Bt=null;function tf(){let i=dn[P.muestra],e=P.altura-oh,t=Bb[P.aumento],n=i.capas[i.capas.length-1],r=Math.abs(e-n)<=t/2,a={...P,enfocado_der:r,enfocado:r&&Math.abs(P.dioptria)<=.5,foco_mm:e};return Bt?Bt.derivar(a):a}var Ri=hb({alCambiar:i=>{St.setPixelRatio(nf()),i.grano||Er.traverse(e=>{for(let t of[].concat(e.material||[]))t.uniforms?.uPapel&&(t.uniforms.uPapel.value=0)}),Er.children.length&&(Bp(Er,i.contornoMin),jo(),hh=0,lt())}}),St=new Pc({antialias:Ri.p.antialias,alpha:!0,preserveDrawingBuffer:sh==="portada"});St.setPixelRatio(Ri.dpr());St.setClearColor(0,0);function nf(){return P.modo==="ocular"?Math.min(globalThis.devicePixelRatio||1,3):Ri.dpr()}new URLSearchParams(location.search).get("grano")==="1"&&Ri.p.grano&&o0();var Er=new Bs,mt=new Ot(30,1,.005,10),iE=new w(-.5,.78,.55).normalize(),ft,aa=null,wr=null,Sn=null,Xo="completa",Vo=!1,Qi=!0,lt=()=>{Qi=!0},rf={completa:{t:[0,.125,.005],d:[.85,.55,1],tam:.155},enfoque:{t:[.03,.16,-.035],d:[1,.35,.45],tam:.08},oculares:{t:[0,.2,.07],d:[.35,.55,1],tam:.08},platina:{t:[0,.05,.02],d:[.25,1.1,1],tam:.08},luces:{t:[0,.035,.08],d:[.25,.45,1],tam:.11}},Ab={d:[.62,.5,1],margen:.9},rE=["estereo_perilla_der","estereo_perilla_izq","estereo_selector","estereo_tubo_der","estereo_tubo_izq","estereo_ocular_der","estereo_ocular_izq","estereo_anillo_dioptrias","estereo_interruptor_arriba","estereo_interruptor_abajo"];function aE(){return Ip(mt,rE.map(i=>wt[i]),Ab.d,Ab.margen)||{p:new w(.35,.4,.6),t:new w(0,.13,0),d:.75}}var zb={enfoque:{piezas:["estereo_perilla_der","estereo_selector"],d:[1,.35,.55],margen:.62},selector:{piezas:["estereo_selector","estereo_perilla_der","estereo_tubo_der","estereo_tubo_izq"],d:[.45,.4,1],margen:.7},tubos:{piezas:["estereo_tubo_der","estereo_tubo_izq","estereo_ocular_der","estereo_ocular_izq"],d:[.35,.6,1],margen:.7},dioptrias:{piezas:["estereo_anillo_dioptrias","estereo_ocular_izq","estereo_ocular_der"],d:[-.25,.55,1],margen:.62},interruptor_arriba:{piezas:["estereo_interruptor_arriba","estereo_interruptor_abajo","estereo_platina"],d:[.3,.5,1],margen:.72},interruptor_abajo:{piezas:["estereo_interruptor_arriba","estereo_interruptor_abajo","estereo_platina"],d:[.3,.5,1],margen:.72}},qp={placa:"platina",interruptor_arriba:"luces",interruptor_abajo:"luces",selector:"oculares",tubos:"oculares",enfoque:"enfoque",dioptrias:"oculares"};function sE(i){let e=zb[i],t=e&&e.piezas.flatMap(n=>Object.values(Ar).flatMap(r=>r.mallas.filter(a=>a.userData.nodo===n)));return t?.length&&Ip(mt,t,e.d,e.margen)||null}sh==="portada"&&Object.assign(rf.completa,{tam:.205,t:[0,.125,.01]});function kb(i){let e=ai.degToRad(mt.fov),t=2*Math.atan(Math.tan(e/2)*mt.aspect);return i/Math.sin(Math.min(e,t)/2)*(mt.aspect<1?.72:1.04)}function Yp(i){let e=rf[i],t=new w(...e.t);return{p:t.clone().addScaledVector(new w(...e.d).normalize(),kb(e.tam)),t}}function lh(i){mt.position.copy(i.p),ft&&(ft.target.copy(i.t),ft.update()),mt.lookAt(i.t)}function af(i,e){if(!e){lh(i),Sn=null;return}Sn={t0:performance.now(),dur:e,p0:mt.position.clone(),p1:i.p,q0:ft.target.clone(),q1:i.t}}function sa(i,e=!1){jo(),Vo=!1,Xo=i,document.querySelectorAll("#vistas button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.vista===i))),af(Yp(i),e?0:850)}function jo(){let i=St.domElement.parentElement||Z("lienzo"),e=i.clientWidth||innerWidth,t=i.clientHeight||innerHeight;St.setSize(e,t,!1),St.domElement.style.width=`${e}px`,St.domElement.style.height=`${t}px`,mt.aspect=e/t,mt.updateProjectionMatrix(),lt()}var wt={},dh=[],Jp=[],Ar={},us={},jn={estereo_perilla_der:"enfoque",estereo_perilla_izq:"enfoque",estereo_selector:"selector",estereo_tubo_der:"tubos",estereo_tubo_izq:"tubos",estereo_ocular_der:"tubos",estereo_ocular_izq:"tubos",estereo_anillo_dioptrias:"dioptrias",estereo_interruptor_arriba:"interruptor_arriba",estereo_interruptor_abajo:"interruptor_abajo",estereo_platina:"placa",estereo_pinza_der:"pinza",estereo_pinza_izq:"pinza"},oE=[["estereo_perilla_der",.024],["estereo_perilla_izq",.024],["estereo_interruptor_arriba",.014],["estereo_interruptor_abajo",.014],["estereo_selector",.036]],Go={};function sf(i){for(;i;){let e=Bt.alias[i.name]||i.name;if(Bt.fichas[e])return e;i=i.parent}return null}function Gb(i){for(;i;){if(jn[i.name])return i.name;i=i.parent}return null}var Dn=null,lE={estereo_base:.0011,estereo_columna:.0011,estereo_soporte:.0011,estereo_cabezal:.001,estereo_cabeza:.0011,estereo_tubo_izq:9e-4,estereo_tubo_der:9e-4};function cE(i){i.traverse(n=>{n.name.startsWith("estereo_")&&(wt[n.name]=n)});for(let n of new Set(Object.values(jn)))Ar[n]={material:rs(),mallas:[]};let e=[];i.traverse(n=>{n.isMesh&&e.push(n)});for(let n of e){let r=sf(n),a=Gb(n),s=l0(n.material);if(s.userData.tipo==="led"){s=s.clone(),s.color.copy(Bc),s.userData={tipo:"led",hex:"FFE9B0"};let l=n;for(;l&&!l.name.startsWith("estereo_luz_");)l=l.parent;l&&(us[l.name]=s)}n.material.name==="placa_blanca"&&(s=s.clone(),s.uniforms.uSol=Jr,s.uniforms.uAtenuar=Ao,s.userData={...s.userData},us.placa=s),n.material=s,dh.push(n);let o=n.material.userData.tipo;if(r&&(o==="toon"||o==="metal"||o==="coral")){$r(n,lE[n.name]||8e-4);let l=a&&jn[a];if(l){let c=$r(n,.0016,Ar[l].material);c.visible=!1,c.renderOrder=2,c.userData.nodo=a,Ar[l].mallas.push(c)}}}let t=new en({visible:!1});for(let[n,r]of oE){let a=new Ct(new za(r,12,8),t);a.userData.nodo=n,a.userData.radio=r,wt[n].add(a),Jp.push(a)}for(let n of["estereo_cabezal","estereo_perilla_der","estereo_perilla_izq","estereo_selector","estereo_tubo_der","estereo_tubo_izq","estereo_anillo_dioptrias","estereo_platina","estereo_pinza_der","estereo_pinza_izq","estereo_interruptor_arriba","estereo_interruptor_abajo"])Go[n]={p:wt[n].position.clone(),q:wt[n].quaternion.clone()};if(new URLSearchParams(location.search).get("juntar")!=="0"){let n=c0(i,{sinJuntar:r=>r.material===us.placa,cuerpoDe:r=>{for(;r;r=r.parent)if(Go[r.name]||Bt.fichas[Bt.alias[r.name]||r.name])return r;return null}});window.__juntas=n}Dn=new Ct(new hr(1,1),new en({transparent:!0,depthWrite:!1})),Dn.rotation.x=-Math.PI/2,Dn.renderOrder=1,wt.estereo_platina.add(Dn),Dn.position.set(0,.0028,0),of()}var hE={hormiga:10,hoja:26,chia:18,nopal:20};function of(){if(!Dn)return;let i=document.createElement("canvas");i.width=i.height=256;let e=dn[P.muestra].deFoto?jp(P.muestra):null,t=i.getContext("2d"),n=hE[P.muestra]||(e?Math.max(e.ancho,e.alto):dn[P.muestra].limite*2);if(t.setTransform(256/n,0,0,256/n,128,128),P.muestra==="hoja"&&(t.beginPath(),t.arc(0,0,n/2,0,Math.PI*2),t.clip()),e)t.drawImage(e.img,-e.ancho/2,-e.alto/2,e.ancho,e.alto);else for(let r=0;r<dn[P.muestra].capas.length;r++)zp(t,P.muestra,"refleja",r);dn[P.muestra].deFoto&&!e&&Vp(P.muestra,()=>{jp(P.muestra)&&of()}),Dn.material.map?.dispose(),Dn.material.map=new Oa(i),Dn.material.map.colorSpace=xn,Dn.material.needsUpdate=!0,Dn.scale.set(n/1e3,n/1e3,1),lt()}function uE(i){let e=0;for(let t=0;t<20;t++){let n=11+16.5*Math.cos(e)+67*Math.sin(e)-i/2,r=-16.5*Math.sin(e)+67*Math.cos(e);e-=n/r}return e}var dE=new w(0,Math.SQRT1_2,Math.SQRT1_2);function pE(){if(!wt.estereo_cabezal)return;wt.estereo_cabezal.position.y=Go.estereo_cabezal.p.y+(P.altura-oh)/1e3;let i=-(P.altura/ef)*Math.PI*2;wt.estereo_perilla_der.rotation.x=i,wt.estereo_perilla_izq.rotation.x=i,wt.estereo_selector.rotation.y=P.selVis;let e=uE(P.ipd);wt.estereo_tubo_der.rotation.y=e,wt.estereo_tubo_izq.rotation.y=-e,wt.estereo_anillo_dioptrias.quaternion.copy(Go.estereo_anillo_dioptrias.q).multiply(new Ut().setFromAxisAngle(dE,P.dioptria/5*2.6)),wt.estereo_platina.rotation.x=P.placaGiro;for(let[t,n]of[["estereo_luz_arriba",P.luz_arriba],["estereo_luz_abajo",P.luz_abajo]])us[t]?.color.copy(n?s0:Bc);us.placa&&us.placa.uniforms.uColor.value.set({blanca:"#f4f1e8",negra:"#26272c",cristal:P.luz_abajo?"#fff6dc":"#c9d3d6"}[P.placa]);for(let[t,n]of[["estereo_interruptor_arriba",P.luz_arriba],["estereo_interruptor_abajo",P.luz_abajo]])wt[t].position.z=Go[t].p.z-(n?.0012:0);for(let t of["estereo_pinza_der","estereo_pinza_izq"])wt[t].rotation.z=P.pinzas?t.endsWith("der")?-.18:.18:0;Dn&&Dn.position.set(P.sx/1e3,.0028,P.sy/1e3)}var Hb=4e3,Rb=0;function oa(i,e=Hb){let t=P.modo==="ocular"?Z("o-aviso"):Z("aviso");P.modo==="ocular"?t.textContent=i:Z("aviso-texto").textContent=i,t.hidden=!1,clearTimeout(Rb),Rb=setTimeout(Ko,e)}function Ko(){Z("aviso").hidden=!0,Z("o-aviso").hidden=!0}var Cb=0;function lf(i){let e=li(P.altura+i,30,80);if(e===P.altura)return;let t=Math.floor(e/ef*24);t!==Cb&&(Cb=t,Hc(4)),Gc("estereoscopio/enfoque",e-P.altura,25),P.altura=e,Gt?.G.activa&&(Gt.G.usado.enfoque=!0),lt()}function cf(i){let e=P.ipd;P.ipd=li(P.ipd+i,55,75),Gc("estereoscopio/tubos",P.ipd-e,30),lt()}function hf(i){let e=P.dioptria;P.dioptria=li(P.dioptria+i,-5,5),Gc("estereoscopio/dioptrias",P.dioptria-e,8),lt()}var na=null;function Yo(i=P.aumento===2?4:2){i!==P.aumento&&(P.aumento=i,P.lupa=1,na={t0:performance.now(),de:P.selVis,a:i===4?Math.PI:0},setTimeout(()=>{No("estereoscopio/selector"),Hc(10)},260),lt())}function Rr(i,e=!P["luz_"+i]){P["luz_"+i]!==e&&(P["luz_"+i]=e,No("estereoscopio/interruptor"),Ep(P.luz_arriba||P.luz_abajo),ch(),lt())}var Pb=["blanca","negra","cristal"],ia=null;function uf(i=Pb[(Pb.indexOf(P.placa)+1)%3]){ia||i===P.placa||(ia={t0:performance.now(),sig:i},lt())}function df(i){dn[i]&&(P.muestra=i,P.lupa=1,P.sx=th[i]?.inicio?.sx||0,P.sy=th[i]?.inicio?.sy||0,of(),ch(),Zb(),lt())}var Lb="";function ch(){let i=dn[P.muestra],e="";P.luz_abajo&&!P.luz_arriba&&P.placa!=="cristal"?e="placa_opaca":P.luz_abajo&&!P.luz_arriba&&i.opaca&&(e="silueta"),e&&e!==Lb&&(er.error(e),oa(e==="silueta"?`Con la luz de abajo, ${i.corto.toLowerCase()==="chía"?"la chía":"la muestra"} no deja pasar luz: solo ves su sombra negra. Prende la luz de arriba.`:"La placa blanca o negra no deja pasar la luz de abajo: el campo queda oscuro. Usa la placa de cristal o la luz de arriba.")),Lb=e}function fE(){P.mancha=!1,P.limpio=!0,oa("Listo: oculares limpios con papel para lentes."),lt()}function mE(){P.mancha=!0,P.limpio=!1,er.error("mancha"),oa("¡Ups! El dedo deja grasa en la lente: todo se ve con una mancha borrosa. Límpiala con papel para lentes."),lt()}function gE(){if(!P.limpio){oa("Primero limpia los oculares con papel para lentes.");return}P.funda=!0,Rr("arriba",!1),Rr("abajo",!1),oa("Guardado con su funda: así no le cae polvo."),lt()}var Xt=Z("campo"),kt=Qc(Xt,!0),Xp=Mr(8),ko=Mr(8),$p=Mr(8),hh=0,Vb=0,Kp={blanca:"#efece3",negra:"#141418",cristal:"#5d6366"};function jb(){let i=Xt.getBoundingClientRect(),e=Ri.dprCampo(),t=Math.round((i.width||640)*e),n=Math.round((i.height||440)*e);(Xt.width!==t||Xt.height!==n)&&(Xt.width=t,Xt.height=n);let r=Math.round(Math.min(n*.92,t*.62));if(hh!==r){hh=r;for(let y of[Xp,ko,$p])y.width=y.height=r}let a=tf(),s=dn[P.muestra],o=Bb[P.aumento];P.lupa=li(P.lupa,1,Wp(P.muestra,r/ra(P.aumento)));let l=r/ra(P.aumento)*P.lupa;LE();let c=Xb();P.sx=li(P.sx,-c.x,c.x),P.sy=li(P.sy,-c.y,c.y);let h=(y,S)=>Math.max(0,(Math.abs(a.foco_mm-y)-o/2)/o)*r*.012+S,u=Math.abs(P.dioptria)*r*.006,p=u<.6,f=P.ojo!=="der",d=P.ojo!=="izq",b=(y,S)=>{try{bE(y,s,l,C=>h(C,S),a)}catch(C){qt(C,"pintar el campo")}};(f||d&&p)&&b(ko,0),d&&!p&&b(Xp,u);let g=p?ko:Xp;kt.setTransform(1,0,0,1,0,0),kt.fillStyle="#050506",kt.fillRect(0,0,t,n);let m=P.ipd-P.ojo_alumno,_=a.un_circulo?0:li(m*r*.045,-r*.6,r*.6),v=t/2,x=n/2,M=P.ojo==="izq"?[[ko,0]]:P.ojo==="der"?[[g,0]]:[[g,-_/2],[ko,_/2]];kt.globalCompositeOperation=M.length>1?"lighten":"source-over";try{for(let[y,S]of M)kt.save(),kt.beginPath(),kt.arc(v+S,x,r/2,0,Math.PI*2),kt.clip(),kt.drawImage(y,v+S-r/2,x-r/2),kt.restore()}catch(y){qt(y,"armar el campo")}kt.globalCompositeOperation="source-over";for(let[,y]of M){let S=kt.createRadialGradient(v+y,x,r*.42,v+y,x,r*.5);S.addColorStop(0,"rgba(0,0,0,0)"),S.addColorStop(1,"rgba(0,0,0,.55)"),kt.fillStyle=S,kt.beginPath(),kt.arc(v+y,x,r/2,0,Math.PI*2),kt.fill()}Vb++,P.mancha&&(kt.fillStyle="rgba(225,215,190,.22)",kt.beginPath(),kt.ellipse(v-r*.12,x+r*.08,r*.22,r*.16,.5,0,Math.PI*2),kt.fill()),qb(),Z("ocular-info").textContent=`${P.aumento*10} aumentos${P.lupa>1.05?` · foto acercada ${P.lupa.toFixed(1)} veces`:""} · campo de ${ra(P.aumento)} mm · ${P.ojo==="ninguno"?"los dos ojos":`ojo ${P.ojo==="izq"?"izquierdo":"derecho"} tapado`}`}var Wb=Sb({nombre:"la vista 3D del estereoscópico",lienzo:()=>St.domElement,debeVerse:()=>Z("cargando").hidden}),qb=Mb({nombre:"el campo del estereoscópico",lienzo:()=>Xt,debeVerse:()=>P.modo==="ocular"&&!Xt.hidden&&Xt.getBoundingClientRect().width>0&&(P.luz_arriba?P.placa!=="negra":P.luz_abajo&&P.placa==="cristal"&&!dn[P.muestra].opaca),detalle:()=>`${P.muestra} ${P.aumento*10}×, ojo ${P.ojo}, luz ${P.luz_arriba?"arriba":""}${P.luz_abajo?"abajo":""}, placa ${P.placa}, foto ${ih(P.muestra)?"sí":"no"}${Bo.activo?", seguro":""}`,alFallar:()=>{xb(),oi.clear(),hh=0,setTimeout(lt,60)}});function bE(i,e,t,n,r){let a=i.getContext("2d"),s=i.width;if(ih(P.muestra)){let l=e.capas[e.capas.length-1],c=P.luz_abajo&&P.placa==="cristal",h={D:s,esc:t,sx:P.sx,sy:P.sy,blur:u=>n(l+u),foco:r.foco_mm,borrosoZ:n};P.luz_arriba?nh(a,P.muestra,{...h,luz:"arriba",fondo:Kp[P.placa]}):c?nh(a,P.muestra,{...h,luz:e.opaca?"silueta":"trasluz",fondo:"#fff4dc"}):nh(a,P.muestra,{...h,luz:"arriba",fondo:Kp[P.placa],brillo:.1});return}Vp(P.muestra,lt),a.setTransform(1,0,0,1,0,0),a.globalCompositeOperation="source-over";let o=.06;if(a.fillStyle=P.luz_arriba?Kp[P.placa]:"#000",a.fillRect(0,0,s,s),P.luz_arriba||(a.fillStyle=`rgba(255,255,255,${o})`,a.fillRect(0,0,s,s)),e.capas.forEach((l,c)=>Ib(a,e,c,"refleja",t,n(l),P.luz_arriba?1:o*2)),P.luz_abajo&&P.placa==="cristal"){let l=$p.getContext("2d");l.setTransform(1,0,0,1,0,0),l.globalCompositeOperation="source-over",l.fillStyle="#fff4dc",l.fillRect(0,0,s,s),l.globalCompositeOperation="multiply",e.capas.forEach((c,h)=>Ib(l,e,h,"trasluz",t,n(c),1)),a.globalCompositeOperation="lighter",a.globalAlpha=P.luz_arriba?.55:1,a.drawImage($p,0,0),a.globalAlpha=1,a.globalCompositeOperation="source-over"}}function Xb(){return Eb(P.muestra,ra(P.aumento))||{x:dn[P.muestra].limite,y:dn[P.muestra].limite}}var oi=new Map;function _E(i,e,t,n,r){let a=`${i}|${e}|${t}|${Math.round(n*10)}|${r.toFixed(3)}`,s=oi.get(a);if(s)return oi.delete(a),oi.set(a,s),s;let o=dn[i],l=2*o.limite+ra(1)*1.1,c=n*r;l*c>2048&&(c=2048/l),s=Mr(Math.max(8,Math.ceil(l*c))),s.e=c;let h=s.getContext("2d");h.setTransform(c,0,0,c,s.width/2,s.height/2),zp(h,i,e,t),oi.set(a,s);let u=()=>{let p=0;for(let f of oi.values())p+=f.width*f.height;return p};for(;oi.size>1&&(oi.size>28||u()>24e6);){let p=oi.keys().next().value;yb(oi.get(p)),oi.delete(p)}return s}function Ib(i,e,t,n,r,a,s){let o=i.canvas.width,l=a>.6?Math.pow(2,-Math.round(Math.log2(1+a/2.2)*3)/3):1,c=_E(P.muestra,n,t,r,l),h=c.e,u=o/r*h,p=c.width/2-P.sx*h-u/2,f=c.height/2-P.sy*h-u/2;i.save(),i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="low",i.globalAlpha=n==="refleja"?Math.min(1,s):1,i.drawImage(c,p,f,u,u,0,0,o,o),i.restore()}var Gt=null,Tn=null,ps=null,er=null,vE={placa:"o-placa"},bn=null,Ho=0;function xE(){er=H0("estereoscopio-sesion-v1",Bt.resumenErrores.map(([t])=>t)),window.__sesion=er;let i=Bt.pasos.map(t=>({...t,acciones:t.id==="limpia"?[["Papel para lentes",fE],["Con el dedo",mE],["Ponerle la funda",gE]]:null,control:t.id==="apaga"?()=>P.luz_arriba||!P.luz_abajo?"interruptor_arriba":"interruptor_abajo":t.control}));Gt=G0({pasos:i,sesion:er,listo:"Usaste el estereoscópico como en el laboratorio y lo dejaste limpio, apagado y tapado.",alListo:()=>{Ho||(Ho=setTimeout(()=>{Ho=0,Gt.G.paso>=i.length&&Wo(!1)},Hb))}}),Gt.llenarLista(),Tn=z0({partes:wt,parteDe:sf,parteEn:ff,camara:mt,lienzo:St.domElement,escena:Z("escena"),zonaLibre:ME,titulo:t=>Bt.fichas[t][0],activo:()=>P.modo==="normal",cambio:lt,grosor:.0011});let e=Bt.retos[0];ps=W0({preguntas:Bt.preguntas,sesion:er,abrirResumen:Jo,vibrar:Hc,perfecto:"¡Perfecto! Ahora demuéstralo con el estereoscópico.",repaso:"Repasa con «Conocer las partes» o sigue con el reto práctico.",reto:{titulo:e.titulo,texto:e.texto,boton:`Empezar reto (${e.tiempo_s} s)`,limite:e.tiempo_s*1e3,fueraDeTiempo:"Se acabó el tiempo. Recuerda: luz de arriba para la chía, tubos a tu medida, enfoca a 20× y luego sube a 40×.",bien:"Chía a 40× con la luz de arriba, un solo círculo y enfocada con los dos ojos: se ve el jaspeado y el hilo.",empezar(){Gt.G.activa&&Wo(!1),Object.assign(P,{...nE,...e.arranque,modo:P.modo,conocer:!1}),P.selVis=P.aumento===4?Math.PI:0,Ep(!1),df(e.arranque.muestra)},alEmpezar(){oa("¡Reto! Enfoca la chía a 40× en menos de 90 segundos."),lt()}}})}function Jo(i=!0){Z("resumen").hidden=!i,i&&(j0(Z("resumen-lista"),V0(er.datos(),Bt.resumenErrores,Bt.preguntas.length)),Z("resumen-ok").focus())}function Wo(i=!0){clearTimeout(Ho),Ho=0,Ko(),Gt.reiniciar(i),Z("pasos").hidden=!i,Z("b-guia").setAttribute("aria-pressed",String(i)),i?(Z("ficha").hidden=!0,Z("pista").hidden=!0,Tn.quitar()):Z("pista").hidden=!1,lt()}function yE(i){let e=Gt.actual(i);return e?{control:e.control,texto:`Paso ${e.n} de ${e.de} · ${e.texto}`}:null}function pf(i){P.modo!=="normal"||!Bt.fichas[i]||(B0(Bt.fichas[i]),Z("pista").hidden=!0,Tn.seleccionar(i))}function $o(i=!P.conocer){P.conocer=i,Z("b-conocer").setAttribute("aria-pressed",String(i)),Z("conocer-banda").hidden=!i,Z("pista").hidden=i||Gt.G.activa,i||(Yb(!1),Z("ficha").hidden=!0,Tn.quitar())}var Nn={activo:!1,i:0};function ph(i){Nn.i=li(i,0,Bt.orden.length-1);let e=Bt.orden[Nn.i];pf(e),Z("rec-num").textContent=`${Nn.i+1} de ${Bt.orden.length}`,Z("rec-ant").disabled=Nn.i===0,Z("rec-sig").disabled=Nn.i===Bt.orden.length-1;let t=Tn.caja(),n=t.getCenter(new w),r=t.getSize(new w).length();Vo=!1,af({p:n.clone().addScaledVector(new w(1,.8,1.1).normalize(),Math.max(kb(Math.max(r*.55,.05))*1.4,.2)),t:n},900)}function Kb(){P.modo==="normal"&&(P.conocer||$o(!0),Nn.activo=!0,Z("conocer-banda").hidden=!0,Z("recorrido").hidden=!1,Z("escena").classList.add("enfoque"),ph(0))}function Yb(i=!0){Nn.activo&&(Nn.activo=!1,Z("recorrido").hidden=!0,Z("escena").classList.remove("enfoque"),Z("conocer-banda").hidden=!P.conocer,Z("ficha").hidden=!0,Tn.quitar(),i&&sa("completa"))}function ME(){let i=St.domElement.getBoundingClientRect(),e=0;for(let r of[Z("vistas"),document.querySelector(".barra"),Z("b-sonido")]){let a=r.getBoundingClientRect();a.height&&a.bottom<i.top+i.height*.6&&(e=Math.max(e,a.bottom-i.top+8))}let t=document.querySelector(".zona-conocer").getBoundingClientRect(),n=t.left>i.left+i.width/2||t.height===0?i.height:Math.min(i.height,t.top-i.top-8);return{r:i,arriba:e>i.height*.6?0:e,abajo:Math.max(n,e+60)}}var uh=new xi,Db=new ne;function Jb(i){let e=St.domElement.getBoundingClientRect();Db.set((i.clientX-e.left)/e.width*2-1,-((i.clientY-e.top)/e.height)*2+1),uh.setFromCamera(Db,mt)}function ff(i){Jb(i);let e=uh.intersectObjects(dh,!1)[0];return e?sf(e.object):null}var SE=new bt;function hs(i){Jb(i);let e=uh.intersectObjects(dh,!1)[0],t=e&&Gb(e.object);if(t&&jn[t]==="tubos"&&wt.estereo_anillo_dioptrias&&SE.setFromObject(wt.estereo_anillo_dioptrias).expandByScalar(.006).containsPoint(e.point))return"estereo_anillo_dioptrias";let n=St.domElement,r=[],a=new w,s=i.clientX,o=i.clientY,l=t&&jn[t];l&&r.push({id:t,directo:!0,tamPx:0,dist:e.distance});let c=new Set(uh.intersectObjects(Jp,!1).map(u=>u.object));for(let u of Jp){if(u.userData.nodo===t)continue;let p=tb(mt,n,u.getWorldPosition(a));if(!p)continue;let f=Math.hypot(s-p.x,o-p.y);(c.has(u)||!l&&u.userData.radio*eb(mt,n,a)<Np/2&&f<=Np/2)&&r.push({id:u.userData.nodo,directo:!1,distPx:f})}let h=bn?.control&&Gt?.G.activa?Object.keys(jn).filter(u=>jn[u]===bn.control):null;return nb(r,h)?.id??t??null}var ot=null,ah=null,TE=["altura","ipd","dioptria"];function EE(i){let e=ot;ot=null,performance.now()-e.t<400&&(Object.assign(P,e.antes),e.giro&&Yo());try{i.releasePointerCapture(e.id)}catch{}ft.enabled=P.modo==="normal"||P.modo==="ocular",lt(),ah.pasarAOrbita({id:e.id,x:e.x,y:e.y},e.tipo)}function wE(){let i=St.domElement;ah=$0(i),i.addEventListener("pointerdown",t=>{if(ah.reenviando()||P.modo!=="normal"&&P.modo!=="ocular")return;if(ot&&!ot.conocer){EE(i);return}if(ot||ah.otros(t))return;let n=hs(t);if(!(P.modo==="ocular"&&!n)){if(P.conocer||!n){ot={conocer:!0,x0:t.clientX,y0:t.clientY,id:t.pointerId};return}ot={nodo:n,control:jn[n],x0:t.clientX,y0:t.clientY,x:t.clientX,y:t.clientY,id:t.pointerId,movio:!1,t:performance.now(),antes:Z0(P,TE),tipo:t.pointerType},ft.enabled=!1;try{i.setPointerCapture(t.pointerId)}catch{}}},{capture:!0}),i.addEventListener("pointermove",t=>{if(!ot||ot.conocer||t.pointerId!==ot.id)return;let n=t.clientX-ot.x,r=t.clientY-ot.y;if(ot.x=t.clientX,ot.y=t.clientY,Math.hypot(t.clientX-ot.x0,t.clientY-ot.y0)>6&&(ot.movio=!0),!ot.movio)return;let a=ot.nodo.endsWith("izq")?-1:1;ot.control==="enfoque"?lf(-r*.05):ot.control==="tubos"?cf(n*.05*a):ot.control==="dioptrias"?hf(n*.02):ot.control==="selector"&&Math.abs(t.clientX-ot.x0)>40&&!ot.giro&&(ot.giro=!0,Yo())});let e=t=>{if(!ot||t.pointerId!==ot.id)return;let n=ot;if(ot=null,ft.enabled=P.modo==="normal"||P.modo==="ocular",!(Math.hypot(t.clientX-n.x0,t.clientY-n.y0)>6)){if(n.conocer){let r=ff(t);r&&P.conocer&&pf(r);return}AE(n.control)}};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",t=>{ot&&t.pointerId===ot.id&&(ot=null,ft.enabled=P.modo==="normal"||P.modo==="ocular")})}function AE(i){i==="selector"?Yo():i==="interruptor_arriba"?Rr("arriba"):i==="interruptor_abajo"?Rr("abajo"):i==="placa"?uf():i==="pinza"?(P.pinzas=!P.pinzas,No("estereoscopio/pinzas"),lt()):i==="tubos"&&P.modo==="normal"&&mf()}var RE=[{id:"enfoque",nombre:"Enfoque",aria:"Perillas de enfoque: gira para subir o bajar la cabeza",continua:!0},{id:"tubos",nombre:"Entre ojos",aria:"Distancia entre los oculares: gira para abrir o cerrar los tubos",continua:!1},{id:"dioptrias",nombre:"Dioptrías",aria:"Anillo de dioptrías del ocular izquierdo",continua:!1}],ds={};function CE(){for(let i of RE)ds[i.id]=q0(Z("consola"),i,{activo:()=>P.modo==="ocular",mover:(e,t)=>e==="enfoque"?lf(t*.03):e==="tubos"?cf(t*.04):hf(t*.02)})}function PE(){Xc(ds.enfoque,-(P.altura/ef)*360,`${(P.altura-oh).toFixed(1)} mm`,`Enfoca a ${(P.altura-oh).toFixed(1)} mm sobre la placa`),Xc(ds.tubos,-135+270*(P.ipd-55)/20,`${P.ipd.toFixed(1)} mm`,`Oculares a ${P.ipd.toFixed(1)} mm entre sí`),Xc(ds.dioptrias,P.dioptria/5*135,`${P.dioptria>0?"+":""}${P.dioptria.toFixed(2)}`,`Anillo de dioptrías en ${P.dioptria.toFixed(2)}`)}function $b(){let i=Math.min(Xt.height*.92,Xt.width*.62);return Wp(P.muestra,i/ra(P.aumento))}function rh(i){let e=li(i,1,$b());Math.abs(e-P.lupa)>.001&&(P.lupa=e,lt())}function LE(){let i=Z("o-lupa");if(!i)return;let e=$b(),t=e>1.05;i.hidden!==!t&&(i.hidden=!t),t&&(Z("o-lupa-txt").textContent=P.lupa>1.05?`Foto ×${P.lupa.toFixed(1)}`:"Foto",Z("o-lupa-menos").disabled=P.lupa<=1.001,Z("o-lupa-mas").disabled=P.lupa>=e-.001)}function IE(){let i=new Map,e=null;Xt.addEventListener("pointerdown",n=>{i.set(n.pointerId,{x:n.clientX,y:n.clientY});try{Xt.setPointerCapture(n.pointerId)}catch{}if(i.size===2){let[r,a]=[...i.values()];e={d:Math.hypot(r.x-a.x,r.y-a.y)||1,lupa:P.lupa}}}),Xt.addEventListener("pointermove",n=>{let r=i.get(n.pointerId);if(!r)return;if(e&&i.size>=2){r.x=n.clientX,r.y=n.clientY;let[c,h]=[...i.values()];rh(e.lupa*Math.hypot(c.x-h.x,c.y-h.y)/e.d);return}let a=Xt.getBoundingClientRect(),s=Math.min(a.height*.92,a.width*.62),o=s/ra(P.aumento)*P.lupa,l=Xb();P.sx=li(P.sx+(n.clientX-r.x)/o,-l.x,l.x),P.sy=li(P.sy+(n.clientY-r.y)/o,-l.y,l.y),r.x=n.clientX,r.y=n.clientY,lt()});let t=n=>{i.delete(n.pointerId),i.size<2&&(e=null)};Xt.addEventListener("pointerup",t),Xt.addEventListener("pointercancel",t),Xt.addEventListener("wheel",n=>{n.preventDefault(),rh(P.lupa*Math.exp(-n.deltaY*.0015))},{passive:!1}),Z("o-lupa-mas")?.addEventListener("click",()=>rh(P.lupa*1.6)),Z("o-lupa-menos")?.addEventListener("click",()=>rh(P.lupa/1.6<1.15?1:P.lupa/1.6))}var Zp=null;function qo(i=!1,e=0){let t=aE(),n=!i&&bn?.control?sE(bn.control):null,r=n||t;Zp||(Zp={minDistance:ft.minDistance,maxDistance:ft.maxDistance,maxPolarAngle:ft.maxPolarAngle});let a=c=>Math.atan2(c.p.x-c.t.x,c.p.z-c.t.z),s=a(t),o=a(r);if(Object.assign(ft,{enabled:!0,minDistance:Math.min(t.d*.55,r.d*.9),maxDistance:t.d*1.15,minPolarAngle:.35,maxPolarAngle:1.45,minAzimuthAngle:Math.min(s-1.2,o-.3),maxAzimuthAngle:Math.max(s+1.2,o+.3)}),e){af(r,e);return}let l=ft.enableDamping;ft.enableDamping=!1,lh(r),lh(r),ft.enableDamping=l}function mf(){P.modo!=="ocular"&&(P.modo="ocular",Ko(),P.conocer&&$o(!1),Tn?.quitar(),Z("escena").hidden=!0,Z("ocular").hidden=!1,Sn=null,aa.sinMarco(),Z("lienzo-o").appendChild(St.domElement),Z("lienzo-o").parentElement.appendChild(wr.el),St.setPixelRatio(nf()),jo(),qo(),lt())}function gf(){P.modo==="ocular"&&(P.modo="normal",Ko(),Z("ocular").hidden=!0,Z("escena").hidden=!1,Z("alternativos").open=!1,Z("lienzo").appendChild(St.domElement),Z("escena").appendChild(wr.el),St.setPixelRatio(nf()),ft.enabled=!0,ft.minPolarAngle=0,ft.maxAzimuthAngle=1/0,ft.minAzimuthAngle=-1/0,Object.assign(ft,Zp),aa.limites(),sa(Xo,!0),lt())}function fs(i=!0){Z("cajon").hidden=!i,i&&(Z("cajon-lista").replaceChildren(...Object.entries(dn).map(([e,t])=>{let n=document.createElement("button");n.type="button",n.className="laminilla",n.dataset.muestra=e,n.setAttribute("aria-pressed",String(e===P.muestra));let r=document.createElement("strong");r.textContent=t.nombre;let a=document.createElement("span");return a.className="laminilla-ve",a.textContent=`20×: ${t.ve[0]} 40×: ${t.ve[1]} Luz: ${t.luz==="arriba"?"la de arriba":"la de abajo, con la placa de cristal"}.`,n.append(r,a),n.addEventListener("click",()=>{df(e),fs(!1)}),n})),Z("cajon-cerrar").focus())}var In={lista:null,i:0};async function fh(i=!0){if(Z("foto-tarjeta").hidden=!i,!i)return;In.lista||(In.lista=await fetch("fotos/creditos.json").then(o=>o.json()).then(o=>o.fotos).catch(o=>(qt(o,"créditos de las fotos"),{})));let e=Object.keys(In.lista).filter(o=>o.startsWith(P.muestra+"-")).sort((o,l)=>l.endsWith("-campo")-o.endsWith("-campo"));if(!e.length){Z("foto-pie").textContent="Todavía no hay foto real de esta muestra.",Z("foto-img").removeAttribute("src");return}let t=e[In.i%e.length],n=In.lista[t];Z("foto-img").src=n.mosaico?`fotos/${n.mosaico}/vista.webp`:`fotos/${t}.webp`,Z("foto-img").alt=n.titulo,Z("foto-pie").textContent=`${n.titulo} · ${n.aumento_pantalla}`,Z("foto-nota").hidden=!n.nota_pantalla,Z("foto-nota").textContent=n.nota_pantalla||"",Z("foto-otra").hidden=e.length<2,Z("foto-otra").textContent=`Otra foto (${In.i%e.length+1}/${e.length})`;let r=Z("foto-credito");r.replaceChildren();let a=document.createElement("a");a.href=n.fuente,a.target="_blank",a.rel="noopener",a.textContent=n.autor;let s=document.createElement("a");s.href=n.url_licencia,s.target="_blank",s.rel="noopener",s.textContent=n.licencia,r.append("Foto: ",a," · ",s,` · ${n.cambios}.`)}function DE(){if(!In.lista)return;let i=Object.entries(In.lista).filter(([t])=>t.startsWith(P.muestra+"-")),e=In.lista[P.muestra+"-campo"];Z("o-texturas").textContent=e?`Foto real: ${e.autor_corto} (${e.licencia}) · ver crédito`:i.length?"Ver foto real":""}function Zb(){let i=dn[P.muestra],e=P.luz_arriba&&P.luz_abajo?"las dos luces":P.luz_arriba?"luz de arriba":P.luz_abajo?"luz de abajo":"luces apagadas";Z("estado").textContent=`${P.aumento}× (${P.aumento*10} aumentos) · ${e}`,Z("b-luz").setAttribute("aria-pressed",String(P.luz_arriba)),Z("b-luz").textContent=P.luz_arriba?"Apagar luz de arriba":"Luz de arriba",Z("b-laminilla").textContent=`Muestra: ${i.corto}`,Z("o-laminilla-txt").textContent=i.corto,Z("o-revolver-2").textContent=P.aumento===2?"Cambiar a 4×":"Cambiar a 2×",Z("o-luz-arriba").setAttribute("aria-pressed",String(P.luz_arriba)),Z("o-luz-abajo").setAttribute("aria-pressed",String(P.luz_abajo)),Z("o-placa-txt").textContent={blanca:"Blanca",negra:"Negra",cristal:"Cristal"}[P.placa],Z("o-ojo-txt").textContent={ninguno:"Dos ojos",izq:"Tapado izq.",der:"Tapado der."}[P.ojo],DE(),ds.enfoque&&PE()}var Nb=0;function NE(i){let e=Math.min(50,i-(Nb||i));if(Nb=i,aa&&(P.modo==="normal"||P.modo==="ocular")&&aa.revisar(i),Sn){let a=Math.min(1,(i-Sn.t0)/Sn.dur),s=wb(a);mt.position.lerpVectors(Sn.p0,Sn.p1,s);let o=new w().lerpVectors(Sn.q0,Sn.q1,s);ft.target.copy(o),mt.lookAt(o),a>=1&&(Sn=null,Lp(ft)),Qi=!0}else(P.modo==="normal"||P.modo==="ocular")&&ft?.update()&&(Qi=!0);if(na){let a=Math.min(1,(i-na.t0)/420);P.selVis=na.de+(na.a-na.de)*wb(a),a>=1&&(na=null),Qi=!0}if(ia){let a=Math.min(1,(i-ia.t0)/600);P.placaGiro=Math.sin(a*Math.PI)*.6,a>=.5&&P.placa!==ia.sig&&(P.placa=ia.sig,ch()),a>=1&&(ia=null,P.placaGiro=0,No("estereoscopio/placa")),Qi=!0}if(!Qi)return;Qi=!1;let t=tf();ch(),Gt&&(Gt.evaluar(t),bn=Gt.G.activa?yE(t):null,OE(),kE(t)),Zb(),pE();for(let[a,s]of Object.entries(Ar)){let o=bn?.control===a;for(let l of s.mallas)l.visible=o}let n=bn?.control||(P.modo==="ocular"?BE(t):null);wr?.apuntar(n&&Ar[n]&&!Nn.activo?UE(n):null);let r=P.modo==="ocular"&&bn?vE[bn.control]:null;document.querySelectorAll("#ocular .guiada").forEach(a=>a.classList.remove("guiada")),r&&(r.startsWith("perilla:")?ds[r.slice(8)]:Z(r))?.classList.add("guiada"),Z("o-pista-guia").textContent=bn?bn.texto:zE(t),Tn?.actual()&&(Tn.material.uniforms.uGrosor.value=.0011+6e-4*(.5+.5*Math.sin(i/260))),Ao.value=Tn?.actual()&&P.modo==="normal"?1:0,P.modo==="ocular"&&jb(),mt.updateMatrixWorld(),Jr.value.copy(iE).transformDirection(mt.matrixWorldInverse),Ri.p.lejos!==1/0&&db(Er,mt,Ri.p.lejos),St.render(Er,mt),Ri.cuadro(i),Wb(i),wr?.colocar(),P.modo==="normal"&&(Tn?.colocar(),Tn?.actual()&&(Qi=!0))}var Ob="";function OE(){let i=bn?.control||"",e=bn?`${P.modo}:${Gt.G.paso}:${i}`:"";e!==Ob&&(Ob=e,!(!i||Nn.activo)&&(P.modo==="ocular"?zb[i]&&qo(!1,700):P.modo==="normal"&&qp[i]&&qp[i]!==Xo&&sa(qp[i])))}var FE=new Set(["enfoque"]);function Qp(i){let e=Object.entries(jn).filter(([r,a])=>a===i&&wt[r]).map(([r])=>r);if(!FE.has(i)||e.length<2)return e;let t=new w,n=r=>wt[r].getWorldPosition(t).distanceTo(mt.position);return[e.reduce((r,a)=>n(a)<n(r)?a:r)]}function UE(i){let e=new Set(Qp(i)),t=Ar[i].mallas.filter(n=>e.has(n.userData.nodo));return t.length?t:Ar[i].mallas}function BE(i){return!P.luz_arriba&&!P.luz_abajo?"interruptor_arriba":!i.un_circulo&&P.ojo==="ninguno"?"tubos":i.enfocado_der?!i.dioptria_bien&&P.ojo!=="izq"?"dioptrias":null:"enfoque"}function zE(i){return!P.luz_arriba&&!P.luz_abajo?"Todo oscuro: abajo, en el estereoscópico, toca el botón naranja «LUZ ARRIBA» al frente de la base (la luz de arriba es para lo que no deja pasar luz).":!i.un_circulo&&P.ojo==="ninguno"?"Ves dos círculos: abajo, junta o separa los tubos de los oculares con el dedo hasta que se vuelvan uno.":i.enfocado_der?!i.dioptria_bien&&P.ojo!=="izq"?"Un ojo se ve borroso: tápate el ojo derecho (con el botón del ojo, en la fila de arriba) y, abajo, gira con el dedo el anillo del ocular izquierdo.":`Enfocado a ${P.aumento*10}×. Arrastra la imagen para recorrer la muestra.`:"Se ve borroso: abajo, gira con el dedo la perilla negra a un lado de la columna hasta que se vea nítido."}function kE(i){ps?.reto.activo&&P.muestra==="chia"&&P.aumento===4&&P.luz_arriba&&i.un_circulo&&i.enfocado&&ps.terminarReto(!0)}var Fb=!1;function Qb(){if(Fb)return;Fb=!0,Z("b-sonido").hidden=!1,Z("portada").hidden=!0,Z("escena").hidden=!1,Z("lienzo").appendChild(St.domElement),jo();let i=()=>{if(jo(),P.modo==="ocular"){qo();return}aa?.limites(),!Vo&&!Sn&&lh(Yp(Xo))};new ResizeObserver(i).observe(Z("lienzo")),new ResizeObserver(i).observe(Z("lienzo-o")),new ResizeObserver(lt).observe(Xt),ft=new Uc(mt,St.domElement),Object.assign(ft,{enableDamping:!0,enablePan:!1,minDistance:.1,maxDistance:1.4,maxPolarAngle:1.5,rotateSpeed:.8}),ft.addEventListener("start",()=>{Vo=!0}),wr=pb({contenedor:Z("escena"),camara:mt,lienzo:St.domElement}),aa=J0({camara:mt,controles:ft,lienzo:St.domElement,mallas:()=>dh,volver:()=>P.modo==="ocular"?qo(!0):sa("completa"),lejos:()=>Math.max(...Object.keys(rf).map(t=>{let n=Yp(t);return n.p.distanceTo(n.t)})),marco:!0,cambio:lt,activo:()=>(P.modo==="normal"||P.modo==="ocular")&&!Sn&&!ot,libre:t=>!hs(t)&&!(P.conocer&&ff(t))}),sa("completa",!0),wE(),IE(),CE();let e=t=>{Z("cargando").textContent="No se pudo cargar el estereoscópico.",Ub(t)};Promise.all([eE,tE]).then(([t,n])=>{Bt=n,window.__estereo.L=Bt,new Dc().setMeshoptDecoder(Qg).parse(t,"",r=>{ub(r.scene,Ri.p.texturas),Er.add(r.scene),cE(r.scene),Bp(Er,Ri.p.contornoMin),xE(),Z("cargando").hidden=!0,lt(),document.dispatchEvent(new Event("estereo-listo")),QT({clave:"estereoscopio-bienvenida-v1",pieza:"una perilla, el selector o los tubos de los oculares"}),setTimeout(()=>fetch("fotos/creditos.json").then(a=>a.json()).then(a=>{In.lista=a.fotos,lt()}).catch(a=>qt(a,"créditos de las fotos")),1200)},e)}).catch(e),St.setAnimationLoop(t=>{try{NE(t)}catch(n){Ub(n),Qi=!0}})}function Ub(i){qt(i,"estereoscopio")}Z("empezar").addEventListener("click",Qb);document.querySelectorAll("#vistas button").forEach(i=>i.addEventListener("click",()=>sa(i.dataset.vista)));Z("b-ocular").addEventListener("click",mf);Z("o-vertodo").addEventListener("click",()=>{qo(!0),lt()});Z("o-volver").addEventListener("click",gf);Z("b-luz").addEventListener("click",()=>Rr("arriba"));Z("o-luz-arriba").addEventListener("click",()=>Rr("arriba"));Z("o-luz-abajo").addEventListener("click",()=>Rr("abajo"));Z("o-placa").addEventListener("click",()=>uf());Z("o-revolver-2").addEventListener("click",()=>Yo());Z("o-ojo").addEventListener("click",()=>{P.ojo={ninguno:"izq",izq:"der",der:"ninguno"}[P.ojo],lt()});Z("o-laminilla").addEventListener("click",()=>fs());Z("b-laminilla").addEventListener("click",()=>fs());Z("cajon-cerrar").addEventListener("click",()=>fs(!1));Z("o-verfoto").addEventListener("click",()=>{In.i=0,fh()});Z("foto-otra").addEventListener("click",()=>{In.i++,fh()});Z("foto-cerrar").addEventListener("click",()=>fh(!1));Z("b-guia").addEventListener("click",()=>Wo(!Gt.G.activa));Z("pasos-cerrar").addEventListener("click",()=>Wo(!1));Z("pasos-barra").addEventListener("click",()=>{let i=!Z("pasos").classList.contains("desplegada");Z("pasos").classList.toggle("desplegada",i),Z("pasos-barra").setAttribute("aria-expanded",String(i))});Z("pasos-min").addEventListener("click",()=>Z("pasos").classList.add("minimizada"));Z("pasos-pastilla").addEventListener("click",()=>Z("pasos").classList.remove("minimizada"));Z("b-conocer").addEventListener("click",()=>$o());Z("b-usar").addEventListener("click",()=>$o(!1));Z("b-recorrido").addEventListener("click",Kb);Z("rec-ant").addEventListener("click",()=>ph(Nn.i-1));Z("rec-sig").addEventListener("click",()=>ph(Nn.i+1));Z("ficha-cerrar").addEventListener("click",()=>{Nn.activo?Yb():(Z("ficha").hidden=!0,Tn.quitar())});Z("b-prueba").addEventListener("click",()=>ps?.abrir(!0));Z("prueba-cerrar").addEventListener("click",()=>ps?.abrir(!1));Z("resumen-ok").addEventListener("click",()=>Jo(!1));Z("resumen-cerrar").addEventListener("click",()=>Jo(!1));Z("resumen-nueva").addEventListener("click",()=>{er.reiniciar(),Jo(!0)});Z("aviso-cerrar").addEventListener("click",Ko);Z("b-sonido").addEventListener("click",()=>{let i=v0();Z("b-sonido").dataset.activo=String(i),Z("b-sonido").setAttribute("aria-label",i?"Silenciar":"Activar sonido")});addEventListener("keydown",i=>{i.key==="Escape"&&(Z("cajon").hidden?P.modo==="ocular"&&gf():fs(!1))});window.__estereo={sonda3d:()=>(St.render(Er,mt),Wb(performance.now(),!0).ultima),campoDebe:()=>qb.debe(),pintadas:()=>Vb,E:P,estado:tf,abrirOcular:mf,cerrarOcular:gf,ponerMuestra:df,cambiarAumento:Yo,luz:Rr,cambiarPlaca:uf,moverAltura:lf,moverIpd:cf,moverDioptria:hf,abrirGuia:Wo,abrirCajon:fs,abrirFoto:fh,modoConocer:$o,ficha:pf,abrirRecorrido:Kb,irA:sa,irParte:ph,abrirResumen:Jo,aviso:oa,guia:()=>({activa:Gt?.G.activa,paso:Gt?.G.paso,control:bn?.control||null}),irPaso(i){Gt.G.paso=i,Gt.G.marcados=i,lt()},prueba:()=>ps,sesion:()=>JSON.parse(JSON.stringify(er.datos())),seleccion:()=>Tn?.actual()?.nombre||null,pantallaControl(i){let e=Qp(i)[0];if(!e||!wt[e])return null;let t=i;mt.updateMatrixWorld();let n=new bt().setFromObject(wt[e]),r=St.domElement.getBoundingClientRect(),a=new w,s=(h,u,p)=>(a.set(h,u,p).project(mt),{x:r.left+(a.x+1)/2*r.width,y:r.top+(1-a.y)/2*r.height}),o=n.getCenter(new w),l=s(o.x,o.y,o.z),c=h=>jn[hs({clientX:h.x,clientY:h.y})]===t;if(c(l))return l;for(let h of[.5,.2,.8,0,1])for(let u of[.5,.2,.8,0,1])for(let p of[.5,0,1]){let f=s(n.min.x+(n.max.x-n.min.x)*h,n.min.y+(n.max.y-n.min.y)*u,n.min.z+(n.max.z-n.min.z)*p);if(c(f))return f}return l},aLaVista(i=bn?.control){let e=i&&this.pantallaControl(i);if(!e)return null;let t=St.domElement.getBoundingClientRect(),n=e.x>=t.left&&e.x<=t.right&&e.y>=t.top&&e.y<=t.bottom,r=jn[hs({clientX:e.x,clientY:e.y})]===i,a=document.elementFromPoint(e.x,e.y)===St.domElement,s=1/0,o=-1/0,l=1/0,c=-1/0,h=new w;for(let d of Qp(i))wt[d].traverse(b=>{let g=b.geometry?.boundingBox||(b.geometry?.computeBoundingBox(),b.geometry?.boundingBox);if(!(!g||g.isEmpty()))for(let m=0;m<8;m++){h.set(m&1?g.max.x:g.min.x,m&2?g.max.y:g.min.y,m&4?g.max.z:g.min.z).applyMatrix4(b.matrixWorld).project(mt);let _=t.left+(h.x+1)/2*t.width,v=t.top+(1-h.y)/2*t.height;s=Math.min(s,_),o=Math.max(o,_),l=Math.min(l,v),c=Math.max(c,v)}});let u=wr?.el&&!wr.el.hidden?wr.el.getBoundingClientRect():null,p=u&&{x:u.left+u.width/2,y:u.bottom},f=p?p.x>=s-12&&p.x<=o+12&&p.y>=l-40&&p.y<=c:null;return{c:i,dentro:n,tocable:r,libre:a,flecha:f,punta:p&&[Math.round(p.x),Math.round(p.y)],pieza:[s,l,o,c].map(Math.round),x:Math.round(e.x),y:Math.round(e.y),modo:P.modo}},listo:()=>!!Gt,cambio:lt,sonido:_0,fotoLista:()=>ih(P.muestra),cam:()=>mt.position.toArray().map(i=>+i.toFixed(5)),camaraKit:()=>aa,ponerCam(i,e){mt.position.set(...i),e&&ft.target.set(...e),ft.update(),Vo=!0,lt()},objetivo:()=>ft.target.toArray(),viajando:()=>!!Sn,vista:()=>Xo,nodoEn:(i,e)=>hs({clientX:i,clientY:e}),controlDeNodo:(i,e)=>jn[hs({clientX:i,clientY:e})]||null,pintarCampo:jb};sh&&sh!=="frio"&&Qb();
