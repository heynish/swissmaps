var Fc=0,nl=1,Bc=2;var Xs=1,Oc=2,hs=3,gi=0,on=1,fn=2,Li=0,us=1,il=2,sl=3,rl=4,Ma=5;var Di=100,kc=101,zc=102,Gc=103,Vc=104,Hc=200,wa=201,Wc=202,$c=203,al=204,Ys=205,Xc=206,Yc=207,Zc=208,Kc=209,Jc=210,qc=211,jc=212,Qc=213,eh=214,Wr=0,$r=1,Xr=2,is=3,Yr=4,Zr=5,Kr=6,Jr=7,ol=0,th=1,nh=2,Hn=0,ll=1,cl=2,hl=3,ul=4,dl=5,fl=6,pl=7;var ml=300,ti=301,_i=302,Zs=303,Ks=304,qr=1e3,On=1001,jr=1002,Ft=1003,Ta=1004;var gl=1005;var $t=1006,ih=1007;var ni=1008;var pn=1009,_l=1010,xl=1011,ds=1012,Aa=1013,Cn=1014,bn=1015,In=1016,Ea=1017,Ra=1018,Ni=1020,vl=35902,yl=35899,bl=1021,Sl=1022,mn=1023,zn=1026,Wn=1027,Ml=1028,Ca=1029,xi=1030,Ia=1031;var Pa=1033,Js=33776,qs=33777,js=33778,Qs=33779,La=35840,Da=35841,Na=35842,Ua=35843,Fa=36196,Ba=37492,Oa=37496,ka=37488,za=37489,er=37490,Ga=37491,Va=37808,Ha=37809,Wa=37810,$a=37811,Xa=37812,Ya=37813,Za=37814,Ka=37815,Ja=37816,qa=37817,ja=37818,Qa=37819,eo=37820,to=37821,no=36492,io=36494,so=36495,ro=36283,ao=36284,tr=36285,oo=36286;var As=2300,Qr=2301,Vr=2302,Ko=2303,Jo=2400,qo=2401,jo=2402;var sh=3200;var wl=0,rh=1,Pn="",hn="srgb",Ci="srgb-linear",Es="linear",wt="srgb";var Hr=7680;var ah=519,oh=512,lh=513,ch=514,Tl=515,hh=516,uh=517,Al=518,El=519,dh=35044;var Rl="300 es",xn=2e3,Rs=2001;function Tu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Au={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Au.Float16Array=Float16Array);function Eu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Cs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fh(){let i=Cs("canvas");return i.style.display="block",i}var hc={},ss=null;function Cl(...i){let e="THREE."+i.shift();ss?ss("log",e,...i):console.log(e,...i)}function ph(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=ph(i);let e="THREE."+i.shift();if(ss)ss("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=ph(i);let e="THREE."+i.shift();if(ss)ss("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function kn(...i){let e=i.join(" ");e in hc||(hc[e]=!0,nt(...i))}function mh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var gh={[Wr]:Wr,[Xr]:Kr,[Yr]:Yr,[is]:Zr,[$r]:$r,[Kr]:Xr,[Jr]:Jr,[Zr]:is},Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ao=Math.PI/180,ea=180/Math.PI;function nr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function Ru(i,e){return(i%e+e)%e}function Eo(i,e,t){return(1-t)*i+t*e}function lo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Il(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Il(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Iu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Il(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ul=class Ul{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ul.prototype.isVector2=!0;var dt=Ul,Vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],_=n[s+3],p=r[a+0],x=r[a+1],d=r[a+2],A=r[a+3];if(_!==A||l!==p||c!==x||h!==d){let f=l*p+c*x+h*d+_*A;f<0&&(p=-p,x=-x,d=-d,A=-A,f=-f);let g=1-o;if(f<.9995){let T=Math.acos(f),N=Math.sin(T);g=Math.sin(g*T)/N,o=Math.sin(o*T)/N,l=l*g+p*o,c=c*g+x*o,h=h*g+d*o,_=_*g+A*o}else{l=l*g+p*o,c=c*g+x*o,h=h*g+d*o,_=_*g+A*o;let T=1/Math.sqrt(l*l+c*c+h*h+_*_);l*=T,c*=T,h*=T,_*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=_}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],_=r[a],p=r[a+1],x=r[a+2],d=r[a+3];return e[t]=o*d+h*_+l*x-c*p,e[t+1]=l*d+h*p+c*_-o*x,e[t+2]=c*d+h*x+o*p-l*_,e[t+3]=h*d-o*_-l*p-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),_=o(r/2),p=l(n/2),x=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=p*h*_+c*x*d,this._y=c*x*_-p*h*d,this._z=c*h*d+p*x*_,this._w=c*h*_-p*x*d;break;case"YXZ":this._x=p*h*_+c*x*d,this._y=c*x*_-p*h*d,this._z=c*h*d-p*x*_,this._w=c*h*_+p*x*d;break;case"ZXY":this._x=p*h*_-c*x*d,this._y=c*x*_+p*h*d,this._z=c*h*d+p*x*_,this._w=c*h*_-p*x*d;break;case"ZYX":this._x=p*h*_-c*x*d,this._y=c*x*_+p*h*d,this._z=c*h*d-p*x*_,this._w=c*h*_+p*x*d;break;case"YZX":this._x=p*h*_+c*x*d,this._y=c*x*_+p*h*d,this._z=c*h*d-p*x*_,this._w=c*h*_-p*x*d;break;case"XZY":this._x=p*h*_-c*x*d,this._y=c*x*_-p*h*d,this._z=c*h*d+p*x*_,this._w=c*h*_+p*x*d;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],_=t[10],p=n+o+_;if(p>0){let x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(h-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(n>o&&n>_){let x=2*Math.sqrt(1+n-o-_);this._w=(h-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>_){let x=2*Math.sqrt(1+o-n-_);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+h)/x}else{let x=2*Math.sqrt(1+_-n-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Fl=class Fl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),_=2*(r*n-a*t);return this.x=t+l*c+a*_-o*h,this.y=n+l*h+o*c-r*_,this.z=s+l*_+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ro.copy(this).projectOnVector(e),this.sub(Ro)}reflect(e){return this.sub(Ro.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fl.prototype.isVector3=!0;var Q=Fl,Ro=new Q,uc=new Vn,Bl=class Bl{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],_=n[7],p=n[2],x=n[5],d=n[8],A=s[0],f=s[3],g=s[6],T=s[1],N=s[4],C=s[7],P=s[2],R=s[5],m=s[8];return r[0]=a*A+o*T+l*P,r[3]=a*f+o*N+l*R,r[6]=a*g+o*C+l*m,r[1]=c*A+h*T+_*P,r[4]=c*f+h*N+_*R,r[7]=c*g+h*C+_*m,r[2]=p*A+x*T+d*P,r[5]=p*f+x*N+d*R,r[8]=p*g+x*C+d*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],_=h*a-o*c,p=o*l-h*r,x=c*r-a*l,d=t*_+n*p+s*x;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/d;return e[0]=_*A,e[1]=(s*c-h*n)*A,e[2]=(o*n-s*a)*A,e[3]=p*A,e[4]=(h*t-s*l)*A,e[5]=(s*r-o*t)*A,e[6]=x*A,e[7]=(n*l-c*t)*A,e[8]=(a*t-n*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Co.makeScale(e,t)),this}rotate(e){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Co.makeRotation(-e)),this}translate(e,t){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Co.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Bl.prototype.isMatrix3=!0;var st=Bl,Co=new st,dc=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fc=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pu(){let i={enabled:!0,workingColorSpace:Ci,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pn?Es:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ci]:{primaries:e,whitePoint:n,transfer:Es,toXYZ:dc,fromXYZ:fc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:dc,fromXYZ:fc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var pt=Pu();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hi,ta=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hi===void 0&&(Hi=Cs("canvas")),Hi.width=e.width,Hi.height=e.height;let s=Hi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Hi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qn(t[n]/255)*255):t[n]=Qn(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lu=0,rs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Io(s[a].image)):r.push(Io(s[a]))}else r=Io(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Io(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var Du=0,Po=new Q,Qt=class i extends Gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=On,s=On,r=$t,a=ni,o=mn,l=pn,c=i.DEFAULT_ANISOTROPY,h=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=nr(),this.name="",this.source=new rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Po).x}get height(){return this.source.getSize(Po).y}get depth(){return this.source.getSize(Po).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ml)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qr:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qr:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=ml;Qt.DEFAULT_ANISOTROPY=1;var Ol=class Ol{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=mt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],_=l[8],p=l[1],x=l[5],d=l[9],A=l[2],f=l[6],g=l[10];if(Math.abs(h-p)<.01&&Math.abs(_-A)<.01&&Math.abs(d-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(_+A)<.1&&Math.abs(d+f)<.1&&Math.abs(c+x+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let N=(c+1)/2,C=(x+1)/2,P=(g+1)/2,R=(h+p)/4,m=(_+A)/4,w=(d+f)/4;return N>C&&N>P?N<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(N),s=R/n,r=m/n):C>P?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=R/s,r=w/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=m/r,s=w/r),this.set(n,s,r,t),this}let T=Math.sqrt((f-d)*(f-d)+(_-A)*(_-A)+(p-h)*(p-h));return Math.abs(T)<.001&&(T=1),this.x=(f-d)/T,this.y=(_-A)/T,this.z=(p-h)/T,this.w=Math.acos((c+x+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ol.prototype.isVector4=!0;var Pt=Ol,na=class extends Gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new rs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends na{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Is=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ia=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Sa=class Sa{constructor(e,t,n,s,r,a,o,l,c,h,_,p,x,d,A,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,_,p,x,d,A,f)}set(e,t,n,s,r,a,o,l,c,h,_,p,x,d,A,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=_,g[14]=p,g[3]=x,g[7]=d,g[11]=A,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sa().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Wi.setFromMatrixColumn(e,0).length(),r=1/Wi.setFromMatrixColumn(e,1).length(),a=1/Wi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),_=Math.sin(r);if(e.order==="XYZ"){let p=a*h,x=a*_,d=o*h,A=o*_;t[0]=l*h,t[4]=-l*_,t[8]=c,t[1]=x+d*c,t[5]=p-A*c,t[9]=-o*l,t[2]=A-p*c,t[6]=d+x*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,x=l*_,d=c*h,A=c*_;t[0]=p+A*o,t[4]=d*o-x,t[8]=a*c,t[1]=a*_,t[5]=a*h,t[9]=-o,t[2]=x*o-d,t[6]=A+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,x=l*_,d=c*h,A=c*_;t[0]=p-A*o,t[4]=-a*_,t[8]=d+x*o,t[1]=x+d*o,t[5]=a*h,t[9]=A-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,x=a*_,d=o*h,A=o*_;t[0]=l*h,t[4]=d*c-x,t[8]=p*c+A,t[1]=l*_,t[5]=A*c+p,t[9]=x*c-d,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,x=a*c,d=o*l,A=o*c;t[0]=l*h,t[4]=A-p*_,t[8]=d*_+x,t[1]=_,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=x*_+d,t[10]=p-A*_}else if(e.order==="XZY"){let p=a*l,x=a*c,d=o*l,A=o*c;t[0]=l*h,t[4]=-_,t[8]=c*h,t[1]=p*_+A,t[5]=a*h,t[9]=x*_-d,t[2]=d*_-x,t[6]=o*h,t[10]=A*_+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nu,e,Uu)}lookAt(e,t,n){let s=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ai.crossVectors(n,ln),ai.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ai.crossVectors(n,ln)),ai.normalize(),mr.crossVectors(ln,ai),s[0]=ai.x,s[4]=mr.x,s[8]=ln.x,s[1]=ai.y,s[5]=mr.y,s[9]=ln.y,s[2]=ai.z,s[6]=mr.z,s[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],_=n[5],p=n[9],x=n[13],d=n[2],A=n[6],f=n[10],g=n[14],T=n[3],N=n[7],C=n[11],P=n[15],R=s[0],m=s[4],w=s[8],G=s[12],S=s[1],L=s[5],z=s[9],U=s[13],X=s[2],Z=s[6],re=s[10],q=s[14],de=s[3],u=s[7],M=s[11],W=s[15];return r[0]=a*R+o*S+l*X+c*de,r[4]=a*m+o*L+l*Z+c*u,r[8]=a*w+o*z+l*re+c*M,r[12]=a*G+o*U+l*q+c*W,r[1]=h*R+_*S+p*X+x*de,r[5]=h*m+_*L+p*Z+x*u,r[9]=h*w+_*z+p*re+x*M,r[13]=h*G+_*U+p*q+x*W,r[2]=d*R+A*S+f*X+g*de,r[6]=d*m+A*L+f*Z+g*u,r[10]=d*w+A*z+f*re+g*M,r[14]=d*G+A*U+f*q+g*W,r[3]=T*R+N*S+C*X+P*de,r[7]=T*m+N*L+C*Z+P*u,r[11]=T*w+N*z+C*re+P*M,r[15]=T*G+N*U+C*q+P*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],_=e[6],p=e[10],x=e[14],d=e[3],A=e[7],f=e[11],g=e[15],T=l*x-c*p,N=o*x-c*_,C=o*p-l*_,P=a*x-c*h,R=a*p-l*h,m=a*_-o*h;return t*(A*T-f*N+g*C)-n*(d*T-f*P+g*R)+s*(d*N-A*P+g*m)-r*(d*C-A*R+f*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],_=e[9],p=e[10],x=e[11],d=e[12],A=e[13],f=e[14],g=e[15],T=t*o-n*a,N=t*l-s*a,C=t*c-r*a,P=n*l-s*o,R=n*c-r*o,m=s*c-r*l,w=h*A-_*d,G=h*f-p*d,S=h*g-x*d,L=_*f-p*A,z=_*g-x*A,U=p*g-x*f,X=T*U-N*z+C*L+P*S-R*G+m*w;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/X;return e[0]=(o*U-l*z+c*L)*Z,e[1]=(s*z-n*U-r*L)*Z,e[2]=(A*m-f*R+g*P)*Z,e[3]=(p*R-_*m-x*P)*Z,e[4]=(l*S-a*U-c*G)*Z,e[5]=(t*U-s*S+r*G)*Z,e[6]=(f*C-d*m-g*N)*Z,e[7]=(h*m-p*C+x*N)*Z,e[8]=(a*z-o*S+c*w)*Z,e[9]=(n*S-t*z-r*w)*Z,e[10]=(d*R-A*C+g*T)*Z,e[11]=(_*C-h*R-x*T)*Z,e[12]=(o*G-a*L-l*w)*Z,e[13]=(t*L-n*G+s*w)*Z,e[14]=(A*N-d*P-f*T)*Z,e[15]=(h*P-_*N+p*T)*Z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,_=o+o,p=r*c,x=r*h,d=r*_,A=a*h,f=a*_,g=o*_,T=l*c,N=l*h,C=l*_,P=n.x,R=n.y,m=n.z;return s[0]=(1-(A+g))*P,s[1]=(x+C)*P,s[2]=(d-N)*P,s[3]=0,s[4]=(x-C)*R,s[5]=(1-(p+g))*R,s[6]=(f+T)*R,s[7]=0,s[8]=(d+N)*m,s[9]=(f-T)*m,s[10]=(1-(p+A))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Wi.set(s[0],s[1],s[2]).length(),o=Wi.set(s[4],s[5],s[6]).length(),l=Wi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mn.copy(this);let c=1/a,h=1/o,_=1/l;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=_,Mn.elements[9]*=_,Mn.elements[10]*=_,t.setFromRotationMatrix(Mn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=xn,l=!1){let c=this.elements,h=2*r/(t-e),_=2*r/(n-s),p=(t+e)/(t-e),x=(n+s)/(n-s),d,A;if(l)d=r/(a-r),A=a*r/(a-r);else if(o===xn)d=-(a+r)/(a-r),A=-2*a*r/(a-r);else if(o===Rs)d=-a/(a-r),A=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=_,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=xn,l=!1){let c=this.elements,h=2/(t-e),_=2/(n-s),p=-(t+e)/(t-e),x=-(n+s)/(n-s),d,A;if(l)d=1/(a-r),A=a/(a-r);else if(o===xn)d=-2/(a-r),A=-(a+r)/(a-r);else if(o===Rs)d=-1/(a-r),A=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=_,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=d,c[14]=A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Sa.prototype.isMatrix4=!0;var Ut=Sa,Wi=new Q,Mn=new Ut,Nu=new Q(0,0,0),Uu=new Q(1,1,1),ai=new Q,mr=new Q,ln=new Q,pc=new Ut,mc=new Vn,hi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],_=s[2],p=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-_,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-_,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-_,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,x),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mc.setFromEuler(this),this.setFromQuaternion(mc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var Ps=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fu=0,gc=new Q,$i=new Vn,Zn=new Ut,gr=new Q,Ss=new Q,Bu=new Q,Ou=new Vn,_c=new Q(1,0,0),xc=new Q(0,1,0),vc=new Q(0,0,1),yc={type:"added"},ku={type:"removed"},Xi={type:"childadded",child:null},Lo={type:"childremoved",child:null},Do=!0,No=!0,Rn=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Q,t=new hi,n=new Vn,s=new Q(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new st}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=Do,this.matrixWorldAutoUpdate=No,this.matrixWorldNeedsUpdate=!1,this.layers=new Ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.multiply($i),this}rotateOnWorldAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.premultiply($i),this}rotateX(e){return this.rotateOnAxis(_c,e)}rotateY(e){return this.rotateOnAxis(xc,e)}rotateZ(e){return this.rotateOnAxis(vc,e)}translateOnAxis(e,t){return gc.copy(e).applyQuaternion(this.quaternion),this.position.add(gc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_c,e)}translateY(e){return this.translateOnAxis(xc,e)}translateZ(e){return this.translateOnAxis(vc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gr.copy(e):gr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Ss,gr,this.up):Zn.lookAt(gr,Ss,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(Zn),this.quaternion.premultiply($i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ku),Lo.child=e,this.dispatchEvent(Lo),Lo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,e,Bu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,Ou,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let _=l[c];r(e.shapes,_)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),_=a(e.shapes),p=a(e.skeletons),x=a(e.animations),d=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),_.length>0&&(n.shapes=_),p.length>0&&(n.skeletons=p),x.length>0&&(n.animations=x),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Do}static set DEFAULT_MATRIX_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Do=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),No}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),No=e}};Rn.DEFAULT_UP=new Q(0,1,0);var Ri=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},zu={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let A of e.hand.values()){let f=t.getJointPose(A,n),g=this._getHandJoint(c,A);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],_=c.joints["thumb-tip"],p=h.position.distanceTo(_.position),x=.02,d=.005;c.inputState.pinching&&p>x+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=x-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ri;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},Mi={h:0,s:0,l:0};function Uo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var vt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=Ru(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Uo(a,r,e+1/3),this.g=Uo(a,r,e),this.b=Uo(a,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=_h[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return pt.workingToColorSpace(Jt.copy(this),e),Math.round(mt(Jt.r*255,0,255))*65536+Math.round(mt(Jt.g*255,0,255))*256+Math.round(mt(Jt.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(Jt.copy(this),t);let n=Jt.r,s=Jt.g,r=Jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let _=a-o;switch(c=h<=.5?_/(a+o):_/(2-a-o),a){case n:l=(s-r)/_+(s<r?6:0);break;case s:l=(r-n)/_+2;break;case r:l=(n-s)/_+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=hn){pt.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,n=Jt.g,s=Jt.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(wn),this.setHSL(wn.h+e,wn.s+t,wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wn),e.getHSL(Mi),wn.s===0&&(wn.h=Mi.h),Mi.s===0&&(Mi.h=wn.h);let n=Eo(wn.h,Mi.h,t),s=Eo(wn.s,Mi.s,t),r=Eo(wn.l,Mi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new vt;vt.NAMES=_h;var Ls=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Tn=new Q,Kn=new Q,Fo=new Q,Jn=new Q,Yi=new Q,Zi=new Q,bc=new Q,Bo=new Q,Oo=new Q,ko=new Q,zo=new Pt,Go=new Pt,Vo=new Pt,Ds=class i{constructor(e=new Q,t=new Q,n=new Q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Tn.subVectors(e,t),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Tn.subVectors(s,t),Kn.subVectors(n,t),Fo.subVectors(e,t);let a=Tn.dot(Tn),o=Tn.dot(Kn),l=Tn.dot(Fo),c=Kn.dot(Kn),h=Kn.dot(Fo),_=a*c-o*o;if(_===0)return r.set(0,0,0),null;let p=1/_,x=(c*l-o*h)*p,d=(a*h-o*l)*p;return r.set(1-x-d,d,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(a,Jn.y),l.addScaledVector(o,Jn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return zo.setScalar(0),Go.setScalar(0),Vo.setScalar(0),zo.fromBufferAttribute(e,t),Go.fromBufferAttribute(e,n),Vo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(zo,r.x),a.addScaledVector(Go,r.y),a.addScaledVector(Vo,r.z),a}static isFrontFacing(e,t,n,s){return Tn.subVectors(n,t),Kn.subVectors(e,t),Tn.cross(Kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Tn.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Yi.subVectors(s,n),Zi.subVectors(r,n),Bo.subVectors(e,n);let l=Yi.dot(Bo),c=Zi.dot(Bo);if(l<=0&&c<=0)return t.copy(n);Oo.subVectors(e,s);let h=Yi.dot(Oo),_=Zi.dot(Oo);if(h>=0&&_<=h)return t.copy(s);let p=l*_-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Yi,a);ko.subVectors(e,r);let x=Yi.dot(ko),d=Zi.dot(ko);if(d>=0&&x<=d)return t.copy(r);let A=x*c-l*d;if(A<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(n).addScaledVector(Zi,o);let f=h*d-x*_;if(f<=0&&_-h>=0&&x-d>=0)return bc.subVectors(r,s),o=(_-h)/(_-h+(x-d)),t.copy(s).addScaledVector(bc,o);let g=1/(f+A+p);return a=A*g,o=p*g,t.copy(n).addScaledVector(Yi,a).addScaledVector(Zi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ui=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_r.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox)),_r.applyMatrix4(e.matrixWorld),this.union(_r)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ms),xr.subVectors(this.max,Ms),Ki.subVectors(e.a,Ms),Ji.subVectors(e.b,Ms),qi.subVectors(e.c,Ms),!Ho(Gu,Ki,Ji,qi,xr)))return!1;oi.subVectors(Ji,Ki),li.subVectors(qi,Ji),wi.subVectors(Ki,qi);let t=[0,-oi.z,oi.y,0,-li.z,li.y,0,-wi.z,wi.y,oi.z,0,-oi.x,li.z,0,-li.x,wi.z,0,-wi.x,-oi.y,oi.x,0,-li.y,li.x,0,-wi.y,wi.x,0];return Ho(t,Ki,Ji,qi,xr)?(vr.crossVectors(oi,li),t=[vr.x,vr.y,vr.z],Ho(t,Ki,Ji,qi,xr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qn=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],An=new Q,_r=new ui,Ki=new Q,Ji=new Q,qi=new Q,oi=new Q,li=new Q,wi=new Q,Ms=new Q,xr=new Q,vr=new Q,Ti=new Q,Gu=[1,0,0,0,1,0,0,0,1];function Ho(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ti.fromArray(i,r);let o=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=e.dot(Ti),c=t.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Bt=new Q,yr=new dt,Vu=0,qt=class extends Gn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dh,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=e!==void 0?Il(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyMatrix3(e),this.setXY(t,yr.x,yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Iu(e,this.array)}};var Ns=class extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Us=class extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var jt=class extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hu=new ui,ws=new Q,Wo=new Q,Ii=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ws.subVectors(e,this.center);let t=ws.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ws,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ws.copy(e.center).add(Wo)),this.expandByPoint(ws.copy(e.center).sub(Wo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wu=0,_n=new Ut,$o=new Rn,ji=new Q,cn=new ui,Ts=new ui,Fn=new Q,br=new Q,Sr=new Q,an=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tu(e)?Us:Ns)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return $o.lookAt(e),$o.updateMatrix(),this.applyMatrix4($o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(br.addVectors(this.boundingBox.min,cn.min),Sr.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(br),this.boundingBox.expandByPoint(Sr)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ts.setFromBufferAttribute(o),this.morphTargetsRelative?(br.addVectors(cn.min,Ts.min),Sr.addVectors(cn.max,Ts.max),cn.expandByPoint(br),cn.expandByPoint(Sr)):(cn.expandByPoint(Ts.min),cn.expandByPoint(Ts.max))}cn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Fn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Fn.fromBufferAttribute(o,c),l&&(ji.fromBufferAttribute(e,c),Fn.add(ji)),s=Math.max(s,n.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let G=0;G<n.count;G++)o[G]=new Q,l[G]=new Q;let h=new Q,_=new Q,p=new Q,x=new dt,d=new dt,A=new dt,f=new Q,g=new Q;function T(G,S,L){c[G]=c[S]=c[L]=1,h.fromBufferAttribute(n,G),_.fromBufferAttribute(n,S),p.fromBufferAttribute(n,L),x.fromBufferAttribute(r,G),d.fromBufferAttribute(r,S),A.fromBufferAttribute(r,L),_.sub(h),p.sub(h),d.sub(x),A.sub(x);let z=1/(d.x*A.y-A.x*d.y);isFinite(z)&&(f.copy(_).multiplyScalar(A.y).addScaledVector(p,-d.y).multiplyScalar(z),g.copy(p).multiplyScalar(d.x).addScaledVector(_,-A.x).multiplyScalar(z),o[G].add(f),o[S].add(f),o[L].add(f),l[G].add(g),l[S].add(g),l[L].add(g))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let G=0,S=N.length;G<S;++G){let L=N[G],z=L.start,U=L.count;for(let X=z,Z=Math.min(e.count,z+U);X<Z;X+=3)T(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let C=new Q,P=new Q,R=new Q,m=new Q;function w(G){R.fromBufferAttribute(s,G),m.copy(R);let S=o[G];C.copy(S),C.sub(R.multiplyScalar(R.dot(S))).normalize(),C.lengthSq()===0&&(Math.abs(m.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(m,C).normalize()),P.crossVectors(m,S);let z=P.dot(l[G])<0?-1:1;a.setXYZW(G,C.x,C.y,C.z,z)}for(let G=0,S=n.count;G<S;++G)c[G]&&w(G);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,x=n.count;p<x;p++)n.setXYZ(p,0,0,0);let s=new Q,r=new Q,a=new Q,o=new Q,l=new Q,c=new Q,h=new Q,_=new Q;if(e)for(let p=0,x=e.count;p<x;p+=3){let d=e.getX(p+0),A=e.getX(p+1),f=e.getX(p+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,A),a.fromBufferAttribute(t,f),h.subVectors(a,r),_.subVectors(s,r),h.cross(_),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,x=t.count;p<x;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),_.subVectors(s,r),h.cross(_),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Fn.fromBufferAttribute(e,t),Fn.normalize(),e.setXYZ(t,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,_=o.normalized,p=new c.constructor(l.length*h),x=0,d=0;for(let A=0,f=l.length;A<f;A++){o.isInterleavedBufferAttribute?x=l[A]*o.data.stride+o.offset:x=l[A]*h;for(let g=0;g<h;g++)p[d++]=c[x++]}return new qt(p,h,_)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,_=c.length;h<_;h++){let p=c[h],x=e(p,n);l.push(x)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let _=0,p=c.length;_<p;_++){let x=c[_];h.push(x.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],_=r[c];for(let p=0,x=_.length;p<x;p++)h.push(_[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let _=a[c];this.addGroup(_.start,_.count,_.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xo=new Q,$u=new Q,Xu=new st,En=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Xo.subVectors(n,t).cross($u.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Xo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xu.getNormalMatrix(e),s=this.coplanarPoint(Xo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Yu=0,di=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=us,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=al,this.blendDst=Ys,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hr,this.stencilZFail=Hr,this.stencilZPass=Hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new En().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var jn=new Q,Yo=new Q,Mr=new Q,wr=new Q,Fs=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Yo.copy(e).add(t).multiplyScalar(.5),Mr.copy(t).sub(e).normalize(),wr.copy(this.origin).sub(Yo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Mr),o=wr.dot(this.direction),l=-wr.dot(Mr),c=wr.lengthSq(),h=Math.abs(1-a*a),_,p,x,d;if(h>0)if(_=a*l-o,p=a*o-l,d=r*h,_>=0)if(p>=-d)if(p<=d){let A=1/h;_*=A,p*=A,x=_*(_+a*p+2*o)+p*(a*_+p+2*l)+c}else p=r,_=Math.max(0,-(a*p+o)),x=-_*_+p*(p+2*l)+c;else p=-r,_=Math.max(0,-(a*p+o)),x=-_*_+p*(p+2*l)+c;else p<=-d?(_=Math.max(0,-(-a*r+o)),p=_>0?-r:Math.min(Math.max(-r,-l),r),x=-_*_+p*(p+2*l)+c):p<=d?(_=0,p=Math.min(Math.max(-r,-l),r),x=p*(p+2*l)+c):(_=Math.max(0,-(a*r+o)),p=_>0?r:Math.min(Math.max(-r,-l),r),x=-_*_+p*(p+2*l)+c);else p=a>0?-r:r,_=Math.max(0,-(a*p+o)),x=-_*_+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,_),s&&s.copy(Yo).addScaledVector(Mr,p),x}intersectSphere(e,t){if(e.radius<0)return null;jn.subVectors(e.center,this.origin);let n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,_=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),_>=0?(o=(e.min.z-p.z)*_,l=(e.max.z-p.z)*_):(o=(e.max.z-p.z)*_,l=(e.min.z-p.z)*_),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,_=e.x-a.x,p=e.y-a.y,x=e.z-a.z,d=t.x-a.x,A=t.y-a.y,f=t.z-a.z,g=n.x-a.x,T=n.y-a.y,N=n.z-a.z,C=Math.abs(l),P=Math.abs(c),R=Math.abs(h),m,w,G,S,L,z,U,X,Z,re,q,de;if(C>=P&&C>=R?(G=l,z=_,Z=d,de=g,l>=0?(m=c,w=h,S=p,L=x,U=A,X=f,re=T,q=N):(m=h,w=c,S=x,L=p,U=f,X=A,re=N,q=T)):P>=R?(G=c,z=p,Z=A,de=T,c>=0?(m=h,w=l,S=x,L=_,U=f,X=d,re=N,q=g):(m=l,w=h,S=_,L=x,U=d,X=f,re=g,q=N)):(G=h,z=x,Z=f,de=N,h>=0?(m=l,w=c,S=_,L=p,U=d,X=A,re=g,q=T):(m=c,w=l,S=p,L=_,U=A,X=d,re=T,q=g)),G===0)return null;let u=m/G,M=w/G,W=1/G,O=S-u*z,_e=L-M*z,k=U-u*Z,V=X-M*Z,ae=re-u*de,te=q-M*de,ue=ae*V-te*k,we=O*te-_e*ae,Je=k*_e-V*O;if(s){if(ue<0||we<0||Je<0)return null}else if((ue<0||we<0||Je<0)&&(ue>0||we>0||Je>0))return null;let me=ue+we+Je;if(me===0)return null;let ye=W*(ue*z+we*Z+Je*de);return(me>0?ye<0:ye>0)?null:this.at(ye/me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sa=class extends di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Sc=new Ut,Ai=new Fs,Tr=new Ii,Mc=new Q,Ar=new Q,Er=new Q,Rr=new Q,wc=new Q,Tc=new Q,Ac=new Q,Cr=new dt,Ir=new dt,Pr=new dt,Zo=new Pt,Lr=new Pt,Ec=new Q,Dr=new Q,vn=class extends Rn{constructor(e=new an,t=new sa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Lr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let _=l[c];_!==0&&(Zo.fromBufferAttribute(a[c],t),o?Lr.addScaledVector(Zo,_):Lr.addScaledVector(Zo.sub(n),_))}n.add(Lr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(r),Ai.copy(e.ray).recast(e.near),!(Tr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Tr,Mc)===null||Ai.origin.distanceToSquared(Mc)>(e.far-e.near)**2))&&(Sc.copy(r).invert(),Ai.copy(e.ray).applyMatrix4(Sc),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ai)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,_=r.attributes.normal,p=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,A=p.length;d<A;d++){let f=p[d],g=a[f.materialIndex],T=Math.max(f.start,x.start),N=Math.min(o.count,Math.min(f.start+f.count,x.start+x.count));for(let C=T,P=N;C<P;C+=3){let R=o.getX(C),m=o.getX(C+1),w=o.getX(C+2);s=Nr(this,g,e,n,c,h,_,R,m,w),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let d=Math.max(0,x.start),A=Math.min(o.count,x.start+x.count);for(let f=d,g=A;f<g;f+=3){let T=o.getX(f),N=o.getX(f+1),C=o.getX(f+2);s=Nr(this,a,e,n,c,h,_,T,N,C),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,A=p.length;d<A;d++){let f=p[d],g=a[f.materialIndex],T=Math.max(f.start,x.start),N=Math.min(l.count,Math.min(f.start+f.count,x.start+x.count));for(let C=T,P=N;C<P;C+=3){let R=C,m=C+1,w=C+2;s=Nr(this,g,e,n,c,h,_,R,m,w),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let d=Math.max(0,x.start),A=Math.min(l.count,x.start+x.count);for(let f=d,g=A;f<g;f+=3){let T=f,N=f+1,C=f+2;s=Nr(this,a,e,n,c,h,_,T,N,C),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Zu(i,e,t,n,s,r,a,o){let l;if(e.side===on?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===gi,o),l===null)return null;Dr.copy(o),Dr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Dr);return c<t.near||c>t.far?null:{distance:c,point:Dr.clone(),object:i}}function Nr(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ar),i.getVertexAttribute("position",l,Er),i.getVertexAttribute("position",c,Rr);let h=Zu(i,e,t,n,Ar,Er,Rr,Ec);if(h){let _=new Q;Ds.getBarycoord(Ec,Ar,Er,Rr,_),s&&(i.getVertexAttribute("uv",o,Cr),i.getVertexAttribute("uv",l,Ir),i.getVertexAttribute("uv",c,Pr),h.uv=new dt().addScaledVector(Cr,_.x).addScaledVector(Ir,_.y).addScaledVector(Pr,_.z)),r&&(i.getVertexAttribute("uv1",o,Cr),i.getVertexAttribute("uv1",l,Ir),i.getVertexAttribute("uv1",c,Pr),h.uv1=new dt().addScaledVector(Cr,_.x).addScaledVector(Ir,_.y).addScaledVector(Pr,_.z)),a&&(i.getVertexAttribute("normal",o,wc),i.getVertexAttribute("normal",l,Tc),i.getVertexAttribute("normal",c,Ac),h.normal=new Q().addScaledVector(wc,_.x).addScaledVector(Tc,_.y).addScaledVector(Ac,_.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new Q,materialIndex:0};Ds.getNormal(Ar,Er,Rr,p.normal),h.face=p,h.barycoord=_}return h}var os=class extends Qt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ft,h=Ft,_,p){super(null,a,o,l,c,h,s,r,_,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bs=class extends qt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Ei=new Ii,Ku=new dt(.5,.5),Ur=new Q,Pi=class{constructor(e=new En,t=new En,n=new En,s=new En,r=new En,a=new En){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],_=r[5],p=r[6],x=r[7],d=r[8],A=r[9],f=r[10],g=r[11],T=r[12],N=r[13],C=r[14],P=r[15];if(s[0].setComponents(c-a,x-h,g-d,P-T).normalize(),s[1].setComponents(c+a,x+h,g+d,P+T).normalize(),s[2].setComponents(c+o,x+_,g+A,P+N).normalize(),s[3].setComponents(c-o,x-_,g-A,P-N).normalize(),n)s[4].setComponents(l,p,f,C).normalize(),s[5].setComponents(c-l,x-p,g-f,P-C).normalize();else if(s[4].setComponents(c-l,x-p,g-f,P-C).normalize(),t===xn)s[5].setComponents(c+l,x+p,g+f,P+C).normalize();else if(t===Rs)s[5].setComponents(l,p,f,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(e){Ei.center.set(0,0,0);let t=Ku.distanceTo(e.center);return Ei.radius=.7071067811865476+t,Ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ur.x=s.normal.x>0?e.max.x:e.min.x,Ur.y=s.normal.y>0?e.max.y:e.min.y,Ur.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rc=new Ut,ra=class i{constructor(){this.coordinateSystem=xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Rc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Pi),n[s].setFromProjectionMatrix(Rc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Pi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var aa=class extends di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cc=new Ut,Qo=new Fs,Fr=new Ii,Br=new Q,Os=class extends Rn{constructor(e=new an,t=new aa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(s),Fr.radius+=r,e.ray.intersectsSphere(Fr)===!1)return;Cc.copy(s).invert(),Qo.copy(e.ray).applyMatrix4(Cc);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,_=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),x=Math.min(c.count,a.start+a.count);for(let d=p,A=x;d<A;d++){let f=c.getX(d);Br.fromBufferAttribute(_,f),Ic(Br,f,l,s,e,t,this)}}else{let p=Math.max(0,a.start),x=Math.min(_.count,a.start+a.count);for(let d=p,A=x;d<A;d++)Br.fromBufferAttribute(_,d),Ic(Br,d,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ic(i,e,t,n,s,r,a){let o=Qo.distanceSqToPoint(i);if(o<t){let l=new Q;Qo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ks=class extends Qt{constructor(e=[],t=ti,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ei=class extends Qt{constructor(e,t,n=Cn,s,r,a,o=Ft,l=Ft,c,h=zn,_=1){if(h!==zn&&h!==Wn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:_};super(p,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},zs=class extends ei{constructor(e,t=Cn,n=ti,s,r,a=Ft,o=Ft,l,c=zn){let h={width:e,height:e,depth:1},_=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Gs=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ls=class i extends an{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],_=[],p=0,x=0;d("z","y","x",-1,-1,n,t,e,a,r,0),d("z","y","x",1,-1,n,t,-e,a,r,1),d("x","z","y",1,1,e,n,t,s,a,2),d("x","z","y",1,-1,e,n,-t,s,a,3),d("x","y","z",1,-1,e,t,n,s,r,4),d("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(_,2));function d(A,f,g,T,N,C,P,R,m,w,G){let S=C/m,L=P/w,z=C/2,U=P/2,X=R/2,Z=m+1,re=w+1,q=0,de=0,u=new Q;for(let M=0;M<re;M++){let W=M*L-U;for(let O=0;O<Z;O++){let _e=O*S-z;u[A]=_e*T,u[f]=W*N,u[g]=X,c.push(u.x,u.y,u.z),u[A]=0,u[f]=0,u[g]=R>0?1:-1,h.push(u.x,u.y,u.z),_.push(O/m),_.push(1-M/w),q+=1}}for(let M=0;M<w;M++)for(let W=0;W<m;W++){let O=p+W+Z*M,_e=p+W+Z*(M+1),k=p+(W+1)+Z*(M+1),V=p+(W+1)+Z*M;l.push(O,_e,V),l.push(_e,k,V),de+=6}o.addGroup(x,de,G),x+=de,p+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Vs=class i extends an{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,_=e/o,p=t/l,x=[],d=[],A=[],f=[];for(let g=0;g<h;g++){let T=g*p-a;for(let N=0;N<c;N++){let C=N*_-r;d.push(C,-T,0),A.push(0,0,1),f.push(N/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let T=0;T<o;T++){let N=T+c*g,C=T+c*(g+1),P=T+1+c*(g+1),R=T+1+c*g;x.push(N,C,R),x.push(C,P,R)}this.setIndex(x),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(A,3)),this.setAttribute("uv",new jt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ui(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Pc(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Pc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function en(i){let e={};for(let t=0;t<i.length;t++){let n=Ui(i[t]);for(let s in n)e[s]=n[s]}return e}function Pc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ju(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Pl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var xh={clone:Ui,merge:en},qu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ju=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qu,this.fragmentShader=ju,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ui(e.uniforms),this.uniformsGroups=Ju(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},oa=class extends yn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var la=class extends di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ca=class extends di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Or(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ha=class extends fi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jo,endingEnd:Jo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qo:r=e,o=2*t-n;break;case jo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qo:a=e,l=2*n-t;break;case jo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,_=this._offsetNext,p=this._weightPrev,x=this._weightNext,d=(n-t)/(s-t),A=d*d,f=A*d,g=-p*f+2*p*A-p*d,T=(1+p)*f+(-1.5-2*p)*A+(-.5+p)*d+1,N=(-1-x)*f+(1.5+x)*A+.5*d,C=x*f-x*A;for(let P=0;P!==o;++P)r[P]=g*a[h+P]+T*a[c+P]+N*a[l+P]+C*a[_+P];return r}},ua=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),_=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*h;return r}},da=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fa=class extends fi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,_=this.outTangents;if(!h||!_){let d=(n-t)/(s-t),A=1-d;for(let f=0;f!==o;++f)r[f]=a[c+f]*A+a[l+f]*d;return r}let p=o*2,x=e-1;for(let d=0;d!==o;++d){let A=a[c+d],f=a[l+d],g=x*p+d*2,T=_[g],N=_[g+1],C=e*p+d*2,P=h[C],R=h[C+1],m=ed(n,t,T,P,s);r[d]=vh(m,A,N,R,f)}return r}};function vh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Qu(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ed(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=vh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Qu(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qi(t,this.TimeBufferType),this.values=Qi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qi(e.times,Array),values:Qi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Or(e.settings)&&(n.settings={inTangents:Qi(e.settings.inTangents,Array),outTangents:Qi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case As:t=this.InterpolantFactoryMethodDiscrete;break;case Qr:t=this.InterpolantFactoryMethodLinear;break;case Vr:t=this.InterpolantFactoryMethodSmooth;break;case Ko:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return As;case this.InterpolantFactoryMethodLinear:return Qr;case this.InterpolantFactoryMethodSmooth:return Vr;case this.InterpolantFactoryMethodBezier:return Ko}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Or(this.settings)&&(Lc(this.settings.inTangents,e),Lc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Or(this.settings)&&(Dc(this.settings.inTangents,e),Dc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Eu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let _=o*n,p=_-n,x=_+n;for(let d=0;d!==n;++d){let A=t[_+d];if(A!==t[p+d]||A!==t[x+d]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let _=o*n,p=a*n;for(let x=0;x!==n;++x)t[p+x]=t[_+x]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Or(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Dc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=Qr;var pi=class extends dn{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=As;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};pa.prototype.ValueTypeName="color";var ma=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};ma.prototype.ValueTypeName="number";var ga=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Vn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Hs=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ga(this.times,this.values,this.getValueSize(),e)}};Hs.prototype.ValueTypeName="quaternion";Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends dn{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=As;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};_a.prototype.ValueTypeName="vector";var xa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,_){return c.push(h,_),this},this.removeHandler=function(h){let _=c.indexOf(h);return _!==-1&&c.splice(_,2),this},this.getHandler=function(h){for(let _=0,p=c.length;_<p;_+=2){let x=c[_],d=c[_+1];if(x.global&&(x.lastIndex=0),x.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yh=new xa,va=class{constructor(e){this.manager=e!==void 0?e:yh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};va.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=new Q,zr=new Vn,Bn=new Q,Ws=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kr,zr,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kr,zr,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(kr,zr,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kr,zr,Bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ci=new Q,Nc=new dt,Uc=new dt,rn=class extends Ws{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ea*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ea*2*Math.atan(Math.tan(Ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,Nc,Uc),t.subVectors(Uc,Nc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ao*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ya=class extends Ws{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var $s=class extends an{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var es=-90,ts=1,cs=class extends Rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(es,ts,e,t);s.layers=this.layers,this.add(s);let r=new rn(es,ts,e,t);r.layers=this.layers,this.add(r);let a=new rn(es,ts,e,t);a.layers=this.layers,this.add(a);let o=new rn(es,ts,e,t);o.layers=this.layers,this.add(o);let l=new rn(es,ts,e,t);l.layers=this.layers,this.add(l);let c=new rn(es,ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,_=e.getRenderTarget(),p=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=A,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(_,p,x),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},ba=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ll="\\[\\]\\.:\\/",td=new RegExp("["+Ll+"]","g"),Dl="[^"+Ll+"]",nd="[^"+Ll.replace("\\.","")+"]",id=/((?:WC+[\/:])*)/.source.replace("WC",Dl),sd=/(WCOD+)?/.source.replace("WCOD",nd),rd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dl),ad=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dl),od=new RegExp("^"+id+sd+rd+ad+"$"),ld=["material","materials","bones","map"],Gr=["__proto__","constructor","prototype"],el=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(td,"")}static parseTrackName(e){let t=od.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ld.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Gr.includes(n)||Gr.includes(t.objectIndex)||Gr.includes(s)||Gr.includes(r)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=el;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var D0=new Float32Array(1);var kl=class kl{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};kl.prototype.isMatrix2=!0;var tl=kl;function Nl(i,e,t,n){let s=cd(n);switch(t){case bl:return i*e;case Ml:return i*e/s.components*s.byteLength;case Ca:return i*e/s.components*s.byteLength;case xi:return i*e*2/s.components*s.byteLength;case Ia:return i*e*2/s.components*s.byteLength;case Sl:return i*e*3/s.components*s.byteLength;case mn:return i*e*4/s.components*s.byteLength;case Pa:return i*e*4/s.components*s.byteLength;case Js:case qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case js:case Qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Da:case Ua:return Math.max(i,16)*Math.max(e,8)/4;case La:case Na:return Math.max(i,8)*Math.max(e,8)/2;case Fa:case Ba:case ka:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oa:case er:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case eo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case to:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case no:case io:case so:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ro:case ao:return Math.ceil(i/4)*Math.ceil(e/4)*8;case tr:case oo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cd(i){switch(i){case pn:case _l:return{byteLength:1,components:1};case ds:case xl:case In:return{byteLength:2,components:1};case Ea:case Ra:return{byteLength:2,components:4};case Cn:case Aa:case bn:return{byteLength:4,components:1};case vl:case yl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ud(i){let e=new WeakMap;function t(l,c){let h=l.array,_=l.usage,p=h.byteLength,x=i.createBuffer();i.bindBuffer(c,x),i.bufferData(c,h,_),l.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:x,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,h){let _=c.array,p=c.updateRanges;if(i.bindBuffer(h,l),p.length===0)i.bufferSubData(h,0,_);else{p.sort(s);let x=0;for(let d=1;d<p.length;d++){let A=p[x],f=p[d];f.start<=A.start+A.count+1?A.count=Math.max(A.count,f.start+f.count-A.start):(++x,p[x]=f)}p.length=x+1;for(let d=0,A=p.length;d<A;d++){let f=p[d];i.bufferSubData(h,f.start*_.BYTES_PER_ELEMENT,_,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let _=e.get(l);(!_||_.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fd=`#ifdef USE_ALPHAHASH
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
#endif`,pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,vd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yd=`#ifdef USE_BATCHING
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
#endif`,bd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Md=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Td=`#ifdef USE_IRIDESCENCE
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
#endif`,Ad=`#ifdef USE_BUMPMAP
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ld=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ud=`#define PI 3.141592653589793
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
} // validated`,Fd=`vec3 transformedNormal = objectNormal;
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
#endif`,Bd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Qd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ef=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,sf=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,rf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,of=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cf=`PhysicalMaterial material;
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
#endif`,hf=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,uf=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,df=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,ff=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,mf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_f=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sf=`#if defined( USE_POINTS_UV )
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
#endif`,Mf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Af=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ef=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rf=`#ifdef USE_MORPHTARGETS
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
#endif`,Cf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,If=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Uf=`#ifdef USE_NORMALMAP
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
#endif`,Ff=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Of=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$f=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qf=`float getShadowMask() {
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
}`,jf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qf=`#ifdef USE_SKINNING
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
#endif`,ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tp=`#ifdef USE_SKINNING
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
#endif`,np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ap=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#ifdef USE_TRANSMISSION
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fp=`uniform sampler2D t2D;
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`#include <common>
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
}`,vp=`#if DEPTH_PACKING == 3200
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
}`,yp=`#define DISTANCE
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
}`,bp=`#define DISTANCE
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
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`uniform float scale;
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
}`,Tp=`uniform vec3 diffuse;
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
}`,Ap=`#include <common>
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Rp=`#define LAMBERT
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
}`,Cp=`#define LAMBERT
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
}`,Ip=`#define MATCAP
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
}`,Pp=`#define MATCAP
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
}`,Lp=`#define NORMAL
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
}`,Dp=`#define NORMAL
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
}`,Np=`#define PHONG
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
}`,Up=`#define PHONG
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
}`,Fp=`#define STANDARD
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
}`,Bp=`#define STANDARD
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
}`,Op=`#define TOON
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
}`,kp=`#define TOON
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
}`,zp=`uniform float size;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Vp=`#include <common>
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
}`,Hp=`uniform vec3 color;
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
}`,Wp=`uniform float rotation;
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
}`,$p=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:dd,alphahash_pars_fragment:fd,alphamap_fragment:pd,alphamap_pars_fragment:md,alphatest_fragment:gd,alphatest_pars_fragment:_d,aomap_fragment:xd,aomap_pars_fragment:vd,batching_pars_vertex:yd,batching_vertex:bd,begin_vertex:Sd,beginnormal_vertex:Md,bsdfs:wd,iridescence_fragment:Td,bumpmap_pars_fragment:Ad,clipping_planes_fragment:Ed,clipping_planes_pars_fragment:Rd,clipping_planes_pars_vertex:Cd,clipping_planes_vertex:Id,color_fragment:Pd,color_pars_fragment:Ld,color_pars_vertex:Dd,color_vertex:Nd,common:Ud,defaultnormal_vertex:Fd,displacementmap_pars_vertex:Bd,displacementmap_vertex:Od,emissivemap_fragment:kd,emissivemap_pars_fragment:zd,colorspace_fragment:Gd,colorspace_pars_fragment:Vd,envmap_fragment:Hd,envmap_common_pars_fragment:Wd,envmap_pars_fragment:$d,envmap_pars_vertex:Xd,envmap_physical_pars_fragment:sf,envmap_vertex:Yd,fog_vertex:Zd,fog_pars_vertex:Kd,fog_fragment:Jd,fog_pars_fragment:qd,gradientmap_pars_fragment:jd,lightmap_pars_fragment:Qd,lights_lambert_fragment:ef,lights_lambert_pars_fragment:tf,lights_pars_begin:nf,lights_toon_fragment:rf,lights_toon_pars_fragment:af,lights_phong_fragment:of,lights_phong_pars_fragment:lf,lights_physical_fragment:cf,lights_physical_pars_fragment:hf,lights_fragment_begin:uf,lights_fragment_maps:df,lights_fragment_end:ff,lightprobes_pars_fragment:pf,logdepthbuf_fragment:mf,logdepthbuf_pars_fragment:gf,logdepthbuf_pars_vertex:_f,logdepthbuf_vertex:xf,map_fragment:vf,map_pars_fragment:yf,map_particle_fragment:bf,map_particle_pars_fragment:Sf,metalnessmap_fragment:Mf,metalnessmap_pars_fragment:wf,morphinstance_vertex:Tf,morphcolor_vertex:Af,morphnormal_vertex:Ef,morphtarget_pars_vertex:Rf,morphtarget_vertex:Cf,normal_fragment_begin:If,normal_fragment_maps:Pf,normal_pars_fragment:Lf,normal_pars_vertex:Df,normal_vertex:Nf,normalmap_pars_fragment:Uf,clearcoat_normal_fragment_begin:Ff,clearcoat_normal_fragment_maps:Bf,clearcoat_pars_fragment:Of,iridescence_pars_fragment:kf,opaque_fragment:zf,packing:Gf,premultiplied_alpha_fragment:Vf,project_vertex:Hf,dithering_fragment:Wf,dithering_pars_fragment:$f,roughnessmap_fragment:Xf,roughnessmap_pars_fragment:Yf,shadowmap_pars_fragment:Zf,shadowmap_pars_vertex:Kf,shadowmap_vertex:Jf,shadowmask_pars_fragment:qf,skinbase_vertex:jf,skinning_pars_vertex:Qf,skinning_vertex:ep,skinnormal_vertex:tp,specularmap_fragment:np,specularmap_pars_fragment:ip,tonemapping_fragment:sp,tonemapping_pars_fragment:rp,transmission_fragment:ap,transmission_pars_fragment:op,uv_pars_fragment:lp,uv_pars_vertex:cp,uv_vertex:hp,worldpos_vertex:up,background_vert:dp,background_frag:fp,backgroundCube_vert:pp,backgroundCube_frag:mp,cube_vert:gp,cube_frag:_p,depth_vert:xp,depth_frag:vp,distance_vert:yp,distance_frag:bp,equirect_vert:Sp,equirect_frag:Mp,linedashed_vert:wp,linedashed_frag:Tp,meshbasic_vert:Ap,meshbasic_frag:Ep,meshlambert_vert:Rp,meshlambert_frag:Cp,meshmatcap_vert:Ip,meshmatcap_frag:Pp,meshnormal_vert:Lp,meshnormal_frag:Dp,meshphong_vert:Np,meshphong_frag:Up,meshphysical_vert:Fp,meshphysical_frag:Bp,meshtoon_vert:Op,meshtoon_frag:kp,points_vert:zp,points_frag:Gp,shadow_vert:Vp,shadow_frag:Hp,sprite_vert:Wp,sprite_frag:$p},rr=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ks(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ls(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Li});r.uniforms.tEquirect.value=t;let a=new vn(s,r),o=t.minFilter;return t.minFilter===ni&&(t.minFilter=$t),new cs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},uo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new cs(1,10,null),this._boxMesh=new vn(new ls(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ti||e.mapping===_i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function fo(i,e,t){return new rr(i,{minFilter:ni,generateMipmaps:e,type:In,colorSpace:Ci,depthBuffer:t})}function ps(i,e,t){return new yn({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:on,blending:Li,depthTest:!1,depthWrite:!1})}function bh(i){return ps(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sh(i){return ps(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xp=256,Mh=256,Yp=512,Vl=class{constructor(e){this._cubeMapGenerator=new uo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(lo(6/r),16),Xp),o=Math.min(2*a,Mh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=fo(a,!1,!1),n.texture.minFilter=$t);let _=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Zp());let p=this._blurMaterial.uniforms;return p.envMap.value=_.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(_.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ti||e.mapping===_i?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(lo(s),Mh),Yp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Zp(){return ps("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ue={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Xn={basic:{uniforms:en([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:en([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:en([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:en([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:en([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new vt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:en([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:en([Ue.points,Ue.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:en([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:en([Ue.common,Ue.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:en([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:en([Ue.sprite,Ue.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:en([Ue.common,Ue.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:en([Ue.lights,Ue.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Xn.physical={uniforms:en([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var co={r:0,b:0,g:0},Kp=new Ut,Hh=new st;Hh.set(-1,0,0,0,1,0,0,0,1);function Jp(i,e,t,n,s,r){let a=new vt(0),o=s===!0?0:1,l,c,h=null,_=0,p=null,x=new WeakMap,d=null;function A(P){let R=P.isScene===!0?P.background:null;if(R&&R.isTexture){let m=R.mapping;(m===ti||m===_i||m===Zs||m===Ks)&&P.backgroundBlurriness>0&&R.isPMREMTexture===!1?R=f(P):R=e.get(R)}return R}function f(P){let R=P.background,m=x.get(P);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},x.set(P,m));let w=P.backgroundBlurriness;if(m.texture!==R||m.version!==R.pmremVersion||m.blurriness!==w){let G=R.image;if(!(G&&(R.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;d===null&&(d=new Vl(i)),m.renderTarget=d.fromTexture(R,w,m.renderTarget),m.texture!==R&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),R.addEventListener("dispose",m.onTextureDispose),m.texture=R),m.version=R.pmremVersion,m.blurriness=w}return m.renderTarget.texture}function g(P){let R=!1,m=A(P);m===null?N(a,o):m&&m.isColor&&(N(m,1),R=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(P,R){let m=A(R);m&&m.isCubeTexture?(c===void 0&&(c=new vn(new ls(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Ui(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,G,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kp.makeRotationFromEuler(R.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hh),c.material.toneMapped=pt.getTransfer(m.colorSpace)!==wt,(h!==m||_!==m.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,_=m.version,p=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new vn(new Vs(2,2),new yn({name:"BackgroundMaterial",uniforms:Ui(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=pt.getTransfer(m.colorSpace)!==wt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||_!==m.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,_=m.version,p=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function N(P,R){P.getRGB(co,Pl(i)),t.buffers.color.setClear(co.r,co.g,co.b,R,r)}function C(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(P,R=1){a.set(P),o=R,N(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,N(a,o)},render:g,addToRenderList:T,dispose:C}}function qp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(L,z,U,X,Z){let re=!1,q=_(L,X,U,z);r!==q&&(r=q,c(r.object)),re=x(L,X,U,Z),re&&d(L,X,U,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(re||a)&&(a=!1,C(L,z,U,X),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function _(L,z,U,X){let Z=X.wireframe===!0,re=n[z.id];re===void 0&&(re={},n[z.id]=re);let q=L.isInstancedMesh===!0?L.id:0,de=re[q];de===void 0&&(de={},re[q]=de);let u=de[U.id];u===void 0&&(u={},de[U.id]=u);let M=u[Z];return M===void 0&&(M=p(l()),u[Z]=M),M}function p(L){let z=[],U=[],X=[];for(let Z=0;Z<t;Z++)z[Z]=0,U[Z]=0,X[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:U,attributeDivisors:X,object:L,attributes:{},index:null}}function x(L,z,U,X){let Z=r.attributes,re=z.attributes,q=0,de=U.getAttributes();for(let u in de)if(de[u].location>=0){let W=Z[u],O=re[u];if(O===void 0&&(u==="instanceMatrix"&&L.instanceMatrix&&(O=L.instanceMatrix),u==="instanceColor"&&L.instanceColor&&(O=L.instanceColor)),W===void 0||W.attribute!==O||O&&W.data!==O.data)return!0;q++}return r.attributesNum!==q||r.index!==X}function d(L,z,U,X){let Z={},re=z.attributes,q=0,de=U.getAttributes();for(let u in de)if(de[u].location>=0){let W=re[u];W===void 0&&(u==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),u==="instanceColor"&&L.instanceColor&&(W=L.instanceColor));let O={};O.attribute=W,W&&W.data&&(O.data=W.data),Z[u]=O,q++}r.attributes=Z,r.attributesNum=q,r.index=X}function A(){let L=r.newAttributes;for(let z=0,U=L.length;z<U;z++)L[z]=0}function f(L){g(L,0)}function g(L,z){let U=r.newAttributes,X=r.enabledAttributes,Z=r.attributeDivisors;U[L]=1,X[L]===0&&(i.enableVertexAttribArray(L),X[L]=1),Z[L]!==z&&(i.vertexAttribDivisor(L,z),Z[L]=z)}function T(){let L=r.newAttributes,z=r.enabledAttributes;for(let U=0,X=z.length;U<X;U++)z[U]!==L[U]&&(i.disableVertexAttribArray(U),z[U]=0)}function N(L,z,U,X,Z,re,q){q===!0?i.vertexAttribIPointer(L,z,U,Z,re):i.vertexAttribPointer(L,z,U,X,Z,re)}function C(L,z,U,X){A();let Z=X.attributes,re=U.getAttributes(),q=z.defaultAttributeValues;for(let de in re){let u=re[de];if(u.location>=0){let M=Z[de];if(M===void 0&&(de==="instanceMatrix"&&L.instanceMatrix&&(M=L.instanceMatrix),de==="instanceColor"&&L.instanceColor&&(M=L.instanceColor)),M!==void 0){let W=M.normalized,O=M.itemSize,_e=e.get(M);if(_e===void 0)continue;let k=_e.buffer,V=_e.type,ae=_e.bytesPerElement,te=V===i.INT||V===i.UNSIGNED_INT||M.gpuType===Aa;if(M.isInterleavedBufferAttribute){let ue=M.data,we=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,Je=M.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let me=0;me<u.locationSize;me++)g(u.location+me,ue.meshPerAttribute);L.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let me=0;me<u.locationSize;me++)f(u.location+me);i.bindBuffer(i.ARRAY_BUFFER,k);for(let me=0;me<u.locationSize;me++)N(u.location+me,O/u.locationSize,V,W,we*ae,(Je+O/u.locationSize*me)*ae,te)}else{if(M.isInstancedBufferAttribute){for(let ue=0;ue<u.locationSize;ue++)g(u.location+ue,M.meshPerAttribute);L.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=M.meshPerAttribute*M.count)}else for(let ue=0;ue<u.locationSize;ue++)f(u.location+ue);i.bindBuffer(i.ARRAY_BUFFER,k);for(let ue=0;ue<u.locationSize;ue++)N(u.location+ue,O/u.locationSize,V,W,O*ae,O/u.locationSize*ue*ae,te)}}else if(q!==void 0){let W=q[de];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(u.location,W);break;case 3:i.vertexAttrib3fv(u.location,W);break;case 4:i.vertexAttrib4fv(u.location,W);break;default:i.vertexAttrib1fv(u.location,W)}}}}T()}function P(){G();for(let L in n){let z=n[L];for(let U in z){let X=z[U];for(let Z in X){let re=X[Z];for(let q in re)h(re[q].object),delete re[q];delete X[Z]}}delete n[L]}}function R(L){if(n[L.id]===void 0)return;let z=n[L.id];for(let U in z){let X=z[U];for(let Z in X){let re=X[Z];for(let q in re)h(re[q].object),delete re[q];delete X[Z]}}delete n[L.id]}function m(L){for(let z in n){let U=n[z];for(let X in U){let Z=U[X];if(Z[L.id]===void 0)continue;let re=Z[L.id];for(let q in re)h(re[q].object),delete re[q];delete Z[L.id]}}}function w(L){for(let z in n){let U=n[z],X=L.isInstancedMesh===!0?L.id:0,Z=U[X];if(Z!==void 0){for(let re in Z){let q=Z[re];for(let de in q)h(q[de].object),delete q[de];delete Z[re]}delete U[X],Object.keys(U).length===0&&delete n[z]}}}function G(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:G,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfObject:w,releaseStatesOfProgram:m,initAttributes:A,enableAttribute:f,disableUnusedAttributes:T}}function jp(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let x=0;x<h;x++)p+=c[x];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Qp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==mn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let w=m===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==pn&&m!==bn&&!w&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let _=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&_===!1;t.reversedDepthBuffer===!0&&_===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&_===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),N=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:_,maxTextures:x,maxVertexTextures:d,maxTextureSize:A,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:T,maxVaryings:N,maxFragmentUniforms:C,maxSamples:P,samples:R}}function em(i){let e=this,t=null,n=0,s=!1,r=!1,a=new En,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(_,p){let x=_.length!==0||p||n!==0||s;return s=p,n=_.length,x},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(_,p){t=h(_,p,0)},this.setState=function(_,p,x){let d=_.clippingPlanes,A=_.clipIntersection,f=_.clipShadows,g=i.get(_);if(!s||d===null||d.length===0||r&&!f)r?h(null):c();else{let T=r?0:n,N=T*4,C=g.clippingState||null;l.value=C,C=h(d,p,N,x);for(let P=0;P!==N;++P)C[P]=t[P];g.clippingState=C,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(_,p,x,d){let A=_!==null?_.length:0,f=null;if(A!==0){if(f=l.value,d!==!0||f===null){let g=x+A*4,T=p.matrixWorldInverse;o.getNormalMatrix(T),(f===null||f.length<g)&&(f=new Float32Array(g));for(let N=0,C=x;N!==A;++N,C+=4)a.copy(_[N]).applyMatrix4(T,o),a.normal.toArray(f,C),f[C+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,f}}var wh=256,tm=3,nm=20,Wh=256,$h=16,im=3,sm=new Q,rm=new vt,po=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=sm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let _=l.autoClear,p=l.autoClearColor,x=l.autoClearDepth,d=l.autoClearStencil,A=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,A===null&&(e.background=l.getClearColor(rm));let f=new cs(n,s,h);return f.position.copy(o),f.update(l,e),l.autoClear=_,l.autoClearColor=p,l.autoClearDepth=x,l.autoClearStencil=d,e.background=A,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wh,lo(e))}_fromTexture(e,t){e.mapping===ti||e.mapping===_i?this._setSize(e.image.length===0?wh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fo(e,!1,!1),n=Math.log2(e)-tm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=am(),this._integrationMaterial=om());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/$h);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-im)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Wh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function am(){return ps("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wh}u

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
	`)}function om(){return ps("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$h}},`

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
	`)}function lm(){return ps("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nm}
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
	`)}function cm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,x=!1){return p==null?null:x?a(p):r(p)}function r(p){if(p&&p.isTexture){let x=p.mapping;if(x===Zs||x===Ks)if(e.has(p)){let d=e.get(p).texture;return o(d,p.mapping)}else{let d=p.image;if(d&&d.height>0){let A=new rr(d.height);return A.fromEquirectangularTexture(i,p),e.set(p,A),p.addEventListener("dispose",c),o(A.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let x=p.mapping,d=x===Zs||x===Ks,A=x===ti||x===_i;if(d||A){let f=t.get(p),g=f!==void 0?f.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==g)return n===null&&(n=new po(i)),f=d?n.fromEquirectangular(p,f):n.fromCubemap(p,f),f.texture.pmremVersion=p.pmremVersion,t.set(p,f),f.texture;if(f!==void 0)return f.texture;{let T=p.image;return d&&T&&T.height>0||A&&T&&l(T)?(n===null&&(n=new po(i)),f=d?n.fromEquirectangular(p):n.fromCubemap(p),f.texture.pmremVersion=p.pmremVersion,t.set(p,f),p.addEventListener("dispose",h),f.texture):null}}}return p}function o(p,x){return x===Zs?p.mapping=ti:x===Ks&&(p.mapping=_i),p}function l(p){let x=0,d=6;for(let A=0;A<d;A++)p[A]!==void 0&&x++;return x===d}function c(p){let x=p.target;x.removeEventListener("dispose",c);let d=e.get(x);d!==void 0&&(e.delete(x),d.dispose())}function h(p){let x=p.target;x.removeEventListener("dispose",h);let d=t.get(x);d!==void 0&&(t.delete(x),d.dispose())}function _(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:_}}function hm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&kn("WebGLRenderer: "+n+" extension not supported."),s}}}function um(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let f in d.attributes)e.remove(d.attributes[f]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let A=r.get(d);A&&(e.remove(A),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,A){return s[A.id]!==void 0||(A.addEventListener("dispose",o),s[A.id]=new WeakRef(A),a.register(A,A.id,A),t.memory.geometries++),A}function h(d){let A=d.attributes;for(let f in A)e.update(A[f],i.ARRAY_BUFFER)}function _(d){let A=d.index,f=d.attributes.position,g=0;if(f===void 0)return;let T=A!==null?A.count:f.count-1,N=f.count>=65535?Us:Ns,C=new N(Math.ceil(T/3)*6,1),P=C.array;if(A!==null){let m=A.array;g=A.version;for(let w=0,G=0;w<T;w+=3){let S=m[w+0],L=m[w+1],z=m[w+2];P[G++]=S,P[G++]=L,P[G++]=L,P[G++]=z,P[G++]=z,P[G++]=S}}else{g=f.version;for(let m=0,w=0;m<T;m+=3){let G=m+0,S=m+1,L=m+2;P[w++]=G,P[w++]=S,P[w++]=S,P[w++]=L,P[w++]=L,P[w++]=G}}C.version=g;let R=r.get(d);R&&e.remove(R),r.set(d,C)}function p(d){let A=r.get(d);if(A){let f=d.index;f!==null&&A.version<f.version&&_(d)}else _(d);return r.get(d)}function x(){for(let d in s){let A=s[d].deref();A!==void 0&&l(A)}}return{get:c,update:h,getWireframeAttribute:p,dispose:x}}function dm(i,e,t){let n;function s(_){n=_}let r,a;function o(_){r=_.type,a=_.bytesPerElement}function l(_,p){i.drawElements(n,p,r,_*a),t.update(p,n,1)}function c(_,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,_*a,x),t.update(p,n,x))}function h(_,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,_,0,x);let A=0;for(let f=0;f<x;f++)A+=p[f];t.update(A,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function fm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function pm(i,e,t){let n=new WeakMap,s=new Pt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,_=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==_){let G=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",G)};p!==void 0&&p.texture.dispose();let x=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],N=0;x===!0&&(N=1),d===!0&&(N=2),A===!0&&(N=3);let C=o.attributes.position.count*N,P=1;C>e.maxTextureSize&&(P=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let R=new Float32Array(C*P*4*_),m=new Is(R,C,P,_);m.type=bn,m.needsUpdate=!0;let w=N*4;for(let S=0;S<_;S++){let L=f[S],z=g[S],U=T[S],X=C*P*4*S;for(let Z=0;Z<L.count;Z++){let re=Z*w;x===!0&&(s.fromBufferAttribute(L,Z),R[X+re+0]=s.x,R[X+re+1]=s.y,R[X+re+2]=s.z,R[X+re+3]=0),d===!0&&(s.fromBufferAttribute(z,Z),R[X+re+4]=s.x,R[X+re+5]=s.y,R[X+re+6]=s.z,R[X+re+7]=0),A===!0&&(s.fromBufferAttribute(U,Z),R[X+re+8]=s.x,R[X+re+9]=s.y,R[X+re+10]=s.z,R[X+re+11]=U.itemSize===4?s.w:1)}}p={count:_,texture:m,size:new dt(C,P)},n.set(o,p),o.addEventListener("dispose",G)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let A=0;A<c.length;A++)x+=c[A];let d=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function mm(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,_=c.geometry,p=e.get(c,_);if(r.get(p)!==h&&(e.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==h&&(x.update(),r.set(x,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var gm={[ll]:"LINEAR_TONE_MAPPING",[cl]:"REINHARD_TONE_MAPPING",[hl]:"CINEON_TONE_MAPPING",[ul]:"ACES_FILMIC_TONE_MAPPING",[fl]:"AGX_TONE_MAPPING",[pl]:"NEUTRAL_TONE_MAPPING",[dl]:"CUSTOM_TONE_MAPPING"};function _m(i,e,t,n,s,r){let a=new un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new an;h.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new jt([0,2,0,0,2,0],2));let _=new oa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new vn(h,_),x=new ya(-1,1,1,-1,0,1),d=null,A=null,f=!1,g,T=null,N=[],C=!1,P=performance.now();this.setSize=function(R,m){a.setSize(R,m),o!==null&&o.setSize(R,m),l!==null&&l.setSize(R,m);for(let w=0;w<N.length;w++){let G=N[w];G.setSize&&G.setSize(R,m)}},this.setEffects=function(R){N=R,C=N.length>0&&N[0].isRenderPass===!0;let m=a.width,w=a.height;N.length>0&&o===null&&(o=new un(m,w,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new un(m,w,{type:In,depthBuffer:!1,stencilBuffer:!1}));let G=s===!0&&N.some(S=>S.needsDepthTexture===!0);G!==(a.depthTexture!==null)&&(G===!0&&c===null&&(c=new ei(m,w),r===!0&&(c.format=Wn,c.type=Ni)),a.dispose(),a.depthTexture=G?c:null,a.resolveDepthBuffer=G,a.storeMultisampledDepthBuffer=G);for(let S=0;S<N.length;S++){let L=N[S];L.setSize&&L.setSize(m,w),G&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(R,m){if(f||R.toneMapping===Hn&&N.length===0)return!1;if(T=m,m!==null){let w=m.width,G=m.height;(a.width!==w||a.height!==G)&&this.setSize(w,G)}return C===!1&&R.setRenderTarget(a),g=R.toneMapping,R.toneMapping=Hn,!0},this.hasRenderPass=function(){return C},this.end=function(R){R.toneMapping=g,f=!0;let m=performance.now(),w=(m-P)/1e3;P=m;let G=a,S=o;for(let L=0;L<N.length;L++){let z=N[L];z.enabled!==!1&&(z.render(R,S,G,w),z.needsSwap!==!1&&(G=S,S=S===o?l:o))}if(d!==R.outputColorSpace||A!==R.toneMapping){d=R.outputColorSpace,A=R.toneMapping,_.defines={},pt.getTransfer(d)===wt&&(_.defines.SRGB_TRANSFER="");let L=gm[A];L&&(_.defines[L]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=G.texture,R.setRenderTarget(T),R.render(p,x),T=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),_.dispose()}}var Xh=new Qt,Yh=new ei(1,1),Zh=new zs(1),Kh=new Is,Jh=new ia,qh=new ks,Th=[],Ah=[],Eh=new Float32Array(16),Rh=new Float32Array(9),Ch=new Float32Array(4);function ms(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Th[s];if(r===void 0&&(r=new Float32Array(s),Th[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function go(i,e){let t=Ah[e];t===void 0&&(t=new Int32Array(e),Ah[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function xm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function Sm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;Ch.set(n),i.uniformMatrix2fv(this.addr,!1,Ch),Gt(t,n)}}function Mm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;Rh.set(n),i.uniformMatrix3fv(this.addr,!1,Rh),Gt(t,n)}}function wm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;Eh.set(n),i.uniformMatrix4fv(this.addr,!1,Eh),Gt(t,n)}}function Tm(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function Rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function Cm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function Pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function _o(i){return i.version===0&&(i.compareFunction=El,i.needsUpdate=!0),i}function Dm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_o(Yh):r=Xh,t.setTexture2D(e||r,s)}function Nm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Jh,s)}function Um(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_o(Zh):r=qh,t.setTextureCube(e||r,s)}function Fm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Kh,s)}function Bm(i){switch(i){case 5126:return xm;case 35664:return vm;case 35665:return ym;case 35666:return bm;case 35674:return Sm;case 35675:return Mm;case 35676:return wm;case 5124:case 35670:return Tm;case 35667:case 35671:return Am;case 35668:case 35672:return Em;case 35669:case 35673:return Rm;case 5125:return Cm;case 36294:return Im;case 36295:return Pm;case 36296:return Lm;case 35678:case 36198:case 36298:case 36306:case 35682:return Dm;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return Um;case 36289:case 36303:case 36311:case 36292:return Fm}}function Om(i,e){i.uniform1fv(this.addr,e)}function km(i,e){let t=ms(e,this.size,2);i.uniform2fv(this.addr,t)}function zm(i,e){let t=ms(e,this.size,3);i.uniform3fv(this.addr,t)}function Gm(i,e){let t=ms(e,this.size,4);i.uniform4fv(this.addr,t)}function Vm(i,e){let t=ms(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hm(i,e){let t=ms(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wm(i,e){let t=ms(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $m(i,e){i.uniform1iv(this.addr,e)}function Xm(i,e){i.uniform2iv(this.addr,e)}function Ym(i,e){i.uniform3iv(this.addr,e)}function Zm(i,e){i.uniform4iv(this.addr,e)}function Km(i,e){i.uniform1uiv(this.addr,e)}function Jm(i,e){i.uniform2uiv(this.addr,e)}function qm(i,e){i.uniform3uiv(this.addr,e)}function jm(i,e){i.uniform4uiv(this.addr,e)}function Qm(i,e,t){let n=this.cache,s=e.length,r=go(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=_o(Yh):a=Xh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function eg(i,e,t){let n=this.cache,s=e.length,r=go(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Jh,r[a])}function tg(i,e,t){let n=this.cache,s=e.length,r=go(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=_o(Zh):a=qh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function ng(i,e,t){let n=this.cache,s=e.length,r=go(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Kh,r[a])}function ig(i){switch(i){case 5126:return Om;case 35664:return km;case 35665:return zm;case 35666:return Gm;case 35674:return Vm;case 35675:return Hm;case 35676:return Wm;case 5124:case 35670:return $m;case 35667:case 35671:return Xm;case 35668:case 35672:return Ym;case 35669:case 35673:return Zm;case 5125:return Km;case 36294:return Jm;case 36295:return qm;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ng}}var Hl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bm(t.type)}},Wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ig(t.type)}},$l=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},zl=/(\w+)(\])?(\[|\.)?/g;function Ih(i,e){i.seq.push(e),i.map[e.id]=e}function sg(i,e,t){let n=i.name,s=n.length;for(zl.lastIndex=0;;){let r=zl.exec(n),a=zl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ih(t,c===void 0?new Hl(o,i,e):new Wl(o,i,e));break}else{let _=t.map[o];_===void 0&&(_=new $l(o),Ih(t,_)),t=_}}}var fs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);sg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ph(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var rg=37297,ag=0;function og(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Lh=new st;function lg(i){pt._getMatrix(Lh,pt.workingColorSpace,i);let e=`mat3( ${Lh.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case Es:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Dh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+og(i.getShaderSource(e),o)}else return r}function cg(i,e){let t=lg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hg={[ll]:"Linear",[cl]:"Reinhard",[hl]:"Cineon",[ul]:"ACESFilmic",[fl]:"AgX",[pl]:"Neutral",[dl]:"Custom"};function ug(i,e){let t=hg[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ho=new Q;function dg(){pt.getLuminanceCoefficients(ho);let i=ho.x.toFixed(4),e=ho.y.toFixed(4),t=ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function pg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function sr(i){return i!==""}function Nh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Uh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xl(i){return i.replace(gg,_g)}function _g(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xl(t)}var xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fh(i){return i.replace(xg,vg)}function vg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var yg={[Xs]:"SHADOWMAP_TYPE_PCF",[hs]:"SHADOWMAP_TYPE_VSM"};function bg(i){return yg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sg={[_i]:"ENVMAP_MODE_REFRACTION"};function Mg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Sg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wg={[ol]:"ENVMAP_BLENDING_MULTIPLY",[th]:"ENVMAP_BLENDING_MIX",[nh]:"ENVMAP_BLENDING_ADD"};function Tg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wg[i.combine]||"ENVMAP_BLENDING_NONE"}function Ag(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=bg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Mg(t),_=Tg(t),p=fg(t),x=pg(r),d=s.createProgram(),A,f,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(sr).join(`
`),A.length>0&&(A+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(sr).join(`
`),f.length>0&&(f+=`
`)):(A=[Bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),f=[Bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+_:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?ct.tonemapping_pars_fragment:"",t.toneMapping!==Hn?ug("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,cg("linearToOutputTexel",t.outputColorSpace),dg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sr).join(`
`)),a=Xl(a),a=Nh(a,t),a=Uh(a,t),o=Xl(o),o=Nh(o,t),o=Uh(o,t),a=Fh(a),o=Fh(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,A=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,f=["#define varying in",t.glslVersion===Rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let T=g+A+a,N=g+f+o,C=Ph(s,s.VERTEX_SHADER,T),P=Ph(s,s.FRAGMENT_SHADER,N);s.attachShader(d,C),s.attachShader(d,P),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function R(S){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(d)||"",z=s.getShaderInfoLog(C)||"",U=s.getShaderInfoLog(P)||"",X=L.trim(),Z=z.trim(),re=U.trim(),q=!0,de=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,C,P);else{let u=Dh(s,C,"vertex"),M=Dh(s,P,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+X+`
`+u+`
`+M)}else X!==""?nt("WebGLProgram: Program Info Log:",X):(Z===""||re==="")&&(de=!1);de&&(S.diagnostics={runnable:q,programLog:X,vertexShader:{log:Z,prefix:A},fragmentShader:{log:re,prefix:f}})}s.deleteShader(C),s.deleteShader(P),m=new fs(s,d),w=mg(s,d)}let m;this.getUniforms=function(){return m===void 0&&R(this),m};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=s.getProgramParameter(d,rg)),G},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ag++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=C,this.fragmentShader=P,this}var Eg=0,Yl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zl(e),t.set(e,n)),n}},Zl=class{constructor(e){this.id=Eg++,this.code=e,this.usedTimes=0}};function Rg(i){return i===xi||i===er||i===tr}function Cg(i,e,t,n,s,r){let a=new Ps,o=new Yl,l=new Set,c=[],h=new Map,_=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(m){return l.add(m),m===0?"uv":`uv${m}`}function d(m,w,G,S,L,z){let U=S.fog,X=L.geometry,Z=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?S.environment:null,re=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,q=e.get(m.envMap||Z,re),de=p[m.type],u=n.precision;m.precision!==null&&(u=n.getMaxPrecision(m.precision),u!==m.precision&&nt("WebGLProgram.getParameters:",m.precision,"not supported, using",u,"instead."));let M=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,W=M!==void 0?M.length:0,O=0;X.morphAttributes.position!==void 0&&(O=1),X.morphAttributes.normal!==void 0&&(O=2),X.morphAttributes.color!==void 0&&(O=3);let _e,k,V,ae;if(de){let Me=Xn[de];_e=Me.vertexShader,k=Me.fragmentShader}else{_e=m.vertexShader,k=m.fragmentShader;let Me=o.getVertexShaderStage(m),tt=o.getFragmentShaderStage(m);o.update(m,Me,tt),V=Me.id,ae=tt.id}let te=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),we=L.isInstancedMesh===!0,Je=L.isBatchedMesh===!0,me=!!m.map,ye=!!m.matcap,Fe=!!q,ke=Fe&&q.isPMREMTexture===!0,De=!!m.aoMap,ge=!!m.lightMap,Be=!!m.bumpMap&&m.wireframe===!1,ze=!!m.normalMap,gt=!!m.displacementMap,qe=!!m.emissiveMap,ft=!!m.metalnessMap,Vt=!!m.roughnessMap,Ot=m.anisotropy>0,B=m.clearcoat>0,Wt=m.diffuseRoughness>0,Et=m.dispersion>0,Mt=m.retroreflectivity>0,Ce=m.iridescence>0,Lt=m.sheen>0,Ye=m.transmission>0,et=Ot&&!!m.anisotropyMap,E=B&&!!m.clearcoatMap,v=B&&!!m.clearcoatNormalMap,Y=B&&!!m.clearcoatRoughnessMap,be=Wt&&!!m.diffuseRoughnessMap,he=Ce&&!!m.iridescenceMap,Ee=Ce&&!!m.iridescenceThicknessMap,Ae=Lt&&!!m.sheenColorMap,se=Lt&&!!m.sheenRoughnessMap,oe=!!m.specularMap,Re=!!m.specularColorMap,Ve=!!m.specularIntensityMap,I=Ye&&!!m.transmissionMap,ie=Ye&&!!m.thicknessMap,fe=!!m.gradientMap,Se=!!m.alphaMap,pe=m.alphaTest>0,Te=!!m.alphaHash,Ke=!!m.extensions,xe=Hn;m.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(xe=i.toneMapping);let it=ke?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,$e={shaderID:de,shaderType:m.type,shaderName:m.name,vertexShader:_e,fragmentShader:k,defines:m.defines,customVertexShaderID:V,customFragmentShaderID:ae,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:u,batching:Je,batchingColor:Je&&L._colorsTexture!==null,instancing:we,instancingColor:we&&L.instanceColor!==null,instancingMorph:we&&L.morphTexture!==null,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:me,matcap:ye,envMap:Fe,envMapMode:Fe&&q.mapping,envMapPMREM:ke,envMapMaxLod:ke?it.length-1:null,envMapSize:ke?it[0].width:null,aoMap:De,lightMap:ge,bumpMap:Be,normalMap:ze,displacementMap:gt,emissiveMap:qe,normalMapObjectSpace:ze&&m.normalMapType===rh,normalMapTangentSpace:ze&&m.normalMapType===wl,packedNormalMap:ze&&m.normalMapType===wl&&Rg(m.normalMap.format),metalnessMap:ft,roughnessMap:Vt,anisotropy:Ot,anisotropyMap:et,clearcoat:B,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:Y,diffuseRoughness:Wt,diffuseRoughnessMap:be,dispersion:Et,retroreflection:Mt,iridescence:Ce,iridescenceMap:he,iridescenceThicknessMap:Ee,sheen:Lt,sheenColorMap:Ae,sheenRoughnessMap:se,specularMap:oe,specularColorMap:Re,specularIntensityMap:Ve,transmission:Ye,transmissionMap:I,thicknessMap:ie,gradientMap:fe,opaque:m.transparent===!1&&m.blending===us&&m.alphaToCoverage===!1,alphaMap:Se,alphaTest:pe,alphaHash:Te,combine:m.combine,mapUv:me&&x(m.map.channel),aoMapUv:De&&x(m.aoMap.channel),lightMapUv:ge&&x(m.lightMap.channel),bumpMapUv:Be&&x(m.bumpMap.channel),normalMapUv:ze&&x(m.normalMap.channel),displacementMapUv:gt&&x(m.displacementMap.channel),emissiveMapUv:qe&&x(m.emissiveMap.channel),metalnessMapUv:ft&&x(m.metalnessMap.channel),roughnessMapUv:Vt&&x(m.roughnessMap.channel),anisotropyMapUv:et&&x(m.anisotropyMap.channel),clearcoatMapUv:E&&x(m.clearcoatMap.channel),clearcoatNormalMapUv:v&&x(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&x(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&x(m.diffuseRoughnessMap.channel),iridescenceMapUv:he&&x(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&x(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&x(m.sheenColorMap.channel),sheenRoughnessMapUv:se&&x(m.sheenRoughnessMap.channel),specularMapUv:oe&&x(m.specularMap.channel),specularColorMapUv:Re&&x(m.specularColorMap.channel),specularIntensityMapUv:Ve&&x(m.specularIntensityMap.channel),transmissionMapUv:I&&x(m.transmissionMap.channel),thicknessMapUv:ie&&x(m.thicknessMap.channel),alphaMapUv:Se&&x(m.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ze||Ot),vertexNormals:!!X.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!X.attributes.uv&&(me||Se),fog:!!U,useFog:m.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||X.attributes.normal===void 0&&ze===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:ue,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:O,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:me&&m.map.isVideoTexture===!0&&pt.getTransfer(m.map.colorSpace)===wt,decodeVideoTextureEmissive:qe&&m.emissiveMap.isVideoTexture===!0&&pt.getTransfer(m.emissiveMap.colorSpace)===wt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===fn,flipSided:m.side===on,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ke&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&m.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function A(m){let w=[];if(m.shaderID?w.push(m.shaderID):(w.push(m.customVertexShaderID),w.push(m.customFragmentShaderID)),m.defines!==void 0)for(let G in m.defines)w.push(G),w.push(m.defines[G]);return m.isRawShaderMaterial===!1&&(f(w,m),g(w,m)),w.push(m.customProgramCacheKey),w.join()}function f(m,w){m.push(w.precision),m.push(w.outputColorSpace),m.push(w.envMapMode),m.push(w.envMapPMREM),m.push(w.envMapMaxLod),m.push(w.envMapSize),m.push(w.mapUv),m.push(w.alphaMapUv),m.push(w.lightMapUv),m.push(w.aoMapUv),m.push(w.bumpMapUv),m.push(w.normalMapUv),m.push(w.displacementMapUv),m.push(w.emissiveMapUv),m.push(w.metalnessMapUv),m.push(w.roughnessMapUv),m.push(w.anisotropyMapUv),m.push(w.clearcoatMapUv),m.push(w.clearcoatNormalMapUv),m.push(w.clearcoatRoughnessMapUv),m.push(w.diffuseRoughnessMapUv),m.push(w.iridescenceMapUv),m.push(w.iridescenceThicknessMapUv),m.push(w.sheenColorMapUv),m.push(w.sheenRoughnessMapUv),m.push(w.specularMapUv),m.push(w.specularColorMapUv),m.push(w.specularIntensityMapUv),m.push(w.transmissionMapUv),m.push(w.thicknessMapUv),m.push(w.combine),m.push(w.fogExp2),m.push(w.sizeAttenuation),m.push(w.morphTargetsCount),m.push(w.numSunLights),m.push(w.numDirLights),m.push(w.numPointLights),m.push(w.numSpotLights),m.push(w.numSpotLightMaps),m.push(w.numHemiLights),m.push(w.numRectAreaLights),m.push(w.numSunLightShadows),m.push(w.numDirLightShadows),m.push(w.numPointLightShadows),m.push(w.numSpotLightShadows),m.push(w.numSpotLightShadowsWithMaps),m.push(w.numLightProbeGrids),m.push(w.shadowMapType),m.push(w.toneMapping),m.push(w.numClippingPlanes),m.push(w.numClipIntersection),m.push(w.depthPacking)}function g(m,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function T(m){let w=p[m.type],G;if(w){let S=Xn[w];G=xh.clone(S.uniforms)}else G=m.uniforms;return G}function N(m,w){let G=h.get(w);return G!==void 0?++G.usedTimes:(G=new Ag(i,w,m,s),c.push(G),h.set(w,G)),G}function C(m){if(--m.usedTimes===0){let w=c.indexOf(m);c[w]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function P(m){o.remove(m)}function R(){o.dispose()}return{getParameters:d,getProgramCacheKey:A,getUniforms:T,acquireProgram:N,releaseProgram:C,releaseShaderCache:P,programs:c,dispose:R}}function Ig(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Pg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Oh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function kh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(p){let x=0;return p.isInstancedMesh&&(x+=2),p.isSkinnedMesh&&(x+=1),x}function o(p,x,d,A,f,g){let T=i[e];return T===void 0?(T={id:p.id,object:p,geometry:x,material:d,materialVariant:a(p),groupOrder:A,renderOrder:p.renderOrder,z:f,group:g},i[e]=T):(T.id=p.id,T.object=p,T.geometry=x,T.material=d,T.materialVariant=a(p),T.groupOrder=A,T.renderOrder=p.renderOrder,T.z=f,T.group=g),e++,T}function l(p,x,d,A,f,g,T){T.reversedDepth===!0&&(f=-f);let N=o(p,x,d,A,f,g);d.transmission>0?n.push(N):d.transparent===!0?s.push(N):t.push(N)}function c(p,x,d,A,f,g){let T=o(p,x,d,A,f,g);d.transmission>0?n.unshift(T):d.transparent===!0?s.unshift(T):t.unshift(T)}function h(p,x){t.length>1&&t.sort(p||Pg),n.length>1&&n.sort(x||Oh),s.length>1&&s.sort(x||Oh)}function _(){for(let p=e,x=i.length;p<x;p++){let d=i[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:_,sort:h}}function Lg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new kh,i.set(n,[a])):s>=r.length?(a=new kh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Dg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Q,color:new vt};break;case"SpotLight":t={position:new Q,direction:new Q,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[e.id]=t,t}}}function Ng(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ug=0;function Fg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Bg(i){let e=new Dg,t=Ng(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Q,r=new Ut,a=new Ut;function o(c){let h=0,_=0,p=0,x=0,d=0,A=0,f=0,g=0,T=0,N=0,C=0,P=0,R=0,m=0,w=0,G=0;c.sort(Fg);for(let L=0,z=c.length;L<z;L++){let U=c[L],X=U.color,Z=U.intensity,re=U.distance,q=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===xi?q=U.shadow.map.texture:q=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=X.r*Z,_+=X.g*Z,p+=X.b*Z;else if(U.isSunLight){let de=e.get(U);if(de.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let u=U.shadow,M=t.get(U);M.shadowIntensity=u.intensity,M.shadowBias=u.bias,M.shadowNormalBias=u.normalBias,M.shadowRadius=u.radius,M.shadowMapSize.copy(u.mapSize).multiply(u.getFrameExtents()),n.sunShadow[d]=M,n.sunShadowMap[d]=q;let W=u.getViewportCount();for(let O=0;O<W;O++)n.sunShadowMatrix[A+O]=u.getMatrix(O),n.sunShadowCascade[A+O]=u._cascadeData[O];A+=W,d++}n.sun[x]=de,x++}else if(U.isDirectionalLight){let de=e.get(U);if(de.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let u=U.shadow,M=t.get(U);M.shadowIntensity=u.intensity,M.shadowBias=u.bias,M.shadowNormalBias=u.normalBias,M.shadowRadius=u.radius,M.shadowMapSize=u.mapSize,n.directionalShadow[f]=M,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=U.shadow.matrix,P++}n.directional[f]=de,f++}else if(U.isSpotLight){let de=e.get(U);de.position.setFromMatrixPosition(U.matrixWorld),de.color.copy(X).multiplyScalar(Z),de.distance=re,de.coneCos=Math.cos(U.angle),de.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),de.decay=U.decay,n.spot[T]=de;let u=U.shadow;if(U.map&&(n.spotLightMap[w]=U.map,w++,u.updateMatrices(U),U.castShadow&&G++),n.spotLightMatrix[T]=u.matrix,U.castShadow){let M=t.get(U);M.shadowIntensity=u.intensity,M.shadowBias=u.bias,M.shadowNormalBias=u.normalBias,M.shadowRadius=u.radius,M.shadowMapSize=u.mapSize,n.spotShadow[T]=M,n.spotShadowMap[T]=q,m++}T++}else if(U.isRectAreaLight){let de=e.get(U);de.color.copy(X).multiplyScalar(Z),de.halfWidth.set(U.width*.5,0,0),de.halfHeight.set(0,U.height*.5,0),n.rectArea[N]=de,N++}else if(U.isPointLight){let de=e.get(U);if(de.color.copy(U.color).multiplyScalar(U.intensity),de.distance=U.distance,de.decay=U.decay,U.castShadow){let u=U.shadow,M=t.get(U);M.shadowIntensity=u.intensity,M.shadowBias=u.bias,M.shadowNormalBias=u.normalBias,M.shadowRadius=u.radius,M.shadowMapSize=u.mapSize,M.shadowCameraNear=u.camera.near,M.shadowCameraFar=u.camera.far,n.pointShadow[g]=M,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=U.shadow.matrix,R++}n.point[g]=de,g++}else if(U.isHemisphereLight){let de=e.get(U);de.skyColor.copy(U.color).multiplyScalar(Z),de.groundColor.copy(U.groundColor).multiplyScalar(Z),n.hemi[C]=de,C++}}N>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=_,n.ambient[2]=p;let S=n.hash;(S.sunLength!==x||S.directionalLength!==f||S.pointLength!==g||S.spotLength!==T||S.rectAreaLength!==N||S.hemiLength!==C||S.numSunShadows!==d||S.numDirectionalShadows!==P||S.numPointShadows!==R||S.numSpotShadows!==m||S.numSpotMaps!==w)&&(n.sun.length=x,n.directional.length=f,n.spot.length=T,n.rectArea.length=N,n.point.length=g,n.hemi.length=C,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+w-G,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=G,S.sunLength=x,S.directionalLength=f,S.pointLength=g,S.spotLength=T,S.rectAreaLength=N,S.hemiLength=C,S.numSunShadows=d,S.numDirectionalShadows=P,S.numPointShadows=R,S.numSpotShadows=m,S.numSpotMaps=w,n.version=Ug++)}function l(c,h){let _=0,p=0,x=0,d=0,A=0,f=0,g=h.matrixWorldInverse;for(let T=0,N=c.length;T<N;T++){let C=c[T];if(C.isSunLight){let P=n.sun[_];P.direction.setFromMatrixPosition(C.matrixWorld),P.direction.transformDirection(g),_++}else if(C.isDirectionalLight){let P=n.directional[p];P.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),p++}else if(C.isSpotLight){let P=n.spot[d];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),d++}else if(C.isRectAreaLight){let P=n.rectArea[A];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(g),a.identity(),r.copy(C.matrixWorld),r.premultiply(g),a.extractRotation(r),P.halfWidth.set(C.width*.5,0,0),P.halfHeight.set(0,C.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),A++}else if(C.isPointLight){let P=n.point[x];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(g),x++}else if(C.isHemisphereLight){let P=n.hemi[f];P.direction.setFromMatrixPosition(C.matrixWorld),P.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:n}}function zh(i){let e=new Bg(i),t=[],n=[],s=[];function r(_){h.camera=_,t.length=0,n.length=0,s.length=0}function a(_){_.isLightProbeGrid?s.push(_):t.push(_)}function o(_){n.push(_)}function l(){e.setup(t),s.sort((_,p)=>_.priority-p.priority||_.id-p.id)}function c(_){e.setupView(t,_)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Og(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new zh(i),e.set(s,[o])):r>=a.length?(o=new zh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Gg=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],Vg=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],Gh=new Ut,ir=new Q,Gl=new Q;function Hg(i,e,t){let n=new Pi,s=new dt,r=new dt,a=new Pt,o=new la,l=new ca,c={},h=t.maxTextureSize,_={[gi]:on,[on]:gi,[fn]:fn},p=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:kg,fragmentShader:zg}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let d=new an;d.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new vn(d,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xs;let g=this.type;this.render=function(R,m,w){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||R.length===0)return;this.type===Oc&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xs);let G=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Li),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let U=g!==this.type;U&&m.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(Z=>Z.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,Z=R.length;X<Z;X++){let re=R[X],q=re.shadow;if(q===void 0){nt("WebGLShadowMap:",re,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let de=q.getFrameExtents();s.multiply(de),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/de.x),s.x=r.x*de.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/de.y),s.y=r.y*de.y,q.mapSize.y=r.y));let u=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=u,q.map===null||U===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===hs){if(re.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new un(s.x,s.y,{format:xi,type:In,minFilter:$t,magFilter:$t,generateMipmaps:!1}),q.map.texture.name=re.name+".shadowMap",q.map.depthTexture=new ei(s.x,s.y,bn),q.map.depthTexture.name=re.name+".shadowMapDepth",q.map.depthTexture.format=zn,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ft,q.map.depthTexture.magFilter=Ft}else re.isPointLight?(q.map=new rr(s.x),q.map.depthTexture=new zs(s.x,Cn)):(q.map=new un(s.x,s.y),q.map.depthTexture=new ei(s.x,s.y,Cn)),q.map.depthTexture.name=re.name+".shadowMap",q.map.depthTexture.format=zn,this.type===Xs?(q.map.depthTexture.compareFunction=u?Al:Tl,q.map.depthTexture.minFilter=$t,q.map.depthTexture.magFilter=$t):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ft,q.map.depthTexture.magFilter=Ft);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let M=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();re.isPointLight!==!0&&q.updateMatrices(re,w);let W=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:w.layers;for(let O=0;O<M;O++){let _e=q.getCamera(O);if(re.isPointLight){let k=q.camera,V=q.matrix,ae=re.distance||k.far;ae!==k.far&&(k.far=ae,k.updateProjectionMatrix()),ir.setFromMatrixPosition(re.matrixWorld),k.position.copy(ir),Gl.copy(k.position),Gl.add(Gg[O]),k.up.copy(Vg[O]),k.lookAt(Gl),k.updateMatrixWorld(),V.makeTranslation(-ir.x,-ir.y,-ir.z),Gh.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Gh,k.coordinateSystem,k.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,O),i.clear();else{O===0&&(i.setRenderTarget(q.map),i.clear());let k=q.getViewport(O);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),z.viewport(a)}n=q.getFrustum(O),C(m,w,_e,re,W,this.type)}q.isPointLightShadow!==!0&&this.type===hs&&T(q,w),q.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(G,S,L)};function T(R,m){let w=e.update(A);p.defines.VSM_SAMPLES!==R.blurSamples&&(p.defines.VSM_SAMPLES=R.blurSamples,x.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),R.mapPass===null?R.mapPass=new un(s.x,s.y,{format:xi,type:In}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),p.uniforms.shadow_pass.value=R.map.depthTexture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(m,null,w,p,A,null),x.uniforms.shadow_pass.value=R.mapPass.texture,x.uniforms.resolution.value.set(R.map.width,R.map.height),x.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(m,null,w,x,A,null)}function N(R,m,w,G){let S=null,L=w.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(L!==void 0)S=L;else if(S=w.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let z=S.uuid,U=m.uuid,X=c[z];X===void 0&&(X={},c[z]=X);let Z=X[U];Z===void 0&&(Z=S.clone(),X[U]=Z,m.addEventListener("dispose",P)),S=Z}if(S.visible=m.visible,S.wireframe=m.wireframe,G===hs?S.side=m.shadowSide!==null?m.shadowSide:m.side:S.side=m.shadowSide!==null?m.shadowSide:_[m.side],S.alphaMap=m.alphaMap,S.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,S.map=m.map,S.clipShadows=m.clipShadows,S.clippingPlanes=m.clippingPlanes,S.clipIntersection=m.clipIntersection,S.displacementMap=m.displacementMap,S.displacementScale=m.displacementScale,S.displacementBias=m.displacementBias,S.wireframeLinewidth=m.wireframeLinewidth,S.linewidth=m.linewidth,w.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let z=i.properties.get(S);z.light=w}return S}function C(R,m,w,G,S,L){if(R.visible===!1)return;if(R.layers.test(S)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&L===hs)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,R.matrixWorld);let X=e.update(R),Z=R.material;if(Array.isArray(Z)){let re=X.groups;for(let q=0,de=re.length;q<de;q++){let u=re[q],M=Z[u.materialIndex];if(M&&M.visible){let W=N(R,M,G,L);R.onBeforeShadow(i,R,m,w,X,W,u),i.renderBufferDirect(w,null,X,W,R,u),R.onAfterShadow(i,R,m,w,X,W,u)}}}else if(Z.visible){let re=N(R,Z,G,L);R.onBeforeShadow(i,R,m,w,X,re,null),i.renderBufferDirect(w,null,X,re,R,null),R.onAfterShadow(i,R,m,w,X,re,null)}}let U=R.children;for(let X=0,Z=U.length;X<Z;X++)C(U[X],m,w,G,S,L)}function P(R){R.target.removeEventListener("dispose",P);for(let w in c){let G=c[w],S=R.target.uuid;S in G&&(G[S].dispose(),delete G[S])}}}function Wg(i,e){function t(){let I=!1,ie=new Pt,fe=null,Se=new Pt(0,0,0,0);return{setMask:function(pe){fe!==pe&&!I&&(i.colorMask(pe,pe,pe,pe),fe=pe)},setLocked:function(pe){I=pe},setClear:function(pe,Te,Ke,xe,it){it===!0&&(pe*=xe,Te*=xe,Ke*=xe),ie.set(pe,Te,Ke,xe),Se.equals(ie)===!1&&(i.clearColor(pe,Te,Ke,xe),Se.copy(ie))},reset:function(){I=!1,fe=null,Se.set(-1,0,0,0)}}}function n(){let I=!1,ie=!1,fe=null,Se=null,pe=null;return{setReversed:function(Te){if(ie!==Te){let Ke=e.get("EXT_clip_control");Te?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),ie=Te;let xe=pe;pe=null,this.setClear(xe)}},getReversed:function(){return ie},setTest:function(Te){Te?ue(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(Te){fe!==Te&&!I&&(i.depthMask(Te),fe=Te)},setFunc:function(Te){if(ie&&(Te=gh[Te]),Se!==Te){switch(Te){case Wr:i.depthFunc(i.NEVER);break;case $r:i.depthFunc(i.ALWAYS);break;case Xr:i.depthFunc(i.LESS);break;case is:i.depthFunc(i.LEQUAL);break;case Yr:i.depthFunc(i.EQUAL);break;case Zr:i.depthFunc(i.GEQUAL);break;case Kr:i.depthFunc(i.GREATER);break;case Jr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Te}},setLocked:function(Te){I=Te},setClear:function(Te){pe!==Te&&(pe=Te,ie&&(Te=1-Te),i.clearDepth(Te))},reset:function(){I=!1,fe=null,Se=null,pe=null,ie=!1}}}function s(){let I=!1,ie=null,fe=null,Se=null,pe=null,Te=null,Ke=null,xe=null,it=null;return{setTest:function($e){I||($e?ue(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function($e){ie!==$e&&!I&&(i.stencilMask($e),ie=$e)},setFunc:function($e,Me,tt){(fe!==$e||Se!==Me||pe!==tt)&&(i.stencilFunc($e,Me,tt),fe=$e,Se=Me,pe=tt)},setOp:function($e,Me,tt){(Te!==$e||Ke!==Me||xe!==tt)&&(i.stencilOp($e,Me,tt),Te=$e,Ke=Me,xe=tt)},setLocked:function($e){I=$e},setClear:function($e){it!==$e&&(i.clearStencil($e),it=$e)},reset:function(){I=!1,ie=null,fe=null,Se=null,pe=null,Te=null,Ke=null,xe=null,it=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},_={},p={},x=new WeakMap,d=[],A=null,f=!1,g=null,T=null,N=null,C=null,P=null,R=null,m=null,w=new vt(0,0,0),G=0,S=!1,L=null,z=null,U=null,X=null,Z=null,re=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,de=0,u=i.getParameter(i.VERSION);u.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(u)[1]),q=de>=1):u.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(u)[1]),q=de>=2);let M=null,W={},O=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),k=new Pt().fromArray(O),V=new Pt().fromArray(_e);function ae(I,ie,fe,Se){let pe=new Uint8Array(4),Te=i.createTexture();i.bindTexture(I,Te),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<fe;Ke++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(ie+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return Te}let te={};te[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(i.DEPTH_TEST),a.setFunc(is),ze(!1),gt(nl),ue(i.CULL_FACE),ge(Li);function ue(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function we(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Je(I,ie){return I===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===ie&&p[i.READ_FRAMEBUFFER]===ie?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ie),p[i.DRAW_FRAMEBUFFER]=ie,p[i.READ_FRAMEBUFFER]=ie,!0):p[I]===ie?!1:(i.bindFramebuffer(I,ie),p[I]=ie,!0)}function me(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),p[I]||null}function ye(I,ie){let fe=d,Se=!1;if(I){fe=x.get(ie),fe===void 0&&(fe=[],x.set(ie,fe));let pe=I.textures;if(fe.length!==pe.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,Ke=pe.length;Te<Ke;Te++)fe[Te]=i.COLOR_ATTACHMENT0+Te;fe.length=pe.length,Se=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,Se=!0);Se&&i.drawBuffers(fe)}function Fe(I){return A!==I?(i.useProgram(I),A=I,!0):!1}let ke={[Di]:i.FUNC_ADD,[kc]:i.FUNC_SUBTRACT,[zc]:i.FUNC_REVERSE_SUBTRACT};ke[Gc]=i.MIN,ke[Vc]=i.MAX;let De={[Hc]:i.ZERO,[wa]:i.ONE,[Wc]:i.SRC_COLOR,[al]:i.SRC_ALPHA,[Jc]:i.SRC_ALPHA_SATURATE,[Zc]:i.DST_COLOR,[Xc]:i.DST_ALPHA,[$c]:i.ONE_MINUS_SRC_COLOR,[Ys]:i.ONE_MINUS_SRC_ALPHA,[Kc]:i.ONE_MINUS_DST_COLOR,[Yc]:i.ONE_MINUS_DST_ALPHA,[qc]:i.CONSTANT_COLOR,[jc]:i.ONE_MINUS_CONSTANT_COLOR,[Qc]:i.CONSTANT_ALPHA,[eh]:i.ONE_MINUS_CONSTANT_ALPHA};function ge(I,ie,fe,Se,pe,Te,Ke,xe,it,$e){if(I===Li){f===!0&&(we(i.BLEND),f=!1);return}if(f===!1&&(ue(i.BLEND),f=!0),I!==Ma){if(I!==g||$e!==S){if((T!==Di||P!==Di)&&(i.blendEquation(i.FUNC_ADD),T=Di,P=Di),$e)switch(I){case us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case il:i.blendFunc(i.ONE,i.ONE);break;case sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",I);break}else switch(I){case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case il:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sl:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rl:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",I);break}N=null,C=null,R=null,m=null,w.set(0,0,0),G=0,g=I,S=$e}return}pe=pe||ie,Te=Te||fe,Ke=Ke||Se,(ie!==T||pe!==P)&&(i.blendEquationSeparate(ke[ie],ke[pe]),T=ie,P=pe),(fe!==N||Se!==C||Te!==R||Ke!==m)&&(i.blendFuncSeparate(De[fe],De[Se],De[Te],De[Ke]),N=fe,C=Se,R=Te,m=Ke),(xe.equals(w)===!1||it!==G)&&(i.blendColor(xe.r,xe.g,xe.b,it),w.copy(xe),G=it),g=I,S=!1}function Be(I,ie){I.side===fn?we(i.CULL_FACE):ue(i.CULL_FACE);let fe=I.side===on;ie&&(fe=!fe),ze(fe),I.blending===us&&I.transparent===!1?ge(Li):ge(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let Se=I.stencilWrite;o.setTest(Se),Se&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ft(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(I){L!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),L=I)}function gt(I){I!==Fc?(ue(i.CULL_FACE),I!==z&&(I===nl?i.cullFace(i.BACK):I===Bc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),z=I}function qe(I){I!==U&&(q&&i.lineWidth(I),U=I)}function ft(I,ie,fe){I?(ue(i.POLYGON_OFFSET_FILL),(X!==ie||Z!==fe)&&(X=ie,Z=fe,a.getReversed()&&(ie=-ie,fe=-fe),i.polygonOffset(ie,fe))):we(i.POLYGON_OFFSET_FILL)}function Vt(I){I?ue(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function Ot(I){I===void 0&&(I=i.TEXTURE0+re-1),M!==I&&(i.activeTexture(I),M=I)}function B(I,ie,fe){fe===void 0&&(M===null?fe=i.TEXTURE0+re-1:fe=M);let Se=W[fe];Se===void 0&&(Se={type:void 0,texture:void 0},W[fe]=Se),(Se.type!==I||Se.texture!==ie)&&(M!==fe&&(i.activeTexture(fe),M=fe),i.bindTexture(I,ie||te[I]),Se.type=I,Se.texture=ie)}function Wt(){let I=W[M];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Et(){try{i.compressedTexImage2D(...arguments)}catch(I){Qe("WebGLState:",I)}}function Mt(){try{i.compressedTexImage3D(...arguments)}catch(I){Qe("WebGLState:",I)}}function Ce(){try{i.texSubImage2D(...arguments)}catch(I){Qe("WebGLState:",I)}}function Lt(){try{i.texSubImage3D(...arguments)}catch(I){Qe("WebGLState:",I)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Qe("WebGLState:",I)}}function et(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Qe("WebGLState:",I)}}function E(){try{i.texStorage2D(...arguments)}catch(I){Qe("WebGLState:",I)}}function v(){try{i.texStorage3D(...arguments)}catch(I){Qe("WebGLState:",I)}}function Y(){try{i.texImage2D(...arguments)}catch(I){Qe("WebGLState:",I)}}function be(){try{i.texImage3D(...arguments)}catch(I){Qe("WebGLState:",I)}}function he(I){return _[I]!==void 0?_[I]:i.getParameter(I)}function Ee(I,ie){_[I]!==ie&&(i.pixelStorei(I,ie),_[I]=ie)}function Ae(I){k.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),k.copy(I))}function se(I){V.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),V.copy(I))}function oe(I,ie){let fe=c.get(ie);fe===void 0&&(fe=new WeakMap,c.set(ie,fe));let Se=fe.get(I);Se===void 0&&(Se=i.getUniformBlockIndex(ie,I.name),i.uniformBlockBinding(ie,Se,Se),fe.set(I,Se))}function Re(I,ie,fe){let pe=c.get(ie).get(I);l[pe]!==fe&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,fe),l[pe]=fe)}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},_={},M=null,W={},p={},l={},x=new WeakMap,d=[],A=null,f=!1,g=null,T=null,N=null,C=null,P=null,R=null,m=null,w=new vt(0,0,0),G=0,S=!1,L=null,z=null,U=null,X=null,Z=null,k.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:we,bindFramebuffer:Je,getBoundFramebuffer:me,drawBuffers:ye,useProgram:Fe,setBlending:ge,setMaterial:Be,setFlipSided:ze,setCullFace:gt,setLineWidth:qe,setPolygonOffset:ft,setScissorTest:Vt,activeTexture:Ot,bindTexture:B,unbindTexture:Wt,compressedTexImage2D:Et,compressedTexImage3D:Mt,texImage2D:Y,texImage3D:be,pixelStorei:Ee,getParameter:he,updateUBOMapping:oe,uniformBlockBinding:Re,texStorage2D:E,texStorage3D:v,texSubImage2D:Ce,texSubImage3D:Lt,compressedTexSubImage2D:Ye,compressedTexSubImage3D:et,scissor:Ae,viewport:se,reset:Ve}}function $g(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,_=new Set,p,x=new WeakMap,d=new Set,A=new FinalizationRegistry(E=>d.delete(E)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return f?new OffscreenCanvas(E,v):Cs("canvas")}function T(E,v,Y){let be=1,he=et(E);if((he.width>Y||he.height>Y)&&(be=Y/Math.max(he.width,he.height)),be<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Ee=Math.floor(be*he.width),Ae=Math.floor(be*he.height);p===void 0&&(p=g(Ee,Ae));let se=v?g(Ee,Ae):p;return se.width=Ee,se.height=Ae,se.getContext("2d").drawImage(E,0,0,Ee,Ae),nt("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Ee+"x"+Ae+")."),se}else return"data"in E&&nt("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),E;return E}function N(E){return E.type===bn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function C(E){i.generateMipmap(E)}function P(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(E,v,Y,be,he,Ee=!1){if(E!==null){if(i[E]!==void 0)return i[E];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Ae;be&&(Ae=e.get("EXT_texture_norm16"),Ae||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=v;if(v===i.RED&&(Y===i.FLOAT&&(se=i.R32F),Y===i.HALF_FLOAT&&(se=i.R16F),Y===i.UNSIGNED_BYTE&&(se=i.R8),Y===i.UNSIGNED_SHORT&&Ae&&(se=Ae.R16_EXT),Y===i.SHORT&&Ae&&(se=Ae.R16_SNORM_EXT)),v===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.R8UI),Y===i.UNSIGNED_SHORT&&(se=i.R16UI),Y===i.UNSIGNED_INT&&(se=i.R32UI),Y===i.BYTE&&(se=i.R8I),Y===i.SHORT&&(se=i.R16I),Y===i.INT&&(se=i.R32I)),v===i.RG&&(Y===i.FLOAT&&(se=i.RG32F),Y===i.HALF_FLOAT&&(se=i.RG16F),Y===i.UNSIGNED_BYTE&&(se=i.RG8),Y===i.UNSIGNED_SHORT&&Ae&&(se=Ae.RG16_EXT),Y===i.SHORT&&Ae&&(se=Ae.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.RG8UI),Y===i.UNSIGNED_SHORT&&(se=i.RG16UI),Y===i.UNSIGNED_INT&&(se=i.RG32UI),Y===i.BYTE&&(se=i.RG8I),Y===i.SHORT&&(se=i.RG16I),Y===i.INT&&(se=i.RG32I)),v===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(se=i.RGB16UI),Y===i.UNSIGNED_INT&&(se=i.RGB32UI),Y===i.BYTE&&(se=i.RGB8I),Y===i.SHORT&&(se=i.RGB16I),Y===i.INT&&(se=i.RGB32I)),v===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),Y===i.UNSIGNED_INT&&(se=i.RGBA32UI),Y===i.BYTE&&(se=i.RGBA8I),Y===i.SHORT&&(se=i.RGBA16I),Y===i.INT&&(se=i.RGBA32I)),v===i.RGB&&(Y===i.UNSIGNED_SHORT&&Ae&&(se=Ae.RGB16_EXT),Y===i.SHORT&&Ae&&(se=Ae.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),v===i.RGBA){let oe=Ee?Es:pt.getTransfer(he);Y===i.FLOAT&&(se=i.RGBA32F),Y===i.HALF_FLOAT&&(se=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(se=oe===wt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Ae&&(se=Ae.RGBA16_EXT),Y===i.SHORT&&Ae&&(se=Ae.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function m(E,v){let Y;return E?v===null||v===Cn||v===Ni?Y=i.DEPTH24_STENCIL8:v===bn?Y=i.DEPTH32F_STENCIL8:v===ds&&(Y=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Cn||v===Ni?Y=i.DEPTH_COMPONENT24:v===bn?Y=i.DEPTH_COMPONENT32F:v===ds&&(Y=i.DEPTH_COMPONENT16),Y}function w(E,v){return N(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ft&&E.minFilter!==$t?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function G(E){let v=new WeakRef(E);n.get(E).__ref=v,d.add(v),A.register(E,v,v)}function S(E){let v=n.get(E).__ref;v!==void 0&&(d.delete(v),A.unregister(v))}function L(E){U(E.target)}function z(E){X(E.target)}function U(E){E.removeEventListener("dispose",L),S(E),re(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&_.delete(E)}function X(E){E.removeEventListener("dispose",z),S(E),de(E)}function Z(){for(let E of d){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?X(v):U(v))}d.clear(),_.clear()}function re(E){let v=n.get(E);if(v.__webglInit===void 0)return;let Y=E.source,be=x.get(Y);if(be){let he=be[v.__cacheKey];he.usedTimes--,he.usedTimes===0&&q(E),Object.keys(be).length===0&&x.delete(Y)}n.remove(E)}function q(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let Y=E.source,be=x.get(Y);delete be[v.__cacheKey],a.memory.textures--}function de(E){let v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let Y=E.depthTexture;if(Y&&Y.renderTarget===E&&U(Y),E.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(v.__webglFramebuffer[he]))for(let Ee=0;Ee<v.__webglFramebuffer[he].length;Ee++)i.deleteFramebuffer(v.__webglFramebuffer[he][Ee]);else i.deleteFramebuffer(v.__webglFramebuffer[he]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[he])}else{if(Array.isArray(v.__webglFramebuffer))for(let he=0;he<v.__webglFramebuffer.length;he++)i.deleteFramebuffer(v.__webglFramebuffer[he]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let he=0;he<v.__webglColorRenderbuffer.length;he++)v.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[he]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let be=E.textures;for(let he=0,Ee=be.length;he<Ee;he++){let Ae=n.get(be[he]);Ae.__webglTexture&&(i.deleteTexture(Ae.__webglTexture),a.memory.textures--),n.remove(be[he])}n.remove(E)}let u=0;function M(){u=0}function W(){return u}function O(E){u=E}function _e(){let E=u;return E>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),u+=1,E}function k(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function V(E,v){let Y=n.get(E);if(E.isVideoTexture&&Lt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&Y.__version!==E.version){let be=E.image;if(be===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(Y,E,v);return}}else E.isExternalTexture&&(Y.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+v)}function ae(E,v){let Y=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&Y.__version!==E.version){ge(Y,E,v);return}else E.isExternalTexture&&(Y.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+v)}function te(E,v){let Y=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&Y.__version!==E.version){ge(Y,E,v);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+v)}function ue(E,v){let Y=n.get(E);if(E.version>0&&Y.__version!==E.version){Be(Y,E,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+v)}let we={[qr]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[jr]:i.MIRRORED_REPEAT},Je={[Ft]:i.NEAREST,[Ta]:i.NEAREST_MIPMAP_NEAREST,[gl]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[ih]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},me={[oh]:i.NEVER,[El]:i.ALWAYS,[lh]:i.LESS,[Tl]:i.LEQUAL,[ch]:i.EQUAL,[Al]:i.GEQUAL,[hh]:i.GREATER,[uh]:i.NOTEQUAL};function ye(E,v){let Y=v.magFilter,be=v.minFilter;if(v.type===bn&&v.format!==zn&&v.format!==Wn&&e.has("OES_texture_float_linear")===!1&&((Y!==Ft||be!==Ft&&be!==Ta)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Ft,be=be!==Ft&&be!==$t&&v.mipmaps.length>0?Ta:Ft),i.texParameteri(E,i.TEXTURE_WRAP_S,we[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,we[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,we[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Je[Y]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Je[be]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,me[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ft||v.minFilter!==gl&&v.minFilter!==ni||v.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Fe(E,v){let Y=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",L),G(v));let be=v.source,he=x.get(be);he===void 0&&(he={},x.set(be,he));let Ee=k(v);if(Ee!==E.__cacheKey){he[Ee]===void 0&&(he[Ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),he[Ee].usedTimes++;let Ae=he[E.__cacheKey];Ae!==void 0&&(he[E.__cacheKey].usedTimes--,Ae.usedTimes===0&&q(v)),E.__cacheKey=Ee,E.__webglTexture=he[Ee].texture}return Y}function ke(E,v,Y){return Math.floor(Math.floor(E/Y)/v)}function De(E,v,Y,be){let Ee=E.updateRanges;if(Ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,Y,be,v.data);else{Ee.sort((Ve,I)=>Ve.start-I.start);let Ae=0;for(let Ve=1;Ve<Ee.length;Ve++){let I=Ee[Ae],ie=Ee[Ve],fe=I.start+I.count,Se=ke(ie.start,v.width,4),pe=ke(I.start,v.width,4);ie.start<=fe+1&&Se===pe&&ke(ie.start+ie.count-1,v.width,4)===Se?I.count=Math.max(I.count,ie.start+ie.count-I.start):(++Ae,Ee[Ae]=ie)}Ee.length=Ae+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Ve=0,I=Ee.length;Ve<I;Ve++){let ie=Ee[Ve],fe=Math.floor(ie.start/4),Se=Math.ceil(ie.count/4),pe=fe%v.width,Te=Math.floor(fe/v.width),Ke=Se,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(i.TEXTURE_2D,0,pe,Te,Ke,xe,Y,be,v.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function ge(E,v,Y){let be=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(be=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(be=i.TEXTURE_3D);let he=Fe(E,v),Ee=v.source;t.bindTexture(be,E.__webglTexture,i.TEXTURE0+Y);let Ae=n.get(Ee);if(Ee.version!==Ae.__version||he===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let xe=pt.getPrimaries(pt.workingColorSpace),it=v.colorSpace===Pn?null:pt.getPrimaries(v.colorSpace),$e=v.colorSpace===Pn||xe===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let oe=T(v.image,!1,s.maxTextureSize);oe=Ye(v,oe);let Re=r.convert(v.format,v.colorSpace),Ve=r.convert(v.type),I=R(v.internalFormat,Re,Ve,v.normalized,v.colorSpace,v.isVideoTexture);ye(be,v);let ie,fe=v.mipmaps,Se=v.isVideoTexture!==!0,pe=Ae.__version===void 0||he===!0,Te=Ee.dataReady,Ke=w(v,oe);if(v.isDepthTexture)I=m(v.format===Wn,v.type),pe&&(Se?t.texStorage2D(i.TEXTURE_2D,1,I,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,I,oe.width,oe.height,0,Re,Ve,null));else if(v.isDataTexture)if(fe.length>0){Se&&pe&&t.texStorage2D(i.TEXTURE_2D,Ke,I,fe[0].width,fe[0].height);for(let xe=0,it=fe.length;xe<it;xe++)ie=fe[xe],Se?Te&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ie.width,ie.height,Re,Ve,ie.data):t.texImage2D(i.TEXTURE_2D,xe,I,ie.width,ie.height,0,Re,Ve,ie.data);v.generateMipmaps=!1}else Se?(pe&&t.texStorage2D(i.TEXTURE_2D,Ke,I,oe.width,oe.height),Te&&De(v,oe,Re,Ve)):t.texImage2D(i.TEXTURE_2D,0,I,oe.width,oe.height,0,Re,Ve,oe.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Se&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,I,fe[0].width,fe[0].height,oe.depth);for(let xe=0,it=fe.length;xe<it;xe++)if(ie=fe[xe],v.format!==mn)if(Re!==null)if(Se){if(Te)if(v.layerUpdates.size>0){let $e=Nl(ie.width,ie.height,v.format,v.type);for(let Me of v.layerUpdates){let tt=ie.data.subarray(Me*$e/ie.data.BYTES_PER_ELEMENT,(Me+1)*$e/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Me,ie.width,ie.height,1,Re,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ie.width,ie.height,oe.depth,Re,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,I,ie.width,ie.height,oe.depth,0,ie.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ie.width,ie.height,oe.depth,Re,Ve,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,I,ie.width,ie.height,oe.depth,0,Re,Ve,ie.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Se&&pe&&t.texStorage2D(i.TEXTURE_2D,Ke,I,fe[0].width,fe[0].height);for(let xe=0,it=fe.length;xe<it;xe++)ie=fe[xe],v.format!==mn?Re!==null?Se?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,ie.width,ie.height,Re,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,I,ie.width,ie.height,0,ie.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Te&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ie.width,ie.height,Re,Ve,ie.data):t.texImage2D(i.TEXTURE_2D,xe,I,ie.width,ie.height,0,Re,Ve,ie.data)}else if(v.isDataArrayTexture)if(Se){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,I,oe.width,oe.height,oe.depth),Te)if(v.layerUpdates.size>0){let xe=Nl(oe.width,oe.height,v.format,v.type);for(let it of v.layerUpdates){let $e=oe.data.subarray(it*xe/oe.data.BYTES_PER_ELEMENT,(it+1)*xe/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,oe.width,oe.height,1,Re,Ve,$e)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Re,Ve,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,oe.width,oe.height,oe.depth,0,Re,Ve,oe.data);else if(v.isData3DTexture)Se?(pe&&t.texStorage3D(i.TEXTURE_3D,Ke,I,oe.width,oe.height,oe.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Re,Ve,oe.data)):t.texImage3D(i.TEXTURE_3D,0,I,oe.width,oe.height,oe.depth,0,Re,Ve,oe.data);else if(v.isFramebufferTexture){if(pe)if(Se)t.texStorage2D(i.TEXTURE_2D,Ke,I,oe.width,oe.height);else{let xe=oe.width,it=oe.height;for(let $e=0;$e<Ke;$e++)t.texImage2D(i.TEXTURE_2D,$e,I,xe,it,0,Re,Ve,null),xe>>=1,it>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xe=i.canvas;if(xe.getAttribute("content")!=="drawable"&&xe.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==xe){xe.appendChild(oe),_.add(v),xe.onpaint=tt=>{let Dt=tt.changedElements;for(let Yt of _)Dt.includes(Yt.image)&&(Yt.needsUpdate=!0)},xe.requestPaint();return}let it;try{it=xe.getElementImageDefaultSize(oe)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;xe.requestPaint();return}let $e=Math.ceil(it.width),Me=Math.ceil(it.height);if($e===0||Me===0)return;(pe||E.__width!==$e||E.__height!==Me)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$e,Me,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=$e,E.__height=Me),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,oe,{width:$e,height:Me}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(Se&&pe){let xe=et(fe[0]);t.texStorage2D(i.TEXTURE_2D,Ke,I,xe.width,xe.height)}for(let xe=0,it=fe.length;xe<it;xe++)ie=fe[xe],Se?Te&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Re,Ve,ie):t.texImage2D(i.TEXTURE_2D,xe,I,Re,Ve,ie);v.generateMipmaps=!1}else if(Se){if(pe){let xe=et(oe);t.texStorage2D(i.TEXTURE_2D,Ke,I,xe.width,xe.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Ve,oe)}else t.texImage2D(i.TEXTURE_2D,0,I,Re,Ve,oe);N(v)&&v.mipmapsAutoUpdate===!0&&C(be),Ae.__version=Ee.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Be(E,v,Y){if(v.image.length!==6)return;let be=Fe(E,v),he=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+Y);let Ee=n.get(he);if(he.version!==Ee.__version||be===!0){t.activeTexture(i.TEXTURE0+Y);let Ae=pt.getPrimaries(pt.workingColorSpace),se=v.colorSpace===Pn?null:pt.getPrimaries(v.colorSpace),oe=v.colorSpace===Pn||Ae===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Re=v.isCompressedTexture||v.image[0].isCompressedTexture,Ve=v.image[0]&&v.image[0].isDataTexture,I=[];for(let Me=0;Me<6;Me++)!Re&&!Ve?I[Me]=T(v.image[Me],!0,s.maxCubemapSize):I[Me]=Ve?v.image[Me].image:v.image[Me],I[Me]=Ye(v,I[Me]);let ie=I[0],fe=r.convert(v.format,v.colorSpace),Se=r.convert(v.type),pe=R(v.internalFormat,fe,Se,v.normalized,v.colorSpace),Te=v.isVideoTexture!==!0,Ke=Ee.__version===void 0||be===!0,xe=he.dataReady,it=w(v,ie);ye(i.TEXTURE_CUBE_MAP,v);let $e;if(v.isDepthTexture){if(pe=m(v.format===Wn,v.type),Ke)if(Te)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,ie.width,ie.height);else for(let Me=0;Me<6;Me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,pe,ie.width,ie.height,0,fe,Se,null)}else if(Re){Te&&Ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,it,pe,ie.width,ie.height);for(let Me=0;Me<6;Me++){$e=I[Me].mipmaps;for(let tt=0;tt<$e.length;tt++){let Dt=$e[tt];v.format!==mn?fe!==null?Te?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt,0,0,Dt.width,Dt.height,fe,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt,pe,Dt.width,Dt.height,0,Dt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt,0,0,Dt.width,Dt.height,fe,Se,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt,pe,Dt.width,Dt.height,0,fe,Se,Dt.data)}}}else{if($e=v.mipmaps,Te&&Ke){$e.length>0&&it++;let Me=et(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,it,pe,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Ve){Te?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,I[Me].width,I[Me].height,fe,Se,I[Me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,pe,I[Me].width,I[Me].height,0,fe,Se,I[Me].data);for(let tt=0;tt<$e.length;tt++){let Yt=$e[tt].image[Me].image;Te?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt+1,0,0,Yt.width,Yt.height,fe,Se,Yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt+1,pe,Yt.width,Yt.height,0,fe,Se,Yt.data)}}else{Te?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,fe,Se,I[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,pe,fe,Se,I[Me]);for(let tt=0;tt<$e.length;tt++){let Dt=$e[tt];Te?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt+1,0,0,fe,Se,Dt.image[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt+1,pe,fe,Se,Dt.image[Me])}}}N(v)&&v.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),Ee.__version=he.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function ze(E,v,Y,be,he,Ee){let Ae=r.convert(Y.format,Y.colorSpace),se=r.convert(Y.type),oe=R(Y.internalFormat,Ae,se,Y.normalized,Y.colorSpace),Re=n.get(v),Ve=n.get(Y);if(Ve.__renderTarget=v,!Re.__hasExternalTextures){let I=Math.max(1,v.width>>Ee),ie=Math.max(1,v.height>>Ee);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,Ee,oe,I,ie,v.depth,0,Ae,se,null):t.texImage2D(he,Ee,oe,I,ie,0,Ae,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),Ce(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,he,Ve.__webglTexture,0,Mt(v)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,be,he,Ve.__webglTexture,Ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(E,v,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let be=v.depthTexture,he=be&&be.isDepthTexture?be.type:null,Ee=m(v.stencilBuffer,he),Ae=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ce(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt(v),Ee,v.width,v.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt(v),Ee,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,E)}else{let be=v.textures;for(let he=0;he<be.length;he++){let Ee=be[he],Ae=r.convert(Ee.format,Ee.colorSpace),se=r.convert(Ee.type),oe=R(Ee.internalFormat,Ae,se,Ee.normalized,Ee.colorSpace);Ce(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt(v),oe,v.width,v.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt(v),oe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,oe,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(E,v,Y){let be=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(v.depthTexture);he.__renderTarget=v;let Ee=be?v.depthTexture.image[0]:v.depthTexture.image;(!he.__webglTexture||Ee.width!==v.width||Ee.height!==v.height)&&(Ee.width=v.width,Ee.height=v.height,v.depthTexture.needsUpdate=!0),be?ue(v.depthTexture,0):V(v.depthTexture,0);let Ae=he.__webglTexture,se=Mt(v),oe=be?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Re=v.depthTexture.format===Wn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===zn)Ce(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,oe,Ae,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Re,oe,Ae,0);else if(v.depthTexture.format===Wn)Ce(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,oe,Ae,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Re,oe,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(E){let v=n.get(E),Y=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let be=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),be){let he=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,be.removeEventListener("dispose",he)};be.addEventListener("dispose",he),v.__depthDisposeCallback=he}v.__boundDepthTexture=be}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(Y)for(let be=0;be<6;be++)qe(v.__webglFramebuffer[be],E,be);else E.texture.mipmaps.length>0?qe(v.__webglFramebuffer[0],E,0):qe(v.__webglFramebuffer,E,0);else if(Y){v.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[be]),v.__webglDepthbuffer[be]===void 0)v.__webglDepthbuffer[be]=i.createRenderbuffer(),gt(v.__webglDepthbuffer[be],E,!1);else{let he=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=v.__webglDepthbuffer[be];i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Ee)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),gt(v.__webglDepthbuffer,E,!1);else{let he=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(E,v,Y){let be=n.get(E);v!==void 0&&ze(be.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&ft(E)}function Ot(E){let v=E.texture,Y=n.get(E),be=n.get(v);E.addEventListener("dispose",z),G(E);let he=E.textures,Ee=E.isWebGLCubeRenderTarget===!0,Ae=he.length>1;if(Ae||(be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture()),be.__version=v.version,a.memory.textures++),Ee){Y.__webglFramebuffer=[];for(let se=0;se<6;se++)if(v.mipmaps.length>0){Y.__webglFramebuffer[se]=[];for(let oe=0;oe<v.mipmaps.length;oe++)Y.__webglFramebuffer[se][oe]=i.createFramebuffer()}else Y.__webglFramebuffer[se]=i.createFramebuffer()}else{if(v.mipmaps.length>0){Y.__webglFramebuffer=[];for(let se=0;se<v.mipmaps.length;se++)Y.__webglFramebuffer[se]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let se=0,oe=he.length;se<oe;se++){let Re=n.get(he[se]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&Ce(E)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let se=0;se<he.length;se++){let oe=he[se];Y.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[se]);let Re=r.convert(oe.format,oe.colorSpace),Ve=r.convert(oe.type),I=R(oe.internalFormat,Re,Ve,oe.normalized,oe.colorSpace,E.isXRRenderTarget===!0),ie=Mt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,I,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,Y.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(Y.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(i.TEXTURE_CUBE_MAP,be.__webglTexture),ye(i.TEXTURE_CUBE_MAP,v);for(let se=0;se<6;se++)if(v.mipmaps.length>0)for(let oe=0;oe<v.mipmaps.length;oe++)ze(Y.__webglFramebuffer[se][oe],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,oe);else ze(Y.__webglFramebuffer[se],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);N(v)?C(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let se=0,oe=he.length;se<oe;se++){let Re=he[se],Ve=n.get(Re),I=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(I=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Ve.__webglTexture),ye(I,Re),ze(Y.__webglFramebuffer,E,Re,i.COLOR_ATTACHMENT0+se,I,0),N(Re)&&C(I)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(se=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,be.__webglTexture),ye(se,v),v.mipmaps.length>0)for(let oe=0;oe<v.mipmaps.length;oe++)ze(Y.__webglFramebuffer[oe],E,v,i.COLOR_ATTACHMENT0,se,oe);else ze(Y.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,se,0);N(v)?C(se):v.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&ft(E)}function B(E){let v=E.textures;for(let Y=0,be=v.length;Y<be;Y++){let he=v[Y];if(N(he)&&he.mipmapsAutoUpdate===!0){let Ee=P(E),Ae=n.get(he).__webglTexture;t.bindTexture(Ee,Ae),C(Ee),t.unbindTexture()}}}let Wt=[];function Et(E){if(E.samples>0){if(Ce(E)===!1){let v=E.textures,Y=E.width,be=E.height,he=i.COLOR_BUFFER_BIT,Ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(E),se=v.length>1;if(se)for(let Re=0;Re<v.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Re=0;Re<v.length;Re++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Re]);let Ve=n.get(v[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ve,0)}i.blitFramebuffer(0,0,Y,be,0,0,Y,be,he,i.NEAREST),l===!0&&(Wt.length=0,Wt.push(i.COLOR_ATTACHMENT0+Re),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Wt.push(Ee),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Re=0;Re<v.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Re]);let Ve=n.get(v[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,Ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Mt(E){return Math.min(s.maxSamples,E.samples)}function Ce(E){let v=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Lt(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Ye(E,v){let Y=E.colorSpace,be=E.format,he=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||Y!==Ci&&Y!==Pn&&(pt.getTransfer(Y)===wt?(be!==mn||he!==pn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",Y)),v}function et(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=_e,this.resetTextureUnits=M,this.getTextureUnits=W,this.setTextureUnits=O,this.setTexture2D=V,this.setTexture2DArray=ae,this.setTexture3D=te,this.setTextureCube=ue,this.rebindTextures=Vt,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=Ce,this.dispose=Z}function Xg(i,e){function t(n,s=Pn){let r,a=pt.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===Ea)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ra)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_l)return i.BYTE;if(n===xl)return i.SHORT;if(n===ds)return i.UNSIGNED_SHORT;if(n===Aa)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===bl)return i.ALPHA;if(n===Sl)return i.RGB;if(n===mn)return i.RGBA;if(n===zn)return i.DEPTH_COMPONENT;if(n===Wn)return i.DEPTH_STENCIL;if(n===Ml)return i.RED;if(n===Ca)return i.RED_INTEGER;if(n===xi)return i.RG;if(n===Ia)return i.RG_INTEGER;if(n===Pa)return i.RGBA_INTEGER;if(n===Js||n===qs||n===js||n===Qs)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===La||n===Da||n===Na||n===Ua)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===La)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fa||n===Ba||n===Oa||n===ka||n===za||n===er||n===Ga)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fa||n===Ba)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oa)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ka)return r.COMPRESSED_R11_EAC;if(n===za)return r.COMPRESSED_SIGNED_R11_EAC;if(n===er)return r.COMPRESSED_RG11_EAC;if(n===Ga)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Va||n===Ha||n===Wa||n===$a||n===Xa||n===Ya||n===Za||n===Ka||n===Ja||n===qa||n===ja||n===Qa||n===eo||n===to)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Va)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ha)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wa)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$a)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ya)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Za)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ka)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ja)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qa)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ja)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qa)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===eo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===to)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===no||n===io||n===so)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===no)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===so)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ro||n===ao||n===tr||n===oo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ni?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Yg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zg=`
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

}`,Kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Gs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yn({vertexShader:Yg,fragmentShader:Zg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vn(new Vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jl=class extends Gn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,_=null,p=null,x=null,d=null,A=typeof XRWebGLBinding<"u",f=new Kl,g={},T=t.getContextAttributes(),N=null,C=null,P=[],R=[],m=new dt,w=null,G=null,S=new rn;S.viewport=new Pt;let L=new rn;L.viewport=new Pt;let z=[S,L],U=new ba,X=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let V=P[k];return V===void 0&&(V=new as,P[k]=V),V.getTargetRaySpace()},this.getControllerGrip=function(k){let V=P[k];return V===void 0&&(V=new as,P[k]=V),V.getGripSpace()},this.getHand=function(k){let V=P[k];return V===void 0&&(V=new as,P[k]=V),V.getHandSpace()};function re(k){let V=R.indexOf(k.inputSource);if(V===-1)return;let ae=P[V];ae!==void 0&&(ae.update(k.inputSource,k.frame,c||a),ae.dispatchEvent({type:k.type,data:k.inputSource}))}function q(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",de);for(let k=0;k<P.length;k++){let V=R[k];V!==null&&(R[k]=null,P[k].disconnect(V))}X=null,Z=null,f.reset();for(let k in g)delete g[k];if(e.setRenderTarget(N),x=null,p=null,_=null,s=null,C=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(m.width,m.height,!1),G!==null){let k=G.camera;k.fov=G.fov,k.zoom=G.zoom,k.updateProjectionMatrix(),G=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return _===null&&A&&(_=new XRWebGLBinding(s,t)),_},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(N=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",q),s.addEventListener("inputsourceschange",de),T.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(m),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,te=null,ue=null;T.depth&&(ue=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=T.stencil?Wn:zn,te=T.stencil?Ni:Cn);let we={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};_=this.getBinding(),p=_.createProjectionLayer(we),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),C=new un(p.textureWidth,p.textureHeight,{format:mn,type:pn,depthTexture:new ei(p.textureWidth,p.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ae={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),C=new un(x.framebufferWidth,x.framebufferHeight,{format:mn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_e.setContext(s),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function de(k){for(let V=0;V<k.removed.length;V++){let ae=k.removed[V],te=R.indexOf(ae);te>=0&&(R[te]=null,P[te].disconnect(ae))}for(let V=0;V<k.added.length;V++){let ae=k.added[V],te=R.indexOf(ae);if(te===-1){for(let we=0;we<P.length;we++)if(we>=R.length){R.push(ae),te=we;break}else if(R[we]===null){R[we]=ae,te=we;break}if(te===-1)break}let ue=P[te];ue&&ue.connect(ae)}}function u(k,V){V===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(V.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let V=k.near,ae=k.far;f.texture!==null&&(f.depthNear>0&&(V=f.depthNear),f.depthFar>0&&(ae=f.depthFar)),U.near=L.near=S.near=V,U.far=L.far=S.far=ae,(X!==U.near||Z!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),X=U.near,Z=U.far),U.layers.mask=k.layers.mask|6,S.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let te=k.parent,ue=U.cameras;u(U,te);for(let we=0;we<ue.length;we++)u(ue[we],te);U.projectionMatrix.copy(S.projectionMatrix),U.projectionMatrixInverse.copy(S.projectionMatrixInverse),G===null&&k.isPerspectiveCamera&&(G={camera:k,fov:k.fov,zoom:k.zoom}),M(k,U,te)};function M(k,V,ae){ae===null?k.matrix.copy(V.matrixWorld):(k.matrix.copy(ae.matrixWorld),k.matrix.invert(),k.matrix.multiply(V.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(V.projectionMatrix),k.projectionMatrixInverse.copy(V.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=ea*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(p===null&&x===null))return l},this.setFoveation=function(k){l=k,p!==null&&(p.fixedFoveation=k),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=k)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(U)},this.getCameraTexture=function(k){return g[k]};let W=null;function O(k,V){if(h=V.getViewerPose(c||a),d=V,h!==null){let ae=h.views;x!==null&&(e.setRenderTargetFramebuffer(C,x.framebuffer),e.setRenderTarget(C));let te=!1;ae.length!==U.cameras.length&&(U.cameras.length=0,te=!0);for(let me=0;me<ae.length;me++){let ye=ae[me],Fe=null;if(x!==null)Fe=x.getViewport(ye);else{let De=_.getViewSubImage(p,ye);Fe=De.viewport,me===0&&(e.setRenderTargetTextures(C,De.colorTexture,De.depthStencilTexture),e.setRenderTarget(C))}let ke=z[me];ke===void 0&&(ke=new rn,ke.layers.enable(me),ke.viewport=new Pt,z[me]=ke),ke.matrix.fromArray(ye.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(ye.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),me===0&&(U.matrix.copy(ke.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),te===!0&&U.cameras.push(ke)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){_=n.getBinding();let me=_.getDepthInformation(ae[0]);me&&me.isValid&&me.texture&&f.init(me,s.renderState)}if(ue&&ue.includes("camera-access")&&A){e.state.unbindTexture(),_=n.getBinding();for(let me=0;me<ae.length;me++){let ye=ae[me].camera;if(ye){let Fe=g[ye];Fe||(Fe=new Gs,g[ye]=Fe);let ke=_.getCameraImage(ye);Fe.sourceTexture=ke}}}}for(let ae=0;ae<P.length;ae++){let te=R[ae],ue=P[ae];te!==null&&ue!==void 0&&ue.update(te,V,c||a)}W&&W(k,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),d=null}let _e=new Vh;_e.setAnimationLoop(O),this.setAnimationLoop=function(k){W=k},this.dispose=function(){}}},Kg=new Ut,jh=new st;jh.set(-1,0,0,0,1,0,0,0,1);function Jg(i,e){function t(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,Pl(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,T,N,C){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),_(f,g)):g.isMeshPhongMaterial?(r(f,g),h(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),p(f,g),g.isMeshPhysicalMaterial&&x(f,g,C)):g.isMeshMatcapMaterial?(r(f,g),d(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),A(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,T,N):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,t(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===on&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,t(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===on&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,t(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,t(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let T=e.get(g),N=T.envMap,C=T.envMapRotation;N&&(f.envMap.value=N,f.envMapRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(C)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(jh),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,T,N){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*T,f.scale.value=N*.5,g.map&&(f.map.value=g.map,t(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function h(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function _(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function p(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function x(f,g,T){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===on&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=T.texture,f.transmissionSamplerSize.value.set(T.width,T.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,f.specularIntensityMapTransform))}function d(f,g){g.matcap&&(f.matcap.value=g.matcap)}function A(f,g){let T=e.get(g).light;f.referencePosition.value.setFromMatrixPosition(T.matrixWorld),f.nearDistance.value=T.shadow.camera.near,f.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qg(i,e,t,n){let s={},r={};function a(T,N){let C=N.program;n.uniformBlockBinding(T,C,s[T.id])}function o(T,N){let C=s[T.id];C===void 0&&(d(T),C=l(T),s[T.id]=C,T.addEventListener("dispose",f));let P=N.program;n.updateUBOMapping(T,P);let R=e.render.frame;r[T.id]!==R&&(c(T),r[T.id]=R)}function l(T){let N=i.createBuffer(),C=T.__size,P=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,N),i.bufferData(i.UNIFORM_BUFFER,C,P),i.bindBuffer(i.UNIFORM_BUFFER,null),N}function c(T){let N=s[T.id],C=T.uniforms,P=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,N);for(let R=0,m=C.length;R<m;R++){let w=C[R];if(Array.isArray(w))for(let G=0,S=w.length;G<S;G++)h(w[G],R,G,P);else h(w,R,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(T,N,C,P){if(p(T,N,C,P)===!0){let R=T.__offset,m=T.value;if(Array.isArray(m)){let w=0;for(let G=0;G<m.length;G++){let S=m[G],L=A(S,!0);_(S,T.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else _(m,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,T.__data)}}function _(T,N,C){typeof T=="number"||typeof T=="boolean"?N[C]=T:T.isMatrix3?(N[C]=T.elements[0],N[C+1]=T.elements[1],N[C+2]=T.elements[2],N[C+3]=0,N[C+4]=T.elements[3],N[C+5]=T.elements[4],N[C+6]=T.elements[5],N[C+7]=0,N[C+8]=T.elements[6],N[C+9]=T.elements[7],N[C+10]=T.elements[8],N[C+11]=0):ArrayBuffer.isView(T)?N.set(T.subarray(0,N.length-C),C):T.toArray(N,C)}function p(T,N,C,P){let R=T.value,m=N+"_"+C;if(Array.isArray(R)){P[m]===void 0&&(P[m]=[]);let w=P[m],G=!1;for(let S=0;S<R.length;S++)x(R[S],w,S)===!0&&(G=!0);return G}return x(R,P,m)}function x(T,N,C){if(N[C]===void 0)return typeof T=="number"||typeof T=="boolean"?N[C]=T:ArrayBuffer.isView(T)?N[C]=T.slice():N[C]=T.clone(),!0;{let P=N[C];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return N[C]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(P.equals(T)===!1)return P.copy(T),!0}}return!1}function d(T){let N=T.uniforms,C=0,P=16;for(let m=0,w=N.length;m<w;m++){let G=Array.isArray(N[m])?N[m]:[N[m]];for(let S=0,L=G.length;S<L;S++){let z=G[S],U=Array.isArray(z.value)?z.value:[z.value],X=Array.isArray(N[m])||Array.isArray(z.value),Z=C;for(let q=0,de=U.length;q<de;q++){let u=U[q],M=A(u,X),W=C%P,O=W%M.boundary,_e=W+O;C+=O,_e!==0&&P-_e<M.storage&&(C+=P-_e),q===0&&(Z=C),C+=M.storage}let re=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new re((C-Z)/Float32Array.BYTES_PER_ELEMENT),z.__offset=Z}}let R=C%P;return R>0&&(C+=P-R),T.__size=C,T.__cache={},this}function A(T,N){let C={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(C.boundary=4,C.storage=4):T.isVector2?(C.boundary=8,C.storage=8):T.isVector3||T.isColor?(C.boundary=16,C.storage=12):T.isVector4?(C.boundary=16,C.storage=16):T.isMatrix3?(C.boundary=16,C.storage=48):T.isMatrix4?(C.boundary=16,C.storage=64):T.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(C.boundary=16,C.storage=T.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",T),N===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function f(T){let N=T.target;N.removeEventListener("dispose",f),i.deleteBuffer(s[N.id]),delete s[N.id],delete r[N.id]}function g(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:g}}var jg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function Qg(){return $n===null&&($n=new os(jg,16,16,xi,In),$n.name="DFG_LUT",$n.minFilter=$t,$n.magFilter=$t,$n.wrapS=On,$n.wrapT=On,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var mo=class{constructor(e={}){let{canvas:t=fh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:p=!1,outputBufferType:x=pn}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let A=x,f=new Set([Pa,Ia,Ca]),g=new Set([pn,Cn,ds,Ni,Ea,Ra]),T=new Uint32Array(4),N=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,R=null,m=[],w=[],G=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,L=!1,z=null,U=null,X=null,Z=null;this._outputColorSpace=hn;let re=0,q=0,de=null,u=-1,M=null,W=new Pt,O=new Pt,_e=null,k=new vt(0),V=0,ae=t.width,te=t.height,ue=1,we=null,Je=null,me=new Pt(0,0,ae,te),ye=new Pt(0,0,ae,te),Fe=!1,ke=new Pi,De=new ra,ge=!1,Be=!1,ze=new Ut,gt=new Q,qe=new Pt,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function Ot(){return de===null?ue:1}let B=n;function Wt(y,F){return t.getContext(y,F)}let Et,Mt,Ce,Lt,Ye,et,E,v,Y,be,he,Ee,Ae,se,oe,Re,Ve,I,ie,fe,Se,pe,Te;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Me,!1),B===null){let F="webgl2";if(B=Wt(F,y),B===null)throw Wt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(y){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Qe("WebGLRenderer: "+y.message),y}function Ke(){Et=new hm(B),Et.init(),Se=new Xg(B,Et),Mt=new Qp(B,Et,e,Se),Ce=new Wg(B,Et),Mt.reversedDepthBuffer&&p&&Ce.buffers.depth.setReversed(!0),U=B.createFramebuffer(),X=B.createFramebuffer(),Z=B.createFramebuffer(),Lt=new fm(B),Ye=new Ig,et=new $g(B,Et,Ce,Ye,Mt,Se,Lt),E=new cm(S),v=new ud(B),pe=new qp(B,v),Y=new um(B,v,Lt,pe),be=new mm(B,Y,v,pe,Lt),I=new pm(B,Mt,et),oe=new em(Ye),he=new Cg(S,E,Et,Mt,pe,oe),Ee=new Jg(S,Ye),Ae=new Lg,se=new Og(Et),Ve=new Jp(S,E,Ce,be,d,l),Re=new Hg(S,be,Mt),Te=new qg(B,Lt,Mt,Ce),ie=new jp(B,Et,Lt),fe=new dm(B,Et,Lt),Lt.programs=he.programs,S.capabilities=Mt,S.extensions=Et,S.properties=Ye,S.renderLists=Ae,S.shadowMap=Re,S.state=Ce,S.info=Lt}A!==pn&&(G=new _m(A,t.width,t.height,o,s,r));let xe=new Jl(S,B);this.xr=xe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let y=Et.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Et.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(y){y===void 0||y===ue||(ue=y,this.setSize(ae,te,!1))},this.getSize=function(y){return y.set(ae,te)},this.setSize=function(y,F,j=!0){if(xe.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=y,te=F,t.width=Math.floor(y*ue),t.height=Math.floor(F*ue),j===!0&&(t.style.width=y+"px",t.style.height=F+"px"),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(ae*ue,te*ue).floor()},this.setDrawingBufferSize=function(y,F,j){ae=y,te=F,ue=j,t.width=Math.floor(y*j),t.height=Math.floor(F*j),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,y,F)},this.setEffects=function(y){if(A===pn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let F=0;F<y.length;F++)if(y[F].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(W)},this.getViewport=function(y){return y.copy(me)},this.setViewport=function(y,F,j,$){y.isVector4?me.set(y.x,y.y,y.z,y.w):me.set(y,F,j,$),Ce.viewport(W.copy(me).multiplyScalar(Ot()).round())},this.getScissor=function(y){return y.copy(ye)},this.setScissor=function(y,F,j,$){y.isVector4?ye.set(y.x,y.y,y.z,y.w):ye.set(y,F,j,$),Ce.scissor(O.copy(ye).multiplyScalar(Ot()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(y){Ce.setScissorTest(Fe=y)},this.setOpaqueSort=function(y){we=y},this.setTransparentSort=function(y){Je=y},this.getClearColor=function(y){return y.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,j=!0){let $=0;if(y){let J=!1;if(de!==null){let Ie=de.texture.format;J=f.has(Ie)}if(J){let Ie=de.texture.type,Ge=g.has(Ie),Le=Ve.getClearColor(),Ne=Ve.getClearAlpha(),Xe=Le.r,Ze=Le.g,ut=Le.b;Ge?(T[0]=Xe,T[1]=Ze,T[2]=ut,T[3]=Ne,B.clearBufferuiv(B.COLOR,0,T)):(N[0]=Xe,N[1]=Ze,N[2]=ut,N[3]=Ne,B.clearBufferiv(B.COLOR,0,N))}else $|=B.COLOR_BUFFER_BIT}F&&($|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),z=y},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),G!==null&&G.dispose(),Ve.dispose(),Ae.dispose(),se.dispose(),et.dispose(),Ye.dispose(),E.dispose(),be.dispose(),Y.dispose(),pe.dispose(),Te.dispose(),he.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",ur),xe.removeEventListener("sessionend",xs),Dn.stop()};function it(y){y.preventDefault(),Cl("WebGLRenderer: Context Lost."),L=!0}function $e(){Cl("WebGLRenderer: Context Restored."),L=!1;let y=Lt.autoReset,F=Re.enabled,j=Re.autoUpdate,$=Re.needsUpdate,J=Re.type;Ke(),Lt.autoReset=y,Re.enabled=F,Re.autoUpdate=j,Re.needsUpdate=$,Re.type=J}function Me(y){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function tt(y){let F=y.target;F.removeEventListener("dispose",tt),Dt(F)}function Dt(y){Yt(y),Ye.remove(y)}function Yt(y){let F=Ye.get(y).programs;F!==void 0&&(F.forEach(function(j){he.releaseProgram(j)}),(y.isShaderMaterial||y.isNodeMaterial)&&he.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,j,$,J,Ie){F===null&&(F=ft);let Ge=J.isMesh&&J.matrixWorld.determinantAffine()<0,Le=To(y,F,j,$,J);Ce.setMaterial($,Ge);let Ne=j.index,Xe=1;if($.wireframe===!0){if(Ne=Y.getWireframeAttribute(j),Ne===void 0)return;Xe=2}let Ze=j.drawRange,ut=j.attributes.position,We=Ze.start*Xe,lt=(Ze.start+Ze.count)*Xe;Ie!==null&&(We=Math.max(We,Ie.start*Xe),lt=Math.min(lt,(Ie.start+Ie.count)*Xe)),Ne!==null?(We=Math.max(We,0),lt=Math.min(lt,Ne.count)):ut!=null&&(We=Math.max(We,0),lt=Math.min(lt,ut.count));let Rt=lt-We;if(Rt<0||Rt===1/0)return;pe.setup(J,$,Le,j,Ne);let Tt,bt=ie;if(Ne!==null&&(Tt=v.get(Ne),bt=fe,bt.setIndex(Tt)),J.isMesh)$.wireframe===!0?(Ce.setLineWidth($.wireframeLinewidth*Ot()),bt.setMode(B.LINES)):bt.setMode(B.TRIANGLES);else if(J.isLine){let kt=$.linewidth;kt===void 0&&(kt=1),Ce.setLineWidth(kt*Ot()),J.isLineSegments?bt.setMode(B.LINES):J.isLineLoop?bt.setMode(B.LINE_LOOP):bt.setMode(B.LINE_STRIP)}else J.isPoints?bt.setMode(B.POINTS):J.isSprite&&bt.setMode(B.TRIANGLES);if(J.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))bt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let kt=J._multiDrawStarts,He=J._multiDrawCounts,Ht=J._multiDrawCount,_t=Ne?v.get(Ne).bytesPerElement:1,gn=Ye.get($).currentProgram.getUniforms();for(let b=0;b<Ht;b++)gn.setValue(B,"_gl_DrawID",b),bt.render(kt[b]/_t,He[b])}else if(J.isInstancedMesh)bt.renderInstances(We,Rt,J.count);else if(j.isInstancedBufferGeometry){let kt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,He=Math.min(j.instanceCount,kt);bt.renderInstances(We,Rt,He)}else bt.render(We,Rt)};function ki(y,F,j,$){z!==null&&y.isNodeMaterial&&z.setObject($,y),ge===!0&&oe.setState(y,j,!1),y.transparent===!0&&y.side===fn&&y.forceSinglePass===!1?(y.side=on,y.needsUpdate=!0,si(y,F,$),y.side=gi,y.needsUpdate=!0,si(y,F,$),y.side=fn):si(y,F,$)}this.compile=function(y,F,j=null){j===null&&(j=y),z!==null&&z.renderStart(y,F,j),R=se.get(j),R.init(F),w.push(R),j.traverseVisible(function(J){J.isLight&&J.layers.test(F.layers)&&(R.pushLight(J),J.castShadow&&R.pushShadow(J))}),y!==j&&y.traverseVisible(function(J){J.isLight&&J.layers.test(F.layers)&&(R.pushLight(J),J.castShadow&&R.pushShadow(J))}),R.setupLights(),z!==null&&z.updateLights(R.state.lightsArray),Be=this.localClippingEnabled,ge=oe.init(this.clippingPlanes,Be),ge===!0&&oe.setGlobalState(this.clippingPlanes,F),z!==null&&Re.render(R.state.shadowsArray,j,F);let $=new Set;return y.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ie=J.material;if(Ie)if(Array.isArray(Ie))for(let Ge=0;Ge<Ie.length;Ge++){let Le=Ie[Ge];ki(Le,j,F,J),$.add(Le)}else ki(Ie,j,F,J),$.add(Ie)}),R=w.pop(),z!==null&&z.renderEnd(),$},this.compileAsync=function(y,F,j=null){let $=this.compile(y,F,j);return new Promise(J=>{function Ie(){if($.forEach(function(Ge){let Ne=Ye.get(Ge).currentProgram;(Ne===void 0||Ne.isReady())&&$.delete(Ge)}),$.size===0){J(y);return}setTimeout(Ie,10)}Et.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let cr=null;function hr(y){cr&&cr(y)}function ur(){Dn.stop()}function xs(){Dn.start()}let Dn=new Vh;Dn.setAnimationLoop(hr),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(y){cr=y,xe.setAnimationLoop(y),y===null?Dn.stop():Dn.start()},xe.addEventListener("sessionstart",ur),xe.addEventListener("sessionend",xs),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;z!==null&&z.renderStart(y,F);let j=xe.enabled===!0&&xe.isPresenting===!0,$=G!==null&&(de===null||j)&&G.begin(S,de);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(F),F=xe.getCamera()),y.isScene===!0&&y.onBeforeRender(S,y,F,de),R=se.get(y,w.length),R.init(F),R.state.textureUnits=et.getTextureUnits(),w.push(R),ze.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?De.setFromArrayCamera(F):ke.setFromProjectionMatrix(ze,xn,F.reversedDepth),Be=this.localClippingEnabled,ge=oe.init(this.clippingPlanes,Be),P=Ae.get(y,m.length),P.init(),m.push(P),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let Ge=S.xr.getDepthSensingMesh();Ge!==null&&zi(Ge,F,-1/0,S.sortObjects)}zi(y,F,0,S.sortObjects),P.finish(),z!==null&&z.updateLights(R.state.lightsArray),S.sortObjects===!0&&P.sort(we,Je),Vt=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Vt&&Ve.addToRenderList(P,y),this.info.autoReset===!0&&this.info.reset(),ge===!0&&oe.beginShadows();let J=R.state.shadowsArray;if(Re.render(J,y,F),ge===!0&&oe.endShadows(),($&&G.hasRenderPass())===!1){let Ge=P.opaque,Le=P.transmissive;if(R.setupLights(),F.isArrayCamera){let Ne=F.cameras;if(Le.length>0)for(let Xe=0,Ze=Ne.length;Xe<Ze;Xe++){let ut=Ne[Xe];Un(Ge,Le,y,ut)}Vt&&Ve.render(y);for(let Xe=0,Ze=Ne.length;Xe<Ze;Xe++){let ut=Ne[Xe];Nn(P,y,ut,ut.viewport)}}else Le.length>0&&Un(Ge,Le,y,F),Vt&&Ve.render(y),Nn(P,y,F)}de!==null&&q===0&&(et.updateMultisampleRenderTarget(de),et.updateRenderTargetMipmap(de)),$&&G.end(S),y.isScene===!0&&y.onAfterRender(S,y,F),pe.resetDefaultState(),u=-1,M=null,w.pop(),w.length>0?(R=w[w.length-1],et.setTextureUnits(R.state.textureUnits),ge===!0&&oe.setGlobalState(S.clippingPlanes,R.state.camera)):R=null,m.pop(),m.length>0?P=m[m.length-1]:P=null,z!==null&&z.renderEnd()};function zi(y,F,j,$){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)j=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLight)R.pushLight(y),y.castShadow&&R.pushShadow(y);else if(y.isSprite){let Ge=F.isArrayCamera?De:ke;if(!y.frustumCulled||y.intersectsFrustum(Ge)){$&&qe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ze);let Le=be.update(y),Ne=y.material;Ne.visible&&P.push(y,Le,Ne,j,qe.z,null,F)}}else if(y.isMesh||y.isLine||y.isPoints){let Ge=F.isArrayCamera?De:ke;if(!y.frustumCulled||y.intersectsFrustum(Ge)){let Le=be.update(y),Ne=y.material;if($&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),qe.copy(y.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),qe.copy(Le.boundingSphere.center)),qe.applyMatrix4(y.matrixWorld).applyMatrix4(ze)),Array.isArray(Ne)){let Xe=Le.groups;for(let Ze=0,ut=Xe.length;Ze<ut;Ze++){let We=Xe[Ze],lt=Ne[We.materialIndex];lt&&lt.visible&&P.push(y,Le,lt,j,qe.z,We,F)}}else Ne.visible&&P.push(y,Le,Ne,j,qe.z,null,F)}}}let Ie=y.children;for(let Ge=0,Le=Ie.length;Ge<Le;Ge++)zi(Ie[Ge],F,j,$)}function Nn(y,F,j,$){let{opaque:J,transmissive:Ie,transparent:Ge}=y;R.setupLightsView(j),ge===!0&&oe.setGlobalState(S.clippingPlanes,j),$&&Ce.viewport(W.copy($)),J.length>0&&sn(J,F,j),Ie.length>0&&sn(Ie,F,j),Ge.length>0&&sn(Ge,F,j),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Un(y,F,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[$.id]===void 0){let We=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[$.id]=new un(1,1,{generateMipmaps:!0,type:We?In:pn,minFilter:ni,samples:Math.max(4,Mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Ie=R.state.transmissionRenderTarget[$.id],Ge=$.viewport||W;Ie.setSize(Ge.z*S.transmissionResolutionScale,Ge.w*S.transmissionResolutionScale);let Le=S.getRenderTarget(),Ne=S.getActiveCubeFace(),Xe=S.getActiveMipmapLevel();S.setRenderTarget(Ie),S.getClearColor(k),V=S.getClearAlpha(),V<1&&S.setClearColor(16777215,.5),S.clear(),Vt&&Ve.render(j);let Ze=S.toneMapping;S.toneMapping=Hn;let ut=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),R.setupLightsView($),ge===!0&&oe.setGlobalState(S.clippingPlanes,$),sn(y,j,$),et.updateMultisampleRenderTarget(Ie),et.updateRenderTargetMipmap(Ie),Et.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let lt=0,Rt=F.length;lt<Rt;lt++){let Tt=F[lt],{object:bt,geometry:kt,material:He,group:Ht}=Tt;if(He.side===fn&&bt.layers.test($.layers)){let _t=He.side;He.side=on,He.needsUpdate=!0,vs(bt,j,$,kt,He,Ht),He.side=_t,He.needsUpdate=!0,We=!0}}We===!0&&(et.updateMultisampleRenderTarget(Ie),et.updateRenderTargetMipmap(Ie))}S.setRenderTarget(Le,Ne,Xe),S.setClearColor(k,V),ut!==void 0&&($.viewport=ut),S.toneMapping=Ze}function sn(y,F,j){let $=F.isScene===!0?F.overrideMaterial:null;for(let J=0,Ie=y.length;J<Ie;J++){let Ge=y[J],{object:Le,geometry:Ne,group:Xe}=Ge,Ze=Ge.material;Ze.allowOverride===!0&&$!==null&&(Ze=$),Le.layers.test(j.layers)&&vs(Le,F,j,Ne,Ze,Xe)}}function vs(y,F,j,$,J,Ie){z!==null&&J.isNodeMaterial&&z.setObject(y,J),y.onBeforeRender(S,F,j,$,J,Ie),y.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),J.onBeforeRender(S,F,j,$,y,Ie),J.transparent===!0&&J.side===fn&&J.forceSinglePass===!1?(J.side=on,J.needsUpdate=!0,S.renderBufferDirect(j,F,$,J,y,Ie),J.side=gi,J.needsUpdate=!0,S.renderBufferDirect(j,F,$,J,y,Ie),J.side=fn):S.renderBufferDirect(j,F,$,J,y,Ie),y.onAfterRender(S,F,j,$,J,Ie)}function ys(y){let F=0;for(let j of y)j.texture!==null&&F++;return F}function si(y,F,j){F.isScene!==!0&&(F=ft);let $=Ye.get(y),J=R.state.lights,Ie=R.state.shadowsArray,Ge=J.state.version,Le=he.getParameters(y,J.state,Ie,F,j,R.state.lightProbeGridArray),Ne=he.getProgramCacheKey(Le),Xe=$.programs;$.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,$.fog=F.fog;let Ze=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;$.envMap=E.get(y.envMap||$.environment,Ze),$.envMapRotation=$.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,Xe===void 0&&(y.addEventListener("dispose",tt),Xe=new Map,$.programs=Xe,$.programVariants=new Map);let ut=Xe.get(Ne);if(ut!==void 0){if($.currentProgram===ut&&$.lightsStateVersion===Ge)return Gi(y,Le),ut}else Le.uniforms=he.getUniforms(y),z!==null&&y.isNodeMaterial&&z.build(y,j,Le),y.onBeforeCompile(Le,S),ut=he.acquireProgram(Le,Ne),Xe.set(Ne,ut),$.uniforms=Le.uniforms;let We=$.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(We.clippingPlanes=oe.uniform),Gi(y,Le),$.needsLights=fr(y),$.lightsStateVersion=Ge,$.needsLights&&(We.ambientLightColor.value=J.state.ambient,We.sunLights.value=J.state.sun,We.sunLightShadows.value=J.state.sunShadow,We.directionalLights.value=J.state.directional,We.directionalLightShadows.value=J.state.directionalShadow,We.spotLights.value=J.state.spot,We.spotLightShadows.value=J.state.spotShadow,We.rectAreaLights.value=J.state.rectArea,We.ltc_1.value=J.state.rectAreaLTC1,We.ltc_2.value=J.state.rectAreaLTC2,We.pointLights.value=J.state.point,We.pointLightShadows.value=J.state.pointShadow,We.hemisphereLights.value=J.state.hemi,We.sunShadowMatrix.value=J.state.sunShadowMatrix,We.sunShadowCascade.value=J.state.sunShadowCascade,We.directionalShadowMatrix.value=J.state.directionalShadowMatrix,We.spotLightMatrix.value=J.state.spotLightMatrix,We.spotLightMap.value=J.state.spotLightMap,We.pointShadowMatrix.value=J.state.pointShadowMatrix),$.numLightProbeGrids=ys(R.state.lightProbeGridArray),$.currentProgram=ut,$.uniformsList=null,ut}function dr(y,F,j,$,J){let Ie=Ye.get(y),Ge=Ie.currentProgram.id+","+$+","+J,Le=Ie.programVariants.get(Ge);return Le===void 0?(Le=si(y,F,j),Ie.programVariants.set(Ge,Le)):(Ie.currentProgram=Le,Ie.uniformsList=null,Ie.outputColorSpace=$,Ie.toneMapping=J),Le}function ht(y){if(y.uniformsList===null){let F=y.currentProgram.getUniforms();y.uniformsList=fs.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function Gi(y,F){let j=Ye.get(y);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.batchingColor=F.batchingColor,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.instancingMorph=F.instancingMorph,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}function To(y,F,j,$,J){F.isScene!==!0&&(F=ft),et.resetTextureUnits();let Ie=F.fog,Ge=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?F.environment:null,Le=de===null?S.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:pt.workingColorSpace,Ne=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Xe=E.get($.envMap||Ge,Ne),Ze=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ut=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),We=!!j.morphAttributes.position,lt=!!j.morphAttributes.normal,Rt=!!j.morphAttributes.color,Tt=Hn;$.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Tt=S.toneMapping);let bt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,kt=bt!==void 0?bt.length:0,He=Ye.get($),Ht=R.state.lights;if(ge===!0&&(Be===!0||y!==M)){let ve=y===M&&$.id===u;oe.setState($,y,ve)}let _t=!1,gn=!1;$.version===He.__version?He.needsLights&&He.lightsStateVersion!==Ht.state.version||J.isBatchedMesh&&He.batching===!1||!J.isBatchedMesh&&He.batching===!0||J.isBatchedMesh&&He.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&He.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&He.instancing===!1||!J.isInstancedMesh&&He.instancing===!0||J.isSkinnedMesh&&He.skinning===!1||!J.isSkinnedMesh&&He.skinning===!0||J.isInstancedMesh&&He.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&He.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&He.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&He.instancingMorph===!1&&J.morphTexture!==null||He.envMap!==Xe||$.fog===!0&&He.fog!==Ie||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==oe.numPlanes||He.numIntersection!==oe.numIntersection)||He.vertexAlphas!==Ze||He.vertexTangents!==ut||He.morphTargets!==We||He.morphNormals!==lt||He.morphColors!==Rt||He.morphTargetsCount!==kt||He.numLightProbeGrids!==ys(R.state.lightProbeGridArray)?_t=!0:(He.outputColorSpace!==Le||He.toneMapping!==Tt)&&(gn=!0):(_t=!0,He.__version=$.version);let b=He.currentProgram;(_t===!0||gn===!0)&&(b=gn===!0?dr($,F,J,Le,Tt):si($,F,J),z&&$.isNodeMaterial&&z.onUpdateProgram($,b,He));let D=!1,H=!1,ne=!1,K=b.getUniforms(),ce=He.uniforms;if(Ce.useProgram(b.program)&&(D=!0,H=!0,ne=!0),$.id!==u&&(u=$.id,H=!0),D||M!==y){Ce.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),K.setValue(B,"projectionMatrix",y.projectionMatrix),K.setValue(B,"viewMatrix",y.matrixWorldInverse);let ee=K.map.cameraPosition;ee!==void 0&&ee.setValue(B,gt.setFromMatrixPosition(y.matrixWorld)),Mt.logarithmicDepthBuffer&&K.setValue(B,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&K.setValue(B,"isOrthographic",y.isOrthographicCamera===!0),M!==y&&(M=y,H=!0,ne=!0)}if(He.needsLights&&(Ht.state.sunShadowMap.length>0&&K.setValue(B,"sunShadowMap",Ht.state.sunShadowMap,et),Ht.state.directionalShadowMap.length>0&&K.setValue(B,"directionalShadowMap",Ht.state.directionalShadowMap,et),Ht.state.spotShadowMap.length>0&&K.setValue(B,"spotShadowMap",Ht.state.spotShadowMap,et),Ht.state.pointShadowMap.length>0&&K.setValue(B,"pointShadowMap",Ht.state.pointShadowMap,et)),J.isSkinnedMesh){K.setOptional(B,J,"bindMatrix"),K.setOptional(B,J,"bindMatrixInverse");let ve=J.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),K.setValue(B,"boneTexture",ve.boneTexture,et))}J.isBatchedMesh&&(K.setOptional(B,J,"batchingTexture"),K.setValue(B,"batchingTexture",J._matricesTexture,et),K.setOptional(B,J,"batchingIdTexture"),K.setValue(B,"batchingIdTexture",J._indirectTexture,et),K.setOptional(B,J,"batchingColorTexture"),J._colorsTexture!==null&&K.setValue(B,"batchingColorTexture",J._colorsTexture,et));let Pe=j.morphAttributes;if((Pe.position!==void 0||Pe.normal!==void 0||Pe.color!==void 0)&&I.update(J,j,b),(H||He.receiveShadow!==J.receiveShadow)&&(He.receiveShadow=J.receiveShadow,K.setValue(B,"receiveShadow",J.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&F.environment!==null&&(ce.envMapIntensity.value=F.environmentIntensity),ce.dfgLUT!==void 0&&(ce.dfgLUT.value=Qg()),H){if(K.setValue(B,"toneMappingExposure",S.toneMappingExposure),He.needsLights&&cc(ce,ne),Ie&&$.fog===!0&&Ee.refreshFogUniforms(ce,Ie),Ee.refreshMaterialUniforms(ce,$,ue,te,R.state.transmissionRenderTarget[y.id]),He.needsLights&&He.numLightProbeGrids>0){let ve=C,ee=0;for(let le of R.state.lightProbeGridArray)le.texture!==null&&(ve.textures[ee]=le.texture,ve.min[ee]=le.boundingBox.min,ve.max[ee]=le.boundingBox.max,ve.resolution[ee]=le.resolution,ve.intensity[ee]=le.intensity,ee++);for(let le in ve)ve[le].length=ee;ce.probesSH.value=ve.textures,ce.probesMin.value=ve.min,ce.probesMax.value=ve.max,ce.probesResolution.value=ve.resolution,ce.probesIntensity.value=ve.intensity}fs.upload(B,ht(He),ce,et)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(fs.upload(B,ht(He),ce,et),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&K.setValue(B,"center",J.center),K.setValue(B,"modelViewMatrix",J.modelViewMatrix),K.setValue(B,"normalMatrix",J.normalMatrix),K.setValue(B,"modelMatrix",J.matrixWorld),$.uniformsGroups!==void 0){let ve=$.uniformsGroups;for(let ee=0,le=ve.length;ee<le;ee++){let Oe=ve[ee];Te.update(Oe,b),Te.bind(Oe,b)}}return b}function cc(y,F){y.ambientLightColor.needsUpdate=F,y.sunLights.needsUpdate=F,y.sunLightShadows.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function fr(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(y,F,j){let $=Ye.get(y);$.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ye.get(y.texture).__webglTexture=F,Ye.get(y.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:j,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){let j=Ye.get(y);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(y,F=0,j=0){de=y,re=F,q=j;let $=null,J=!1,Ie=!1;if(y){let Le=Ye.get(y);if(Le.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(B.FRAMEBUFFER,Le.__webglFramebuffer),W.copy(y.viewport),O.copy(y.scissor),_e=y.scissorTest,Ce.viewport(W),Ce.scissor(O),Ce.setScissorTest(_e),u=-1;return}else if(Le.__webglFramebuffer===void 0)et.setupRenderTarget(y);else if(Le.__hasExternalTextures)et.rebindTextures(y,Ye.get(y.texture).__webglTexture,Ye.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ze=y.depthTexture;if(Le.__boundDepthTexture!==Ze){if(Ze!==null&&Ye.has(Ze)&&(y.width!==Ze.image.width||y.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(y)}}let Ne=y.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Ie=!0);let Xe=Ye.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Xe[F])?$=Xe[F][j]:$=Xe[F],J=!0):y.samples>0&&et.useMultisampledRTT(y)===!1?$=Ye.get(y).__webglMultisampledFramebuffer:Array.isArray(Xe)?$=Xe[j]:$=Xe,W.copy(y.viewport),O.copy(y.scissor),_e=y.scissorTest}else W.copy(me).multiplyScalar(ue).round(),O.copy(ye).multiplyScalar(ue).round(),_e=Fe;if(j!==0&&($=U),Ce.bindFramebuffer(B.FRAMEBUFFER,$)&&Ce.drawBuffers(y,$),Ce.viewport(W),Ce.scissor(O),Ce.setScissorTest(_e),J){let Le=Ye.get(y.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,Le.__webglTexture,j)}else if(Ie){let Le=F;for(let Ne=0;Ne<y.textures.length;Ne++){let Xe=Ye.get(y.textures[Ne]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ne,Xe.__webglTexture,j,Le)}}else if(y!==null&&j!==0){let Le=Ye.get(y.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Le.__webglTexture,j)}u=-1};function bi(y){let F=Ye.get(y);return(F.__readFormat!==y.format||F.__readType!==y.type)&&(F.__readFormat=y.format,F.__readType=y.type,F.__formatReadable=Mt.textureFormatReadable(y.format),F.__typeReadable=Mt.textureTypeReadable(y.type)),F}this.readRenderTargetPixels=function(y,F,j,$,J,Ie,Ge,Le=0){if(!(y&&y.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Ye.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ne=Ne[Ge]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne){let Xe=Ce.getBoundFramebuffer(B.READ_FRAMEBUFFER);Ce.bindFramebuffer(B.READ_FRAMEBUFFER,Ne);try{let Ze=y.textures[Le],ut=Ze.format,We=Ze.type;y.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Le);let lt=bi(Ze);if(lt.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-$&&j>=0&&j<=y.height-J&&B.readPixels(F,j,$,J,Se.convert(ut),Se.convert(We),Ie)}finally{Ce.bindFramebuffer(B.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(y,F,j,$,J,Ie,Ge,Le=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Ye.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ne=Ne[Ge]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne)if(F>=0&&F<=y.width-$&&j>=0&&j<=y.height-J){let Xe=Ce.getBoundFramebuffer(B.READ_FRAMEBUFFER);Ce.bindFramebuffer(B.READ_FRAMEBUFFER,Ne);let Ze=y.textures[Le],ut=Ze.format,We=Ze.type;y.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Le);let lt=bi(Ze);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Rt),B.bufferData(B.PIXEL_PACK_BUFFER,Ie.byteLength,B.STREAM_READ),B.readPixels(F,j,$,J,Se.convert(ut),Se.convert(We),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),Ce.bindFramebuffer(B.READ_FRAMEBUFFER,Xe);let Tt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await mh(B,Tt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Rt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ie),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Rt),B.deleteSync(Tt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,j=0){let $=Math.pow(2,-j),J=Math.floor(y.image.width*$),Ie=Math.floor(y.image.height*$),Ge=F!==null?F.x:0,Le=F!==null?F.y:0;et.setTexture2D(y,0),Ce.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,j,0,0,Ge,Le,J,Ie),Ce.unbindTexture()},this.copyTextureToTexture=function(y,F,j=null,$=null,J=0,Ie=0){let Ge,Le,Ne,Xe,Ze,ut,We,lt,Rt,Tt=y.isCompressedTexture?y.mipmaps[Ie]:y.image;if(j!==null)Ge=j.max.x-j.min.x,Le=j.max.y-j.min.y,Ne=j.isBox3?j.max.z-j.min.z:1,Xe=j.min.x,Ze=j.min.y,ut=j.isBox3?j.min.z:0;else{let K=Math.pow(2,-J);Ge=Math.floor(y.width*K),Le=Math.floor(y.height*K),y.isDataArrayTexture?Ne=Tt.depth:y.isData3DTexture?Ne=Math.floor(Tt.depth*K):Ne=1,Xe=0,Ze=0,ut=0}$!==null?(We=$.x,lt=$.y,Rt=$.z):(We=0,lt=0,Rt=0);let bt=Se.convert(F.format),kt=Se.convert(F.type),He;F.isData3DTexture?(et.setTexture3D(F,0),He=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(et.setTexture2DArray(F,0),He=B.TEXTURE_2D_ARRAY):(et.setTexture2D(F,0),He=B.TEXTURE_2D),Ce.activeTexture(B.TEXTURE0),Ce.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),Ce.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),Ce.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let Ht=Ce.getParameter(B.UNPACK_ROW_LENGTH),_t=Ce.getParameter(B.UNPACK_IMAGE_HEIGHT),gn=Ce.getParameter(B.UNPACK_SKIP_PIXELS),b=Ce.getParameter(B.UNPACK_SKIP_ROWS),D=Ce.getParameter(B.UNPACK_SKIP_IMAGES);Ce.pixelStorei(B.UNPACK_ROW_LENGTH,Tt.width),Ce.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Tt.height),Ce.pixelStorei(B.UNPACK_SKIP_PIXELS,Xe),Ce.pixelStorei(B.UNPACK_SKIP_ROWS,Ze),Ce.pixelStorei(B.UNPACK_SKIP_IMAGES,ut);let H=y.isDataArrayTexture||y.isData3DTexture,ne=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){let K=Ye.get(y),ce=Ye.get(F),Pe=Ye.get(K.__renderTarget),ve=Ye.get(ce.__renderTarget);Ce.bindFramebuffer(B.READ_FRAMEBUFFER,Pe.__webglFramebuffer),Ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ee=0;ee<Ne;ee++)H&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ye.get(y).__webglTexture,J,ut+ee),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ye.get(F).__webglTexture,Ie,Rt+ee)),B.blitFramebuffer(Xe,Ze,Xe+Ge,Ze+Le,We,lt,We+Ge,lt+Le,B.DEPTH_BUFFER_BIT,B.NEAREST);Ce.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(J!==0||y.isRenderTargetTexture||Ye.has(y)){let K=Ye.get(y),ce=Ye.get(F);Ce.bindFramebuffer(B.READ_FRAMEBUFFER,X),Ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,Z);for(let Pe=0;Pe<Ne;Pe++)H?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,K.__webglTexture,J,ut+Pe):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,K.__webglTexture,J),ne?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ce.__webglTexture,Ie,Rt+Pe):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ce.__webglTexture,Ie),J!==0?B.blitFramebuffer(Xe,Ze,Xe+Ge,Ze+Le,We,lt,We+Ge,lt+Le,B.COLOR_BUFFER_BIT,B.NEAREST):ne?B.copyTexSubImage3D(He,Ie,We,lt,Rt+Pe,Xe,Ze,Ge,Le):B.copyTexSubImage2D(He,Ie,We,lt,Xe,Ze,Ge,Le);Ce.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ne?y.isDataTexture||y.isData3DTexture?B.texSubImage3D(He,Ie,We,lt,Rt,Ge,Le,Ne,bt,kt,Tt.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(He,Ie,We,lt,Rt,Tt.width,Tt.height,Ne,bt,Tt.data):B.texSubImage3D(He,Ie,We,lt,Rt,Ge,Le,Ne,bt,kt,Tt):y.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ie,We,lt,Ge,Le,bt,kt,Tt.data):y.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ie,We,lt,Tt.width,Tt.height,bt,Tt.data):B.texSubImage2D(B.TEXTURE_2D,Ie,We,lt,Ge,Le,bt,kt,Tt);Ce.pixelStorei(B.UNPACK_ROW_LENGTH,Ht),Ce.pixelStorei(B.UNPACK_IMAGE_HEIGHT,_t),Ce.pixelStorei(B.UNPACK_SKIP_PIXELS,gn),Ce.pixelStorei(B.UNPACK_SKIP_ROWS,b),Ce.pixelStorei(B.UNPACK_SKIP_IMAGES,D),Ie===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(He),Ce.unbindTexture()},this.initRenderTarget=function(y){Ye.get(y).__webglFramebuffer===void 0&&et.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?et.setTextureCube(y,0):y.isData3DTexture?et.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?et.setTexture2DArray(y,0):et.setTexture2D(y,0),Ce.unbindTexture()},this.resetState=function(){re=0,q=0,de=null,Ce.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var t0="const vec4 BX=vec4(-116.,97.,352.,224.);vec2 U(vec2 p){return vec2((p.x-BX.x)/BX.z,(BX.y+p.y)/BX.w);}",Qh="uniform vec2 res;vec3 back(){float y=gl_FragCoord.y/res.y;return mix(vec3(.93,.945,.915),vec3(.76,.845,.875),smoothstep(0.,1.,y));}",n0="float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}",eu={v:"void main(){gl_Position=vec4(position.xy,1.,1.);}",f:`precision highp float;${Qh}${n0}void main(){vec3 c=back();c+=(hs(gl_FragCoord.xy)-.5)/255.;gl_FragColor=vec4(c,1.);}`},tu={v:"varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",f:`precision highp float;varying vec3 w;${t0}uniform sampler2D tL,tM,tD,tE;uniform float swap,known;
  void main(){vec2 u=U(w.xz);vec3 m=texture2D(tM,u).rgb;float fw=max(fwidth(m.r),.02),al=clamp((m.r-.5)/fw+.5,0.,1.);if(al<.02)discard;
    vec3 L=texture2D(tL,u).rgb;vec2 s=L.rg*2.-1.;s-=.004;vec3 n=normalize(vec3(s.x,sqrt(max(.02,1.-dot(s,s))),-s.y));float lake=smoothstep(.35,.65,m.g);n=normalize(mix(n,vec3(0.,1.,0.),lake));float sky=mix(L.b,1.,lake),h=w.y*.5;
    vec2 q=mix(texture2D(tD,u).rg,texture2D(tE,u).rg,swap);float lit=mix(.72,q.g,known),snow=smoothstep(.12,.62,q.r+(n.y-.86)*.5)*known;
    float kn=max(0.,dot(n,normalize(vec3(-.62,.62,-.5))));
    vec3 c=mix(vec3(.47,.60,.36),vec3(.36,.50,.31),smoothstep(.45,1.1,h));c=mix(c,vec3(.55,.56,.45),smoothstep(1.5,2.2,h));c=mix(c,vec3(.62,.61,.58),smoothstep(2.1,2.8,h));
    c=mix(c,vec3(.95,.965,.985),snow*(1.-lake));c=mix(c,vec3(.25,.50,.62),lake);
    vec3 sunny=c*(.50+1.0*kn*(.5+.5*sky))*vec3(1.09,1.03,.90),grey=mix(c,vec3(dot(c,vec3(.3,.59,.11))),.40)*(.60+.50*kn*(.4+.6*sky))*vec3(.93,.99,1.06);
    c=mix(grey,sunny,smoothstep(.05,.55,lit));gl_FragColor=vec4(min(c,vec3(1.)),al);}`},nu={v:"attribute vec3 normal2;varying vec3 w,n;void main(){w=position;n=normal2;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",f:`precision highp float;varying vec3 w,n;${Qh}void main(){float k=.5+.5*dot(normalize(n),normalize(vec3(-.55,0.,.83)));float d=clamp((w.y+7.)/8.5,0.,1.);vec3 c=vec3(.60,.61,.57)*(.62+.46*k);gl_FragColor=vec4(mix(back(),c,d*d*(3.-2.*d)),1.);}`},iu={v:"attribute vec4 a,b;uniform vec2 scr;uniform float size;varying vec2 q;void main(){vec4 A=projectionMatrix*viewMatrix*vec4(a.xyz,1.),B=projectionMatrix*viewMatrix*vec4(b.xyz,1.);vec2 d=(B.xy/B.w-A.xy/A.w)*scr;float l=length(d);d=l>.01?d/l:vec2(1.,0.);float e=position.x;vec4 P=mix(A,B,e);P.xy+=(vec2(-d.y,d.x)*position.y*size+d*(e*2.-1.)*size*.4)/scr*P.w;q=vec2(position.y,mix(a.w,b.w,e));gl_Position=P;}",f:"precision highp float;varying vec2 q;uniform float grow,op;void main(){if(q.y>grow)discard;float v=abs(q.x),core=1.-smoothstep(.44,.54,v),rim=1.-smoothstep(.86,1.,v);vec3 c=mix(vec3(1.),vec3(.835,.12,.13),core);gl_FragColor=vec4(c*rim*op,rim*op);}"},su={v:"uniform float dpr,size;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);gl_PointSize=size*dpr;}",f:"precision highp float;void main(){float d=length(gl_PointCoord-.5)*2.;float a=1.-smoothstep(.86,1.,d);if(a<.01)discard;vec3 c=mix(vec3(.992,.765,0.),vec3(.09,.1,.1),smoothstep(.6,.74,d));gl_FragColor=vec4(c*a,a);}"};var ql=[["SZ",0,"Berg",0],["OW",0,"Berg",0],["OW",0,"Berg mit Gletscher",0],["BE",0,"Berg",0],["VS",0,"H\xF6chster Bahnhof Europas",0],["VS",0,"Berg gegen\xFCber dem Matterhorn",0],["VS",0,"H\xF6chste Seilbahnstation Europas",0],["BE","First \xFCber Grindelwald","Berg",0],["BE",0,"Berg",0],["BE",0,"Pass unter dem Eiger",0],["BE",0,"Berg \xFCber dem Thunersee",0],["BE",0,"Berg",0],["BE",0,"Berg",0],["AR",0,"Alp unter der Felswand des S\xE4ntis",0],["AI",0,"Berg mit H\xF6hlen und dem Gasthaus Aescher",0],["AI",0,"Berg \xFCber dem Rheintal",0],["AI",0,"Berg",0],["SG",0,"Berg",0],["ZH",0,"Hausberg von Z\xFCrich",0],["BE",0,"Hausberg von Bern",0],["TI",0,"Berg",0],["TI",0,"Berg \xFCber Lugano",0],["TI",0,"Berg mit einer Kirche von Mario Botta",0],["TI",0,"Berg \xFCber Locarno",0],["VD",0,"Berg \xFCber Montreux",0],["VD",0,"Berg \xFCber Vevey",0],["FR",0,"Berg \xFCber Gruy\xE8res",0],["VD","Berneuse \xFCber Leysin","Berg",0],["VD",0,"Gletscher mit einer H\xE4ngebr\xFCcke",0],["NE",0,"H\xFCgel \xFCber Neuenburg",0],["SO",0,"Berg \xFCber Solothurn",0],["BE",0,"H\xFCgel mit Wind- und Solarkraft",0],["NW",0,"Berg \xFCber dem Vierwaldst\xE4ttersee",0],["SZ","Fronalpstock im Stoos","Berg \xFCber dem Vierwaldst\xE4ttersee",0],["SZ",0,"Berg gegen\xFCber den Mythen",0],["NW",0,"Berg \xFCber dem Vierwaldst\xE4ttersee",0],["VS",0,"Blick \xFCber den Aletschgletscher",0],["VS",0,"Blick \xFCber den Aletschgletscher",0],["VS",0,"Blick \xFCber den Aletschgletscher",0],["GR",0,"Berg \xFCber den Engadiner Seen",0],["GR",0,"Berg \xFCber St. Moritz",0],["GR",0,"Berg mit Blick auf die Bernina",0],["GR",0,"Berg gegen\xFCber dem Piz Bernina",0],["GR",0,"Berg \xFCber Davos",0],["GR",0,"Sonnenterrasse \xFCber Davos",0],["GR",0,"Berg \xFCber Davos",0],["GR","Weisshorn \xFCber Arosa","Berg",0],["GR",0,"Berg \xFCber der Lenzerheide",0],["GR",0,"Berg \xFCber Laax",0],["SG",0,"Berg \xFCber dem Walensee",0],["UR",0,"Berg \xFCber Andermatt",0],["VS",0,"Pass \xFCber Leukerbad",0],["VS",0,"Gletscher \xFCber Saas-Fee",0],["VS",0,"Terrasse gegen\xFCber dem Matterhorn",0],["VS","Schwarzsee am Matterhorn","See und Kapelle unter dem Matterhorn",0],["BE",0,"Terrasse \xFCber M\xFCrren",0],["BS",0,"H\xFCgel \xFCber Basel",0],["GR",0,"Station mit Blick auf den Pal\xFCgletscher",0],["GR",0,"H\xF6chster Bahnhof der Rh\xE4tischen Bahn",0],["ZG",0,"Hausberg von Zug",0],["GR",0,"Sonnenterrasse \xFCber Scuol",0],["VS",0,"Terrasse \xFCber dem L\xF6tschental",0],["VS",0,"Berg \xFCber Verbier",0],["VS",0,"Gletscher \xFCber Crans-Montana",0],["SZ",0,"Berg im Stoos",0],["VS","Simplonpass","Pass zwischen dem Wallis und Italien",0],["NE",0,"Pass mit Blick auf die ganzen Alpen",0],["OW","Brunni \xFCber Engelberg","Sonnenterrasse",0],["NW",0,"Bergsee unter dem Titlis",0],["VS",0,"Dorf ohne Autos",0],["VS",0,"Dorf ohne Autos",0],["BE",0,"Dorf auf einer Felsterrasse, ohne Autos",0],["BE",0,"Dorf ohne Autos",0],["BE",0,"Dorf unter dem Eiger",0],["BE",0,"Ferienort in den Bergen",0],["BE",0,"Ferienort in den Bergen",0],["OW",0,"Ferienort mit Kloster",0],["UR",0,"Dorf zwischen drei P\xE4ssen",0],["GR",0,"Ferienort im Engadin",0],["GR",0,"Stadt in den Bergen",0],["GR",0,"Ferienort in den Bergen",0],["GR",0,"Ferienort in den Bergen",0],["GR",0,"Ferienort in den Bergen",0],["GR",0,"Ferienort in den Bergen",0],["GR",0,"Dorf mit Mineralbad",0],["VS",0,"Ferienort in den Bergen",0],["VS",0,"Ferienort auf einer Sonnenterrasse",0],["VD",0,"Ferienort in den Bergen",0],["VD",0,"Sonniges Bergdorf",0],["VS",0,"Dorf unter den Dents du Midi",0],["VS",0,"Thermalb\xE4der unter Felsw\xE4nden",0],["VS",0,"Dorf ohne Autos",0],["VS",0,"Dorf ohne Autos",0],["VS",0,"Terrasse \xFCber dem Aletschgletscher",0],["GL",0,"Dorf ohne Autos",0],["SG",0,"Ferienort \xFCber dem Walensee",0],["OW",0,"Dorf und Seen auf 1\u2019900 Metern",0],["LU",0,"Dorf im Entlebuch",0],["BE",0,"Dorf im Simmental",0],["BE",0,"Dorf unter der Bl\xFCemlisalp",0],["SZ",0,"Skigebiet nahe bei Z\xFCrich",0],["GR",0,"Altes Dorf an zwei P\xE4ssen",0],["SG",0,"Dorf unter dem S\xE4ntis",0],["GL",0,"Altes Dorf in den Bergen",0],["VD",0,"Dorf unter dem Gletscher",0],["VD",0,"Dorf im Jura",0],["ZH","Altstadt Z\xFCrich","Altstadt am Fluss",0],["BE","Altstadt Bern","Altstadt, Welterbe",0],["GE","Altstadt Genf","Altstadt \xFCber dem See",0],["BS","Altstadt Basel","Altstadt am Rhein",0],["VD","Altstadt Lausanne","Altstadt um die Kathedrale",0],["LU","Luzern und die Kapellbr\xFCcke","Altstadt am See",0],["SG",0,"Stiftsbezirk, Welterbe",0],["ZH",0,"Stadt der Museen",0],["TI",0,"Stadt am See",0],["TI",0,"Stadt am Lago Maggiore",0],["TI",0,"Dorf am See",0],["TI",0,"Drei Burgen, Welterbe",0],["FR","Freiburg","Mittelalterliche Stadt \xFCber dem Fluss",0],["NE","Neuenburg","Altstadt am See",0],["SH",0,"Altstadt mit vielen Erkern",0],["AG",0,"Altstadt mit bemalten Dachgiebeln",0],["BE","Altstadt Biel","Altstadt und See",0],["GR",0,"Altstadt mit einer Kathedrale",0],["SO",0,"Barocke Stadt",0],["ZG",0,"Altstadt am See",0],["NE",0,"Uhrenstadt, Welterbe",0],["NE",0,"Uhrenstadt, Welterbe",0],["AG",0,"Altstadt und Thermalb\xE4der",0],["VD",0,"Stadt am Genfersee",0],["VD",0,"Stadt am Genfersee",0],["VS","Sitten","Altstadt unter zwei Burgh\xFCgeln",0],["BE",0,"Altstadt an Fluss und See",0],["SZ",0,"Ort unter den Mythen",0],["VD",0,"Schloss und Thermalbad",0],["AG",0,"Altstadt",0],["JU","Pruntrut","Altstadt mit Schloss",0],["BE",0,"Altstadt mit Schloss",0],["VD",0,"Schloss und r\xF6mische S\xE4ulen am See",0],["VD",0,"Hafenstadt am Genfersee",0],["UR",0,"Ort von Wilhelm Tell",0],["JU","Delsberg","Altstadt im Jura",0],["NW",0,"Dorfplatz unter dem Stanserhorn",0],["SZ",0,"Grosses Kloster",0],["AG",0,"Altstadt am Rhein",0],["AG",0,"Altstadt unter dem Schloss",0],["TG",0,"Altstadt am Bodensee",0],["VS",0,"R\xF6mische Stadt",0],["VS","Siders","Weinstadt in der Sonne",0],["BE",0,"Zwischen zwei Seen",0],["SH",0,"Altstadt mit bemalten H\xE4usern",0],["FR",0,"Altstadt mit begehbarer Ringmauer",0],["SG",0,"Rosenstadt am See",0],["AI",0,"Dorf mit bemalten H\xE4usern",0],["FR","Greyerz","Schloss und Dorf auf einem H\xFCgel",0],["FR",0,"Altstadt am See",0],["VD","Schloss Aigle","Schloss in den Reben",0],["VS",0,"Abtei und Altstadt unter einer Felswand",0],["JU",0,"Mittelalterliches St\xE4dtchen am Doubs",0],["TG",0,"Altstadt mit einer krummen Br\xFCcke",0],["AG",0,"Altstadt in einer Flussschleife",0],["SG",0,"Altstadt auf einem H\xFCgel",0],["LU",0,"Altstadt",0],["LU",0,"Altstadt am See",0],["FR",0,"Rundes St\xE4dtchen auf einem H\xFCgel",0],["VD",0,"R\xF6mische Hauptstadt mit einem Theater",0],["VD",0,"Altstadt und r\xF6mische Mosaike",0],["AG",0,"Altstadt auf beiden Seiten des Rheins",0],["AG",0,"Thermalbad",1],["SG",0,"Winzige Altstadt und ihr Schloss",0],["AR",0,"Dorfplatz mit Pal\xE4sten der Kaufleute",0],["GL",0,"Ort zwischen steilen Bergen",0],["SZ",0,"Ort am Vierwaldst\xE4ttersee",0],["LU",0,"Dorf am Vierwaldst\xE4ttersee",0],["LU",0,"Dorf am Vierwaldst\xE4ttersee",0],["SZ",0,"Ort am Vierwaldst\xE4ttersee",0],["SZ",0,"Dorf, das einmal eine Republik war",0],["TI",0,"Dorf am Luganersee",0],["TI",0,"Dorf am Luganersee",0],["TI",0,"Dorf am Lago Maggiore",0],["GR",0,"Dorf auf einer Terrasse im Bergell",0],["GR",0,"Engadiner Dorf mit bemalten H\xE4usern",0],["GR",0,"Engadiner Dorf mit bemalten H\xE4usern",0],["GR",0,"Ein St\xFCck Italien hinter der Bernina",0],["GR",0,"Dorf an der Albulabahn",0],["GR",0,"Engadiner Dorf",0],["GR",0,"Dorf mit ber\xFChmter Therme",0],["GR",0,"Kloster in der Surselva",0],["BE",0,"Dorf der Holzschnitzer",0],["BE",0,"Dorf am Brienzersee",0],["VD","Weinberge im Lavaux bei Cully","Weinberge, Welterbe",0],["VD",0,"Winzerdorf im Lavaux",0],["BE",0,"Winzerdorf am Bielersee",0],["BE",0,"Altstadt am Bielersee",0],["BE",0,"Winzerdorf am Bielersee",0],["GE",0,"Quartier mit s\xFCdlichem Gef\xFChl",0],["TI","Lavertezzo im Verzascatal","Steinbr\xFCcke und gr\xFCnes Wasser",0],["TI",0,"Steindorf im Verzascatal",0],["TI",0,"Walserdorf im Tessin",0],["BE","St. Petersinsel","Insel im Bielersee",0],["VD","Schloss Chillon","Schloss am See",1],["AG","Schloss Lenzburg","Schloss auf einem H\xFCgel",0],["VS","Valeria in Sitten","Burgkirche auf einem Felsen",0],["BE","Schloss Spiez","Schloss in einer Bucht des Thunersees",0],["BE","Schloss Oberhofen","Schloss im Thunersee",0],["BE","Schloss H\xFCnegg","Villa und Park am Thunersee",0],["BE","Schloss Schadau","Schloss und Park am Thunersee",0],["ZH","Schloss Kyburg","Burg \xFCber der T\xF6ss",0],["VD","Schloss Grandson","Schloss am Neuenburgersee",0],["GR","Schloss Tarasp","Schloss auf einem Felsen im Engadin",0],["TG",0,"Altstadt mit Schloss",0],["VD","Schloss Vufflens","Schloss in den Reben, nur von aussen",0],["VD","Schloss La Sarraz","Schloss im Waadtland",0],["AG","Schloss Hallwyl","Schloss im Wasser",0],["AG","Schloss Wildegg","Schloss mit Garten",0],["AG","Schloss Habsburg","Von hier kommen die Habsburger",0],["TG",0,"Zuhause von Napoleon III.",0],["AG",0,"Festung \xFCber einer Flussschleife",0],["NE","Schloss Valangin","Schloss in einem kleinen Dorf",0],["GR","Kloster M\xFCstair","Wandmalereien, Welterbe",0],["TI",0,"Wallfahrtskirche \xFCber Locarno",0],["TG","Kartause Ittingen","Kloster mit Museum und Gasthaus",1],["SH","Kloster Sankt Georgen","Kloster am Rhein",0],["AG","Kloster Muri","Kloster mit ber\xFChmter Kirche",0],["SO",0,"Wallfahrtskloster in einer H\xF6hle",1],["AG",0,"Kloster mit mittelalterlichen Glasfenstern",1],["VD",0,"Dorf um eine sehr alte Kirche",0],["SO",0,"Betonbau von Rudolf Steiner",0],["ZH","Landesmuseum Z\xFCrich","Schweizer Geschichte in einem Schloss",1],["ZH",0,"Kunstmuseum",1],["ZH",0,"Kunst aus der ganzen Welt",1],["ZH",0,"Fussballmuseum",1],["ZH",0,"Schokoladenmuseum",1],["LU","Verkehrshaus","Z\xFCge, Flugzeuge und ein Planetarium",1],["LU","KKL und Kunstmuseum Luzern","Konzerthaus und Kunst, gebaut von Jean Nouvel",1],["ZH",0,"Wissenschaft zum Anfassen",1],["BS",0,"Kunstmuseum in einem Park",1],["BS",0,"Kunst von Holbein bis Picasso",1],["BS",0,"Bewegte Maschinen am Rhein",1],["AG",0,"R\xF6merstadt mit einem Theater",0],["BE",0,"Kunstmuseum in drei Wellen",1],["BE","Einstein und Historisches Museum Bern","Schweizer Geschichte und Einstein",1],["BE","Alpines Museum","Museum \xFCber das Leben in den Bergen",1],["VD","Olympisches Museum","Olympische Spiele am See",1],["VD",0,"Drei Museen neben dem Bahnhof",1],["VD",0,"Kunst von Aussenseitern",1],["GE","Rotkreuzmuseum","Museum der Menschlichkeit",1],["GE",0,"Uhren aus f\xFCnf Jahrhunderten",1],["GE",0,"Der grosse Teilchenbeschleuniger",1],["NE","Internationales Uhrenmuseum","Die Geschichte der Zeit in Uhren",1],["VD",0,"Zuhause von Charlie Chaplin",1],["VD",0,"Ern\xE4hrungsmuseum mit einer Gabel im See",1],["FR",0,"Schokoladenfabrik",1],["VD",0,"Museum f\xFCr Science-Fiction",1],["VS",0,"Kunst, Autos und r\xF6mische Ruinen",1],["FR",0,"Der Sch\xF6pfer von Alien",1],["VS",0,"Das Dorf vor dem Tourismus",1],["FR",0,"Schmetterlinge in einem Tropengarten",1],["BE",0,"Tropengarten und St\xF6rzucht",1],["VD","Museumsbahn Blonay\u2013Chamby","Dampfz\xFCge",1],["GR","Bahnmuseum Albula","Eisenbahnmuseum",1],["VD","Salzbergwerk Bex","Mit dem Zug ins Salzbergwerk",1],["BE",0,"Alte H\xE4user aus dem ganzen Land",0],["TI",0,"Das Land in Klein",0],["GR",0,"Das Dorf von Heidi",0],["BE","Museum f\xFCr Kommunikation","Museum zum Ausprobieren",1],["AG",0,"Grosse Fragen unserer Zeit",1],["BS","Spielzeug Welten Museum Basel","Teddyb\xE4ren und Puppenh\xE4user",1],["BS","Zoo Basel","Zoo mitten in der Stadt",0],["ZH","Zoo Z\xFCrich","Elefanten und ein Regenwald",0],["BE","Tierpark D\xE4hlh\xF6lzli","Tiere an der Aare",0],["SZ","Tierpark Goldau","Hirsche, B\xE4ren und W\xF6lfe",0],["SG",0,"Zoo mit einem Zirkuszelt",0],["SG","Knies Kinderzoo","Zoo f\xFCr kleine Kinder",0],["VD",0,"B\xE4ren, W\xF6lfe und Bisons",0],["VD","Zoo Servion","Zoo",0],["SG","Wildpark Peter und Paul","Steinb\xF6cke \xFCber St. Gallen",0],["ZH","Wildpark Langenberg","B\xE4ren, W\xF6lfe und Luchse",0],["SZ",0,"Wasserrutschen",1],["BE","St. Beatus-H\xF6hlen","Tropfsteinh\xF6hlen \xFCber dem Thunersee",1],["VD","Grotten von Vallorbe","Tropfsteinh\xF6hlen und ein Fluss",1],["ZG",0,"Tropfsteinh\xF6hlen",1],["SH","Rheinfall","Gr\xF6sster Wasserfall Europas",0],["BE","Tr\xFCmmelbachf\xE4lle","Zehn F\xE4lle im Inneren des Berges",1],["BE","Lauterbrunnen und Staubbachfall","Tal der Wasserf\xE4lle",0],["BE","Engstligenf\xE4lle","Hohe Wasserf\xE4lle am Ende des Tals",0],["BE","Aareschlucht","Weg durch eine enge Schlucht",0],["BE",0,"See unter weissen Bergen",0],["BE",0,"Kleiner blauer See im Wald",0],["AI",0,"Bergsee im Appenzell",0],["GR",0,"T\xFCrkisfarbener See im Wald",0],["GR",0,"Kleiner See im Wald",0],["GR","Silsersee","See im Engadin",0],["GR",0,"Bergsee am Albula",0],["GR","Rheinschlucht","Der Schweizer Grand Canyon",0],["GR","Aussicht auf die Rheinschlucht in Conn","Plattform \xFCber der Rheinschlucht",0],["GR","Viamala","Tiefe Schlucht des Hinterrheins",0],["NE","Areuse-Schlucht","Weg entlang einem wilden Fluss",0],["NE",0,"Grosser Felsenkessel",0],["BE","Taubenlochschlucht","Schlucht am Rand von Biel",0],["JU",0,"Dunkler See in einem Moor",0],["FR",0,"See in den Freiburger Alpen",0],["VD",0,"Grosser See im Jura",0],["UR",0,"Wiese, auf der das Land der Sage nach begann",0],["OW","Lungerersee","Gr\xFCner See an der Br\xFCnigbahn",0],["ZH",0,"See und St\xE4dtchen mit Schloss",0],["ZH",0,"Badesee bei Z\xFCrich",0],["TI","Brissago-Inseln","Botanischer Garten im Lago Maggiore",0],["TI","Verzasca-Staumauer","Der Sprung von James Bond",0],["GR","Landwasserviadukt","Die ber\xFChmte Eisenbahnbr\xFCcke",0],["GR","Kreisviadukt von Brusio","Ein Zug f\xE4hrt im Kreis",0],["VS","Goms Bridge","H\xE4ngebr\xFCcke \xFCber der Rhone",0],["SG","Walensee bei Walenstadt","See unter den Churfirsten",0],["SG",0,"Dorf ohne Strasse, unter den Churfirsten",0],["GR","Mineralbad Scuol","Mineralbad",1],["SG",0,"Thermalbad und Kurort",0],["VD","Thermalbad Lavey","Thermalbad mit Aussicht",1],["VS",0,"Dorf auf einem H\xFCgel und Thermalbad",0]];var tn=i=>" "+String(i).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss").replace(/[’`´]/g,"'").replace(/([a-z])[.,;!?]+(?=\s|$)/g,"$1 ").replace(/(\d)[,;!?]+(?=\s|$)/g,"$1 ").replace(/[^a-z0-9:.'+\-]+/g," ").trim()+" ",r0={a:1,an:1,one:1,two:2,three:3,four:4,five:5,half:.5,ein:1,eine:1,einer:1,zwei:2,drei:3,vier:4,funf:5,halbe:.5,halben:.5,anderthalb:1.5,eineinhalb:1.5},a0="(\\d+(?:[.,]\\d+)?|a|an|one|two|three|four|five|half|half an|half a|ein|eine|einer|zwei|drei|vier|funf|eine halbe|einer halben|halbe|anderthalb|eineinhalb)",o0=i=>(i=i.trim().replace(",","."),/half|halb[en]/.test(i)&&!/anderthalb|eineinhalb/.test(i)?.5:r0[i]??+i),l0=[["roads",/\bgotthard(?: [a-z]+)? (?:tunnel|pass)\b.*\b(?:open|close[sd]?|shut|toll|offen|gesperrt|zu|geschlossen)\b|\bgotthard(?:strassentunnel| road tunnel)\b|\b(traffic|queues?|jams?|congestion|stau|staus|verkehr|verkehrslage)\b|\b(roads?|motorway|autobahn|strassen?|pass|passes|passe)\b.*\b(open|closed|blocked|offen|gesperrt|zu)\b/],["old-maps",/\b(years ago|vor \d+ jahren|vor hundert jahren|used to look|looked? like (?:before|in)|old maps?|old photos?|old aerial|alte karten?|alte luftbilder?|fruher aus|aussah|historical maps?)\b|\b(look|looked|aus|aussehen|sah|sahen)\b.* (18|19)\d\d\b/],["ice-age",/\b(ice age|eiszeit|glaciers? of the past|how much ice|how thick was the ice|wie viel eis|wie dick war das eis)\b/],["sun",/\b(when|wann|day)\b.*\b(sun|sonne)\b.*\b(come|comes|return|returns|back|zuruck|wieder|kommt)\b|\b(shadow|shade|schatten)\b|\bhow (long|much|many hours).*\bsun\b.*\b(winter|house|home|village|balcony)\b/],["rain",/\bwo(?:hin)? fliesst\b|\b(where|which sea|wohin|welches meer)\b.*\b(rain|raindrop|water|river|regen|regentropfen|wasser)\b.*\b(go|goes|flow|flows|end|ends|fliesst|landet|geht)\b/],["mountains",/\b(which|what|welche|welcher|name of)\b.*\b(mountains?|peaks?|berge?|gipfel)\b.*\b(see|visible|sehe|sieht|sehen|sichtbar|horizon|horizont|window|fenster)\b|\bcan (i|you|we) see (the )?[a-z ]+ from\b/],["houses",/\bhow old\b.*\b(house|houses|home|homes|building|buildings|flat)\b|\bwie alt\b.*\b(haus|hauser|gebaude|wohnung)\b|\b(oldest|newest|alteste[ns]?|neueste[ns]?) (houses?|hauser|buildings?|gebaude)\b|\b(when|wann) (was|were|wurde|wurden)\b.*\b(built|gebaut)\b/],["names",/\b(surnames?|last names?|family names?|nachnamen?|familiennamen?)\b/],["earthquakes",/\b(earthquakes?|erdbeben|quakes?)\b/],["power",/\b(electricity|power plants?|power from|swiss power|strom|kraftwerke?|solar|nuclear|atomkraft|akw|kernkraft|wind turbines?|windrader|dams? make)\b/],["votes",/\b(vote|votes|voted|voting|referendums?|abstimmung|abstimmungen|abgestimmt|stimmt|initiative)\b/],["cantons",/\b(population|inhabitants|einwohner|bevolkerung)\b|\bhow many people\b|\bwie viele (leute|menschen)\b|\b(biggest|largest|smallest|grosste[rn]?|kleinste[rn]?) (canton|kanton)\b/],["100-francs",/\b(francs?|franken|prices?|preise?|cost|kostete|kosteten)\b.*\b(18|19|20)\d\d\b|\b(100|hundred|hundert) (francs|franken)\b|\bbread cost\b|\binflation\b/],["water",/\b(?:swim|swimming|schwimmen|baden)\b.*\b(?:lake (?!of\b)[a-z]+|lake of [a-z]+|[a-z]{3,}see|lago|lac|aare|limmat|rhine|rhein|reuss)\b|\b(how (warm|cold)|temperature|wie (warm|kalt)|wassertemperatur|warm enough|warm genug|warmest|warmste[rn]?)\b.*\b(lakes?|water|rivers?|aare|rhine|rhein|limmat|reuss|rhone|lago|lac|see|seen|wasser|fluss|zurichsee|[a-z]+see|swim|schwimmen|baden)\b|\b(lakes?|water|river|see|wasser|[a-z]+see)\b.*\b(how warm|temperature|warm|wie warm|temperatur)\b|\bwassertemperatur|water temperature\b/],["now",/\b(planes?|flugzeuge?|flights? over|live (map|weather)|snow map|avalanches?|lawinen?|lawinengefahr|lawinenbulletin|webcams?)\b/]],ou=[["chocolate",/\b(chocolate|schokolade|schoggi)\b/,/chocolate/i],["trains",/\b(train window|(?:scenic|panoramic|panorama) (?:trains?|railways?|route)|from (?:a|the) train|aus dem zug|panoramazug|panoramabahn|zugfenster|steam trains?|railway|railways|train museum|trains to see|dampfbahn|dampfzug|eisenbahn|bahnmuseum|viaducts?|viadukte?)\b/,/railway|steam|viaduct|trains, planes/i],["glacier",/\b(glaciers?|gletscher)\b/,/glacier|Highest railway/i],["waterfall",/\b(waterfalls?|falls|wasserfall|wasserfalle)\b/,/\bfalls?\b|waterfall/i],["cave",/\b(caves?|hohlen?|grotten?|salt mine|salzmine|salzbergwerk)\b/,/cave|salt mine|inside the mountain/i],["gorge",/\b(gorges?|canyon|schlucht|schluchten)\b/,/gorge|canyon/i],["bears",/\b(bears?|baren?|bar)\b/,/(?<!teddy )\bbears\b/i],["wolves",/\b(wolves|wolf|wolfe)\b/,/wolves/i],["elephants",/\b(elephants?|elefant(?:en)?)\b/,/elephants/i],["animals",/\b(zoos?|animals?|monkeys?|wildlife|tiere|tierpark|affen|butterfl(?:y|ies)|schmetterlinge)\b/,/zoo|animals|(?<!teddy )\bbears\b|elephants|butterfl|ibex|deer/i],["bath",/\b(swimming pools?|pools?|schwimmbad|hallenbad|thermal|spas?|hot springs?|baths?|wellness|thermen?|thermalbad|thermalbader|therme|bader)\b/,/\bbaths?\b|spa town/i],["slides",/\b(water ?slides?|water ?park|rutschbahn(?:en)?|rutschen)\b/,/water slides/i],["wine",/\b(wine|wines|vineyards?|wein|reben|weinberge?|rebberge?)\b/,/wine|vineyard/i],["roman",/\b(romans?|romer|romische?[nrs]?)\b/,/roman/i],["carfree",/\b(car[- ]free|without cars|no cars|autofrei(?:e[nrs]?)?|ohne autos)\b/,/without cars|without a road/i],["heritage",/\b(world heritage|unesco|welterbe|weltkulturerbe)\b/,/World Heritage/i],["art",/\b(art|paintings?|kunst|kunstmuseum|gallery|picasso|klee|gemalde)\b/,/\bart\b|paintings|Paul Klee/i],["science",/\b(science|technology|space|planetarium|physics|experiments?|wissenschaft|technik|cern|weltraum|experimente)\b/,/science|planetarium|particle|try things|touch and try/i],["church",/\b(church|churches|abbey|abbeys|cathedral|monastery|kirche|kirchen|kloster|abtei|kathedrale|munster)\b/,/church|abbey|cathedral|monastery|chapel/i],["bridge",/\b(bridges?|brucke|brucken|hangebrucken?)\b/,/bridge/i],["island",/\b(islands?|insel|inseln)\b/,/island/i],["watches",/\b(watch museum|watches|clocks?|uhren|uhrenmuseum)\b/,/watch/i],["football",/\b(football|soccer|fussball|fifa)\b/,/football/i],["heidi",/\bheidi\b/,/heidi/i],["bond",/\b(james bond|007|goldeneye|bond)\b/,/James Bond|Schilthorn/i],["einstein",/\beinstein\b/,/einstein/i],["tell",/\b(william tell|wilhelm tell|tell)\b/,/William Tell|Rütli/i],["painted",/\b(painted houses|bemalte hauser)\b/,/painted/i],["matterhorn",/\bmatterhorn\b/,/matterhorn|zermatt/i],["aletsch",/\baletsch(?:gletscher)?\b/,/aletsch/i],["garden",/\b(gardens?|flowers|botanical|garten|blumen|botanisch(?:er|en)?|roses|rosen)\b/,/garden|roses|tropical/i],["garbo",/\b(chaplin)\b/,/chaplin/i],["toys",/\b(toys?|teddy bears?|dolls?|spielzeug|puppen)\b/,/toy|teddy/i]],ru=[["ski",/\b(ski|skis|skiing|snowboard|snowboarding|slopes|skifahren|skigebiet|piste|pisten|snowboarden)\b/],["castle",/\b(castles?|fortress|schloss|schlosser|burg|burgen)\b/],["museum",/\b(museums?|exhibitions?|museen|ausstellung(?:en)?)\b/],["town",/\b(old towns?|towns?|cit(?:y|ies)|villages?|altstadt|altstadte|stadt|stadte|stadtchen|dorf|dorfer|dorfchen|shopping|stroll)\b/],["water",/\b(lakes?|lakeside|by the water|river|see|seen|am see|bergsee|bergseen|seeufer|fluss|swim|swimming|schwimmen|baden|boat|boat trip|boat ride|schiff|schifffahrt)\b/],["mountain",/\b(mountains?|peaks?|summits?|hills?|cable cars?|gondolas?|views?|viewpoints?|panoramas?|berge?|bergen|gipfel|hugel|seilbahn|seilbahnen|gondel|gondelbahn|zahnradbahn|bergbahn|aussicht|aussichtspunkt|alps|alpen)\b/]],c0=[["the Emmental",/\b(emmental|emmenthal)\b/,["BE","LU"],i=>i.x>8&&i.x<38&&i.y>-12&&i.y<18&&i.k[0]!=="museum"],["the Toggenburg",/\btoggenburg\b/,["SG"],i=>i.x>120&&i.x<152&&i.y>22&&i.y<50],["the canton of Glarus",/\b(glarnerland|glarus region|kanton glarus|canton of glarus)\b/,["GL"]],["Aargau",/\b(aargau|argovia)\b/,["AG"]],["Thurgau",/\b(thurgau|thurgovia)\b/,["TG"]],["Vaud",/\b(vaud|waadt|waadtland)\b/,["VD"]],["the canton of Uri",/\b(uri|kanton uri)\b/,["UR"]],["Obwalden",/\bobwalden\b/,["OW"]],["Nidwalden",/\bnidwalden\b/,["NW"]],["the canton of Bern",/\b(kanton bern|canton (?:of )?bern)\b/,["BE"]],["the canton of Z\xFCrich",/\b(kanton zurich|canton (?:of )?zurich|zurcher oberland)\b/,["ZH"]],["the canton of Lucerne",/\b(kanton luzern|canton (?:of )?lucerne|entlebuch)\b/,["LU"]],["the canton of Fribourg",/\b(kanton freiburg|canton (?:of )?fribourg)\b/,["FR"]],["the canton of Solothurn",/\b(kanton solothurn|canton (?:of )?solothurn)\b/,["SO"]],["the canton of Schwyz",/\b(kanton schwyz|canton (?:of )?schwyz)\b/,["SZ"]],["Ticino",/\b(ticino|tessin)\b/,["TI"]],["Valais",/\b(valais|wallis)\b/,["VS"]],["the Engadin",/\b(engadine?|oberengadin|unterengadin)\b/,["GR"],i=>i.x>163],["Graub\xFCnden",/\b(graubunden|grisons|bundnerland)\b/,["GR"]],["the Bernese Oberland",/\b(bernese oberland|berner oberland|jungfrau region|jungfrauregion)\b/,["BE"],i=>i.y<-18],["Appenzell",/\b(appenzellerland|appenzell region)\b/,["AI","AR"]],["the Jura",/\b(the jura|jura)\b/,["JU","NE","SO","VD","BE"],i=>i.y>i.x*.62+18&&i.x<35&&i.h>450],["central Switzerland",/\b(central switzerland|zentralschweiz|innerschweiz)\b/,["LU","UR","SZ","OW","NW","ZG"]],["eastern Switzerland",/\b(eastern switzerland|ostschweiz)\b/,["SG","TG","AI","AR","SH","GL"]],["French speaking Switzerland",/\b(romandie|romandy|french[- ](?:speaking )?(?:part|switzerland|side)|westschweiz|welschland)\b/,["VD","GE","NE","JU","FR"]],["Lake Geneva",/\b(lake geneva|lac leman|genfersee)\b/,["VD","GE","VS"],i=>i.y<-42&&i.x<-36&&i.h<900],["Lake Lucerne",/\b(lake lucerne|vierwaldstattersee)\b/,["LU","SZ","UR","NW","OW"],i=>i.x>60&&i.x<95&&i.y>-5&&i.y<16],["Lake Constance",/\b(lake constance|bodensee)\b/,["TG","SG","SH"],i=>i.x>120&&i.y>55],["Lake Z\xFCrich",/\b(lake zurich|zurichsee|zurisee)\b/,["ZH","SG","SZ"],i=>Math.hypot(i.x-91,i.y-38)<20],["Lake Thun",/\b(lake thun|thunersee)\b/,["BE"],i=>Math.hypot(i.x-20,i.y+24)<14],["Lake Brienz",/\b(lake brienz|brienzersee)\b/,["BE"],i=>Math.hypot(i.x-39,i.y+24)<12]],h0={rheinfall:"Rhine Falls",matterhorn:"Gornergrat",jungfrau:"Jungfraujoch","top of europe":"Jungfraujoch",eiger:"Kleine Scheidegg",santis:"Schw\xE4galp",saentis:"Schw\xE4galp",aescher:"Ebenalp","chateau de chillon":"Chillon Castle","schloss chillon":"Chillon Castle",chillon:"Chillon Castle",verkehrshaus:"Museum of Transport","transport museum":"Museum of Transport",kapellbrucke:"Lucerne and the Chapel Bridge","chapel bridge":"Lucerne and the Chapel Bridge",aareschlucht:"Aare Gorge",rheinschlucht:"Rhine Gorge",ruinaulta:"Rhine Gorge",beatushohlen:"St. Beatus Caves","st beatus":"St. Beatus Caves",trummelbachfalle:"Tr\xFCmmelbach Falls",trummelbach:"Tr\xFCmmelbach Falls",staubbachfall:"Lauterbrunnen and Staubbach Falls",lauterbrunnen:"Lauterbrunnen and Staubbach Falls","oeschinen lake":"Oeschinensee",stoos:"Fronalpstock at Stoos",laax:"Crap Sogn Gion",landwasserviadukt:"Landwasser Viaduct",landwasser:"Landwasser Viaduct",brissagoinseln:"Brissago Islands",petersinsel:"St. Peter's Island","lindt museum":"Lindt Home of Chocolate",lindt:"Lindt Home of Chocolate",cailler:"Maison Cailler","zoo zurich":"Z\xFCrich Zoo","zurich zoo":"Z\xFCrich Zoo","zoo basel":"Basel Zoo",zolli:"Basel Zoo","tierpark goldau":"Goldau Wildlife Park",landesmuseum:"National Museum Z\xFCrich","national museum":"National Museum Z\xFCrich",kunsthaus:"Kunsthaus Z\xFCrich",cern:"CERN Science Gateway","olympic museum":"Olympic Museum",lavaux:"Lavaux vineyards at Cully",verzasca:"Lavertezzo in Val Verzasca","burgen von bellinzona":"Bellinzona",gruyere:"Gruy\xE8res",greyerz:"Gruy\xE8res","mount titlis":"Titlis","mount pilatus":"Pilatus","mount rigi":"Rigi","mt pilatus":"Pilatus","mt rigi":"Rigi","mt titlis":"Titlis","sankt moritz":"St. Moritz","saint moritz":"St. Moritz","st moritz":"St. Moritz","st gallen":"St. Gallen","st. gallen":"St. Gallen","saas fee":"Saas-Fee","crans montana":"Crans-Montana",simplon:"Simplon Pass",bernina:"Ospizio Bernina",papiliorama:"Papiliorama","creux-du-van":"Creux du Van",uetliberg:"Uetliberg","monte bre":"Monte Br\xE8",aletsch:"Eggishorn",aletschgletscher:"Eggishorn","aletsch glacier":"Eggishorn",rhonegletscher:null,luzern:"Lucerne and the Chapel Bridge",lucerne:"Lucerne and the Chapel Bridge",zurich:"Z\xFCrich old town",bern:"Bern old town",berne:"Bern old town",geneva:"Geneva old town",genf:"Geneva old town",geneve:"Geneva old town",basel:"Basel old town",basle:"Basel old town",lausanne:"Lausanne old town",biel:"Biel old town",bienne:"Biel old town",freiburg:"Fribourg",neuenburg:"Neuch\xE2tel",grindelwald:"Grindelwald","swiss miniature":"Swissminiatur",heidiland:"Heididorf",rutli:"R\xFCtli",chur:"Chur",wallensee:"Walensee at Walenstadt",walensee:"Walensee at Walenstadt",s\u00E4ntis:"Schw\xE4galp"},u0=[["sunday","sun day","sonntag","sonntags"],["monday","montag"],["tuesday","dienstag"],["wednesday","mittwoch"],["thursday","donnerstag"],["friday","freitag"],["saturday","samstag","sonnabend"]],au=["jan","feb","mar","apr","ma[iy]","jun","jul","aug","sep","o[ck]t","nov","de[cz]"],jl=new Set(`i me my we us our you your he she it they them their one someone somebody everyone people person want wants would could can should shall will may might must do does did done is are was were be been being am have has had having go goes going gone went get gets getting got take takes taking make makes come comes coming visit visiting see seeing show find finding look looking looks search recommend suggest suggestion suggestions tell give help know think like likes love prefer need needs plan planning spend please thanks thank hello hi hey what whats which where wheres when who how why that this these those there here the a an and or but if so then than as of for from to in on at by with without into onto out up down over under near around about between through during after before until till not no yes any some something somewhere anything anywhere nowhere place places spot spots thing things idea ideas option options trip trips day days outing excursion excursions tour journey travel travelling traveling ride train trains bus public transport weather forecast nice good great best better beautiful pretty cool fun lovely perfect ideal interesting amazing worth more most very really quite too also just only even still maybe perhaps whole all every each other another next last first new free time long short way back home return hour hours minute minutes min h today tomorrow week weekend morning afternoon evening night noon lunch possible reach reachable reached able away far fast quick quickly easy easily direct start starting leave leaving swiss switzerland it's i'm we're i'd we'd let's lets don't doesn't there's where's what's
ich mir mich wir uns unser unsere unseren du dir dich er sie es ihr ihnen man jemand leute will wollen mochte mochten wurde wurden konnte konnten kann kannst konnen soll sollen sollte sollten muss mussen darf durfen ist sind war waren sein bin bist hat habe haben hatte hatten geht gehen gehe geh ging fahren fahre fahrt gibt gibt's gib komme kommt kommen kommst mache machen macht besuchen sehen zeig zeige finde finden suche suchen empfiehlst empfehlen vorschlag idee ideen plan planen bitte danke hallo was welche welcher welches welchen wo wohin woher wann wer wie warum dass das der die den dem des ein eine einen einem einer eines und oder aber wenn falls so dann als von vom zu zum zur in im ins an am ans auf aufs aus bei beim bis mit ohne nach vor uber unter neben um durch fur gegen wahrend nicht kein keine keinen nichts ja nein etwas irgendwo irgendwohin irgendwas ort orte platz ausflug ausfluge tagesausflug ausflugsziel ausflugsziele reise reisen zug zugen bahn bus ov wetter prognose schon schone schonen schones schoner gut gute guten gutes besten beste bester bestes toll tolle super cool spannend interessant lohnt sich mehr am meisten sehr wirklich ganz zu auch nur noch mal vielleicht ganze ganzen alle jeder jede jedes andere anderen nachste nachsten nachster letzte erste neue neuen zeit lang lange kurz weg zuruck hause heim stunde stunden std minute minuten min uhr heute morgen woche wochenende morgens vormittag nachmittag abend mittag erreichbar erreichen moglich entfernt weit schnell direkt los starten start schweiz schweizer hin hinfahren unternehmen machen tun da dort hier s d' l' gern gerne lieber viel viele vielen wenig factory liegt sehe langer brauchen braucht klein tief park rest dog dogs hund hunde han hatte max maximum month months monat monate friendly allowed meinem meiner meines freien freier freie region losfahre losfahren losgehen gerade aktuell einfach einfache einfaches einfacher ziel ziele zugfahrt photo photos fotos foto pictures safe sicher deep wird werden diese dieser dieses many i'll i've we'll we've teacher retired pensioniert rentner rentnerin lehrer lehrerin laufer lauferin runner strecke schneedecke uechtland uchtland india indien usa america uk england london germany deutschland business traveller traveler teenager teen boring relaxing entspannt grandkids granny oma opa stay staying staying live living wohne wohnen zwei three drei four vier studente student's erlaubt empfehled empfiehlst schonste schonsten walk closer teenager gnueg genug lohnt schlechtes trotz mountain-top alp run group group's allows allow expat two older folks pls enough yet everywhere total age aged years year student students studenten bored unforgettable that's thats cold winter summer sommer kurze oben richtig empfehlet empfehlen empfehlt worth it's mountain's welcome conditions depth schneehohe idea ausserdem alleine allein alone solo honeymoon grosseltern grandparents grandma grandpa elderly bring end sieht sehen gegen ungefahr budget wetter ganze ganzen mittelland lately richtung fahrplan timetable quickest compare besser bessere better sunnier sonniger warmer closest nearest weiss nice places offene gscheit etwas tolles nimmt dauert dauerts how's take takes long longer total sun rise top day-trip daytrip tagestrip one-day kommen kommt trotzdem lohnen lohnt nehmen nur bitte frage question answer hi hey hoi sali gruezi moin kommst sagen sag kennst kennt weisst wissen friends friend partner wife husband girlfriend boyfriend parents mum mom dad couple freunde freund freundin mann frau eltern paar gruppe besuch visitors guests gaste tourist tourists old alt alte alten altes big small gross grosse kleine kleinen kleiner klein little romantic romantisch famous beruhmt reichen reicht sonst eventuell ungefahr circa ca etwa about roughly ok okay hoch high above higher lower dich tag tage tagen since seit am's beim's bei's`.split(/\s+/)),lu=Object.fromEntries("sunntig sonntag;sunntigs sonntag;mantig montag;mentig montag;zischtig dienstag;mittwuch mittwoch;dunnschtig donnerstag;donnschtig donnerstag;friitig freitag;fritig freitag;samschtig samstag;hut heute;hutt heute;morn morgen;isch ist;chan kann;cha kann;channi kann ich;wott mochte;wotsch mochtest;mir wir;vo von;vom von;uf auf;ufs auf;us aus;em dem;de der;d die;s das;i in;is in;im in;bi bei;nid nicht;nod nicht;nit nicht;z zu;wyt weit;wiit weit;guet gut;chind kinder;chinder kinder;chindern kinder;grosseltere grosseltern;ragen regen;rage regen;regetag regen;ragetag regen;regnets regnet;seeli see;schonschte schonste;schonscht schonste;ere einer;stund stunde;minute minuten;churze kurze;churz kurz;beizli restaurant;beiz restaurant;obe oben;nochi nahe;nachi nahe;offe offen;luzarn luzern;barn bern;zuri zurich;zueri zurich;wanderig wanderung;wandere wandern;ohni ohne;schneehochi schnee;schneehohe schnee;schlitte schlitteln;schlittle schlitteln;schlittele schlitteln;wohi wohin;chomer kommen;chonne konnen;chond konnen;hats hat es;hets hat es;sunne sonne;sunnig sonnig;gseht sieht;gseh sehen;welli welche;welle welcher;ussicht aussicht;fuess fuss;gits gibt es;git gibt;abstimmig abstimmung;erdbebe erdbeben;huser hauser;strass strasse;miner meiner;mim meinem;mis mein;ragewasser regenwasser;ane hin;hundeli hund;schwumme schwimmen;schwimme schwimmen;badi schwimmbad;tagesusflug ausflug;ussflug ausflug;usflug ausflug;familieusflug ausflug familie;familieausflug ausflug familie;familienausflug ausflug familie;bergrestaurant restaurant;schneeschuhwanderig schneeschuh;schneeschuhwanderung schneeschuh;graubunde graubunden;chunnt kommt;chumm komme;me man;meh mehr;oder oder;gondeli gondel;schiffli schiff;bahnli bahn;stadtli stadtchen;dorfli dorf;hutt heute;ziit zeit;zyt zeit;jetz jetzt;au auch;nach nach;chli wenig;chlii klein;zwoo zwei;gabs gibt es;gratis gratis;bruchts braucht es;alleinig allein;blick aussicht;tiif tief;schwiiz schweiz;schwyz schwyz".split(";").map(i=>[i.slice(0,i.indexOf(" ")),i.slice(i.indexOf(" ")+1)])),d0=/ (?:welchem|tag|auf|uhr|wieder|daheim|zuhause|isch|vo|uf|chan|em|us|sunntig|nid|nod|chind|bi|hut|sind|sich|ihr|mir|welche|welcher|wir|mit|und|oder|wo|wohin|wie|wann|was|ist|der|die|das|den|dem|ein|eine|einen|im|am|zum|zur|ab|nach|fur|bei|heute|morgen|kann|gibt|schnee|sonne|regen|nebel|ausflug|kinder|kindern|see|berg|berge|schloss|stunden|stunde|sonntag|montag|dienstag|mittwoch|donnerstag|freitag|samstag|wochenende|nahe|von|zu|es|nicht|mal|warm|wetter) /g,f0=/ (?:i|we|the|a|an|and|or|where|how|when|what|which|is|are|to|for|with|in|on|from|near|today|tomorrow|can|snow|sun|sunny|rain|fog|trip|kids|children|lake|mountain|mountains|castle|hours|hour|sunday|monday|tuesday|wednesday|thursday|friday|saturday|weekend|there|my|go|of|by|best|warm|weather) /g,p0=new Set("schlitteln skifahren snowboarden spazieren baden schwimmen essen wandern klettern laufen bergen".split(" ")),m0=new Set("in i d s z us me hut ane barn rage bi em oder nach au meh schwyz git offe".split(" ")),g0=i=>{let e=tn(i).replace(/ /g,"  "),t=(e.match(d0)||[]).length+e.trim().split(/ +/).filter(s=>lu[s]&&!m0.has(s)).length,n=(e.match(f0)||[]).length;return t===n?null:t>n},_0="zug|baden|brunnen|lenk|elm|wil|first|stoos|sion";function cu(i,e){let t=[];i.forEach((r,a)=>{for(let o of[r.n,e?.[a][1]])if(o){let l=tn(o).trim();t.push([l,r]);let c=l.split(/ and | at | in | above | uber | im | am | bei | und /)[0];c!==l&&c.length>5&&!/^(altstadt|weinberge|aussicht)/.test(c)&&t.push([c,r])}});let n=Object.fromEntries(i.map(r=>[r.n,r]));for(let[r,a]of Object.entries(h0))a&&n[a]&&t.push([tn(r).trim(),n[a]]);t.sort((r,a)=>a[0].length-r[0].length);let s=r=>new RegExp(`(?<=[ '-])${r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}(?=[ '-])`);return t.forEach(r=>r.push(new RegExp(`^(?:${_0})$`).test(r[0])?new RegExp(`(?<= (?:to|from|near|in|around|nach|von|ab|bei|um|aus|visit|nahe|for) )${r[0]}(?= )`):s(r[0]))),async function(a,{today:o=new Date,now:l=0,stop:c=async()=>null}={}){let h=tn(a),_=g0(a);_!==!1&&(h=" "+h.trim().split(" ").map(S=>lu[S]||(p0.has(S+"n")?S+"n":S)).join(" ")+" ");let p=h;_===!1&&(h=h.replace(/ (?:see|seen) /g," "));let x=h,d={text:String(a).trim(),kinds:[],like:[],days:null,when:!1,t:null,back:null,lim:null,from:null,to:null,near:null,area:null,sun:!1,snow:!1,nosnow:!1,inside:!1,warm:!1,high:!1,quiet:!1,famous:!1,kids:!1,any:!1,cannot:[],rest:[],map:null,yes:!1,how:/ (?:how (?:far|long|do i get|do we get|can i get|to get|many hours|many minutes|much time)|wie (?:weit|lange?|komme|kommen|kommt|komm|viele stunden|viele minuten)|take me to|weg nach|way to|zugfahrt|fahrzeit|travel time|train ride) /.test(h),most:!1,vs:null,not:[],last:!1,close:!1,out:!1,de:_},A=S=>S.test(h),f=(S,L)=>{let z=null;return h=h.replace(S,(...U)=>(z=U," ")),z&&L&&L(z),!!z};d.yes=/^ (is|are|does|do|can|will|has|ist|sind|gibt|hat|kann|scheint|liegt|lohnt) /.test(x);for(let[S,L]of l0)if(L.test(p)){if(S==="now"&&/\btrain|zug\b/.test(x))continue;d.map=S;break}d.map&&d.map!=="water"&&/\b(trip|ausflug|where can i go|wohin kann)\b/.test(x)&&(d.map=null);let g=o.getUTCDay(),T=[];f(/ (day after tomorrow|ubermorgen) /,()=>T.push(2)),f(/ heute (morgen|fruh|vormittag) /,()=>{T.push(0),d.t=540}),f(/ (?:am morgen|in der fruh|fruh am morgen|morgens|am vormittag|vormittags|in the morning|this morning|morning) /,()=>{d.t=540}),f(/ (morgen fruh|tomorrow morning) /,()=>{T.push(1),d.t=540}),f(/ (today|heute|now|jetzt|right now|tonight|heut) /,()=>T.push(0)),f(/ (tomorrow|morgen) /,()=>T.push(1)),f(/ (?:this |the |next |coming |dieses |am |kommendes |nachstes )*(?:weekend|week-end|wochenende|wochenend) /,()=>T.push((6-g+7)%7,(7-g)%7)),u0.forEach((S,L)=>f(new RegExp(` (?:on |this |next |coming |am |nachsten |kommenden )*(?:${S.join("|")})s? `),()=>T.push((L-g+7)%7))),f(/ (?:new year'?s eve|silvester) /,()=>T.push(N(12,31))),f(/ (?:new year'?s day|new year|neujahr(?:stag)?) /,()=>T.push(N(1,1)));function N(S,L){let z=o.getUTCFullYear(),U=Math.round((Date.UTC(z,S-1,L)-o)/864e5);return U<-30&&(U=Math.round((Date.UTC(z+1,S-1,L)-o)/864e5)),U}au.forEach((S,L)=>{f(new RegExp(` (?:on |am |the )*(\\d{1,2})(?:st|nd|rd|th|\\.)? ?(?:of )?${S}[a-z]* `),z=>T.push(N(L+1,+z[1]))),f(new RegExp(` (?:on )?${S}[a-z]* (\\d{1,2})(?:st|nd|rd|th)? `),z=>T.push(N(L+1,+z[1])))}),f(/ (?:am )?(\d{1,2})\.(\d{1,2})\.(?:\d{2,4})? /,S=>T.push(N(+S[2],+S[1]))),(f(/ (?:which|what|welche[rmn]?|best|beste[rmn]?|an welchem) (?:is the |ist der )?(?:best |beste |bester )?(?:day|tag|days|tage) (?!trip)/)||A(/^ (when|wann) /)&&!d.map||f(/ (?:this week|next days|diese woche|in den nachsten tagen|next week|nachste woche|during the week|unter der woche) /))&&(d.when=!T.length),au.forEach((S,L)=>f(new RegExp(` (?:in|im|next|nachsten) ${S}[a-z]* `),()=>L!==o.getUTCMonth()&&d.cannot.push("far"))),T.some(S=>S<0||S>6)&&d.cannot.push("far"),d.days=[...new Set(T.filter(S=>S>=0&&S<7))].sort((S,L)=>S-L),d.days.length||(d.days=null);let C=(S,L,z,U)=>(S=+S,/p/.test(z||"")&&S<12&&(S+=12),!z&&U&&S>0&&S<11&&(S+=12),S<25?S*60+(+L||0):null),P="(\\d{1,2})(?:[:.](\\d{2}))? ?(am|pm|a\\.m\\.|p\\.m\\.)?(?: ?(?:uhr|h|o'?clock))?";f(new RegExp(` (?:(?:be |get |come |and |wieder |und )*(?:back|home|return|returning|zuruck|zuhause|daheim|heim)(?: home| hause| sein)? ?(?:by|at|before|until|bis|um|vor|spatestens um|gegen)(?: spatestens)?|(?:by|bis|before|spatestens um|um|gegen) (?=\\d[^ ]* ?(?:uhr |h |pm |o'?clock )?(?:wieder |spatestens )?(?:back|home|zuruck|zuhause|daheim))) ?${P}(?: (?:back|home|zuruck|zuhause|daheim|wieder|sein))* `),S=>{d.back=C(S[1],S[2],S[3],!0)}),f(/ (?:back|home|zuruck|zuhause|daheim) (?:for|before|zum|vor dem) (dinner|abendessen|znacht) /,()=>{d.back=1110});let R=S=>{let L=o0(S[1])+(S[2]?.5:0);return Math.round((/^m/.test(S[3])?L:L*60)/5)*5};f(new RegExp(` (?:in |under |less than |max(?:imum)?\\.? |within |up to |no more than |not more than |at most |only |about |around |hochstens |maximal |unter |weniger als |bis zu |innert |innerhalb von |etwa |nur )*${a0}( and a half| einhalb)?[ -]?(h|hours?|hrs?|std|stunden?|min|mins|minutes?|minuten)(?: (?:away|by train|train ride|by public transport|entfernt|weg|mit dem zug|zugfahrt|fahrt|ride|of travel|travel|journey|from here|von hier))* `),S=>{d.lim=Math.min(300,Math.max(20,R(S)))}),f(new RegExp(` (?:leave |leaving |start |starting |depart |los |abfahrt |starten )*(?:at|um|ab|after|from|nach|around|gegen) ${P}(?= )`),S=>{(S[3]||S[2]||/uhr|clock/.test(S[0])||+S[1]>4)&&(d.t=C(S[1],S[2],S[3]))}),f(new RegExp(" (\\d{1,2})(?:[:.](\\d{2}))? ?(am|pm) "),S=>{d.t=C(S[1],S[2],S[3])}),f(/ (?:very )?(?:early|fruh) /,()=>{d.t=420}),f(/ (?:in the |this |am |heute )*(?:afternoon|nachmittag|nachmittags) /,()=>{d.t=780}),f(/ (?:after lunch|nach dem mittagessen|nach dem mittag|nach dem zmittag) /,()=>{d.t=780}),f(/ (?:at |am |um )?(?:noon|midday|mittag|mittags) /,()=>{d.t=720}),f(/ (?:in the |this |am |heute )*(?:evening|abend|abends) /,()=>{d.t=1020}),f(/ (?:half day|half a day|halber tag|halben tag|halbtags) /)&&(d.lim??(d.lim=60)),f(/ (?:long trip|far away|weit weg|weiter weg) /)&&(d.lim??(d.lim=240)),f(/ (?:(?:when (?:is|does) )?(?:the )?(?:last|letzte[rn]?) (?:train|way|bus|connection|zug|bahn|verbindung|weg)(?: back| home| zuruck| nach hause| hause)?|(?:the )?(?:return|ruckreise|heimweg|ruckfahrt)) (?:from|von|ab|aus) /,()=>{d.last=!0,h=h.replace(/^ */," ")}),/ (?:not (?:too |very )?far (?:away )?from|nicht (?:zu |allzu |so )?weit (?:weg )?von) /.test(h)&&(h=h.replace(/ (?:not (?:too |very )?far (?:away )?from|nicht (?:zu |allzu |so )?weit (?:weg )?von) /," from "),d.lim??(d.lim=75)),f(/ (?:not (?:too |very )?far|nicht (?:zu |allzu |so )?weit|close by|nearby|in der nahe) (?!of |von |from )/,()=>{d.lim??(d.lim=75),h=h.replace(/^ */," ")}),d.close=f(/ (?:the )?(?:closest|nearest|quickest|fastest|schnellste[rn]?|am schnellsten|am nachsten|nachstgelegene[rns]?) /);{let S=h.match(/ ((?:[a-z][a-z.'-]*)(?: [a-z][a-z.'-]*){0,2}) (?:to|nach|bis) (?=[a-z]{3})/);if(S&&!/ (?:from|ab|von|aus) /.test(h.slice(0,S.index+S[0].length))){let L=S[1].split(" ");for(let z=Math.max(0,L.length-2);z<L.length;z++){let U=L.slice(z);if(U.some(Z=>jl.has(Z)||Z.length<3))continue;let X=await c(U);if(X&&X.used===U.length){d.from=X,d.how=!0,h=h.replace(` ${U.join(" ")} `," ");break}}}}for(let S of[/ (?:start(?:ing)? (?:in|at|from)|leav(?:e|ing) from|(?:i|we) (?:live|am|are) in|i'm in|we're in|living in|based in|wohnen? in|bin in|sind in|from|ab|von|aus) ((?:[a-z][a-z.'-]*|\d+)(?: (?:[a-z][a-z.'-]*)){0,3}) /]){let L=0;for(;;){let z=h.slice(L).match(S);if(!z)break;let U=L+z.index,X=z[1].split(" "),Z=/(?:far|away|weit|weg|see|view|entfernt|nahe) $/.test(h.slice(0,U+1));if(L=U+5,Z||/^(here|home|the|a|an|my|hier|hause|there|zu|der|dem|den|wo|da)$/.test(X[0]))continue;let re=await c(X.filter(q=>q));if(re){d.from=re;let q=X.slice(0,re.used).join(" "),de=h.indexOf(q,U);h=h.slice(0,U)+" "+h.slice(de+q.length);break}}}let m=S=>(_&&S.de||S.n).replace(/ old town| and the Chapel Bridge|^Altstadt | und die Kapellbrücke/g,"");for(let S of c0)d.area||f(S[1],()=>{d.area=S});let w=!1;h=h.replace(/ (?:not (?:too )?far from|close to|near|nearby|around|in the area of|next to|in der nahe von|in der nahe|nahe|nicht (?:zu )?weit (?:weg )?von|rund um|bei|um) (?=[a-z])/,()=>(w=!0," near "));let G=/ (?:or|oder|vs|versus|compare|compared|vergleich|vergleiche|besser|better|lieber) /.test(x);d.any=/ (?:or|oder) /.test(x);for(let[S,L]of ru)f(new RegExp(` (?:bored of|tired of|enough of|no more|anything but|except|not (?:just|only|another|a)|no|genug von|gnueg von|satt|kein|keine|keinen|ausser|nicht (?:nur|schon wieder|in)) (?:the |a |die |den |das )?${L.source.replace(/^\\b|\\b$/g,"")} `,"g"),()=>d.not.push(S));{let S=[],L=h;for(let[z,U,X]of t){let Z=L.match(X);if(Z&&!S.some(re=>re[1]===U)){let re=/ (?:not(?: just| only)?|except|anything but|ausser|nicht(?: nur)?|statt|instead of) $/.test(L.slice(0,Z.index));if(L=L.slice(0,Z.index)+" ".repeat(z.length)+L.slice(Z.index+z.length),re||S.push([Z.index,U]),S.length>2)break}}h=L.replace(/ +/g," "),S.sort((z,U)=>z[0]-U[0]),S.length>1&&G&&(d.vs=S.map(z=>z[1])),S.length&&(d.to=S.at(S.length>1&&!G&&/^ (?:how|wie|from|von|ab) /.test(x)?-1:0)[1])}for(let[S,L]of ou)if(S!=="matterhorn"&&S!=="aletsch"&&S!=="einstein"){let z=new RegExp(L.source,"g");f(z)&&d.like.push(S)}d.kids=f(/ (?:(?:the |my |our |two |three |small |little |young |den |mit |zwei |drei |kleinen? |meinen? |unseren? |\d+ )*(?:kids?|child|children|family|families|toddlers?|baby|babies|sons?|daughters?|kinder|kindern|kind|familie|familien|tochter|sohn|grandchildren|enkel|enkelkinder)(?: friendly| freundlich)?(?: (?:of )?\d+(?: (?:years?|jahre)(?: old| alt)?)?)?) /g),/ (?:(?:which|what) (?:places|parts|regions|towns) (?:have|has|are|is|will)|where (?:is|will|does|do)|wo (?:hat|liegt|ist|gibt|wird)|welche orte) (?:[a-z]+ ){0,4}(?:fog|foggy|nebel|neblig|hochnebel) /.test(x)&&!/ (?:above|over|no|without|uber|kein|ohne) /.test(x)&&(d.only="fog"),f(/ (?:romantic|romantische[rns]?|romantisch|romance|date|honeymoon) /,()=>{d.romantic=!0}),/ (?:train window|scenic|panoramic|panorama|from (?:a|the) train|aus dem zug|panoramazug|zugfenster) /.test(x)&&(d.out=!0),d.most=/ (?:most|deepest|sunniest|warmest|meisten|sonnigste[rn]?|warmste[rn]?|longest|langsten) /.test(x),f(/ (?:no|without|ohne|kein|keinen) (?:snow|schnee) /)&&(d.nosnow=!0),f(/ (?:above|over|out of|uber|escape|raus aus|weg vom) (?:the |dem |den )?(?:fog|clouds|nebel|wolken|hochnebel) /)&&(d.high=d.sun=!0),f(/ (?:fog|foggy|nebel|neblig|hochnebel) /,()=>{d.high=d.sun=!0}),/ (?:sled|sledge|sledging|sledding|sledges|toboggan|tobogganing|schlitteln|schlitten) /.test(h)&&d.cannot.push("sled"),f(/ (?:(?:most |lots of |much |deep |the |in the |fresh |viel |am meisten |im |mit )*(?:snow|snowy|schnee|sled|sledge|sledging|sledding|sledges|toboggan|tobogganing|schlitteln|schlitten|snowshoe|snowshoeing|schneeschuh|schneeschuhlaufen|winter wonderland|verschneit)) /g)&&(d.snow=!0),f(/ (?:in the |lots of |most |much |the |in der |an der |viel |mit |am meisten )*(?:sun|sunny|sunshine|sunniest|sonne|sonnig|sonnige[rns]?|sonnigste[rn]?|sonnenschein|blue sky|good weather|nice weather|gutes wetter|schones wetter|schonem wetter|blauer himmel) /g)&&(d.sun=!0),/ (?:scheint|shines?) /.test(x)&&(f(/ (?:scheint|shines?|shining) /),d.sun=!0),f(/ (?:(?:if|when|in case|falls|wenn) (?:it |es )?(?:rains?|is raining|regnet)|(?:in )?bad weather|(?:bei )?schlechte[mrs]? wetter|schlechtwetter|indoors?|inside|drinnen|im trockenen|rainy day|regentag|rainy|raining|rain|regen|regnet|dry|trocken) /g)&&(d.inside=!0),f(/ (?:warm|warmest|warmer|hot|warmste[rn]?|warmes?|mild) /g)&&(d.warm=!0),f(/ (?:i |we )?(?:hate|avoid|without|away from|no) (?:the )?(?:crowds|tourists) |ohne touristen /)&&(d.quiet=!0),f(/ (?:quiet|calm|not (?:too )?touristy|untouristisch|few people|no crowds|without crowds|hidden|secret|geheimtipps?|ruhig|ruhige[rns]?|less known|unknown|wenig leute|nicht uberlaufen|off the beaten track|insider) /g)&&(d.quiet=!0),/ (?:famous|must see|must-see|highlights?|iconic|beruhmte?[srn]?|bekannte?[srn]?) /.test(x)&&(f(/ (?:must see|must-see|highlights?|iconic|beruhmte?[srn]?|bekannte?[srn]?) /g),d.famous=!0);for(let[S,L]of ru){let z=new RegExp(L.source,"g"),U=h.match(z)?.join(" ");U&&(/swim|schwimm|bad/.test(U)&&d.cannot.push("swim"),/boat|schiff/.test(U)&&d.cannot.push("boat"),d.kinds.push(S),h=h.replace(new RegExp(L.source,"g")," "))}d.kinds.includes("mountain")&&(d.kinds.length>1||d.like.length)&&!/ (?:mountains?|peaks?|summits?|hills?|berge?|bergen|gipfel|cable cars?|gondolas?|seilbahn(?:en)?|gondel(?:bahn)?|bergbahn) /.test(x)&&(d.kinds=d.kinds.filter(S=>S!=="mountain")),f(/ (?:hikes?|hiking|walks?|walking|trails?|wandern|wanderung(?:en)?|wanderweg|spazieren|spaziergang|to fuss|zu fuss|on foot|laufen) /g)&&(d.out=!0,d.cannot.push("trails")),f(/ (?:outdoors?|outside|nature|natur|draussen|an der frischen luft|fresh air|green) /g)&&(d.out=!0),f(/ (?:flat|flach|bad knees|knees|knie|easy walk) /g,()=>{d.cannot.includes("trails")||d.cannot.push("trails")}),w&&!d.to&&(w=await c(h.trim().split(" ").filter(S=>S&&!jl.has(S)).slice(0,3)).then(S=>{if(S)for(let L of S.words||[])h=h.replace(` ${L} `," ");return S}).catch(()=>null)),w&&!d.to?d.near=w:w!==!1&&d.to&&!d.vs&&/ (?:close to|near|around|in der nahe|nahe|rund um|bei|next to|in the area of) /.test(x)?(d.near={x:d.to.x,y:d.to.y,name:m(d.to)},d.to=null):d.to&&!d.vs&&!d.last&&d.to.k[0]==="town"&&(d.kinds.length||d.like.length||d.inside||d.kids)&&!/ (?:how do i get|how do we get|wie komme) /.test(x)&&(d.near={x:d.to.x,y:d.to.y,name:m(d.to),r:9},d.to=null),d.romantic&&!d.kinds.length&&!d.like.length&&!d.to&&(d.kinds=["castle","water","town"],d.any=!0),d.near&&d.kinds.length===1&&d.kinds[0]==="town"&&!/town|village|altstadt|dorf|stadtchen/.test(x)&&(d.kinds=[]),d.to&&(d.area=null);for(let[S,L]of[["price",/ (?:half-fare(?: card)?|half fare(?: card)?|halbtax|halbtax-abo|ga|francs|franken|chf|swiss travel pass|tickets?|billett|eintritt|budget|cheap|cheapest|budget|price|prices|cost|costs|expensive|free of charge|gunstig|gunstige[rns]?|billig|preis|preise|kosten|kostet|gratis|kostenlos) /],["night",/ (?:hotel|hotels|overnight|stay the night|two days|2 days|ubernachten|ubernachtung|zwei tage|hostel|airbnb) /],["food",/ (?:restaurants?|eat|eating|food|fondue|raclette|brunch|lunch|cafe|coffee|essen|znacht|zmittag|beer|bier|bars?) /],["open",/ (?:open|opening hours?|opening times?|closed|offen|geoffnet|geschlossen|offnungszeiten) /],["dog",/ (?:dog-friendly|dogs?|hund|hunden?|hunde) /],["wheels",/ (?:rollstuhlgerecht|rollstuhlgangig|wheelchair|stroller|buggy|pram|rollstuhl|kinderwagen|barrierefrei|accessible) /],["events",/ (?:events?|concerts?|festivals?|christmas markets?|fireworks|konzerte?|weihnachtsmarkte?|weihnachtsmarkt|feuerwerk|market|markt|party) /],["nocar",/ (?:without a car|no car|ohne auto|without car) /],["car",/ (?:(?:have |with )?(?:the |a |our |my )?car|auto|by car|driving|drive|parking|mit dem auto|autofahrt|parkplatz) /]])f(new RegExp(L.source,"g"),()=>S==="nocar"||d.cannot.push(S));if(d.rest=[...new Set(h.trim().split(/\s+/).map(S=>S.replace(/^['.\-:]+|['.\-:]+$/g,"")).filter(S=>S.length>2&&!jl.has(S)&&!/^\d/.test(S)))],!d.to&&!d.near&&!d.area&&!d.from&&d.rest.length)for(let S=0;S<d.rest.length;S++){let L=d.rest[S];if(L.length<4)continue;let z=d.rest[S+1]?await c([L,d.rest[S+1]],!0):null,U=z||await c([L],!0);if(U){d.spot=U,d.rest=d.rest.filter((X,Z)=>Z<S||Z>=S+U.used);break}}return d}}var hu=(i,e,t=i.canton)=>{if(e.area&&(!e.area[2].includes(t)||e.area[3]&&!e.area[3](i))||e.near&&Math.hypot(i.x-e.near.x,i.y-e.near.y)>(e.near.r||25))return!1;let n=[...e.kinds.map(s=>i.k.includes(s)),...e.like.map(s=>ou.find(r=>r[0]===s)[2].test(i.n+" "+i.t))];return e.kids&&!e.nokids&&!e.kinds.length&&!e.like.length&&!e.snow&&n.push(i.k.includes("kids")),e.not.some(s=>i.k.includes(s))||e.out&&i.inside?!1:n.length?e.any?n.some(Boolean):n.every(Boolean):!0};var Ql={lakes:[["thun","Lake Thun","Thunersee",45.94],["brienz","Lake Brienz","Brienzersee",28.43],["geneva","Lake Geneva Genfersee","Lac L\xE9man",573.06],["neuchatel","Lake Neuchatel Neuenburgersee","Lac de Neuch\xE2tel",212.09],["biel","Lake Biel Lac de Bienne","Bielersee",38.11],["murten","Lake Murten Lac de Morat","Murtensee",22.35],["joux","","Lac de Joux",8.55],["lowerzurich","Lake Zurich","Z\xFCrichsee",65.38],["upperzurich","Upper Lake Zurich","Obersee",17.66],["walensee","Lake Walen","Walensee",22.84],["zug","Lake Zug","Zugersee",35.64],["lucernekreuztrichterandvitznauerbecken","Lake Lucerne","Vierwaldst\xE4ttersee",83.47],["lucerneurnersee","Lake Uri","Urnersee",21.77],["lucernealpnachersee","","Alpnachersee",3.31],["upperconstance","Lake Constance","Bodensee",440.85],["lowerconstance","Lower Lake Constance","Untersee",60.24],["maggiore","","Lago Maggiore",205.63],["upperlugano","Lake Lugano Luganersee","Lago di Lugano",43.6],["hallwil","","Hallwilersee",10.07],["baldegg","","Baldeggersee",5.13],["sempach","","Sempachersee",14.13],["aegeri","","\xC4gerisee",6.7],["sarnen","","Sarnersee",6.97],["lungern","","Lungerersee",1.76],["greifensee","","Greifensee",8.03],["pfaffikon","","Pf\xE4ffikersee",2.97],["sihlsee","","Sihlsee",10.25],["gruyere","Greyerzersee","Lac de la Gruy\xE8re",9.13],["klontalersee","","Kl\xF6ntalersee",2.95],["poschiavo","","Lago di Poschiavo",1.73],["sils","Lej da Segl","Silsersee",3.72],["silvaplana","Lej da Silvaplauna","Silvaplanersee",2.6],["champfer","","Lej da Champf\xE8r",.39],["stmoritz","Lej da San Murezzan","St. Moritzersee",.72],["lauerz","","Lauerzersee",2.56],["rotsee","","Rotsee",.42],["turlersee","","T\xFCrlersee",.49],["amsoldingersee","","Amsoldingersee",.38],["moossee","","Moossee",.27],["mauensee","","Mauensee",.56],["soppensee","","Soppensee",.23],["oeschinensee","","Oeschinensee",1.2],["cadagno","","Lago di Cadagno",.26],["huttwilersee","","H\xFCttwilersee",.36],["burgaschisee","","Burg\xE4schisee",.22],["gerzensee","","Gerzensee",.26],["brenet","","Lac Brenet",.6],["uebeschisee","","Uebeschisee",.15],["bret","","Lac de Bret",.45],["lioson","","Lac Lioson",.07],["chavonnes","","Lac des Chavonnes",.05],["lenkerseeli","","Lenkerseeli",.03],["untererchatzensee","","Katzensee",.18],["nussbommersee","","Nussbaumersee",.25],["tome","","Lago di Tom\xE8",.06]],rivers:[["2135","Aare","Bern, Sch\xF6nau",.725,-2.004],["2019","Aare","Brienzwiler",49.942,-22.626],["2016","Aare","Brugg",56.959,59.353],["2029","Aare","Br\xFCgg, Aegerten",-11.782,19.018],["2113","Aare","Felsenau, K.W. Klingnau (U.W.)",59.142,71.836],["2085","Aare","Hagneck",-19.325,11.65],["2457","Aare","Ringgenberg, Goldswil",33.731,-28.492],["2030","Aare","Thun",13.235,-20.721],["2485","Allaine","Boncourt, Fronti\xE8re",-32.155,61.215],["2232","Allenbach","Adelboden",8.693,-51.709],["2609","Alp","Einsiedeln",98.64,23.035],["2290","Areuse","St-Sulpice",-67.001,-4.145],["2170","Arve","Gen\xE8ve, Bout du Monde",-98.788,-84.877],["2433","Aubonne","Allaman, Le Coulet",-79.278,-52.591],["2604","Biber","Biberbrugg",97.228,23.278],["2106","Birs","M\xFCnchenstein, Hofmatt",13.571,63.084],["2034","Broye","Payerne, Caserne d'aviation",-38.329,-12.681],["2327","Dischmabach","Davos, Kriegsmatte",186.224,-16.63],["2210","Doubs","Ocourt",-27.445,44.458],["2434","D\xFCnnern","Olten, Hammerm\xFChle",34.317,44.487],["2070","Emme","Emmenmatt, nur Hauptstation",23.616,.426],["2481","Engelberger Aa","Buochs, Flugplatz",73.557,2.86],["2415","Glatt","Rheinsfelden",78.046,69.716],["2308","Goldach","Goldach, Bleiche, nur Hauptstation",153.134,61.531],["2635","Grossbach","Einsiedeln, Gross",100.726,18.127],["2276","Grosstalbach","Isenthal",85.505,-3.949],["2159","G\xFCrbe","Belp, M\xFClimatt",4.814,-7.321],["2462","Inn","S-chanf",195.792,-34.093],["2265","Inn","Tarasp",216.82,-14.079],["2634","Kleine Emme","Emmen",63.698,13.656],["2150","Landquart","Felsenbach",165.384,4.914],["2343","Langete","Huttwil, H\xE4berenbad",29.581,19.138],["2410","Liechtensteiner Binnenkanal","Ruggell",157.758,34.597],["2243","Limmat","Baden, Limmatpromenade",65.65,58.684],["2372","Linth","Mollis, Linthbr\xFCcke",123.985,17.967],["2104","Linth","Weesen, Bi\xE4sche",125.173,21.385],["2269","Lonza","Blatten",29.128,-59.081],["2109","L\xFCtschine","Gsteig",33.14,-31.809],["2161","Massa","Blatten bei Naters",43.694,-62.709],["2369","Menthue","Yvonand, La Mauguettaz",-54.552,-19.131],["2084","Muota","Ingenbohl",88.267,6.169],["2386","Murg","Frauenfeld",109.54,69.68],["2126","Murg","W\xE4ngi",114.098,61.728],["2374","Necker","Mogelsberg, Aachs\xE4ge",127.103,47.295],["2366","Poschiavino","La R\xF6sa",202.113,-57.988],["2493","Promenthouse","Gland, Route Suisse",-89.931,-59.916],["2152","Reuss","Luzern, Geissmattbr\xFCcke",65.335,11.792],["2018","Reuss","Mellingen",62.835,52.577],["2056","Reuss","Seedorf",90.083,-6.767],["2473","Rhein","Diepoldsau, Rietbr\xFCcke",166.305,50.371],["2288","Rhein","Neuhausen, Flurlingerbr\xFCcke",89.14,81.987],["2130","Rhein (Oberwasser)","Laufenburg",46.057,67.48],["2392","Rhein (Oberwasser)","Rheinau",87.416,77.146],["2143","Rhein","Rekingen",67.045,69.233],["2091","Rhein","Rheinfelden, Messstation",27.189,67.845],["2139","Rheintaler Binnenkanal","St. Margrethen",167.194,57.809],["2613","Rhein","Weil, Palmrainbr\xFCcke",11.732,72.316],["2174","Rh\xF4ne","Chancy, Aux Ripes",-113.397,-87.665],["2606","Rh\xF4ne","Gen\xE8ve, Halle de l'Ile",-100.11,-82.15],["2623","Rhone","Oberwald",69.857,-45.923],["2009","Rh\xF4ne","Porte du Scex",-42.351,-66.716],["2612","Riale di Pincascia","Lavertezzo",108.048,-76.044],["2347","Riale di Roggiasca","Roveredo, Bacino di compenso",133.557,-81.838],["2414","Rietholzbach","Mosnang, Rietholz",118.825,48.448],["2617","Rom","M\xFCstair",230.8,-31.294],["2256","Rosegbach","Pontresina",188.796,-48.308],["2467","Saane","G\xFCmmenen",-14.895,-.807],["2499","Schlichenden Br\xFCnnen","Muotathal",102.403,3.33],["2608","Sellenbodenbach","Neuenkirch",58.557,18.252],["2179","Sense","Th\xF6rishaus, Sensematt",-6.661,-6.958],["2176","Sihl","Z\xFCrich, Sihlh\xF6lzli",82.137,46.891],["2112","Sitter","Appenzell",149.036,44.216],["2282","Sperbelgraben","Wasen, Kurzeneialp",30.725,7.272],["2307","Suze","Sonceboz",-20.177,27.344],["2044","Thur","Andelfingen",93.5,72.506],["2181","Thur","Halden",133.558,63.185],["2068","Ticino","Riazzino",113.644,-86.499],["2167","Tresa","Ponte Tresa, Rocchetta",109.581,-107.857],["2432","Venoge","Ecublens, Les Bois",-67.976,-45.834],["2351","Vispa","Visp",34.026,-74.099],["2033","Vorderrhein","Ilanz",134.998,-17.965],["2500","Worble","Ittigen",2.996,2.474]]};var Ct=i=>(i=Math.round(i),i<60?`${i} min`:`${i/60|0} h${i%60?" "+i%60+" min":""}`),nn=i=>i<20?Math.round(i):Math.round(i/5)*5,rt=i=>{let e=(Math.round(i)%1440+1440)%1440;return`${String(e/60|0).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`},vi=i=>`${Math.round(i)<0?"\u2212":""}${Math.abs(Math.round(i))}\xB0`,Yn=(i,e)=>e&&i.de||i.n,du=(i,e)=>e?i.tde:i.t,Fi=i=>i<20?Math.round(i):Math.round(i/5)*5,v0=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),ec={mountain:["mountains","Berge"],water:["lakes and rivers","Seen und Fl\xFCsse"],town:["towns and villages","St\xE4dte und D\xF6rfer"],castle:["castles","Schl\xF6sser"],museum:["museums","Museen"],ski:["ski areas","Skigebiete"]},y0={chocolate:["chocolate","Schokolade"],trains:["famous railways","ber\xFChmte Bahnen"],glacier:["glaciers","Gletscher"],waterfall:["waterfalls","Wasserf\xE4lle"],cave:["caves","H\xF6hlen"],gorge:["gorges","Schluchten"],animals:["animals","Tiere"],bears:["bears","B\xE4ren"],wolves:["wolves","W\xF6lfe"],elephants:["elephants","Elefanten"],bath:["thermal baths","Thermalb\xE4der"],slides:["water slides","Wasserrutschen"],wine:["vineyards","Weinberge"],roman:["Roman ruins","Spuren der R\xF6mer"],carfree:["villages without cars","D\xF6rfer ohne Autos"],heritage:["World Heritage","Welterbe"],art:["art","Kunst"],science:["science","Wissenschaft"],church:["churches and abbeys","Kirchen und Kl\xF6ster"],bridge:["bridges","Br\xFCcken"],island:["islands","Inseln"],watches:["watches","Uhren"],football:["football","Fussball"],heidi:["Heidi","Heidi"],bond:["James Bond","James Bond"],tell:["William Tell","Wilhelm Tell"],painted:["painted houses","bemalte H\xE4user"],garden:["gardens","G\xE4rten"],garbo:["Charlie Chaplin","Charlie Chaplin"],toys:["toys","Spielzeug"]},b0={"the Emmental":["in the Emmental","im Emmental"],"the Toggenburg":["in the Toggenburg","im Toggenburg"],"the canton of Glarus":["in the canton of Glarus","im Glarnerland"],Aargau:["in Aargau","im Aargau"],Thurgau:["in Thurgau","im Thurgau"],Vaud:["in Vaud","in der Waadt"],"the canton of Uri":["in the canton of Uri","im Kanton Uri"],Obwalden:["in Obwalden","in Obwalden"],Nidwalden:["in Nidwalden","in Nidwalden"],"the canton of Bern":["in the canton of Bern","im Kanton Bern"],"the canton of Z\xFCrich":["in the canton of Z\xFCrich","im Kanton Z\xFCrich"],"the canton of Lucerne":["in the canton of Lucerne","im Kanton Luzern"],"the canton of Fribourg":["in the canton of Fribourg","im Kanton Freiburg"],"the canton of Solothurn":["in the canton of Solothurn","im Kanton Solothurn"],"the canton of Schwyz":["in the canton of Schwyz","im Kanton Schwyz"],Ticino:["in Ticino","im Tessin"],Valais:["in Valais","im Wallis"],"the Engadin":["in the Engadin","im Engadin"],Graub\u00FCnden:["in Graub\xFCnden","in Graub\xFCnden"],"the Bernese Oberland":["in the Bernese Oberland","im Berner Oberland"],Appenzell:["in Appenzell","im Appenzellerland"],"the Jura":["in the Jura","im Jura"],"central Switzerland":["in central Switzerland","in der Zentralschweiz"],"eastern Switzerland":["in eastern Switzerland","in der Ostschweiz"],"French speaking Switzerland":["in French speaking Switzerland","in der Westschweiz"],"Lake Geneva":["on Lake Geneva","am Genfersee"],"Lake Lucerne":["on Lake Lucerne","am Vierwaldst\xE4ttersee"],"Lake Constance":["on Lake Constance","am Bodensee"],"Lake Z\xFCrich":["on Lake Z\xFCrich","am Z\xFCrichsee"],"Lake Thun":["on Lake Thun","am Thunersee"],"Lake Brienz":["on Lake Brienz","am Brienzersee"]},xo={price:["I do not know any prices.","Preise kenne ich nicht."],night:["I only plan day trips, without a night away.","Ich plane nur Tagesausfl\xFCge, ohne \xDCbernachtung."],food:["I do not know any restaurants.","Restaurants kenne ich nicht."],dog:["I do not know where dogs are welcome.","Wo Hunde willkommen sind, weiss ich nicht."],wheels:["I do not know which places work with a wheelchair or a pram.","Welche Orte mit Rollstuhl oder Kinderwagen gehen, weiss ich nicht."],events:["I do not know any events.","Veranstaltungen kenne ich nicht."],car:["I plan with trains, buses, boats and lifts, not with the car.","Ich plane mit Zug, Bus, Schiff und Seilbahn, nicht mit dem Auto."],trails:["I do not know any hiking trails, only the places where you can start.","Wanderwege kenne ich nicht, nur die Orte, an denen du starten kannst."],open:["I do not know opening hours, so please check the website of the place.","\xD6ffnungszeiten kenne ich nicht, schau bitte auf der Website des Ortes nach."],fog:["This page knows where the sun shines, but not where the fog lies. Ask me for a place in the sun.","Diese Seite weiss, wo die Sonne scheint, aber nicht, wo der Nebel liegt. Frag mich nach einem Ort an der Sonne."],sled:["I do not know any sledge runs, only where snow lies.","Schlittelwege kenne ich nicht, nur wo Schnee liegt."],swim:["I do not know where swimming is allowed.","Wo man baden darf, weiss ich nicht."]},S0={roads:["roads/","de/gotthard-stau/","roads","Swiss roads right now","Schweizer Strassen gerade jetzt"],"old-maps":["old-maps/","de/alte-karten/","street","Your street 100 years ago","Deine Strasse vor 100 Jahren"],"ice-age":["ice-age/","de/eiszeit/","ice","Switzerland under ice","Die Schweiz unter Eis"],sun:["sun/",0,"sun","When the sun comes back","Wann die Sonne zur\xFCckkommt"],rain:["rain/",0,"rain","Where your rain goes","Wohin dein Regen fliesst"],mountains:["mountains/",0,"mountains","Which mountains you can see","Welche Berge du siehst"],houses:["houses/",0,"houses","How old the houses are","Wie alt die H\xE4user sind"],names:["names/",0,"names","Where your name lives","Wo dein Name wohnt"],earthquakes:["earthquakes/",0,"quakes","When Switzerland shakes","Wenn die Schweiz bebt"],power:["power/",0,"power","Where Swiss power comes from","Woher der Schweizer Strom kommt"],votes:["votes/",0,"votes","How Switzerland votes","Wie die Schweiz stimmt"],cantons:["cantons/",0,"cantons","People in every canton since 1850","Menschen in jedem Kanton seit 1850"],"100-francs":["100-francs/",0,"francs","What 100 francs could buy","Was man f\xFCr 100 Franken bekam"],water:["water/","de/wassertemperatur/","water","How warm the water is","Wie warm das Wasser ist"],now:["now/",0,"now","Switzerland right now","Die Schweiz gerade jetzt"]},uu={mountains:"from=",rain:"drop=","ice-age":"at=",sun:"spot=",houses:"house="};function fu(i){let e=u=>i.dateOf(u).getTime(),t=(u,M,W="long")=>i.dateOf(u).toLocaleDateString(M?"de-CH":"en-GB",{weekday:W,timeZone:"UTC"}),n=(u,M)=>u===0?M?"heute":"today":u===1?M?"morgen":"tomorrow":(M?"am ":"on ")+t(u,M),s=u=>u[0].toUpperCase()+u.slice(1),r=(u,M)=>{let W=i.now().m,O=u.t??540;return M?O:Math.max(O,Math.ceil(W/10)*10)},a=()=>i.now().m<840?0:1,o=new Map,l=0,c=async(u,M,W)=>{let O=[u,i.dayN(M),W].join();if(o.has(O))return o.get(O);let _e=await i.ask("reach",{s:u,day:i.dayN(M),t:W,id:"a"+ ++l});return _e&&(o.size>24&&o.clear(),o.set(O,_e)),_e},h=u=>u.from||i.start(),_=(u,M)=>u.open&&(W=>W<u.open[0]||W>u.open[1])(i.dateOf(M).getUTCMonth()+1);function p(u,M,W,O){let _e=[],k=i.wx(),V={...u,kinds:O.likes?[]:u.kinds,nokids:O.nokids,any:O.any||u.any,near:u.near&&{...u.near,r:(u.near.r||25)*O.wide}};for(let ae of i.PL){let te=W.P[ae.i];if(!te||te[2]<-1e6||_(ae,M)||te[0]>O.lim||!hu(ae,V)||(te[0]<8||ae.k[0]==="town"&&Math.hypot(ae.x-(O.S?.x??1e3),ae.y-(O.S?.y??0))<3.5)&&!(u.near||u.area))continue;let[ue,we,Je]=te,me=Math.min(Je,1320,u.back?u.back-ue-5:1e4);if(Math.min(me,ae.k[0]==="town"?1290:1080)-we<75||we>(u.kinds.includes("ski")?900:930)&&(u.snow||/ski|mountain/.test(ae.k[0])))continue;let ye=k&&k.visit(ae,e(M),we,me);O.strict&&(u.inside&&!ae.inside||(u.snow||u.sun||u.warm||u.high)&&ae.inside&&!u.inside&&!u.kinds.length&&!u.like.length||ye&&(u.sun&&ye.sun<1.5||u.high&&ae.h<900||u.snow&&!(ye.snow>=10)||u.nosnow&&ye.snow>3))||_e.push({p:ae,k:M,r:{dur:ue,arr:we,last:Je,end:me},v:ye,s:d(x(u,O)?{...u,close:!0}:u,ae,ue,ye,O)})}return _e}let x=(u,M)=>u.lim&&M.lim>u.lim;function d(u,M,W,O,_e){let k=Math.max(150,_e.lim>299?200:_e.lim),V=(u.famous?48:u.quiet?-22:26)*M.pop+(u.close?60:16)*(1-Math.max(W,u.close?5:40)/k);if(!u.near&&!u.area&&!u.most&&(V-=Math.max(0,W-110)*.1),u.near&&(V-=.8*Math.max(0,Math.hypot(M.x-u.near.x,M.y-u.near.y)-4)),u.kids&&M.k.includes("kids")&&(V+=14),!O)return V;let ae=O.wet+O.white*.5;return u.most?(u.snow?O.snow:u.warm?O.t*10:O.sun*20)+V*.02:(u.warm&&(V+=O.t*3.5),V+=M.inside?u.inside?20:9+Math.min(12,ae*4)-5*Math.min(1,O.sun/4):(u.sun?66:44)*Math.min(1,O.sun/(u.sun?6:4.5))-Math.min(26,ae*6),!M.inside&&M.h>1500&&O.gust>55&&(V-=Math.min(24,(O.gust-55)*.7)),u.high&&(V+=14*v0((M.h-900)/700)),u.snow?V+=34*Math.min(1,O.snow/60)+(M.k.includes("ski")||M.k.includes("mountain")?8:0):M.k.includes("ski")?V+=u.kinds.includes("ski")?30*Math.min(1,O.snow/60):O.snow>30?3:-6:M.k[0]==="mountain"&&O.snow>15&&(V+=4),u.kids&&M.k.includes("kids")&&(V+=6),V)}let A=(u,M)=>{if(u.sort((O,_e)=>_e.s-O.s),M.most||M.close)return u;let W=[];for(u=u.slice(0,120);u.length;){let O=0,_e=-1e9;for(let k=0;k<Math.min(u.length,40);k++){let V=u[k].s;for(let ae of W.slice(-6)){let te=Math.hypot(ae.p.x-u[k].p.x,ae.p.y-u[k].p.y);te<9&&(V-=13*(1-te/9))}!M.kinds.length&&!M.like.length&&!M.kids&&(V-=5.5*W.slice(-3).filter(ae=>ae.p.k[0]===u[k].p.k[0]).length),V>_e&&(_e=V,O=k)}W.push(u.splice(O,1)[0])}return W},f=(u,M)=>{if(!u)return"";let W=u.bright>=40&&u.sun>=(u.to-u.from)/60*.6;return u.sun>=.7&&u.from!=null?`${M?W?"Sonne":"Etwas Sonne":W?"Sunny":"Some sun"} ${rt(u.from)} ${M?"bis":"to"} ${rt(u.to)}`:u.wet>1?M?"Regen":"Rain":u.white>1?M?"Schneefall":"Snowfall":u.wet>.25?M?"Etwas Regen m\xF6glich":"A little rain possible":u.white>.25?M?"Etwas Schneefall m\xF6glich":"A little snow possible":u.sun>=1.1?M?"Wolken und etwas Sonne":"Clouds with a little sun":M?"Bew\xF6lkt":"Cloudy"},g=(u,M)=>u==null?"":u<1?M?"Dort liegt kein Schnee.":"There is no snow on the ground.":u<3?M?"Dort liegt kaum Schnee.":"There is hardly any snow.":M?`Dort liegen etwa ${Fi(u)} cm Schnee.`:`There are about ${Fi(u)} cm of snow.`,T=(u,M)=>(M?"ab ":"from ")+u.name;function N(u,M,W,O){let{p:_e,r:k,v:V}=M,ae=V&&V.sun>=.7&&V.from!=null&&!_e.inside,te=V&&V.from<=k.arr+25,ue=[];return ae?ue.push(O?te?`Du kommst um ${rt(k.arr)} an und hast Sonne bis ${rt(V.to)}.`:`Du kommst um ${rt(k.arr)} an, und die Sonne scheint von ${rt(V.from)} bis ${rt(V.to)}.`:te?`You arrive at ${rt(k.arr)} and have sun until ${rt(V.to)}.`:`You arrive at ${rt(k.arr)}, and the sun shines from ${rt(V.from)} to ${rt(V.to)}.`):_e.inside&&(u.inside||V&&V.wet+V.white>.5)?ue.push(O?`Du kommst um ${rt(k.arr)} an und bist drinnen, das Wetter spielt also keine Rolle.`:`You arrive at ${rt(k.arr)} and stay indoors, so the weather does not matter.`):(ue.push(O?`Du kommst um ${rt(k.arr)} an.`:`You arrive at ${rt(k.arr)}.`),V&&!_e.inside&&ue.push(V.wet>1?O?"Es regnet, w\xE4hrend du dort bist.":"It rains while you are there.":V.white>1?O?"Es schneit, w\xE4hrend du dort bist.":"It snows while you are there.":V.sun>=1.1?O?"Die Sonne zeigt sich ab und zu.":"The sun comes through now and then.":O?"Der Himmel bleibt meist grau.":"The sky stays mostly grey.")),V&&u.snow&&ue.push(g(V.snow,O)),V&&u.warm&&ue.push(O?`Es wird bis zu ${vi(V.t)}.`:`It gets up to ${vi(V.t)}.`),ue.push(k.dur<8?O?"Du bist fast schon dort.":"You are almost there already.":C(u,k,W,O)),ue.join(" ")}let C=(u,M,W,O)=>{let _e=u.back&&u.back-M.dur-5<M.last?u.back-M.dur-5:null;return(O?`Der Weg dauert ${Ct(nn(M.dur))} ${T(W,1)}. `:`The way there takes ${Ct(nn(M.dur))} ${T(W)}. `)+(_e?O?`Geh um ${rt(Math.floor(_e/5)*5)} zur\xFCck, dann bist du bis ${rt(u.back)} daheim.`:`Start back at ${rt(Math.floor(_e/5)*5)} to be home by ${rt(u.back)}.`:O?`Der letzte Weg zur\xFCck geht um ${rt(M.last)}.`:`The last way back leaves at ${rt(M.last)}.`)};function P(u,M,W,O,_e){let k=O?1:0,V=u.kinds.includes("water")&&u.kinds.length>1&&!u.any,ae=[...u.kinds.filter(we=>!(V&&we==="water")&&!(we==="town"&&u.like.includes("carfree"))).map(we=>ec[we][k]),...u.like.map(we=>y0[we]?.[k]).filter(Boolean)],te=[],ue=ae.length?ae.join(u.any?O?" oder ":" or ":O?" und ":" and ")+(V?O?" am Wasser":" by the water":""):O?"Ausfl\xFCge":"day trips";u.kids&&(ue+=O?" mit Kindern":" with children"),u.area&&(ue+=" "+b0[u.area[0]][k]),u.near&&(ue+=(O?" in der N\xE4he von ":" near ")+u.near.name),u.sun&&te.push(O?"an der Sonne":"in the sun"),u.high&&te.push(O?"\xFCber dem Nebel":"above the fog"),u.snow&&te.push(O?"mit Schnee":"with snow"),u.nosnow&&te.push(O?"ohne Schnee":"without snow"),u.inside&&te.push(O?"drinnen":"indoors"),u.out&&te.push(O?"draussen":"outdoors"),u.warm&&te.push(O?"wo es warm ist":"where it is warm"),u.quiet&&te.push(O?"weniger bekannt":"less well known"),u.famous&&te.push(O?"gut bekannt":"well known"),u.close&&te.push(O?"m\xF6glichst nah":"as close as possible");for(let we of u.not)te.push(O?"keine "+ec[we][1]:"no "+ec[we][0]);return te.push(n(M,O)),u.t!=null&&te.push(O?`ab ${rt(u.t)}`:`leaving at ${rt(u.t)}`),u.back&&te.push(O?`bis ${rt(u.back)} zur\xFCck`:`home by ${rt(u.back)}`),te.push((_e<300?O?`h\xF6chstens ${Ct(_e)} `:`up to ${Ct(_e)} `:"")+T(W,O)),(O?"Gesucht habe ich ":"I looked for ")+ue+", "+te.join(", ")+"."}let R=(u,M)=>{let W=[...new Set(u.cannot)].map(_e=>_e==="far"?M?`Die Vorhersage reicht nur bis ${t(6,1)}.`:`The forecast only reaches until ${t(6)}.`:xo[_e]?.[M?1:0]).filter(Boolean),O=m(u,M);return O&&!u.map&&W.push(O),W},m=(u,M)=>{if(!u.rest.length)return"";let W=u.text.split(/\s+/).map(V=>V.replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu,"")),O=[],_e=-9;for(let V of u.rest){let ae=w(u,V),te=W.indexOf(ae);te===_e+1&&te>0?O[O.length-1]+=" "+ae:O.push(ae),_e=te}let k=O.slice(0,3).map(V=>`\u201C${V}\u201D`).join(M?" und ":" and ");return M?`${k} kenne ich nicht.`:`I do not know ${k}.`},w=(u,M)=>u.text.split(/\s+/).map(W=>W.replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu,"")).find(W=>tn(W).trim()===M)||M,G=u=>/ (?:where|wohin|trips?|ausflug|ausfluge|tagesausflug|day out|excursion|visit|what (?:can|should|could|shall|to) (?:i |we |you )?(?:do|see|visit)|things to (?:do|see)|was (?:kann|konnen|soll|sollen|konnte|konnten|sollte|sollten) (?:ich|wir|man) .*(?:machen|unternehmen|sehen|besuchen|erleben)|unternehmen|wo (?:kann|konnen|soll|sollen|chan|cha|chonne|chond) (?:ich|wir|man|i|mir|me)|wohi|usflug|ussflug|which day|what day|best day|welcher tag|welchem tag) /.test(tn(u.text)),S=u=>!(u.kinds.length||u.like.length||u.area||u.near||u.spot||u.snow||u.inside||u.warm||u.high),L=u=>!G(u)&&!(u.kinds.length||u.like.length||u.to||u.area||u.near||u.spot||u.days||u.when||u.sun||u.snow||u.inside||u.warm||u.high||u.quiet||u.famous||u.kids||u.from||u.map||u.lim||u.t!=null||u.back||u.close||u.out||u.nosnow||u.not.length||u.vs||u.cannot.length)||u.rest.length&&!(u.kinds.length||u.like.length||u.to||u.area||u.near||u.spot||u.sun||u.snow||u.inside||u.warm||u.high||u.quiet||u.famous||u.kids||u.map||u.lim||u.close||u.out||u.vs||G(u)),z=u=>u.cannot.some(M=>xo[M]&&!/trails|swim|sled/.test(M))&&!(u.kinds.length||u.like.length||u.to||u.area||u.near||u.spot||u.days||u.when||u.sun||u.snow||u.inside||u.warm||u.high||u.quiet||u.famous||u.kids||u.from||u.lim||u.t!=null||u.close||u.out||u.vs||G(u));async function U(u,M){let W=h(u),O=[];if(u.spot&&!u.near&&(u.near={...u.spot,r:16},O.push(M?`${u.spot.name} ist nicht auf meiner Liste von ${i.PL.length} Ausflugszielen, darum siehst du, was in der N\xE4he liegt.`:`${u.spot.name} is not on my list of ${i.PL.length} day trip places, so here is what is near it.`)),u.near&&(u.lim||u.close)&&!u.from){let ge=u.near.i!=null?u.near:await i.ask("near",{x:u.near.x,y:u.near.y,r:3});ge&&(W={...i.at(ge.i),name:ge.name},u={...u,near:null,from:W})}let _e=u.lim,k=u.to||u.like.length||u.area||u.near||u.most||u.kinds.some(ge=>ge!=="mountain"&&ge!=="town"),V=_e||(k?300:150),ae=u.days||(u.when?null:[a()]),te=[],ue=0;if(!ae){let ge=await c(W.i,1,540),Be=i.wx(),ze=1,gt=-1e9;if(Be)for(let qe=i.now().m<660?0:1;qe<7;qe++){let ft=p(u,qe,ge,{S:W,lim:V,wide:1.4,strict:0}).sort((Ot,B)=>B.s-Ot.s).slice(0,5),Vt=ft.reduce((Ot,B)=>Ot+B.s,0)/(ft.length||1)-qe*.4;Vt>gt&&(gt=Vt,ze=qe)}ae=[ze]}let we=[];for(let ge of ae){let Be=await c(W.i,ge,r(u,ge));Be&&we.push([ge,Be])}for(let[ge,Be]of[[0,{lim:V,wide:1,strict:1}],...u.kids&&(u.sun||u.high)?[[4,{lim:V,wide:1,strict:1,nokids:1}]]:[],[1,{lim:Math.min(300,V*1.35),wide:1.7,strict:1}],[2,{lim:V,wide:1.7,strict:0}],...u.kinds.length&&u.like.length&&!u.any?[[5,{lim:V,wide:1.2,strict:0,likes:!0}]]:[],...u.kinds.length+u.like.length>1&&!u.any?[[5,{lim:V,wide:1.2,strict:0,any:!0}]]:[],[3,{lim:300,wide:5,strict:0}],[3,{lim:300,wide:9,strict:0,any:!0}]]){let ze=new Map;for(let[gt,qe]of we)for(let ft of p(u,gt,qe,{...Be,S:W}))(!ze.has(ft.p)||ze.get(ft.p).s<ft.s)&&ze.set(ft.p,ft);if(te=A([...ze.values()],u),ue=ge,te.length)break}if(!te.length&&ae.length===1&&ae[0]===0&&!u.again){let ge=await U({...u,days:[1],again:1},M);return ge.list.length&&ge.notes.unshift(M?"Heute reicht die Zeit nicht mehr, darum f\xFCr morgen.":"It is too late for today, so this is for tomorrow."),ge}if(!te.length)return{head:M?"Dazu finde ich nichts":"I found nothing for that",text:M?"Kein Ort auf meiner Liste passt dazu. Lass eine Bedingung weg oder erlaube einen l\xE4ngeren Weg.":"No place on my list fits. Leave out one of the conditions or allow a longer way.",heard:P(u,ae[0],W,M,V),list:[],notes:R(u,M),S:W,k:ae[0],q:u};let Je=ue===2&&u.sun&&i.wx()&&!u.inside&&Math.max(...te.map(ge=>ge.p.inside?0:ge.v.sun))<1.5;Je&&te.sort((ge,Be)=>(Be.p.inside?-1:Be.v.sun)-(ge.p.inside?-1:ge.v.sun));let me=te[0],ye=Yn(me.p,M);ue&&O.push(ue===4?M?"Kein Ort extra f\xFCr Kinder hat dann Sonne, das sind andere Orte an der Sonne.":"No place made for children gets sun then, so these are other places in the sun.":_e&&(ue===1||ue===3)?M?`Innerhalb von ${Ct(_e)} habe ich nichts gefunden, das ist am n\xE4chsten.`:`I found nothing within ${Ct(_e)}, so these are the closest.`:ue===1?M?"So nah habe ich nichts gefunden, darum ist der Weg etwas l\xE4nger.":"I found nothing that close, so the way is a little longer.":ue===5?M?"Kein Ort hat alles davon, diese haben einen Teil.":"No place has all of that, so these have a part of it.":ue===2?u.inside?M?"Drinnen habe ich dort nichts gefunden, das sind andere Orte.":"I found nothing indoors there, so these are other places.":Je?"":M?"Kein Ort passt zum gew\xFCnschten Wetter, das sind die besten anderen.":"No place has the weather you want, so these are the best of the others.":M?"In der N\xE4he habe ich nichts gefunden, darum ist es weiter weg.":"I found nothing nearby, so this is further away."),i.wx()||O.push(M?"Das Wetter antwortet gerade nicht, darum z\xE4hlen nur Weg und Bekanntheit.":"The weather does not answer right now, so only the way there and how well known a place is count.");let Fe=u.rest.length&&S(u)&&!u.sun&&!u.kids&&!u.out&&!u.lim&&!u.close&&!u.quiet&&!u.famous&&!u.like.length?m(u,M):"",ke="";if(Je&&V<300){let ge=we.flatMap(([Be,ze])=>p(u,Be,ze,{S:W,lim:300,wide:1,strict:1})).filter(Be=>!Be.p.inside).sort((Be,ze)=>ze.s-Be.s)[0];ge&&(ke=M?` Richtig Sonne gibt es weiter weg, zum Beispiel ${Yn(ge.p,1)}, ${Ct(nn(ge.r.dur))} entfernt.`:` Real sun is further away, for example ${Yn(ge.p)}, ${Ct(nn(ge.r.dur))} away.`)}return{head:Fe?Fe.slice(0,-1):Je?M?`Kaum Sonne ${n(me.k,1)}`:`Hardly any sun ${n(me.k)}`:!i.wx()||ue>1&&ue<4||!u.most?u.when?M?`Am besten ${n(me.k,1)}, zum Beispiel ${ye}`:`Best ${n(me.k)}, for example ${ye}`:M?`${ye} passt am besten`:`${ye} fits best`:u.snow?M?`${ye} hat am meisten Schnee`:`${ye} has the most snow`:u.warm?M?`${ye} ist am w\xE4rmsten`:`${ye} is the warmest`:M?`${ye} hat am meisten Sonne`:`${ye} has the most sun`,text:(Fe?M?`Ohne das passt ${ye} am besten. `:`Without that, ${ye} fits best. `:"")+(ae.length>1?M?`Am besten geht es ${n(me.k,1)}. `:`${s(n(me.k).replace("on ",""))} is the better day. `:"")+(Je?M?`Am meisten bekommt ${ye}, etwa ${Z(me.v.sun,1)}. `:`${ye} gets the most, about ${Z(me.v.sun)}. `:"")+N(u,me,W,M)+ke,heard:P(u,me.k,W,M,V),list:te.slice(0,24),notes:[...O.filter(Boolean),...R(u,M).filter(ge=>ge!==Fe)],S:W,k:me.k,q:u}}async function X(u,M){let W=u.to,O=h(u),_e=i.wx(),k=Yn(W,M),V=ze=>_e&&_e.visit(W,e(ze),480,1140),ae=i.now().m<660?0:1,te=u.days?u.days[0]:a(),ue=null,we=[];if(_e&&(u.when||u.days?.length>1)){let ze=(u.days||[...Array(7).keys()].filter(qe=>qe>=ae)).map(qe=>[qe,V(qe)]).filter(qe=>qe[1]),gt=qe=>u.warm?qe.t:qe.sun-(qe.wet+qe.white)*1.2+(u.snow?qe.snow*.02:0);ze.length&&(te=ze.reduce((qe,ft)=>gt(ft[1])>gt(qe[1])+.3?ft:qe)[0],u.when&&(ue=[...Array(7).keys()].map(qe=>[qe,V(qe)]).filter(qe=>qe[1])))}let Je=r(u,te),me=await c(O.i,te,Je),ye=me?.P[W.i];!u.days&&!u.when&&te===0&&(!ye||Math.min(ye[2],1140)-ye[1]<60)&&(te=1,Je=r(u,1),me=await c(O.i,1,Je),ye=me?.P[W.i]),ye&&ye[2]<-1e6&&(ye=null);let Fe=V(te),ke=Fe&&Fe.sun,De={p:W,k:te,r:ye?{dur:ye[0],arr:ye[1],last:ye[2],end:Math.min(ye[2],1320)}:null,v:ye&&_e&&_e.visit(W,e(te),Math.min(ye[1],1020),Math.min(Math.max(ye[2],ye[1]+60),1320))||Fe},ge=u.how&&ye&&ye[0]>=8,Be=ge?M?`${Ct(nn(ye[0]))} von ${O.name} bis ${k}`:`${Ct(nn(ye[0]))} from ${O.name} to ${k}`:`${k} ${n(te,M)}`;if(u.last){let ze=ye&&await i.ask("trip",{s:O.i,p:W.i,day:i.dayN(te),t:Je,back:null}),gt=ze?.last;gt&&(Be=M?`Der letzte Weg zur\xFCck geht um ${rt(gt.leave)}`:`The last way back leaves at ${rt(gt.leave)}`,we.push(M?`Er f\xFChrt ${n(te,1)} von ${k} nach ${O.name}, Ankunft ${rt(gt.arrive)}${gt.arrive>=1440?" nach Mitternacht":""}.`:`It goes from ${k} to ${O.name} ${n(te)} and arrives at ${rt(gt.arrive)}${gt.arrive>=1440?" after midnight":""}.`))}else u.when&&Fe?(Be=M?`Am besten ${n(te,1)}`:`Best ${n(te)}`,we.push(ke>=.7?M?`Dann hat ${k} etwa ${Z(ke,1)} Sonne, mehr als an den anderen Tagen der Vorhersage.`:`${k} then gets about ${Z(ke)} of sun, more than on the other days of the forecast.`:M?`Viel Sonne gibt es diese Woche nicht. Dann ist das Wetter bei ${k} noch am besten.`:`There is little sun this week. The weather at ${k} is least bad then.`)):u.sun&&Fe?(Be=ke>=2.5?M?`Ja, ${n(te,1)} scheint die Sonne`:`Yes, the sun shines ${n(te)}`:ke>=.7?M?`Ein wenig Sonne ${n(te,1)}`:`A little sun ${n(te)}`:M?`Nein, kaum Sonne ${n(te,1)}`:`No, hardly any sun ${n(te)}`,we.push(ke>=.7?M?`${k} hat etwa ${Z(ke,1)} Sonne, zwischen ${rt(Fe.from)} und ${rt(Fe.to)}.`:`${k} gets about ${Z(ke)} of sun, between ${rt(Fe.from)} and ${rt(Fe.to)}.`:Fe.wet>1?M?`Bei ${k} regnet es.`:`It rains at ${k}.`:Fe.white>1?M?`Bei ${k} schneit es.`:`It snows at ${k}.`:M?`Bei ${k} bleibt der Himmel grau.`:`The sky stays grey at ${k}.`)):u.snow&&Fe&&Fe.snow!=null?(Be=Fe.snow<1?M?`Kein Schnee bei ${k}`:`No snow at ${k}`:M?`Etwa ${Fi(Fe.snow)} cm Schnee bei ${k}`:`About ${Fi(Fe.snow)} cm of snow at ${k}`,we.push(M?`So viel liegt ${n(te,1)} am Mittag laut SLF und MeteoSchweiz.`:`That is the snow depth at noon ${n(te)}, from SLF and MeteoSwiss.`),Fe.snow<1&&we.pop()):Fe&&we.push(`${ge&&M?`Dort ${n(te,1)} ${f(Fe,1).replace(/^(Etwas|Bewölkt)/,ze=>ze.toLowerCase())}`:f(Fe,M)}${ge&&!M?` there ${n(te)}`:""}${Fe.t!=null?M?`, bis ${vi(Fe.t)}`:`, up to ${vi(Fe.t)}`:""}.${Fe.snow>=3||u.snow||/snow|schnee/i.test(u.text)?" "+g(Fe.snow,M):""}`);return _(W,te)&&we.push(M?`Ge\xF6ffnet ist normalerweise von ${re(W.open[0],1)} bis ${re(W.open[1],1)}.`:`It is usually open from ${re(W.open[0])} to ${re(W.open[1])}.`),u.last||we.push(ye?ye[0]<8?M?"Du bist fast schon dort.":"You are almost there already.":ge&&!u.back?M?`Der letzte Weg zur\xFCck geht um ${rt(ye[2])}.`:`The last way back leaves at ${rt(ye[2])}.`:C(u,{dur:ye[0],last:ye[2]},O,M):M?`Einen Weg mit Bahn und Bus finde ich ${n(te,1)} nicht.`:`I find no way there by public transport ${n(te)}.`),{head:Be,text:we.join(" "),heard:"",list:[De],strip:ue,notes:R(u,M),S:O,k:te,q:u,one:1}}let Z=(u,M)=>{let W=Math.round(u*2)/2;return W===1?M?"eine Stunde":"one hour":W===.5?M?"eine halbe Stunde":"half an hour":`${String(W).replace(".5",M?",5":".5")} ${M?"Stunden":"hours"}`},re=(u,M)=>new Date(Date.UTC(2026,u-1,1)).toLocaleDateString(M?"de-CH":"en-GB",{month:"long",timeZone:"UTC"});async function q(u,M){let W=h(u),O=i.wx(),_e=u.days?u.days[0]:a(),k=await c(W.i,_e,r(u,_e)),V=u.vs.map(ge=>{let Be=k?.P[ge.i],ze=O&&O.visit(ge,e(_e),480,1140);return{p:ge,k:_e,r:Be&&Be[2]>-1e6?{dur:Be[0],arr:Be[1],last:Be[2],end:Math.min(Be[2],1320)}:null,v:ze}}),ae=u.snow?ge=>ge.v?.snow??0:u.warm?ge=>ge.v?.t??0:ge=>ge.v?.sun??0,te=u.snow?5:u.warm?1:.6;V.sort((ge,Be)=>ae(Be)-ae(ge));let[ue,we]=V,Je=Yn(ue.p,M),me=Yn(we.p,M),ye=ae(ue)-ae(we)<te,Fe=!(u.sun||u.snow||u.warm||/sun|sonn|weather|wetter|schnee|snow/.test(tn(u.text))),ke=O?ye?u.snow?M?"Beide haben etwa gleich viel Schnee":"Both have about the same snow":u.warm?M?"Beide sind etwa gleich warm":"Both are about equally warm":M?"Beide haben etwa gleich viel Sonne":"Both get about the same sun":u.snow?M?`${Je} hat mehr Schnee`:`${Je} has more snow`:u.warm?M?`${Je} ist w\xE4rmer`:`${Je} is warmer`:M?`${Je} hat mehr Sonne`:`${Je} gets more sun`:`${Je}, ${me}`,De=ge=>{let Be=Yn(ge.p,M),ze=ge.v?u.snow?`${Fi(ge.v.snow)} cm`:u.warm?vi(ge.v.t):Z(ge.v.sun,M):"";return M?`${Be} ${u.snow?"hat etwa "+ze+" Schnee":u.warm?"erreicht "+ze:"bekommt "+(ge.v.sun<.25?"keine":"etwa "+ze)+" Sonne"}${ge.r?` und ist ${Ct(nn(ge.r.dur))} entfernt`:""}.`:`${Be} ${u.snow?"has about "+ze+" of snow":u.warm?"reaches "+ze:ge.v.sun<.25?"gets no sun":"gets about "+ze+" of sun"}${ge.r?` and is ${Ct(nn(ge.r.dur))} away`:""}.`};return{head:ke,text:(Fe?M?"Vergleichen kann ich nur Wetter, Schnee und Weg. ":"I can only compare the weather, the snow and the way there. ":"")+(O?V.map(De).join(" "):""),heard:M?`Ich habe ${Je} und ${me} verglichen, ${n(_e,1)}, ${T(W,1)}.`:`I compared ${Je} and ${me}, ${n(_e)}, ${T(W)}.`,list:V.filter(ge=>ge.r),notes:R(u,M),S:W,k:_e,q:u}}async function de(u,M){let W=u.map,O=S0[W],_e=u.spot||u.near||u.from||u.to&&{x:u.to.x,y:u.to.y,name:Yn(u.to,M)},k=tn(u.text),V={map:W,head:M?O[4]:O[3],text:"",list:[],notes:[],img:O[2],url:M&&O[1]||O[0],hash:"",q:u,S:h(u)};if(_e&&uu[W])V.hash=`#${uu[W]}${_e.x.toFixed(3)},${_e.y.toFixed(3)},${encodeURIComponent(_e.name)}`,V.text=M?`Diese Karte beantwortet das genau. Sie \xF6ffnet sich direkt bei ${_e.name}.`:`This map answers exactly that. It opens right at ${_e.name}.`;else if(_e&&W==="old-maps")V.hash=`#at=${_e.x.toFixed(3)},${_e.y.toFixed(3)},1,map,${(k.match(/ (1[89]\d\d) /)||[])[1]||i.now().y-100},${encodeURIComponent(_e.name)}`,V.text=M?`Diese Karte zeigt es dir. Sie \xF6ffnet sich direkt bei ${_e.name}.`:`This map shows you. It opens right at ${_e.name}.`;else if(W==="names"){let ae=u.rest.find(te=>!/name|surname|familie/.test(te));ae&&(V.hash="#"+encodeURIComponent(s(w(u,ae)))),V.text=M?"Diese Karte zeigt, wo in der Schweiz ein Name wohnt.":"This map shows where in Switzerland a name lives."}else V.text=M?"Das ist eine Frage f\xFCr eine andere Karte dieser Seite. Dort findest du die Antwort.":"That is a question for another map of this site. You find the answer there.";try{if(W==="water"){let ae=await i.live("water.json"),te=De=>{let ge=i.now().s,Be=0;return De.t.forEach((ze,gt)=>{Math.abs(ze-ge)<Math.abs(De.t[Be]-ge)&&(Be=gt)}),De.v[Be]},ue=Ql.lakes.filter(De=>ae.lakes[De[0]]),we=De=>De.toFixed(1).replace(".",M?",":".")+"\xB0",Je=De=>tn(De).replace(/ (?:lake|lac|lago|see|de|di|la|upper|lower|of) /g," ").replace(/ (?:lake|lac|lago|see|de|di|la) /g," ").trim(),me=ue.map(De=>{let ge=[De[1],De[2]].filter(Boolean).flatMap(Be=>[Je(Be),tn(Be).trim(),...tn(Be).trim().split(" ").filter(ze=>/see$/.test(ze))]).filter(Be=>Be.length>3).find(Be=>k.includes(" "+Be+" ")||k.includes(Be+" "));return ge?[ge.length,De]:null}).filter(Boolean).sort((De,ge)=>ge[0]-De[0]||ge[1][3]-De[1][3])[0]?.[1],ye=[["aare","Aare","2135"],["rhein","Rhein"],["rhine","Rhein"],["limmat","Limmat"],["reuss","Reuss"],["rhone","Rh\xF4ne"],["ticino","Ticino"],["inn","Inn"]].find(De=>k.includes(` ${De[0]} `)),Fe=_e||h(u),ke=ye&&Ql.rivers.filter(De=>De[1].startsWith(ye[1])&&ae.rivers[De[0]]).sort((De,ge)=>Math.hypot(De[3]-Fe.x,De[4]-Fe.y)-Math.hypot(ge[3]-Fe.x,ge[4]-Fe.y))[0];if(ke)V.head=M?`${ke[1]} gerade ${we(ae.rivers[ke[0]][0])}`:`The ${ke[1].replace("Rhein","Rhine")} is ${we(ae.rivers[ke[0]][0])}`,V.text=M?`Gemessen bei ${ke[2]}. Alle Seen und Fl\xFCsse siehst du auf der Wasserkarte.`:`Measured at ${ke[2]}. The water map shows every lake and river.`,V.hash="#river="+ke[0];else if(me){let De=M?(me[1]+" "+me[2]).split(" ").find(ge=>/see$/.test(ge))||me[2]:/Lake/.test(me[1])?me[1].replace("Zurich","Z\xFCrich").replace("Neuchatel","Neuch\xE2tel").replace(/ (?:Genfersee|Neuenburgersee|Lac de .*|Luganersee)$/,""):me[2];V.head=M?`${De} gerade ${we(te(ae.lakes[me[0]]))}`:`${De} is ${we(te(ae.lakes[me[0]]))}`,V.text=M?"So warm ist das Wasser an der Oberfl\xE4che gerade, berechnet von der Eawag. Alle Seen und Fl\xFCsse siehst du auf der Wasserkarte.":"That is the water at the surface right now, computed by Eawag. The water map shows every lake and river.",V.hash="#"+encodeURIComponent(me[2])}else{let De=ue.filter(ze=>ze[3]>5).map(ze=>[te(ae.lakes[ze[0]]),ze]).sort((ze,gt)=>gt[0]-ze[0]),[ge,Be]=De[0];V.head=M?`Am w\xE4rmsten ist ${Be[2]} mit ${we(ge)}`:`The warmest is ${Be[2]} with ${we(ge)}`,V.text=M?"So warm ist das Wasser an der Oberfl\xE4che gerade. Alle Seen und Fl\xFCsse siehst du auf der Wasserkarte.":"That is the water at the surface right now, among the larger lakes. The water map shows every lake and river."}}if(W==="roads"){let ae=await i.live("roads.json"),te=me=>{let ye=ae.g[me],Fe=ae.ev.find(ke=>ke.id===ye.q[0]);return ye.shut.length?[2]:Fe?.k==="queue"?[1,Fe.min]:[0]},ue=te("s"),we=te("n"),Je=(me,ye)=>me[0]===2?M?`Nach ${ye} ist er gesperrt.`:`It is closed to the ${ye}.`:me[0]?M?`Nach ${ye} wartest du ${me[1]?Ct(me[1]):"im Stau"}.`:`To the ${ye} you wait ${me[1]?Ct(me[1]):"in a queue"}.`:M?`Nach ${ye} ist er frei.`:`To the ${ye} it is clear.`;if(/gotthard/.test(k))V.head=ue[0]||we[0]?M?"Stau am Gotthard":"There is a queue at the Gotthard":M?"Gerade kein Stau am Gotthard":"No queue at the Gotthard right now",ue[0]===2&&we[0]===2&&(V.head=M?"Der Gotthard ist gesperrt":"The Gotthard is closed"),V.text=(ue[0]||we[0]?`${Je(ue,M?"S\xFCden":"south")} ${Je(we,M?"Norden":"north")} `:"")+(M?"Die Strassenkarte zeigt es live, mit allen Staus und gesperrten Strassen.":"The road map shows it live, with every queue and closed road.")+(u.days||u.when?M?" Vorhersagen kann ich den Verkehr nicht.":" I cannot predict traffic.":"");else{let me=ae.ev.filter(ye=>ye.k==="queue").length;V.head=M?`Gerade ${me===1?"ein Stau":me+" Staus"} in der Schweiz`:`${me===1?"One queue":me+" queues"} in Switzerland right now`,V.hash="#queues"}}}catch(ae){console.warn(ae.message)}return V}return async function(M,W){return M.map?de(M,W):M.only?{lost:1,head:W?"Das weiss ich nicht":"That I do not know",text:xo[M.only][W?1:0],list:[],notes:[],q:M,S:h(M)}:(M.when&&!M.to&&!M.vs&&S(M)&&(M.sun=!0),z(M)?{lost:1,head:W?"Das weiss ich nicht":"That I do not know",text:[...new Set(M.cannot)].map(O=>xo[O]?.[W?1:0]).filter(Boolean).join(" ")+(W?" Frag mich nach einem Ort, einem Tag oder dem Wetter.":" Ask me about a place, a day or the weather."),list:[],notes:[],q:M,S:h(M)}:L(M)?{lost:1,head:W?"Das habe ich nicht verstanden":"I did not understand that",text:(m(M,W)+" "+(W?"Sag mir, was du suchst, zum Beispiel einen Ort, einen Tag, das Wetter oder wer mitkommt.":"Tell me what you are looking for, for example a place, a day, the weather or who is coming along.")).trim(),list:[],notes:[],q:M,S:h(M)}:M.vs?q(M,W):M.to?X(M,W):U(M,W))}}function ar(i,e){if(!i||i.map||e.map)return e;let t=tn(e.text);if(t.trim().split(" ").length>10||!/^ (?:and|und|what about|how about|or|oder|but|aber|only|nur|instead|stattdessen|lieber|rather|closer|nearer|naher|nicht so weit|not so far|further|weiter|without|ohne|with|mit|please|bitte|same|wie ist es|was ist mit|dann|then|earlier|later|fruher|spater|another|andere) /.test(t)||e.vs)return e;let s={...i,text:e.text,rest:e.rest,cannot:e.cannot,vs:null,again:0,de:e.de??i.de};for(let r of["days","t","back","lim","from","near","area","to","spot"])e[r]!=null&&(s[r]=e[r]);e.days&&(s.when=!1),e.when&&(s.when=!0,s.days=null);for(let r of["sun","snow","inside","warm","high","quiet","famous","kids","nosnow","close","out","most"])e[r]&&(s[r]=!0);return e.inside&&(s.sun=s.snow=s.high=!1),(e.sun||e.snow)&&(s.inside=!1),e.snow&&(s.nosnow=!1),(e.kinds.length||e.like.length)&&(s.kinds=e.kinds,s.like=e.like),(e.near||e.area)&&(s.near=e.near,s.area=e.area,e.to||(s.to=null)),/ (?:closer|nearer|naher|nicht so weit|not so far) /.test(t)&&(s.lim=Math.max(40,Math.round((i.lim||120)*.6/5)*5)),/ (?:further|weiter) /.test(t)&&(s.lim=Math.min(300,Math.round((i.lim||120)*1.6/5)*5)),/ (?:without|ohne) (?:the |die |den )?(?:kids|children|kinder|kindern) /.test(t)&&(s.kids=!1),(e.inside||e.kinds.length||e.like.length||e.kids)&&!e.to&&(s.to=null),s}var Bi=Math.PI/180,pu=(i,e)=>{let t=(e*3600-169028.66)/1e4,n=(i*3600-26782.5)/1e4;return[(260007237e-2+211455.93*n-10938.51*n*t-.36*n*t*t-44.54*n*n*n-26e5)/1e3,(120014707e-2+308807.95*t+3745.25*n*n+76.63*t*t-194.56*n*n*t+119.79*t*t*t-12e5)/1e3]},mu=(i,e)=>{let t=i/1e3,n=e/1e3;return[(2.6779094+4.728982*t+.791484*t*n+.1306*t*n*n-.0436*t*t*t)*100/36,(16.9023892+3.238272*n-.270978*t*t-.002528*n*n-.0447*t*t*n-.014*n*n*n)*100/36]};function tc(i,e,t=46.8){let n=i/864e5-10957.5,s=(357.529+.98560028*n)*Bi,r=280.459+.98564736*n,a=(r+1.915*Math.sin(s)+.02*Math.sin(2*s))*Bi,o=23.439*Bi,l=Math.atan2(Math.cos(o)*Math.sin(a),Math.cos(a)),c=Math.asin(Math.sin(o)*Math.sin(a)),h=((18.697374558+24.06570982441908*n)*15+e)*Bi-l,_=t*Bi,p=Math.sin(_)*Math.sin(c)+Math.cos(_)*Math.cos(c)*Math.cos(h),x=-Math.cos(c)*Math.sin(h),d=Math.cos(_)*Math.sin(c)-Math.sin(_)*Math.cos(c)*Math.cos(h);return[x,p,-d]}var M0=(i,e,t)=>Math.asin(tc(i,e,t)[1])/Bi;function gu(i,e,t){let n=a=>M0(a,e,t)+.833,s=i+432e5+(15-e)*24e4*1,r=(a,o)=>{let l=n(o)>0;for(let c=0;c<24;c++){let h=(a+o)/2;n(h)>0===l?o=h:a=h}return(a+o)/2};return[r(i,s),r(s,i+864e5)]}function nc(i,e=""){if(!i)return'<svg viewBox="0 0 32 32"></svg>';let t=i.r||i.f,n=t||i.t?-3:1,s=[];if(i.s&&!i.g){let r=!i.c,a=r?16:12,o=r?16:11+(t?-1:1),l=r?6.5:i.s===2?6:5;if(i.night)s.push(`<path d="M${a+l*.35} ${o-l}a${l} ${l} 0 1 0 ${l*.72} ${l*1.5}a${l*.86} ${l*.86} 0 0 1 ${-l*.72} ${-l*1.5}z" fill="#ffe9a8"/>`);else if(s.push(`<circle cx="${a}" cy="${o}" r="${l}" fill="#ffc93d"/>`),i.s===2)for(let c=0;c<8;c++){let h=c*45*Bi,_=Math.cos(h),p=Math.sin(h);!r&&_>.5&&p>-.5||s.push(`<path d="M${(a+_*(l+2)).toFixed(1)} ${(o+p*(l+2)).toFixed(1)}L${(a+_*(l+4.5)).toFixed(1)} ${(o+p*(l+4.5)).toFixed(1)}" stroke="#ffc93d" stroke-width="2" stroke-linecap="round"/>`)}}if(i.c){let r=i.s===2?.72:1;s.push(`<path transform="translate(${r<1?9:1} ${(r<1?9:2.5)+n}) scale(${r})" d="M8 21a5.200 5.200 0 0 1-.5-10.400A7.500 7.500 0 0 1 22 9.500 5.800 5.800 0 0 1 23 21z" fill="${i.c===2&&(t||!i.s)?"#aebbd6":"#dbe4f5"}"/>`)}if(i.g)for(let r=0;r<3;r++)s.push(`<path d="M${6+r%2*2} ${(i.g===1?25:11)+r*(i.g===1?3.2:5)}h${20-r%2*3}" stroke="#c3cfe6" stroke-width="${i.g===1?1.8:2.6}" stroke-linecap="round"/>`);if(t){let r=Math.min(3,i.r+i.f),a=[];if(i.r&&i.f)a.push("r","f","r");else for(let o=0;o<r;o++)a.push(i.r?"r":"f");a.forEach((o,l)=>{let c=17+(l-(a.length-1)/2)*6.5;s.push(o==="r"?`<path d="M${c+1.2} 22.500l-2.200 6.500" stroke="#4ea2ff" stroke-width="2.600" stroke-linecap="round"/>`:`<g stroke="#f7a3ec" stroke-width="1.700" stroke-linecap="round"><path d="M${c} 22.500v6M${c-2.6} 24l5.200 3M${c+2.6} 24l-5.200 3"/></g>`)})}return i.t&&s.push('<path d="M17.500 17l-4 6.500h3.400l-1.800 6 5.700-8h-3.400l2-4.500z" fill="#ffd84a" stroke="#1b2a55" stroke-width=".8"/>'),`<svg viewBox="0 0 32 32" aria-hidden="true"${e}>${s.join("")}</svg>`}var w0=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),T0=(i,e,t)=>i+(e-i)*t,_u=Math.PI/180,ic={};for(let[i,e]of[[[6,7,8],.1],[[14,15,16],.15],[[29,31,30],.15],[[9,10,11],.4],[[17,18,19],.45],[[32,33,34],.5],[[20,21,22],1.8],[[12,0,0],.5],[[13,0,0],1],[[23,24,25],2],[[36,37,38],.5],[[39,40,41],1]])i.forEach((t,n)=>{t&&(ic[t]=[n+1,e])});ic[42]=[3,1];var xu=i=>Object.fromEntries(new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Zurich",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(i).map(e=>[e.type,+e.value])),yi=()=>{let i=xu(new Date);return{d:Date.UTC(i.year,i.month-1,i.day),m:i.hour*60+i.minute}},A0=i=>{let e=xu(new Date(i+432e5));return i-(e.hour*60+e.minute-720)*6e4};function vu(i,e,t){if(e.places!==i.length)throw Error("other list of places");let n={...e,H:new Uint8Array(t,0,e.places*e.n*5),S:new Uint16Array(t.slice(e.places*e.n*5))},s=new Map,r=(o,l)=>{let c=o.i+"/"+l;if(s.has(c))return s.get(c);let h=A0(l),_=Math.round((h/1e3-n.t0)/3600),p=[],x=(f,g)=>{let T=_+f;return T<0||T>=n.n?null:n.H[(o.i*n.n+T)*5+g]};for(let f=6;f<22;f++){let g=0;for(let w=0;w<6;w++){let[G,S,L]=tc(h+(f*60+5+w*10)*6e4,o.lon,o.lat),z=Math.asin(S)/_u,U=(Math.atan2(G,-L)/_u+360)%360,X=U/10,Z=o.hz[X|0],re=o.hz[((X|0)+1)%36];z>T0(Z,re,X%1)/10&&z>.3&&g++}let T=x(f+1,1),N=x(f+1,0);if(N==null){p.push(null);continue}let[C,P]=ic[x(f+1,4)]||[0,0],R=Math.max(x(f+1,2)/10,P),m=N-60;p.push({h:f,up:g*10,sun:Math.min(T,g*10),t:m,wet:R,snow:C?C===3||C===2&&m<1.2:m<1.2,gust:x(f+1,3),raw:T})}let d=n.days.findIndex(f=>Math.abs(f*1e3-h-432e5)<36e5),A={H:p,snow:d<0?null:n.S[o.i*n.days.length+d],set:(gu(h,o.lon,o.lat)[1]-h)/6e4};return s.set(c,A),A};return{hours:r,visit:(o,l,c,h)=>{let _=r(o,l),p=0,x=0,d=0,A=0,f=-99,g=null,T=null,N=0,C=0,P=0,R=Math.min(h,_.set+20);for(let m of _.H){if(!m)continue;let w=w0((Math.min(R,m.h*60+60)-Math.max(c,m.h*60))/60);w<=0||(N+=w,p+=m.sun*w,m.wet>=.1&&(m.snow?d+=m.wet*w:x+=m.wet*w),A=Math.max(A,m.gust),f=Math.max(f,m.t),m.sun>=25&&w>.3&&(C+=m.sun*w,P+=w,g??(g=Math.max(c,m.h*60)),T=Math.min(h,_.set,m.h*60+60)))}return N?{sun:p/60,wet:x,white:d,gust:A,t:f===-99?null:f,from:g==null?null:Math.ceil(g/5)*5,to:T&&Math.floor(T/5)*5,bright:P?C/P:0,hours:N,snow:_.snow,set:_.set}:null}}}var sc=i=>nc(i.sun>=Math.min(3.5,i.hours*.62)?{s:2,c:0,r:0,f:0}:i.sun>=1.2?{s:2,c:1,r:0,f:0}:i.wet>1?{s:0,c:2,r:2,f:0}:i.white>1?{s:0,c:2,r:0,f:2}:{s:i.sun>.5?1:0,c:2,r:0,f:0}),yu=i=>nc({s:i.up<10&&i.raw>25?0:i.sun>=45?2:i.sun>=15?1:0,c:i.sun>=50?0:i.sun>=15?1:2,r:i.wet>=.1&&!i.snow?i.wet>1.5?2:1:0,f:i.wet>=.1&&i.snow?i.wet>1.5?2:1:0,t:0,g:0});var yt=i=>document.getElementById(i),Ln=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),vo=(i,e,t)=>i+(e-i)*t,or=Math.PI/180,E0=.002,wo=i=>document.querySelector(`meta[name=${i}]`)?.content||"",At=i=>String(i??"").replace(/[&<"]/g,e=>({"&":"&amp;","<":"&lt;",'"':"&quot;"})[e]),yo=matchMedia("(prefers-reduced-motion:reduce)").matches,gs=Math.min(screen.width,innerWidth)<700,Oi=new URLSearchParams(location.search).has("still"),bo=document.documentElement.lang==="de",Xt=(i,e)=>bo?e:i,_s=!!wo("packed"),Mu=wo("root"),So=_s?(Mu||"./")+"../":"https://swissmaps.org/",bu=new URL((_s?So:"")+wo("trips"),location.href).href,rc=wo("live"),Mo=async i=>{let e=await fetch(i);if(!e.ok)throw Error(i+" "+e.status);return e},lr=async i=>(await Mo(i)).json(),R0=async i=>{let e=await Mo(_s?i+".gz":i);return _s?new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():e.arrayBuffer()},ac=(()=>{let i={};try{i=JSON.parse(localStorage.getItem("wheretogo")||"{}")}catch{}return{d:i,set(e,t){i[e]=t;try{localStorage.setItem("wheretogo",JSON.stringify(i))}catch{}}}})(),wu=new Worker(_s?new URL((Mu||"./")+"worker.js?my54o0h5",location.href):"worker.js",{type:"module"}),lc=new Map,Su=0;wu.onmessage=i=>{let{n:e,r:t,e:n,got:s}=i.data,r=lc.get(e);if(s)return window.mapBytes?.(s);lc.delete(e),n?r[1](Error(n)):r[0](t)};var ii=(i,e={})=>new Promise((t,n)=>{lc.set(++Su,[t,n]),wu.postMessage({n:Su,k:i,a:e})}),C0=Xt([["Sun and rain","Where is the sun tomorrow?","Where can I go if it rains?"],["Snow","Where is the most snow?","Sledging on Saturday, within two hours"],["With children","With two children, indoors, within an hour","A zoo near Bern"],["A kind of place","An old town by a lake","A thermal bath, back by 6 pm"],["One place","Which day is best for the Rigi?","How do I get from Bern to Zermatt?"],["Two places","Lugano or Locarno, which is warmer?"],["Roads and lakes","Is there a queue at the Gotthard?","How warm is Lake Z\xFCrich?"]],[["Sonne und Regen","Wo scheint morgen die Sonne?","Wohin, wenn es regnet?"],["Schnee","Wo liegt am meisten Schnee?","Schlitteln am Samstag, h\xF6chstens zwei Stunden"],["Mit Kindern","Mit zwei Kindern, drinnen, h\xF6chstens eine Stunde","Ein Zoo bei Bern"],["Art von Ort","Eine Altstadt am See","Ein Thermalbad, um 18 Uhr zur\xFCck"],["Ein Ort","An welchem Tag auf die Rigi?","Wie komme ich von Bern nach Zermatt?"],["Zwei Orte","Lugano oder Locarno, wo ist es w\xE4rmer?"],["Strassen und Seen","Hat es Stau am Gotthard?","Wie warm ist der Z\xFCrichsee?"]]),I0='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" stroke-width="2.200" fill="none"/></svg>',oc=i=>(i=i.trim().replace(/^(?:and|und|what about|how about|was ist mit)\s+/i,"").replace(/[?.!]+$/,"").replace(/,?\s*(?:please|bitte)$/i,""),i[0].toUpperCase()+i.slice(1)),P0='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="6"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>';async function L0(){let i=async b=>{let D=await(await Mo(b)).blob(),H={colorSpaceConversion:"none",premultiplyAlpha:"none"};return createImageBitmap(D,gs?{...H,resizeWidth:1760,resizeQuality:"high"}:H)},e=bu+"data/",t=lr(e+"places.json"),n=t.then(b=>ii("start",{base:e,zip:_s,places:b.map(D=>({stops:D.stops}))})),[s,r,a,o,l]=await Promise.all([R0(e+"h.bin"),lr(e+"border.json"),i(e+"land-s.avif"),i(e+"mask.webp"),t]),c=new Int16Array(s),h=705,_=449,p=(b,D)=>{let H=Ln((b+116)*2,0,h-1.001),ne=Ln((97-D)*2,0,_-1.001),K=H|0,ce=ne|0,Pe=H-K,ve=ne-ce,ee=ce*h+K;return((c[ee]*(1-Pe)+c[ee+1]*Pe)*(1-ve)+(c[ee+h]*(1-Pe)+c[ee+h+1]*Pe)*ve)/1e3};l.forEach((b,D)=>{b.i=D,[b.lon,b.lat]=mu(b.x,b.y),[b.canton,b.de,b.tde,b.inside]=ql[D],b.de||(b.de="")});let x=yt("c"),d=yt("map"),A=new mo({canvas:x,antialias:!0,powerPreference:"high-performance"});A.autoClear=!1,A.outputColorSpace=Ci;let f=new Ls,g=new rn(26,1,5,3e3),T=b=>{let D=new Qt(b);return D.flipY=!1,D.colorSpace=Pn,D.minFilter=ni,D.anisotropy=Math.min(8,A.capabilities.getMaxAnisotropy()),D.needsUpdate=!0,D},N=352,C=224,P=()=>{let b=new os(new Uint8Array(N*C*4),N,C,mn);return b.minFilter=b.magFilter=$t,b.needsUpdate=!0,b},R=[P(),P()],m={tL:{value:T(a)},tM:{value:T(o)},tD:{value:R[0]},tE:{value:R[1]},swap:{value:0},known:{value:0},res:{value:new dt},scr:{value:new dt},dpr:{value:1}},w=(b,D={},H={})=>new yn({vertexShader:b.v,fragmentShader:b.f,uniforms:{...m,...D},...H}),G={transparent:!0,depthWrite:!1,depthTest:!1,blending:Ma,blendSrc:wa,blendDst:Ys},S=(b,D,H=0,ne=vn)=>{let K=new ne(b,D);return K.frustumCulled=!1,K.renderOrder=H,f.add(K),K};S(new an().setAttribute("position",new jt([-1,-1,0,3,-1,0,-1,3,0],3)),w(eu,{},{depthTest:!1,depthWrite:!1}),-10);let L=(()=>{let b=document.createElement("canvas");b.width=h,b.height=_;let D=b.getContext("2d",{willReadFrequently:!0});D.beginPath();for(let K of r)K.forEach((ce,Pe)=>D[Pe?"lineTo":"moveTo"]((ce[0]/1e3+116)*2+.5,(97-ce[1]/1e3)*2+.5));D.fill("evenodd"),D.lineWidth=5,D.stroke();let H=D.getImageData(0,0,h,_).data,ne=new Uint8Array(h*_);for(let K=0;K<ne.length;K++)ne[K]=H[K*4+3]>0?1:0;return ne})();{let b=new Float32Array(h*_*3),D=[];for(let ee=0,le=0;ee<_;ee++)for(let Oe=0;Oe<h;Oe++,le++)b[le*3]=Oe/2-116,b[le*3+1]=c[le]*E0,b[le*3+2]=ee/2-97;let H=gs?2:1;for(let ee=0;ee+H<_;ee+=H)for(let le=0;le+H<h;le+=H){let Oe=ee*h+le,at=Oe+H,je=Oe+H*h,ot=je+H;L[Oe]|L[at]|L[je]|L[ot]&&D.push(Oe,je,at,at,je,ot)}let ne=new an;ne.setAttribute("position",new qt(b,3)),ne.setIndex(new qt(new Uint32Array(D),1)),S(ne,w(tu,{},{alphaToCoverage:!0}),1);let K=[],ce=[],Pe=[];for(let ee of r){let le=[];for(let ot=0;ot<ee.length;ot++){let xt=ee[ot],Nt=ee[(ot+1)%ee.length],St=Math.max(1,Math.ceil(Math.hypot(Nt[0]-xt[0],Nt[1]-xt[1])/400));for(let Zt=0;Zt<St;Zt++)le.push([vo(xt[0],Nt[0],Zt/St)/1e3,vo(xt[1],Nt[1],Zt/St)/1e3])}let Oe=0;le.forEach((ot,xt)=>{let Nt=le[(xt+1)%le.length];Oe+=ot[0]*Nt[1]-Nt[0]*ot[1]});let at=Oe>0?1:-1,je=le.length;for(let ot=0;ot<je;ot++){let xt=le[ot],Nt=le[(ot+je-4)%je],St=le[(ot+4)%je],Zt=St[0]-Nt[0],Si=St[1]-Nt[1],ri=Math.hypot(Zt,Si)||1,Sn=K.length/3;K.push(xt[0],p(...xt)*2-.03,-xt[1],xt[0],-7,-xt[1]);for(let bs=0;bs<2;bs++)ce.push(Si/ri*at,0,Zt/ri*at);let Vi=ot===je-1?Sn-(je-1)*2:Sn+2;Pe.push(Sn,Sn+1,Vi,Vi,Sn+1,Vi+1)}}let ve=new an;ve.setAttribute("position",new jt(K,3)),ve.setAttribute("normal2",new jt(ce,3)),ve.setIndex(Pe),S(ve,w(nu,{},{side:fn}),0)}let z=new an,U=new qt(new Float32Array(l.length*3),3);z.setAttribute("position",U),z.setDrawRange(0,0),S(z,w(su,{size:{value:gs?10:12}},G),4,Os);let X={size:{value:9},grow:{value:0},op:{value:0}},Z=null,re=100;function q(b){let D=[],H=0;for(let ne=0;ne+3<b.length;ne+=2){let K=Math.hypot(b[ne+2]-b[ne],b[ne+3]-b[ne+1]),ce=H;for(;ce<K;ce+=.3)D.push([vo(b[ne],b[ne+2],ce/K),vo(b[ne+1],b[ne+3],ce/K)]);H=ce-K}D.push([b.at(-2),b.at(-1)]);for(let ne=0;ne<2;ne++){let K=D.map(ce=>ce.slice());for(let ce=1;ce<D.length-1;ce++){let Pe=Math.min(4,ce,D.length-1-ce),ve=0,ee=0;for(let le=-Pe;le<=Pe;le++)ve+=K[ce+le][0],ee+=K[ce+le][1];D[ce]=[ve/(2*Pe+1),ee/(2*Pe+1)]}}return D.flat()}function de(b){if(Z&&(f.remove(Z),Z.geometry.dispose(),Z=null),!b||b.length<4)return;b=q(b);let D=[],H=[],ne=0;for(let ce=0;ce+3<b.length;ce+=2){let Pe=b[ce],ve=b[ce+1],ee=b[ce+2],le=b[ce+3],Oe=Math.hypot(ee-Pe,le-ve);D.push(Pe,p(Pe,ve)*2+.3,-ve,ne),H.push(ee,p(ee,le)*2+.3,-le,ne+Oe),ne+=Oe}let K=new $s;K.setAttribute("position",new qt(new Float32Array([0,-1,0,0,1,0,1,-1,0,1,1,0]),3)),K.setIndex([0,2,1,1,2,3]);for(let[ce,Pe]of[["a",D],["b",H]])K.setAttribute(ce,new Bs(new Float32Array(Pe),4));K.instanceCount=D.length/4,Z=S(K,w(iu,X,{...G,side:fn}),3),re=ne,X.grow.value=yo||Oi?1e6:0}let u=yi().d,M=b=>new Date(u+b*864e5),W=(b,D,H="long")=>M(b).toLocaleDateString(D?"de-CH":"en-GB",{weekday:H,timeZone:"UTC"}),O=(b,D)=>b===0?D?"heute":"today":b===1?D?"morgen":"tomorrow":(D?"am ":"on ")+W(b,D),_e=null,k=null,V=0,ae=0,te=-1,ue=async()=>{let[b,D]=await Promise.all([lr(rc+"live/trips.json"),Mo(rc+"live/trips.bin").then(H=>H.arrayBuffer())]);_e=vu(l,b,D)};function we(){let D=new Uint16Array(N*C*7),H=new Float32Array(N*C*7);for(let ne=0,K=0;ne<C;ne++)for(let ce=0;ce<N;ce++,K++){let Pe=ce*2+1,ve=ne*2+1,ee=ve*h+Pe;if(!(L[ee]||L[ee-1]||L[ee+1]||L[ee-h]||L[ee+h]||L[ee+2]||L[ee-2]))continue;let le=ce+.5-116,Oe=97-ne-.5,at=c[ee],je=new Float32Array(7),ot=new Uint16Array(7),xt=0;for(let St=0;St<l.length;St++){let Zt=l[St],Si=Zt.x-le,ri=Zt.y-Oe,Sn=Si*Si+ri*ri;if(Sn>3600)continue;let Vi=(Zt.h-at)/260,bs=1/((Sn+12)*(1+Vi*Vi));if(bs>je[xt]){je[xt]=bs,ot[xt]=St,xt=0;for(let pr=1;pr<7;pr++)je[pr]<je[xt]&&(xt=pr)}}let Nt=0;for(let St=0;St<7;St++)Nt+=je[St];for(let St=0;St<7;St++)D[K*7+St]=ot[St],H[K*7+St]=Nt?je[St]/Nt:0}return{n:7,I:D,F:H}}function Je(b){if(!_e||te===b)return;k||(k=we()),te=b;let D=M(b).getTime(),H=l.map(ee=>{let le=_e.visit(ee,D,540,1020);return le?[Ln((le.snow||0)/45),Ln(le.sun/5)]:[0,.5]}),ne=R[V^=1],K=ne.image.data,{n:ce,I:Pe,F:ve}=k;for(let ee=0;ee<N*C;ee++){let le=0,Oe=0;for(let at=0;at<ce;at++){let je=ve[ee*ce+at];if(je){let ot=H[Pe[ee*ce+at]];le+=ot[0]*je,Oe+=ot[1]*je}}K[ee*4]=le*255,K[ee*4+1]=Oe*255}ne.needsUpdate=!0,ae=V,yt("key").hidden=!1,yt("key").textContent=Xt(`The land is bright where the sun shines ${O(b)} and white where snow lies.`,`Hell ist das Land, wo ${O(b,1)} die Sonne scheint, weiss, wo Schnee liegt.`)}let me=1,ye=1,Fe=700,ke={x:42,z:9,d:700,a:-4,e:54},De={...ke},ge={...ke},Be=new Q,ze=null,gt=b=>{let D=b.a*or,H=b.e*or;g.position.set(b.x+b.d*Math.cos(H)*Math.sin(D),b.d*Math.sin(H),b.z+b.d*Math.cos(H)*Math.cos(D)),g.near=b.d*.08,g.far=b.d*3+900,g.lookAt(b.x,0,b.z),g.updateProjectionMatrix(),g.updateMatrixWorld()},qe=(b,D,H)=>(Be.set(b,D,H).project(g),[(Be.x+1)/2*me,(1-Be.y)/2*ye,Be.z]),ft=()=>innerWidth>820,Vt=()=>ft()?yt("col").offsetWidth+6:0,Ot=(b,D,H)=>{let ne=Vt()+H[3],K=me-H[1],ce=H[0],Pe=ye-H[2],ve={...D},ee=14,le=3e3,Oe=at=>{ve.d=at;for(let je=0;je<7;je++){gt(ve);let ot=1e9,xt=-1e9,Nt=1e9,St=-1e9;for(let Si of b){let[ri,Sn]=qe(...Si);ot=Math.min(ot,ri),xt=Math.max(xt,ri),Nt=Math.min(Nt,Sn),St=Math.max(St,Sn)}let Zt=2*at*Math.tan(g.fov*or/2)/ye;ve.x+=((ot+xt)/2-(ne+K)/2)*Zt,ve.z+=((Nt+St)/2-(ce+Pe)/2)*Zt/Math.sin(ve.e*or),Oe.w=xt-ot,Oe.h=St-Nt}return Oe.w<=K-ne&&Oe.h<=Pe-ce};for(let at=0;at<17;at++){let je=Math.sqrt(ee*le);Oe(je)?le=je:ee=je}return Oe(le),{...ve}},B=[];for(let b of r)for(let D=0;D<b.length;D+=14)B.push([b[D][0]/1e3,p(b[D][0]/1e3,b[D][1]/1e3)*2,-b[D][1]/1e3]);function Wt(){me=d.clientWidth,ye=d.clientHeight;let b=Math.min(devicePixelRatio||1,2,Math.sqrt((gs?4e6:65e5)/(me*ye)));A.setPixelRatio(b),A.setSize(me,ye,!1),m.res.value.set(me*b,ye*b),m.scr.value.set(me,ye),m.dpr.value=b,g.aspect=me/ye,Object.assign(ke,Ot(B,{...ke,e:ft()?52:60},ft()?[80,20,80,12]:[26,6,30,6])),Fe=ke.d,De=ze?Et(ze):{...ke},Wt.did||(ge={...De}),Wt.did=1,se=0}let Et=b=>{let D=Ot(b.map(([H,ne])=>[H,p(H,ne)*2,-ne]),{...ke,e:ft()?48:56,a:-4},ft()?[130,190,90,70]:[70,76,34,40]);return D.d=Math.max(D.d,Fe*.16),D},Mt=b=>{ze=b,De=b?Et(b):{...ke}},Ce=()=>{De.d=Ln(De.d,Fe*.05,Fe*1.2),De.e=Ln(De.e,20,86),De.x=Ln(De.x,-112,232),De.z=Ln(De.z,-92,122)},Lt=(b,D)=>{Be.set(b/me*2-1,1-D/ye*2,.5).unproject(g).sub(g.position);let H=-g.position.y/Be.y;return H>0?[g.position.x+Be.x*H,g.position.z+Be.z*H]:null},Ye=new Map,et=!1,E=0,v=null,Y=null,be=b=>{let D=d.getBoundingClientRect();return[b.clientX-D.left,b.clientY-D.top]};x.oncontextmenu=b=>b.preventDefault(),x.onpointerdown=b=>{x.setPointerCapture(b.pointerId),Ye.set(b.pointerId,be(b)),et=b.button===2||b.shiftKey||b.ctrlKey,E=0,v=null,x.classList.add("drag")},x.onpointermove=b=>{let D=Ye.get(b.pointerId),H=be(b);if(!D){Y=H;return}let ne=H[0]-D[0],K=H[1]-D[1];if(Ye.size===1&&(E+=Math.abs(ne)+Math.abs(K),E>4))if(et)De.a-=ne*.28,De.e+=K*.22;else{let ce=Lt(...D),Pe=Lt(...H);if(ce&&Pe)for(let ve of[De,ge])ve.x+=Ln(ce[0]-Pe[0],-60,60),ve.z+=Ln(ce[1]-Pe[1],-60,60)}if(D[0]=H[0],D[1]=H[1],Ye.size===2){E=99;let[ce,Pe]=[...Ye.values()],ve=Math.hypot(ce[0]-Pe[0],ce[1]-Pe[1]),ee=Math.atan2(Pe[1]-ce[1],Pe[0]-ce[0]);if(v){De.d*=v[0]/ve;let le=ee-v[1];le>3&&(le-=2*Math.PI),le<-3&&(le+=2*Math.PI),De.a+=le/or}v=[ve,ee]}Ce()},x.onpointerup=x.onpointercancel=b=>{if(Ye.delete(b.pointerId),v=null,Ye.size||x.classList.remove("drag"),E<=5&&b.type==="pointerup"){let D=Ee(be(b),b.pointerType==="touch"?24:14);D>=0&&Ge(D,1)}},x.onpointerleave=()=>{Y=null};let he=(b,D)=>{let H=De.d;if(De.d*=b,Ce(),D){let ne=1-De.d/H;De.x+=(D[0]-De.x)*ne,De.z+=(D[1]-De.z)*ne,Ce()}};x.addEventListener("wheel",b=>{b.preventDefault(),he(Math.exp(Ln(b.deltaY*(b.deltaMode?24:1),-160,160)*(b.ctrlKey?.009:.0022)),Lt(...be(b)))},{passive:!1}),yt("in").onclick=()=>he(.62),yt("ou").onclick=()=>he(1.6);let Ee=(b,D)=>{let H=-1,ne=D;return pe&&pe.list.forEach((K,ce)=>{let[Pe,ve]=qe(K.p.x,p(K.p.x,K.p.y)*2+.3,-K.p.y),ee=Math.hypot(Pe-b[0],ve-b[1]);ee<ne&&(ne=ee,H=ce)}),H},Ae=[],se=0,oe=b=>Yn(b,fe),Re=(b,D,H,ne)=>{let K=Ae.find(ce=>ce.key===b);if(!K){let ce=document.createElement("div");K={key:b,d:ce},yt("pins").append(ce)}if(K.h!==H){K.d.innerHTML=K.h=H;let ce=K.d.querySelector("button");ce&&(ce.onclick=ne)}return K.d.className="pin "+D,K};function Ve(){let b=[],D=[],H=ft()?9.4:8,ne=ft()?34:28,K=ee=>!D.some(le=>ee[0]<le[2]&&ee[2]>le[0]&&ee[1]<le[3]&&ee[3]>le[1]),ce=(ee,le,Oe,at)=>{for(let je of[34,66,98,130])for(let ot of ee+Oe>me-10?[1,0]:[0,1]){let xt=ot?[ee-Oe,le-je-ne,ee+12,le-je+2]:[ee-12,le-je-ne,ee+Oe,le-je+2];if(!(xt[0]<Vt()-6||xt[2]>me+4||xt[1]<0)&&K(xt))return D.push(xt),{up:je,left:ot}}return at?{up:34,left:ee+Oe>me}:null},Pe=Se;if(Pe.x!=null){let[ee,le]=qe(Pe.x,p(Pe.x,Pe.y)*2,-Pe.y),Oe=pe?.S||Pe,at=ce(ee,le,26+Oe.name.length*H,1),je=Re("me",`me${at.left?" left":""}`,`<span>${At(Oe.name)}</span>`);je.p=Oe.x!=null?Oe:Pe,je.up=at.up,b.push(je)}pe&&pe.list.slice(0,5).forEach((ee,le)=>{let Oe=ee.p,[at,je,ot]=qe(Oe.x,p(Oe.x,Oe.y)*2,-Oe.y);if(ot>1)return;let xt=ee.r?Ct(nn(ee.r.dur)):"",Nt=ce(at,je,50+oe(Oe).length*H+xt.length*7.2,le===0||le===Te);if(!Nt)return;let St=Re("p"+Oe.i,`${Nt.left?"left ":""}${le===Te?"on":""}`,`<button>${At(oe(Oe))}${xt?`<small>${xt}</small>`:""}</button>`,()=>Ge(pe.list.findIndex(Zt=>Zt.p===Oe),1));St.p=Oe,St.up=Nt.up,b.push(St)});for(let ee of Ae)b.includes(ee)||ee.d.remove();Ae=b;for(let ee of Ae)ee.d.style.setProperty("--up",ee.up+"px"),ee.d.style.zIndex=Math.max(1,Math.round(qe(ee.p.x,p(ee.p.x,ee.p.y)*2,-ee.p.y)[1]-ee.up));let ve=0;if(pe)for(let ee of pe.list)Ae.some(le=>le.p===ee.p)||U.setXYZ(ve++,ee.p.x,p(ee.p.x,ee.p.y)*2+.3,-ee.p.y);U.needsUpdate=!0,z.setDrawRange(0,ve)}let I=null,ie=0,fe=bo,Se={i:null,name:Xt("Z\xFCrich HB","Z\xFCrich HB"),x:null,y:null},pe=null,Te=-1,Ke=null,xe=null,it=0,$e=null,Me=yt("q"),tt=yt("out"),Dt=b=>Math.round((u+b*864e5-ie)/864e5),Yt=b=>({i:b,x:I.X[b],y:I.Y[b]}),ki=b=>tn(b).trim(),cr={zurich:"Z\xFCrich HB",geneva:"Gen\xE8ve",basel:"Basel SBB"},hr=async(b,D)=>{for(let H=Math.min(b.length,4);H;H--){let ne=b.slice(0,H).join(" ");if(ne.length<3)continue;let[K]=await ii("find",{q:ne}),ce=K&&ki(K.name).replace(/ ?[\/(].*/,""),Pe=K&&!D&&(H>1?ce===ne&&!K.name.includes(","):ce===ne||ce.startsWith(ne+" ")||ce.startsWith(ne+",")||ur.has(ne));if(K&&(D?ce===ne||ce===ne+" bahnhof":Pe))return{...Yt(K.i),name:K.name,used:H,words:b.slice(0,H)};$e||($e=await lr(So+"water/data/com.json").catch(()=>[]));let ve=$e.find(ee=>ki(ee[0]).replace(/ (?:am|im|an|bei|sur|de) .*/,"")===ne||ki(ee[0])===ne);if(ve)return{i:(await ii("near",{x:ve[3],y:ve[4],r:2}))?.i,name:ve[0],x:ve[3],y:ve[4],used:H,words:b.slice(0,H)}}return null},ur=new Set("zurich geneva lucerne basel basle zuerich berne soleure coire bienne freiburg neuenburg genf sitten ginevra zurigo lucerna losanna basilea berna".split(" ")),xs=cu(l,ql),Dn=fu({PL:l,ask:ii,start:()=>Se,at:Yt,wx:()=>_e,now:()=>{let b=yi();return{...b,s:Date.now()/1e3,y:new Date(b.d).getUTCFullYear()}},dayN:Dt,dateOf:M,live:b=>lr(rc+"live/"+b)}),zi=(b,D)=>b.img===1?`${bu}pics/${b.id}${D?"-l":""}.webp`:D?b.img:b.img?.replace("/960px-","/330px-"),Nn=()=>`<div class="me0" id="me0"><i>${Xt("From","Ab")}</i><b>${At(Se.name)}</b><button id="chg">${Xt("Change","\xC4ndern")}</button><button id="here" aria-label="${Xt("Start where I am","Dort starten, wo ich bin")}">${P0}</button></div>`,Un=!1,sn=[],vs=()=>`<div class="asks"><h2>${Xt("What you can ask","Das kannst du fragen")}</h2><dl>${C0.map(([b,...D])=>`<dt>${b}</dt><dd>${D.map(H=>`<button data-q="${At(H)}">${At(H)}</button>`).join("")}</dd>`).join("")}</dl><p>${Xt("You can add the day, when you want to be back, how long the way may take, who comes along and where you start. This page does not know prices, restaurants, opening hours or hiking trails.","Dazu kannst du sagen, an welchem Tag, wann du zur\xFCck sein willst, wie lang der Weg sein darf, wer mitkommt und wo du startest. Preise, Restaurants, \xD6ffnungszeiten und Wanderwege kennt diese Seite nicht.")}</p></div>`,ys=()=>{let b=yt("trail");b.hidden=!pe,b.innerHTML=pe?sn.slice(1).map((D,H)=>`<button class="ch" data-x="${H+1}" aria-label="${Xt("Take away","Entfernen")} ${At(oc(D))}">${At(oc(D))}${I0}</button>`).join("")+`<button id="help">${Un?Xt("Back to the answer","Zur\xFCck zur Antwort"):Xt("What can I ask?","Was kann ich fragen?")}</button>`:"",yt("no").hidden=!Me.value},si=()=>{tt.innerHTML=Nn()+vs()+dr(),ys()},dr=()=>`<p id="foot">${Xt('Timetable from <a href="https://opentransportdata.swiss">opentransportdata.swiss</a>, without delays. Weather from MeteoSwiss, snow from MeteoSwiss and SLF, land from swisstopo. Places from Wikidata, photos from Wikimedia Commons. Your question stays on your device.','Fahrplan von <a href="https://opentransportdata.swiss">opentransportdata.swiss</a>, ohne Versp\xE4tungen. Wetter von MeteoSchweiz, Schnee von MeteoSchweiz und SLF, Landschaft von swisstopo. Orte aus Wikidata, Fotos von Wikimedia Commons. Deine Frage bleibt auf deinem Ger\xE4t.')}</p>`,ht=(b,D)=>fe?D:b,Gi=(b,D)=>{let H=b.bright>=40&&b.sun>=(b.to-b.from)/60*.6;return b.sun>=.7&&b.from!=null?`${H?ht("Sunny","Sonne"):ht("Some sun","Etwas Sonne")} ${rt(b.from)} ${ht("to","bis")} ${rt(b.to)}`:b.wet>1?ht("Rain","Regen"):b.white>1?ht("Snowfall","Schneefall"):b.wet>.25?ht("A little rain possible","Etwas Regen m\xF6glich"):b.white>.25?ht("A little snow possible","Etwas Schneefall m\xF6glich"):b.sun>=1.1?ht("Clouds with a little sun","Wolken und etwas Sonne"):ht("Cloudy","Bew\xF6lkt")},To=(b,D)=>{let{p:H,r:ne,v:K}=b,ce=new Set(pe.list.map(Pe=>Pe.k)).size>1;return`<div class="sgn"><button data-i="${D}" aria-expanded="${D===Te}"><b>${At(oe(H))}</b><span>${ne?Ct(nn(ne.dur)):""}</span></button></div><div class="inf">${H.img?`<img src="${At(zi(H))}" alt="" loading="lazy">`:'<div class="no"></div>'}<div><p>${At(du(H,fe))}</p>${K?`<p>${sc(K)}<span>${ce?(fe?W(b.k,1):W(b.k))+", ":""}${ce?Gi(K)[0].toLowerCase()+Gi(K).slice(1):Gi(K)}${K.t!=null?", "+ht("up to ","bis ")+vi(K.t):""}</span></p>`:""}${K?.snow>=3&&H.h>600?`<p>${Fi(K.snow)} cm ${ht("of snow","Schnee")}</p>`:""}</div></div>${D===Te?`<div class="more" id="more">${F(b)}</div>`:""}`},cc=b=>b,fr=b=>`<ol class="legs">${b.legs.map(D=>D.walk!=null?`<li class="w"><span></span><span>${ht(`${D.walk} min on foot`,`${D.walk} min zu Fuss`)}</span></li>`:`<li><b>${rt(D.dep)}</b><span><b>${At(D.a)}</b><small>${(fe?["Zug","Tram","Schiff","Seilbahn","Bus"]:["Train","Tram","Boat","Lift","Bus"])[D.mode]}${D.line&&!/^\d{3,}$/.test(D.line)?" "+At(D.line):""} ${ht("to","nach")} ${At(D.b)}, ${ht("arrives","Ankunft")} ${rt(D.arr)}</small></span></li>`).join("")}</ol>`,bi=b=>b?b===1?ht("one change","einmal umsteigen"):ht(b+" changes",b+"-mal umsteigen"):ht("no change","ohne Umsteigen"),y=(b,D,H,ne)=>{let K=M(ne),ce=Pe=>String(Pe).padStart(2,"0");return`https://www.sbb.ch/${ht("en","de")}?von=${encodeURIComponent(b)}&nach=${encodeURIComponent(D)}&date=%22${K.getUTCFullYear()}-${ce(K.getUTCMonth()+1)}-${ce(K.getUTCDate())}%22&time=%22${rt(H)}%22`};function F(b){let{p:D,k:H,r:ne,v:K}=b,ce=_e?.hours(D,M(H).getTime()),Pe=D.c,ve=Ke?.x===b?Ke:null,ee=`<figure>${D.img?`<img class="ph" src="${At(zi(D,1))}" alt="${At(oe(D))}">`:""}${Pe?`<figcaption>${ht("Photo by","Foto von")} <a href="${At(Pe.u)}" target="_blank" rel="noopener">${At(Pe.a)}, ${At(Pe.l)}</a></figcaption>`:""}</figure>`;if(ce){let je=ce.H.filter(ot=>ot&&ot.h>=8&&ot.h<=18);je.length&&(ee+=`<h3>${At(fe?"Wetter "+O(H,1):"Weather "+O(H))}</h3><div class="hrs">${je.map(ot=>`<div class="${!ne||ot.h*60+60>ne.arr&&ot.h*60<ne.end?"":"off"}">${ot.h}${yu(ot)}<small>${vi(ot.t)}</small></div>`).join("")}</div>${K?.gust>55?`<p>${ht(`Strong wind, gusts up to ${Math.round(K.gust/5)*5} km/h.`,`Starker Wind, B\xF6en bis ${Math.round(K.gust/5)*5} km/h.`)}</p>`:""}`)}if(!ne)return ee;if(!ve)return ee+`<h3>${ht("Looking for the way","Der Weg wird gesucht")}</h3>`;let le=ve.there,Oe=le?.legs.filter(je=>je.walk==null);if(!le)return ee;if(!Oe.length)return ee+`<h3>${ht(`${Ct(le.arrive-le.leave)} on foot`,`${Ct(le.arrive-le.leave)} zu Fuss`)}</h3>`;ee+=`<h3>${ht(`There in ${Ct(le.arrive-le.leave)}, ${bi(le.changes)}`,`Hin in ${Ct(le.arrive-le.leave)}, ${bi(le.changes)}`)}</h3>${fr(le)}`;let at=ve.back||ve.last;return at&&(ee+=`<h3>${ht(`Back at ${rt(at.leave)}, ${bi(at.changes)}`,`Zur\xFCck um ${rt(at.leave)}, ${bi(at.changes)}`)}</h3>${fr(at)}`),ve.last&&at!==ve.last&&ve.last.leave-at.leave>20&&(ee+=`<p>${ht(`The last way back leaves at ${rt(ve.last.leave)}.`,`Der letzte Weg zur\xFCck geht um ${rt(ve.last.leave)}.`)}</p>`),ee+`<div class="act"><a class="go" href="${At(y(Oe[0].a,Oe.at(-1).b,Oe[0].dep,H))}" target="_blank" rel="noopener">${ht("Tickets at SBB","Billett bei der SBB")}</a>${D.web?`<a href="${At(D.web)}" target="_blank" rel="noopener">${ht("Website of the place","Website des Ortes")}</a>`:""}</div>`}function j(){let b=pe,D=b.q,H=[];if(b.map)return[];if(b.lost||!b.list.length)return[];let ne=(6-M(0).getUTCDay()+7)%7,K=b.k===ne||b.k>5?(b.k+1)%7:ne>1?ne:b.k+1;return K!==b.k&&K<7&&H.push(ht(`And ${O(K)}?`,`Und ${O(K,1)}?`)),!b.one&&!D.inside&&!D.vs&&H.push(ht("And if it rains?","Und wenn es regnet?")),!b.one&&!D.vs&&(D.lim||150)>60&&b.list[0].r.dur>45&&H.push(ht("Closer, please","N\xE4her, bitte")),b.one&&!D.when&&H.push(ht("And which day is best?","Und welcher Tag ist am besten?")),!D.kids&&!b.one&&!D.vs&&H.push(ht("And with children?","Und mit Kindern?")),H.slice(0,4)}function $(){let b=pe;if(!b||Un)return si();ys();let D=Nn()+'<div id="say">';b.map&&(D+=`<img class="big" src="${So}${b.img}.jpg" alt="">`),D+=`<h2>${At(b.head)}</h2>${b.text?`<p>${At(b.text)}</p>`:""}`,b.strip&&(D+=`<div class="week">${b.strip.map(([K,ce])=>`<button data-k="${K}"${K===b.k?' class="on"':""}>${K?W(K,fe,"short"):ht("Today","Heute")}${sc(ce)}${ce.sun>=.25?Math.round(ce.sun*2)/2+" h":"0 h"}</button>`).join("")}</div>`);for(let K of b.notes)D+=`<p class="nt">${At(K)}</p>`;b.map&&(D+=`<a class="go" href="${So}${b.url}${b.hash}">${ht("Open the map","Karte \xF6ffnen")}</a>`),b.heard&&(D+=`<p class="h">${At(b.heard)}</p>`);let H=j();H.length&&(D+=`<p class="now"><span>${ht("Now try","Versuch auch")}</span>${H.map(K=>`<button data-q="${At(K)}">${At(oc(K))}</button>`).join("")}</p>`),D+="</div>";let ne=b.n||4;D+=b.list.slice(0,ne).map(To).join(""),b.list.length>ne&&(D+=`<div class="nx"><button id="mo">${ht("Show more places","Mehr Orte zeigen")}</button></div>`),!b.list.length&&!b.map&&(D+=vs()),tt.innerHTML=D+dr(),se=0}async function J(b){if(!b?.r)return null;let D=pe.S,H=pe,ne=b.v,K=pe.q.back?pe.q.back-b.r.dur-5:b.r.last,ce=Math.min(Math.max(b.r.arr+120,ne?.to&&ne.sun>=.7?Math.min(ne.to,1140):960),K),Pe=await ii("trip",{s:D.i,p:b.p.i,day:Dt(b.k),t:pe.q.t??(b.k?540:Math.max(540,Math.ceil(yi().m/10)*10)),back:ce});if(pe!==H||!Pe)return null;let ve=Pe.there,ee=pe,le=ve&&ve.legs.some(Oe=>Oe.walk==null)?ve.arrive-ve.leave:0;if(le&&Ct(nn(le))!==Ct(nn(b.r.dur))){if(b===ee.list[0]){let Oe=Ct(nn(b.r.dur)),at=Ct(nn(le));for(let je of["head","text"])ee[je]=ee[je].replace(Oe,at)}b.r.dur=le,b.new=1}return{...Pe,x:b}}let Ie=b=>{let D=[];if(b?.there?.P)for(let H=0;H<b.there.P.length;H+=2)D.push([b.there.P[H],b.there.P[H+1]]);return D};async function Ge(b,D){if(Te===b&&!D){Te=-1,Ke=null,$();return}Te=b,Ke=null;let H=pe.list[b];b>=(pe.n||4)&&(pe.n=b+1),$();let ne=tt.querySelector(`[data-i="${b}"]`)?.parentNode;(D||ft())&&ne?.scrollIntoView({block:"start",behavior:yo||Oi?"auto":"smooth"}),Je(H.k);let K=await J(H);if(!(Te!==b||pe.list[b]!==H)&&(Ke=K,K)){let ce=yt("more");if(ce&&(ce.innerHTML=F(H)),H.new){let ve=tt.querySelector(`[data-i="${b}"] span`);ve&&(ve.textContent=Ct(nn(H.r.dur)))}let Pe=Ie(K);de(K.there.P),Pe.length>1&&Mt([...Pe,[H.p.x,H.p.y]])}}let Le=b=>tn(b).match(/ (?:der|die|das|und|wo|wohin|wie|wann|ich|wir|mit|am|im|heute|morgen|nach|welcher|welche|schnee|sonne|naher|bitte|kindern|eine?|es) /),Ne=/\b(?:today|tomorrow|(?:on |this |next )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|heute|(?<!am |jeden )morgen|(?:am |nächsten |diesen )?(?:Montag|Dienstag|Mittwoch|Donnerstag|Freitag|Samstag|Sonntag))\b(?! ?(?:morning|afternoon|evening|früh|abend))/gi,Xe=b=>[(b.days||b.when)&&"day",(b.inside||b.sun||b.snow||b.high||b.nosnow)&&"sky",b.kids&&"kids",(b.kinds.length||b.like.length)&&"kind",b.to&&"to",(b.near||b.area)&&"near",b.from&&"from",(b.t!=null||b.back)&&"time"].filter(Boolean).join();async function Ze(b,D={}){b=(b||"").replace(/~/g," ").trim();let H=D.list;if(!b&&!H)return Me.focus();let ne=++it,K=le=>xs(le,{today:new Date(u),now:yi().m,stop:hr});if(Un=!1,Me.value=H?H[0]:b,We(),Me.blur(),tt.innerHTML=Nn()+`<div id="say"><p>${Xt("Reading weather and timetable","Wetter und Fahrplan werden gelesen")} <i id="busy"></i></p></div>`,await gn,_e===null&&await Promise.race([_t,new Promise(le=>setTimeout(le,6e3))]),!H){let le=await K(b),Oe=sn[0]?.match(Ne);if(!D.fresh&&xe&&Oe?.length===1&&le.days?.length===1&&Xe(le)==="day"&&ar(xe,le)!==le){let at=O(le.days[0],!/day|tomorrow/i.test(Oe[0]));H=[sn[0].replace(Ne,je=>/^[A-ZÄÖÜ]/.test(je)?at[0].toUpperCase()+at.slice(1):at),...sn.slice(1)]}}if(!H){let le=await K(b);if(H=!D.fresh&&xe&&ar(xe,le)!==le?[...sn,b]:[b],H.length>2&&Xe(le))for(let Oe=H.length-2;Oe>0;Oe--)Xe(await K(H[Oe]))===Xe(le)&&H.splice(Oe,1)}let ce=await K(H[0]);for(let le of H.slice(1))ce=ar(ce,await K(le));if(ne!==it)return;let Pe=ce.de??bo,ve;try{ve=await Dn(ce,Pe)}catch(le){console.error(le),ve={head:Pe?"Das hat nicht geklappt":"That did not work",text:Pe?"Versuch es bitte noch einmal.":"Please try again.",list:[],notes:[],q:ce,S:Se,k:0}}if(ne!==it)return;sn=H,Me.value=H[0],We(),fe=Pe,pe=ve,Te=-1,Ke=null,xe=ve.map||ve.lost?null:ce,de(null),$(),ve.k!=null&&Je(ve.k);let ee="#"+H.map(le=>encodeURIComponent(le).replace(/%20/g,"+")).join("~");if(location.hash!==ee&&history[D.back?"replaceState":"pushState"](null,"",ee),ft()?yt("col").scrollTop=0:D.back||ut(),ve.list.length){Mt([...ve.S.x!=null?[[ve.S.x,ve.S.y]]:[],...ve.list.slice(0,ve.one?1:4).map(at=>[at.p.x,at.p.y])]);let le=ve.list[0],Oe=await J(le);if(ne!==it||Te>0)return;Oe&&(Ke=Oe,ve.one&&(Te=0),(ve.one||le.new)&&$(),de(Oe.there.P),ve.one&&Mt([...Ie(Oe),[le.p.x,le.p.y]]))}else Mt(null)}let ut=()=>scrollTo({top:yt("sub").getBoundingClientRect().bottom+scrollY+6,behavior:yo||Oi?"auto":"smooth"}),We=()=>{yt("no").hidden=!Me.value,Me.style.height="auto",Me.style.height=Math.min(140,Me.scrollHeight)+"px",document.documentElement.style.setProperty("--fh",yt("f").offsetHeight+"px")};Me.oninput=We,Me.onfocus=()=>{pe&&Me.select()},Me.onkeydown=b=>{b.key==="Enter"&&!b.shiftKey&&!b.isComposing&&(b.preventDefault(),Ze(Me.value,{fresh:!xe}))},yt("no").onclick=()=>{location.hash&&history.pushState(null,"",location.pathname+location.search),bt(),Me.focus({preventScroll:!0})},yt("trail").onclick=b=>{let D=b.target.closest("button");D&&(D.dataset.x?Ze("",{list:sn.filter((H,ne)=>ne!==+D.dataset.x)}):(Un=!Un,$(),ft()?yt("col").scrollTop=0:Un?tt.scrollIntoView({block:"start",behavior:yo||Oi?"auto":"smooth"}):ut()))},yt("f").onsubmit=b=>{b.preventDefault(),Ze(Me.value)};function lt(){let b=yt("me0");b.innerHTML=`<input id="s" aria-label="${Xt("Your station","Dein Bahnhof")}" autocomplete="off" spellcheck="false" placeholder="${Xt("Station or village","Bahnhof oder Ort")}"><ul id="hits" hidden></ul>`;let D=yt("s"),H=yt("hits"),ne=[],K=0,ce=0,Pe=()=>{H.innerHTML=ne.map((ee,le)=>`<li aria-selected="${le===K}" data-n="${le}">${At(ee.name)}</li>`).join(""),H.hidden=!ne.length},ve=()=>{yt("s")===D&&(b.outerHTML=Nn())};D.focus(),D.oninput=async()=>{let ee=++ce,le=await gn.then(()=>ii("find",{q:D.value}));ee===ce&&(ne=le,K=0,Pe())},D.onkeydown=ee=>{ee.key==="ArrowDown"||ee.key==="ArrowUp"?(ee.preventDefault(),K=(K+(ee.key==="ArrowDown"?1:-1)+ne.length)%(ne.length||1),Pe()):ee.key==="Enter"&&ne[K]?Rt(ne[K]):ee.key==="Escape"&&ve()},D.onblur=()=>setTimeout(ve,200),H.onpointerdown=ee=>{let le=ee.target.closest("[data-n]");le&&(ee.preventDefault(),Rt(ne[+le.dataset.n]))}}function Rt(b){if(Se={...Yt(b.i),name:b.name},ac.set("from",b.name),se=0,pe&&sn.length&&!pe.map)Ze("",{list:sn,back:1});else{let D=yt("me0");D&&(D.outerHTML=Nn()),$()}}tt.addEventListener("click",b=>{let D=b.target.closest("button");if(D)if(D.dataset.q)Ze(D.dataset.q,{fresh:!D.closest(".now")});else if(D.dataset.i)Ge(+D.dataset.i);else if(D.dataset.k){let H=+D.dataset.k;H!==pe.k&&Ze(fe?`Und ${O(H,1)}?`:`And ${O(H)}?`)}else if(D.id==="chg")lt();else if(D.id==="mo"){pe.n=(pe.n||4)+6;let H=yt("col").scrollTop,ne=scrollY;$(),yt("col").scrollTop=H,ft()||scrollTo(0,ne)}else D.id==="here"&&navigator.geolocation?.getCurrentPosition(async H=>{await gn;let[ne,K]=pu(H.coords.longitude,H.coords.latitude),ce=await ii("near",{x:ne,y:K});ce?Rt(ce):Tt(Xt("You seem to be outside Switzerland.","Du scheinst ausserhalb der Schweiz zu sein."))},()=>Tt(Xt("Your browser did not share where you are.","Dein Browser hat deinen Standort nicht geteilt.")),{maximumAge:6e5,timeout:9e3})});let Tt=b=>{let D=yt("me0");D&&(D.querySelector("i").textContent=b,D.querySelector("b").textContent="",setTimeout(()=>{yt("me0")===D&&(D.outerHTML=Nn())},4200))},bt=b=>{let D=[];try{D=location.hash.slice(1).replace(/\+/g," ").split("~").map(H=>decodeURIComponent(H).trim()).filter(Boolean)}catch{}if(D.length)return Ze("",{list:D,back:1});it++,pe=null,xe=null,Un=!1,sn=[],Te=-1,fe=bo,de(null),Me.value="",We(),Mt(null),Je(kt()),$()},kt=()=>yi().m<840?0:1;addEventListener("popstate",bt);let He=0;function Ht(b){if(requestAnimationFrame(Ht),document.hidden)return;let D=Math.min(.1,(b-He)/1e3||0);He=b;let H=Oi?1:1-Math.exp(-D*4.2);for(let ne of["x","z","a","e"])ge[ne]+=(De[ne]-ge[ne])*H;ge.d*=Math.exp(Math.log(De.d/ge.d)*H),gt(ge),m.swap.value+=(ae-m.swap.value)*(Oi?1:1-Math.exp(-D*3.5)),m.known.value+=((te>=0?1:0)-m.known.value)*(Oi?1:1-Math.exp(-D*3)),X.op.value+=((Z?1:0)-X.op.value)*H,Z&&(X.grow.value+=D*Math.max(40,re*.75)),X.size.value=gs?6:7.5,b-se>240&&(se=b,Ve());for(let ne of Ae){let[K,ce]=qe(ne.p.x,p(ne.p.x,ne.p.y)*2,-ne.p.y);ne.d.style.transform=`translate(${K.toFixed(1)}px,${ce.toFixed(1)}px)`}x.style.cursor=!Ye.size&&Y&&Ee(Y,14)>=0?"pointer":"",A.render(f,g)}let _t=ue().catch(b=>(console.warn(b.message),new Promise(D=>setTimeout(D,8e3)).then(ue).catch(()=>{}))),gn=n.then(async b=>{I=b,ie=Date.UTC(...b.day0.split("-").map((ne,K)=>K===1?ne-1:+ne));let D=ac.d.from&&await ii("named",{name:ac.d.from})||await ii("named",{name:"Z\xFCrich HB"});Se={...Yt(D.i),name:D.name};let H=yt("me0");H&&!yt("s")&&(H.outerHTML=Nn())});Wt(),addEventListener("resize",Wt),location.hash||si(),requestAnimationFrame(Ht),window.ready=!0,await _t,Je(kt()),await gn,await(window.asked&&Me.value.trim()?Ze(Me.value,{fresh:1}):location.hash.length>1?bt():0),window.loaded=!0,window.dbg={PL:l,hear:b=>xs(b,{today:new Date(u),now:yi().m,stop:hr}),think:Dn,follow:ar,put2:Ze,open:Ge,get AN(){return pe},get ST(){return Se},get C(){return ge}},gs||i(e+"land.avif").then(b=>{let D=m.tL.value;m.tL.value=T(b),D.dispose()}).catch(()=>{}),setInterval(()=>{yi().d!==u?location.reload():document.hidden||ue().then(()=>{let D=te;te=-1,Je(D)}).catch(()=>{})},18e5)}L0().catch(i=>{console.error(i),window.noMap?.()});
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
