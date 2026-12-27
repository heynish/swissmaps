var Dg=Object.defineProperty;var Ng=(n,t)=>{for(var e in t)Dg(n,e,{get:t[e],enumerable:!0})};var up=0,Iu=1,dp=2;var La=1,fp=2,So=3,Zs=0,Kn=1,Ai=2,Ss=0,bo=1,Lu=2,Du=3,Nu=4,kl=5;var Er=100,pp=101,mp=102,gp=103,xp=104,_p=200,Da=201,vp=202,yp=203,Uu=204,Na=205,Mp=206,Sp=207,bp=208,wp=209,Ap=210,Tp=211,Ep=212,Rp=213,Cp=214,ol=0,al=1,cl=2,ho=3,ll=4,hl=5,ul=6,dl=7,Fu=0,Pp=1,Ip=2,ji=0,Ou=1,zu=2,Bu=3,ku=4,Vu=5,Gu=6,Hu=7;var Wu=300,bs=301,Ks=302,Ua=303,Fa=304,br=1e3,Yi=1001,fl=1002,gn=1003,Vl=1004;var qu=1005;var Bn=1006,Lp=1007;var ws=1008;var qn=1009,Xu=1010,$u=1011,wo=1012,Gl=1013,zi=1014,si=1015,xi=1016,Hl=1017,Wl=1018,Rr=1020,Yu=35902,Ju=35899,Zu=1021,Ku=1022,ri=1023,Zi=1026,ts=1027,Ao=1028,ql=1029,Qs=1030,Xl=1031;var $l=1033,Oa=33776,za=33777,Ba=33778,ka=33779,Yl=35840,Jl=35841,Zl=35842,Kl=35843,Ql=36196,jl=37492,t0=37496,e0=37488,n0=37489,Va=37490,i0=37491,s0=37808,r0=37809,o0=37810,a0=37811,c0=37812,l0=37813,h0=37814,u0=37815,d0=37816,f0=37817,p0=37818,m0=37819,g0=37820,x0=37821,_0=36492,v0=36494,y0=36495,M0=36283,S0=36284,Ga=36285,b0=36286;var xa=2300,pl=2301,sl=2302,wu=2303,Au=2400,Tu=2401,Eu=2402;var Dp=3200;var Qu=0,Np=1,Bi="",pi="srgb",wr="srgb-linear",_a="linear",$e="srgb";var rl=7680;var Up=519,Fp=512,Op=513,zp=514,ju=515,Bp=516,kp=517,td=518,ed=519,Vp=35044;var Ha="300 es",Si=2e3,va=2001;function Ug(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Fg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Fg.Float16Array=Float16Array);function Og(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ya(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gp(){let n=ya("canvas");return n.style.display="block",n}var Uf={},uo=null;function nd(...n){let t="THREE."+n.shift();uo?uo("log",t,...n):console.log(t,...n)}function Hp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function _e(...n){n=Hp(n);let t="THREE."+n.shift();if(uo)uo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function be(...n){n=Hp(n);let t="THREE."+n.shift();if(uo)uo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ji(...n){let t=n.join(" ");t in Uf||(Uf[t]=!0,_e(...n))}function Wp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var qp={[ol]:ol,[cl]:ul,[ll]:ll,[ho]:hl,[al]:al,[ul]:cl,[dl]:dl,[hl]:ho},Ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tu=Math.PI/180,ml=180/Math.PI;function Wa(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]+"-"+Vn[t&255]+Vn[t>>8&255]+"-"+Vn[t>>16&15|64]+Vn[t>>24&255]+"-"+Vn[e&63|128]+Vn[e>>8&255]+"-"+Vn[e>>16&255]+Vn[e>>24&255]+Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]).toLowerCase()}function Fe(n,t,e){return Math.max(t,Math.min(e,n))}function zg(n,t){return(n%t+t)%t}function eu(n,t,e){return(1-e)*n+e*t}function w0(n){return Math.pow(2,Math.floor(Math.log2(n)))}function id(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bg(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=id(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function kg(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=id(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Ue=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,c){let a=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],f=r[o+0],p=r[o+1],m=r[o+2],y=r[o+3];if(d!==y||a!==f||l!==p||h!==m){let g=a*f+l*p+h*m+d*y;g<0&&(f=-f,p=-p,m=-m,y=-y,g=-g);let x=1-c;if(g<.9995){let b=Math.acos(g),E=Math.sin(b);x=Math.sin(x*b)/E,c=Math.sin(c*b)/E,a=a*x+f*c,l=l*x+p*c,h=h*x+m*c,d=d*x+y*c}else{a=a*x+f*c,l=l*x+p*c,h=h*x+m*c,d=d*x+y*c;let b=1/Math.sqrt(a*a+l*l+h*h+d*d);a*=b,l*=b,h*=b,d*=b}}t[e]=a,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let c=i[s],a=i[s+1],l=i[s+2],h=i[s+3],d=r[o],f=r[o+1],p=r[o+2],m=r[o+3];return t[e]=c*m+h*d+a*p-l*f,t[e+1]=a*m+h*f+l*d-c*p,t[e+2]=l*m+h*p+c*f-a*d,t[e+3]=h*m-c*d-a*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,c=Math.cos,a=Math.sin,l=c(i/2),h=c(s/2),d=c(r/2),f=a(i/2),p=a(s/2),m=a(r/2);switch(o){case"XYZ":this._x=f*h*d+l*p*m,this._y=l*p*d-f*h*m,this._z=l*h*m+f*p*d,this._w=l*h*d-f*p*m;break;case"YXZ":this._x=f*h*d+l*p*m,this._y=l*p*d-f*h*m,this._z=l*h*m-f*p*d,this._w=l*h*d+f*p*m;break;case"ZXY":this._x=f*h*d-l*p*m,this._y=l*p*d+f*h*m,this._z=l*h*m+f*p*d,this._w=l*h*d-f*p*m;break;case"ZYX":this._x=f*h*d-l*p*m,this._y=l*p*d+f*h*m,this._z=l*h*m-f*p*d,this._w=l*h*d+f*p*m;break;case"YZX":this._x=f*h*d+l*p*m,this._y=l*p*d+f*h*m,this._z=l*h*m-f*p*d,this._w=l*h*d-f*p*m;break;case"XZY":this._x=f*h*d-l*p*m,this._y=l*p*d-f*h*m,this._z=l*h*m+f*p*d,this._w=l*h*d+f*p*m;break;default:_e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],c=e[5],a=e[9],l=e[2],h=e[6],d=e[10],f=i+c+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-a)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>c&&i>d){let p=2*Math.sqrt(1+i-c-d);this._w=(h-a)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(c>d){let p=2*Math.sqrt(1+c-i-d);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(a+h)/p}else{let p=2*Math.sqrt(1+d-i-c);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(a+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,c=e._x,a=e._y,l=e._z,h=e._w;return this._x=i*h+o*c+s*l-r*a,this._y=s*h+o*a+r*c-i*l,this._z=r*h+o*l+i*a-s*c,this._w=o*h-i*c-s*a-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,c=this.dot(t);c<0&&(i=-i,s=-s,r=-r,o=-o,c=-c);let a=1-e;if(c<.9995){let l=Math.acos(c),h=Math.sin(l);a=Math.sin(a*l)/h,e=Math.sin(e*l)/h,this._x=this._x*a+i*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+i*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},et=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ff.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ff.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,c=t.z,a=t.w,l=2*(o*s-c*i),h=2*(c*e-r*s),d=2*(r*i-o*e);return this.x=e+a*l+o*d-c*h,this.y=i+a*h+c*l-r*d,this.z=s+a*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this.z=Fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this.z=Fe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,c=e.y,a=e.z;return this.x=s*a-r*c,this.y=r*o-i*a,this.z=i*c-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nu.copy(this).projectOnVector(t),this.sub(nu)}reflect(t){return this.sub(nu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nu=new et,Ff=new Qi,we=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,c,a,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,c,a,l)}set(t,e,i,s,r,o,c,a,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=c,h[3]=e,h[4]=r,h[5]=a,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],c=i[3],a=i[6],l=i[1],h=i[4],d=i[7],f=i[2],p=i[5],m=i[8],y=s[0],g=s[3],x=s[6],b=s[1],E=s[4],T=s[7],R=s[2],S=s[5],_=s[8];return r[0]=o*y+c*b+a*R,r[3]=o*g+c*E+a*S,r[6]=o*x+c*T+a*_,r[1]=l*y+h*b+d*R,r[4]=l*g+h*E+d*S,r[7]=l*x+h*T+d*_,r[2]=f*y+p*b+m*R,r[5]=f*g+p*E+m*S,r[8]=f*x+p*T+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],c=t[5],a=t[6],l=t[7],h=t[8];return e*o*h-e*c*l-i*r*h+i*c*a+s*r*l-s*o*a}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],c=t[5],a=t[6],l=t[7],h=t[8],d=h*o-c*l,f=c*a-h*r,p=l*r-o*a,m=e*d+i*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=d*y,t[1]=(s*l-h*i)*y,t[2]=(c*i-s*o)*y,t[3]=f*y,t[4]=(h*e-s*a)*y,t[5]=(s*r-c*e)*y,t[6]=p*y,t[7]=(i*a-l*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,c){let a=Math.cos(r),l=Math.sin(r);return this.set(i*a,i*l,-i*(a*o+l*c)+o+t,-s*l,s*a,-s*(-l*o+a*c)+c+e,0,0,1),this}scale(t,e){return Ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(iu.makeScale(t,e)),this}rotate(t){return Ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(iu.makeRotation(-t)),this}translate(t,e){return Ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(iu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},iu=new we,Of=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zf=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vg(){let n={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===$e&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===$e&&(s.r=lo(s.r),s.g=lo(s.g),s.b=lo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?_a:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wr]:{primaries:t,whitePoint:i,transfer:_a,toXYZ:Of,fromXYZ:zf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pi},outputColorSpaceConfig:{drawingBufferColorSpace:pi}},[pi]:{primaries:t,whitePoint:i,transfer:$e,toXYZ:Of,fromXYZ:zf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pi}}}),n}var Oe=Vg();function vs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function lo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Zr,gl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Zr===void 0&&(Zr=ya("canvas")),Zr.width=t.width,Zr.height=t.height;let s=Zr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Zr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ya("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vs(e[i]/255)*255):e[i]=vs(e[i]);return{data:e,width:t.width,height:t.height}}else return _e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gg=0,fo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Wa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?r.push(su(s[o].image)):r.push(su(s[o]))}else r=su(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function su(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(_e("Texture: Unable to serialize Texture."),{})}var Hg=0,ru=new et,Wn=class n extends Ki{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Yi,s=Yi,r=Bn,o=ws,c=ri,a=qn,l=n.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Wa(),this.name="",this.source=new fo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=a,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ru).x}get height(){return this.source.getSize(ru).y}get depth(){return this.source.getSize(ru).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){_e(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case br:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case br:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Wu;Wn.DEFAULT_ANISOTROPY=1;var Ke=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Fe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,a=t.elements,l=a[0],h=a[4],d=a[8],f=a[1],p=a[5],m=a[9],y=a[2],g=a[6],x=a[10];if(Math.abs(h-f)<.01&&Math.abs(d-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+y)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,T=(p+1)/2,R=(x+1)/2,S=(h+f)/4,_=(d+y)/4,w=(m+g)/4;return E>T&&E>R?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=S/i,r=_/i):T>R?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=S/s,r=w/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=_/r,s=w/r),this.set(i,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(d-y)*(d-y)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(d-y)/b,this.z=(f-h)/b,this.w=Math.acos((l+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this.z=Fe(this.z,t.z,e.z),this.w=Fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this.z=Fe(this.z,t,e),this.w=Fe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xl=class extends Ki{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Wn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let c=this.textures[r],a=c.images?c.images[0]:c.image;a.width=t,a.height=e,a.depth=i,c.isData3DTexture!==!0&&(c.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new fo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends xl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ma=class extends Wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _l=class extends Wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var en=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,c,a,l,h,d,f,p,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,c,a,l,h,d,f,p,m,y,g)}set(t,e,i,s,r,o,c,a,l,h,d,f,p,m,y,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=c,x[13]=a,x[2]=l,x[6]=h,x[10]=d,x[14]=f,x[3]=p,x[7]=m,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Kr.setFromMatrixColumn(t,0).length(),r=1/Kr.setFromMatrixColumn(t,1).length(),o=1/Kr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),c=Math.sin(i),a=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*d,m=c*h,y=c*d;e[0]=a*h,e[4]=-a*d,e[8]=l,e[1]=p+m*l,e[5]=f-y*l,e[9]=-c*a,e[2]=y-f*l,e[6]=m+p*l,e[10]=o*a}else if(t.order==="YXZ"){let f=a*h,p=a*d,m=l*h,y=l*d;e[0]=f+y*c,e[4]=m*c-p,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-c,e[2]=p*c-m,e[6]=y+f*c,e[10]=o*a}else if(t.order==="ZXY"){let f=a*h,p=a*d,m=l*h,y=l*d;e[0]=f-y*c,e[4]=-o*d,e[8]=m+p*c,e[1]=p+m*c,e[5]=o*h,e[9]=y-f*c,e[2]=-o*l,e[6]=c,e[10]=o*a}else if(t.order==="ZYX"){let f=o*h,p=o*d,m=c*h,y=c*d;e[0]=a*h,e[4]=m*l-p,e[8]=f*l+y,e[1]=a*d,e[5]=y*l+f,e[9]=p*l-m,e[2]=-l,e[6]=c*a,e[10]=o*a}else if(t.order==="YZX"){let f=o*a,p=o*l,m=c*a,y=c*l;e[0]=a*h,e[4]=y-f*d,e[8]=m*d+p,e[1]=d,e[5]=o*h,e[9]=-c*h,e[2]=-l*h,e[6]=p*d+m,e[10]=f-y*d}else if(t.order==="XZY"){let f=o*a,p=o*l,m=c*a,y=c*l;e[0]=a*h,e[4]=-d,e[8]=l*h,e[1]=f*d+y,e[5]=o*h,e[9]=p*d-m,e[2]=m*d-p,e[6]=c*h,e[10]=y*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wg,t,qg)}lookAt(t,e,i){let s=this.elements;return di.subVectors(t,e),di.lengthSq()===0&&(di.z=1),di.normalize(),Bs.crossVectors(i,di),Bs.lengthSq()===0&&(Math.abs(i.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Bs.crossVectors(i,di)),Bs.normalize(),Cc.crossVectors(di,Bs),s[0]=Bs.x,s[4]=Cc.x,s[8]=di.x,s[1]=Bs.y,s[5]=Cc.y,s[9]=di.y,s[2]=Bs.z,s[6]=Cc.z,s[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],c=i[4],a=i[8],l=i[12],h=i[1],d=i[5],f=i[9],p=i[13],m=i[2],y=i[6],g=i[10],x=i[14],b=i[3],E=i[7],T=i[11],R=i[15],S=s[0],_=s[4],w=s[8],D=s[12],P=s[1],F=s[5],k=s[9],O=s[13],q=s[2],K=s[6],$=s[10],X=s[14],st=s[3],V=s[7],Q=s[11],At=s[15];return r[0]=o*S+c*P+a*q+l*st,r[4]=o*_+c*F+a*K+l*V,r[8]=o*w+c*k+a*$+l*Q,r[12]=o*D+c*O+a*X+l*At,r[1]=h*S+d*P+f*q+p*st,r[5]=h*_+d*F+f*K+p*V,r[9]=h*w+d*k+f*$+p*Q,r[13]=h*D+d*O+f*X+p*At,r[2]=m*S+y*P+g*q+x*st,r[6]=m*_+y*F+g*K+x*V,r[10]=m*w+y*k+g*$+x*Q,r[14]=m*D+y*O+g*X+x*At,r[3]=b*S+E*P+T*q+R*st,r[7]=b*_+E*F+T*K+R*V,r[11]=b*w+E*k+T*$+R*Q,r[15]=b*D+E*O+T*X+R*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],c=t[5],a=t[9],l=t[13],h=t[2],d=t[6],f=t[10],p=t[14],m=t[3],y=t[7],g=t[11],x=t[15],b=a*p-l*f,E=c*p-l*d,T=c*f-a*d,R=o*p-l*h,S=o*f-a*h,_=o*d-c*h;return e*(y*b-g*E+x*T)-i*(m*b-g*R+x*S)+s*(m*E-y*R+x*_)-r*(m*T-y*S+g*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],c=t[9],a=t[2],l=t[6],h=t[10];return e*(o*h-c*l)-i*(r*h-c*a)+s*(r*l-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],c=t[5],a=t[6],l=t[7],h=t[8],d=t[9],f=t[10],p=t[11],m=t[12],y=t[13],g=t[14],x=t[15],b=e*c-i*o,E=e*a-s*o,T=e*l-r*o,R=i*a-s*c,S=i*l-r*c,_=s*l-r*a,w=h*y-d*m,D=h*g-f*m,P=h*x-p*m,F=d*g-f*y,k=d*x-p*y,O=f*x-p*g,q=b*O-E*k+T*F+R*P-S*D+_*w;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/q;return t[0]=(c*O-a*k+l*F)*K,t[1]=(s*k-i*O-r*F)*K,t[2]=(y*_-g*S+x*R)*K,t[3]=(f*S-d*_-p*R)*K,t[4]=(a*P-o*O-l*D)*K,t[5]=(e*O-s*P+r*D)*K,t[6]=(g*T-m*_-x*E)*K,t[7]=(h*_-f*T+p*E)*K,t[8]=(o*k-c*P+l*w)*K,t[9]=(i*P-e*k-r*w)*K,t[10]=(m*S-y*T+x*b)*K,t[11]=(d*T-h*S-p*b)*K,t[12]=(c*D-o*F-a*w)*K,t[13]=(e*F-i*D+s*w)*K,t[14]=(y*E-m*R-g*b)*K,t[15]=(h*R-d*E+f*b)*K,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,c=t.y,a=t.z,l=r*o,h=r*c;return this.set(l*o+i,l*c-s*a,l*a+s*c,0,l*c+s*a,h*c+i,h*a-s*o,0,l*a-s*c,h*a+s*o,r*a*a+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,c=e._z,a=e._w,l=r+r,h=o+o,d=c+c,f=r*l,p=r*h,m=r*d,y=o*h,g=o*d,x=c*d,b=a*l,E=a*h,T=a*d,R=i.x,S=i.y,_=i.z;return s[0]=(1-(y+x))*R,s[1]=(p+T)*R,s[2]=(m-E)*R,s[3]=0,s[4]=(p-T)*S,s[5]=(1-(f+x))*S,s[6]=(g+b)*S,s[7]=0,s[8]=(m+E)*_,s[9]=(g-b)*_,s[10]=(1-(f+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Kr.set(s[0],s[1],s[2]).length(),c=Kr.set(s[4],s[5],s[6]).length(),a=Kr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Di.copy(this);let l=1/o,h=1/c,d=1/a;return Di.elements[0]*=l,Di.elements[1]*=l,Di.elements[2]*=l,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=d,Di.elements[9]*=d,Di.elements[10]*=d,e.setFromRotationMatrix(Di),i.x=o,i.y=c,i.z=a,this}makePerspective(t,e,i,s,r,o,c=Si,a=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s),m,y;if(a)m=r/(o-r),y=o*r/(o-r);else if(c===Si)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(c===va)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,c=Si,a=!1){let l=this.elements,h=2/(e-t),d=2/(i-s),f=-(e+t)/(e-t),p=-(i+s)/(i-s),m,y;if(a)m=1/(o-r),y=o/(o-r);else if(c===Si)m=-2/(o-r),y=-(o+r)/(o-r);else if(c===va)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Kr=new et,Di=new en,Wg=new et(0,0,0),qg=new et(1,1,1),Bs=new et,Cc=new et,di=new et,Bf=new en,kf=new Qi,Hs=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],c=s[8],a=s[1],l=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,p),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(c,p));break;case"XZY":this._z=Math.asin(-Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:_e("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Bf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kf.setFromEuler(this),this.setFromQuaternion(kf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hs.DEFAULT_ORDER="XYZ";var Sa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xg=0,Vf=new et,Qr=new Qi,fs=new en,Pc=new et,da=new et,$g=new et,Yg=new Qi,Gf=new et(1,0,0),Hf=new et(0,1,0),Wf=new et(0,0,1),qf={type:"added"},Jg={type:"removed"},jr={type:"childadded",child:null},ou={type:"childremoved",child:null},au=!0,cu=!0,bi=class n extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=Wa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new et,e=new Hs,i=new Qi,s=new et(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new en},normalMatrix:{value:new we}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=au,this.matrixWorldAutoUpdate=cu,this.matrixWorldNeedsUpdate=!1,this.layers=new Sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qr.setFromAxisAngle(t,e),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(t,e){return Qr.setFromAxisAngle(t,e),this.quaternion.premultiply(Qr),this}rotateX(t){return this.rotateOnAxis(Gf,t)}rotateY(t){return this.rotateOnAxis(Hf,t)}rotateZ(t){return this.rotateOnAxis(Wf,t)}translateOnAxis(t,e){return Vf.copy(t).applyQuaternion(this.quaternion),this.position.add(Vf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gf,t)}translateY(t){return this.translateOnAxis(Hf,t)}translateZ(t){return this.translateOnAxis(Wf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Pc.copy(t):Pc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(da,Pc,this.up):fs.lookAt(Pc,da,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),Qr.setFromRotationMatrix(fs),this.quaternion.premultiply(Qr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(be("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qf),jr.child=t,this.dispatchEvent(jr),jr.child=null):be("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jg),ou.child=t,this.dispatchEvent(ou),ou.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fs.multiply(t.parent.matrixWorld)),t.applyMatrix4(fs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qf),jr.child=t,this.dispatchEvent(jr),jr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,t,$g),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,Yg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,c=r.length;o<c;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let l=0,h=a.length;l<h;l++){let d=a[l];r(t.shapes,d)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,l=this.material.length;a<l;a++)c.push(r(t.materials,this.material[a]));s.material=c}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];s.animations.push(r(t.animations,a))}}if(e){let c=o(t.geometries),a=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),p=o(t.animations),m=o(t.nodes);c.length>0&&(i.geometries=c),a.length>0&&(i.materials=a),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(c){let a=[];for(let l in c){let h=c[l];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ji('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),au}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ji('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),au=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ji('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ji('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cu=t}};bi.DEFAULT_UP=new et(0,1,0);var Sr=class extends bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zg={type:"move"},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new et,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new et),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new et,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new et,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,c=this._targetRay,a=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),x=this._getHandJoint(l,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,m=.005;l.inputState.pinching&&f>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));c!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Zg)))}return c!==null&&(c.visible=s!==null),a!==null&&(a.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Sr;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},xr={h:0,s:0,l:0};function lu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Be=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Oe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Oe.workingColorSpace){if(t=zg(t,1),e=Fe(e,0,1),i=Fe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=lu(o,r,t+1/3),this.g=lu(o,r,t),this.b=lu(o,r,t-1/3)}return Oe.colorSpaceToWorking(this,s),this}setStyle(t,e=pi){function i(r){r!==void 0&&parseFloat(r)<1&&_e("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:_e("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);_e("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pi){let i=Xp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):_e("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}copyLinearToSRGB(t){return this.r=lo(t.r),this.g=lo(t.g),this.b=lo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pi){return Oe.workingToColorSpace(Gn.copy(this),t),Math.round(Fe(Gn.r*255,0,255))*65536+Math.round(Fe(Gn.g*255,0,255))*256+Math.round(Fe(Gn.b*255,0,255))}getHexString(t=pi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.workingToColorSpace(Gn.copy(this),e);let i=Gn.r,s=Gn.g,r=Gn.b,o=Math.max(i,s,r),c=Math.min(i,s,r),a,l,h=(c+o)/2;if(c===o)a=0,l=0;else{let d=o-c;switch(l=h<=.5?d/(o+c):d/(2-o-c),o){case i:a=(s-r)/d+(s<r?6:0);break;case s:a=(r-i)/d+2;break;case r:a=(i-s)/d+4;break}a/=6}return t.h=a,t.s=l,t.l=h,t}getRGB(t,e=Oe.workingColorSpace){return Oe.workingToColorSpace(Gn.copy(this),e),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=pi){Oe.workingToColorSpace(Gn.copy(this),t);let e=Gn.r,i=Gn.g,s=Gn.b;return t!==pi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(xr),Ni.s===0&&(Ni.h=xr.h),xr.s===0&&(xr.h=Ni.h);let i=eu(Ni.h,xr.h,e),s=eu(Ni.s,xr.s,e),r=eu(Ni.l,xr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new Be;Be.NAMES=Xp;var mo=class extends bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hs,this.environmentIntensity=1,this.environmentRotation=new Hs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ui=new et,ps=new et,hu=new et,ms=new et,to=new et,eo=new et,Xf=new et,uu=new et,du=new et,fu=new et,pu=new Ke,mu=new Ke,gu=new Ke,ba=class n{constructor(t=new et,e=new et,i=new et){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ui.subVectors(t,e),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ui.subVectors(s,e),ps.subVectors(i,e),hu.subVectors(t,e);let o=Ui.dot(Ui),c=Ui.dot(ps),a=Ui.dot(hu),l=ps.dot(ps),h=ps.dot(hu),d=o*l-c*c;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*a-c*h)*f,m=(o*h-c*a)*f;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(t,e,i,s,r,o,c,a){return this.getBarycoord(t,e,i,s,ms)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,ms.x),a.addScaledVector(o,ms.y),a.addScaledVector(c,ms.z),a)}static getInterpolatedAttribute(t,e,i,s,r,o){return pu.setScalar(0),mu.setScalar(0),gu.setScalar(0),pu.fromBufferAttribute(t,e),mu.fromBufferAttribute(t,i),gu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(pu,r.x),o.addScaledVector(mu,r.y),o.addScaledVector(gu,r.z),o}static isFrontFacing(t,e,i,s){return Ui.subVectors(i,e),ps.subVectors(t,e),Ui.cross(ps).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Ui.cross(ps).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,c;to.subVectors(s,i),eo.subVectors(r,i),uu.subVectors(t,i);let a=to.dot(uu),l=eo.dot(uu);if(a<=0&&l<=0)return e.copy(i);du.subVectors(t,s);let h=to.dot(du),d=eo.dot(du);if(h>=0&&d<=h)return e.copy(s);let f=a*d-h*l;if(f<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),e.copy(i).addScaledVector(to,o);fu.subVectors(t,r);let p=to.dot(fu),m=eo.dot(fu);if(m>=0&&p<=m)return e.copy(r);let y=p*l-a*m;if(y<=0&&l>=0&&m<=0)return c=l/(l-m),e.copy(i).addScaledVector(eo,c);let g=h*m-p*d;if(g<=0&&d-h>=0&&p-m>=0)return Xf.subVectors(r,s),c=(d-h)/(d-h+(p-m)),e.copy(s).addScaledVector(Xf,c);let x=1/(g+y+f);return o=y*x,c=f*x,e.copy(i).addScaledVector(to,o).addScaledVector(eo,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ws=class{constructor(t=new et(1/0,1/0,1/0),e=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,c=r.count;o<c;o++)t.isMesh===!0?t.getVertexPosition(o,Fi):Fi.fromBufferAttribute(r,o),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ic.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ic.copy(i.boundingBox)),Ic.applyMatrix4(t.matrixWorld),this.union(Ic)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(fa),Lc.subVectors(this.max,fa),no.subVectors(t.a,fa),io.subVectors(t.b,fa),so.subVectors(t.c,fa),!xu(Kg,no,io,so,Lc)))return!1;ks.subVectors(io,no),Vs.subVectors(so,io),_r.subVectors(no,so);let e=[0,-ks.z,ks.y,0,-Vs.z,Vs.y,0,-_r.z,_r.y,ks.z,0,-ks.x,Vs.z,0,-Vs.x,_r.z,0,-_r.x,-ks.y,ks.x,0,-Vs.y,Vs.x,0,-_r.y,_r.x,0];return xu(e,no,io,so,Lc)?(Dc.crossVectors(ks,Vs),e=[Dc.x,Dc.y,Dc.z],xu(e,no,io,so,Lc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gs=[new et,new et,new et,new et,new et,new et,new et,new et],Fi=new et,Ic=new Ws,no=new et,io=new et,so=new et,ks=new et,Vs=new et,_r=new et,fa=new et,Lc=new et,Dc=new et,vr=new et,Kg=[1,0,0,0,1,0,0,0,1];function xu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){vr.fromArray(n,r);let c=s.x*Math.abs(vr.x)+s.y*Math.abs(vr.y)+s.z*Math.abs(vr.z),a=t.dot(vr),l=e.dot(vr),h=i.dot(vr);if(Math.max(-Math.max(a,l,h),Math.min(a,l,h))>c)return!1}return!0}var Rn=new et,Nc=new Ue,Qg=0,mn=class extends Ki{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Vp,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=t!==void 0?id(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Nc.fromBufferAttribute(this,e),Nc.applyMatrix3(t),this.setXY(e,Nc.x,Nc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix3(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):kg(t,this.array)}};var wa=class extends mn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Aa=class extends mn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Tn=class extends mn{constructor(t,e,i){super(new Float32Array(t),e,i)}},jg=new Ws,pa=new et,_u=new et,qs=class{constructor(t=new et,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):jg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pa.subVectors(t,this.center);let e=pa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(pa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_u.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pa.copy(t.center).add(_u)),this.expandByPoint(pa.copy(t.center).sub(_u))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},t2=0,Mi=new en,vu=new bi,ro=new et,fi=new Ws,ma=new Ws,Xi=new et,Uc=new et,Fc=new et,Cn=class n extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t2++}),this.uuid=Wa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ug(t)?Aa:wa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new we().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,i){return Mi.makeTranslation(t,e,i),this.applyMatrix4(Mi),this}scale(t,e,i){return Mi.makeScale(t,e,i),this.applyMatrix4(Mi),this}lookAt(t){return vu.lookAt(t),vu.updateMatrix(),this.applyMatrix4(vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Tn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&_e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Uc.addVectors(this.boundingBox.min,fi.min),Fc.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Uc),this.boundingBox.expandByPoint(Fc)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(t){let i=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let c=e[r];ma.setFromBufferAttribute(c),this.morphTargetsRelative?(Uc.addVectors(fi.min,ma.min),Fc.addVectors(fi.max,ma.max),fi.expandByPoint(Uc),fi.expandByPoint(Fc)):(fi.expandByPoint(ma.min),fi.expandByPoint(ma.max))}fi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Xi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Xi));if(e)for(let r=0,o=e.length;r<o;r++){let c=e[r],a=this.morphTargetsRelative;for(let l=0,h=c.count;l<h;l++)Xi.fromBufferAttribute(c,l),a&&(ro.fromBufferAttribute(t,l),Xi.add(ro)),s=Math.max(s,i.distanceToSquared(Xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let c=[],a=[],l=new Uint8Array(i.count);for(let D=0;D<i.count;D++)c[D]=new et,a[D]=new et;let h=new et,d=new et,f=new et,p=new Ue,m=new Ue,y=new Ue,g=new et,x=new et;function b(D,P,F){l[D]=l[P]=l[F]=1,h.fromBufferAttribute(i,D),d.fromBufferAttribute(i,P),f.fromBufferAttribute(i,F),p.fromBufferAttribute(r,D),m.fromBufferAttribute(r,P),y.fromBufferAttribute(r,F),d.sub(h),f.sub(h),m.sub(p),y.sub(p);let k=1/(m.x*y.y-y.x*m.y);isFinite(k)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(k),x.copy(f).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar(k),c[D].add(g),c[P].add(g),c[F].add(g),a[D].add(x),a[P].add(x),a[F].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,P=E.length;D<P;++D){let F=E[D],k=F.start,O=F.count;for(let q=k,K=Math.min(t.count,k+O);q<K;q+=3)b(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let T=new et,R=new et,S=new et,_=new et;function w(D){S.fromBufferAttribute(s,D),_.copy(S);let P=c[D];T.copy(P),T.sub(S.multiplyScalar(S.dot(P))).normalize(),T.lengthSq()===0&&(Math.abs(_.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(_,T).normalize()),R.crossVectors(_,P);let k=R.dot(a[D])<0?-1:1;o.setXYZW(D,T.x,T.y,T.z,k)}for(let D=0,P=i.count;D<P;++D)l[D]&&w(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new mn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new et,r=new et,o=new et,c=new et,a=new et,l=new et,h=new et,d=new et;if(t)for(let f=0,p=t.count;f<p;f+=3){let m=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),c.fromBufferAttribute(i,m),a.fromBufferAttribute(i,y),l.fromBufferAttribute(i,g),c.add(h),a.add(h),l.add(h),i.setXYZ(m,c.x,c.y,c.z),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xi.fromBufferAttribute(t,e),Xi.normalize(),t.setXYZ(e,Xi.x,Xi.y,Xi.z)}toNonIndexed(){function t(c,a){let l=c.array,h=c.itemSize,d=c.normalized,f=new l.constructor(a.length*h),p=0,m=0;for(let y=0,g=a.length;y<g;y++){c.isInterleavedBufferAttribute?p=a[y]*c.data.stride+c.offset:p=a[y]*h;for(let x=0;x<h;x++)f[m++]=l[p++]}return new mn(f,h,d)}if(this.index===null)return _e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let c in s){let a=s[c],l=t(a,i);e.setAttribute(c,l)}let r=this.morphAttributes;for(let c in r){let a=[],l=r[c];for(let h=0,d=l.length;h<d;h++){let f=l[h],p=t(f,i);a.push(p)}e.morphAttributes[c]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,a=o.length;c<a;c++){let l=o[c];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(t[l]=a[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let a in i){let l=i[a];t.data.attributes[a]=l.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],h=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];h.push(p.toJSON(t.data))}h.length>0&&(s[a]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yu=new et,e2=new et,n2=new we,Oi=class{constructor(t=new et(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=yu.subVectors(i,e).cross(e2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(yu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||n2.getNormalMatrix(t),s=this.coplanarPoint(yu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},i2=0,ys=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i2++}),this.uuid=Wa(),this.name="",this.type="Material",this.blending=bo,this.side=Zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uu,this.blendDst=Na,this.blendEquation=Er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rl,this.stencilZFail=rl,this.stencilZPass=rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){_e(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let c in r){let a=r[c];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Oi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ue().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xs=new et,Mu=new et,Oc=new et,zc=new et,go=class{constructor(t=new et,e=new et(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xs.copy(this.origin).addScaledVector(this.direction,e),xs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Mu.copy(t).add(e).multiplyScalar(.5),Oc.copy(e).sub(t).normalize(),zc.copy(this.origin).sub(Mu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Oc),c=zc.dot(this.direction),a=-zc.dot(Oc),l=zc.lengthSq(),h=Math.abs(1-o*o),d,f,p,m;if(h>0)if(d=o*a-c,f=o*c-a,m=r*h,d>=0)if(f>=-m)if(f<=m){let y=1/h;d*=y,f*=y,p=d*(d+o*f+2*c)+f*(o*d+f+2*a)+l}else f=r,d=Math.max(0,-(o*f+c)),p=-d*d+f*(f+2*a)+l;else f=-r,d=Math.max(0,-(o*f+c)),p=-d*d+f*(f+2*a)+l;else f<=-m?(d=Math.max(0,-(-o*r+c)),f=d>0?-r:Math.min(Math.max(-r,-a),r),p=-d*d+f*(f+2*a)+l):f<=m?(d=0,f=Math.min(Math.max(-r,-a),r),p=f*(f+2*a)+l):(d=Math.max(0,-(o*r+c)),f=d>0?r:Math.min(Math.max(-r,-a),r),p=-d*d+f*(f+2*a)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+c)),p=-d*d+f*(f+2*a)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Mu).addScaledVector(Oc,f),p}intersectSphere(t,e){if(t.radius<0)return null;xs.subVectors(t.center,this.origin);let i=xs.dot(this.direction),s=xs.dot(xs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),c=i-o,a=i+o;return a<0?null:c<0?this.at(a,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,c,a,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(c=(t.min.z-f.z)*d,a=(t.max.z-f.z)*d):(c=(t.max.z-f.z)*d,a=(t.min.z-f.z)*d),i>a||c>s)||((c>i||i!==i)&&(i=c),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,xs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,c=this.direction,a=c.x,l=c.y,h=c.z,d=t.x-o.x,f=t.y-o.y,p=t.z-o.z,m=e.x-o.x,y=e.y-o.y,g=e.z-o.z,x=i.x-o.x,b=i.y-o.y,E=i.z-o.z,T=Math.abs(a),R=Math.abs(l),S=Math.abs(h),_,w,D,P,F,k,O,q,K,$,X,st;if(T>=R&&T>=S?(D=a,k=d,K=m,st=x,a>=0?(_=l,w=h,P=f,F=p,O=y,q=g,$=b,X=E):(_=h,w=l,P=p,F=f,O=g,q=y,$=E,X=b)):R>=S?(D=l,k=f,K=y,st=b,l>=0?(_=h,w=a,P=p,F=d,O=g,q=m,$=E,X=x):(_=a,w=h,P=d,F=p,O=m,q=g,$=x,X=E)):(D=h,k=p,K=g,st=E,h>=0?(_=a,w=l,P=d,F=f,O=m,q=y,$=x,X=b):(_=l,w=a,P=f,F=d,O=y,q=m,$=b,X=x)),D===0)return null;let V=_/D,Q=w/D,At=1/D,wt=P-V*k,Jt=F-Q*k,nt=O-V*K,L=q-Q*K,ht=$-V*st,yt=X-Q*st,gt=ht*L-yt*nt,H=wt*yt-Jt*ht,Gt=nt*Jt-L*wt;if(s){if(gt<0||H<0||Gt<0)return null}else if((gt<0||H<0||Gt<0)&&(gt>0||H>0||Gt>0))return null;let Yt=gt+H+Gt;if(Yt===0)return null;let Mt=At*(gt*k+H*K+Gt*st);return(Yt>0?Mt<0:Mt>0)?null:this.at(Mt/Yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vl=class extends ys{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hs,this.combine=Fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$f=new en,yr=new go,Bc=new qs,Yf=new et,kc=new et,Vc=new et,Gc=new et,Jf=new et,Zf=new et,Kf=new et,Hc=new Ue,Wc=new Ue,qc=new Ue,Su=new Ke,Xc=new Ke,Qf=new et,$c=new et,Ln=class extends bi{constructor(t=new Cn,e=new vl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],c=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){Xc.setScalar(0);for(let l=0,h=o.length;l<h;l++){let d=a[l];d!==0&&(Su.fromBufferAttribute(o[l],e),c?Xc.addScaledVector(Su,d):Xc.addScaledVector(Su.sub(i),d))}i.add(Xc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bc.copy(i.boundingSphere),Bc.applyMatrix4(r),yr.copy(t.ray).recast(t.near),!(Bc.containsPoint(yr.origin)===!1&&(yr.intersectSphere(Bc,Yf)===null||yr.origin.distanceToSquared(Yf)>(t.far-t.near)**2))&&($f.copy(r).invert(),yr.copy(t.ray).applyMatrix4($f),!(i.boundingBox!==null&&yr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,yr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,c=r.index,a=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(c!==null)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],x=o[g.materialIndex],b=Math.max(g.start,p.start),E=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let T=b,R=E;T<R;T+=3){let S=c.getX(T),_=c.getX(T+1),w=c.getX(T+2);s=Yc(this,x,t,i,l,h,d,S,_,w),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let g=m,x=y;g<x;g+=3){let b=c.getX(g),E=c.getX(g+1),T=c.getX(g+2);s=Yc(this,o,t,i,l,h,d,b,E,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],x=o[g.materialIndex],b=Math.max(g.start,p.start),E=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let T=b,R=E;T<R;T+=3){let S=T,_=T+1,w=T+2;s=Yc(this,x,t,i,l,h,d,S,_,w),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=m,x=y;g<x;g+=3){let b=g,E=g+1,T=g+2;s=Yc(this,o,t,i,l,h,d,b,E,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function s2(n,t,e,i,s,r,o,c){let a;if(t.side===Kn?a=i.intersectTriangle(o,r,s,!0,c):a=i.intersectTriangle(s,r,o,t.side===Zs,c),a===null)return null;$c.copy(c),$c.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo($c);return l<e.near||l>e.far?null:{distance:l,point:$c.clone(),object:n}}function Yc(n,t,e,i,s,r,o,c,a,l){n.getVertexAttribute("position",c,kc),n.getVertexAttribute("position",a,Vc),n.getVertexAttribute("position",l,Gc);let h=s2(n,t,e,i,kc,Vc,Gc,Qf);if(h){let d=new et;ba.getBarycoord(Qf,kc,Vc,Gc,d),s&&(n.getVertexAttribute("uv",c,Hc),n.getVertexAttribute("uv",a,Wc),n.getVertexAttribute("uv",l,qc),h.uv=new Ue().addScaledVector(Hc,d.x).addScaledVector(Wc,d.y).addScaledVector(qc,d.z)),r&&(n.getVertexAttribute("uv1",c,Hc),n.getVertexAttribute("uv1",a,Wc),n.getVertexAttribute("uv1",l,qc),h.uv1=new Ue().addScaledVector(Hc,d.x).addScaledVector(Wc,d.y).addScaledVector(qc,d.z)),o&&(n.getVertexAttribute("normal",c,Jf),n.getVertexAttribute("normal",a,Zf),n.getVertexAttribute("normal",l,Kf),h.normal=new et().addScaledVector(Jf,d.x).addScaledVector(Zf,d.y).addScaledVector(Kf,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:c,b:a,c:l,normal:new et,materialIndex:0};ba.getNormal(kc,Vc,Gc,f.normal),h.face=f,h.barycoord=d}return h}var xo=class extends Wn{constructor(t=null,e=1,i=1,s,r,o,c,a,l=gn,h=gn,d,f){super(null,o,c,a,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mr=new qs,r2=new Ue(.5,.5),Jc=new et,Ar=class{constructor(t=new Oi,e=new Oi,i=new Oi,s=new Oi,r=new Oi,o=new Oi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(i),c[3].copy(s),c[4].copy(r),c[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Si,i=!1){let s=this.planes,r=t.elements,o=r[0],c=r[1],a=r[2],l=r[3],h=r[4],d=r[5],f=r[6],p=r[7],m=r[8],y=r[9],g=r[10],x=r[11],b=r[12],E=r[13],T=r[14],R=r[15];if(s[0].setComponents(l-o,p-h,x-m,R-b).normalize(),s[1].setComponents(l+o,p+h,x+m,R+b).normalize(),s[2].setComponents(l+c,p+d,x+y,R+E).normalize(),s[3].setComponents(l-c,p-d,x-y,R-E).normalize(),i)s[4].setComponents(a,f,g,T).normalize(),s[5].setComponents(l-a,p-f,x-g,R-T).normalize();else if(s[4].setComponents(l-a,p-f,x-g,R-T).normalize(),e===Si)s[5].setComponents(l+a,p+f,x+g,R+T).normalize();else if(e===va)s[5].setComponents(a,f,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(t){Mr.center.set(0,0,0);let e=r2.distanceTo(t.center);return Mr.radius=.7071067811865476+e,Mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Jc.x=s.normal.x>0?t.max.x:t.min.x,Jc.y=s.normal.y>0?t.max.y:t.min.y,Jc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jf=new en,yl=class n{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];jf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ar),i[s].setFromProjectionMatrix(jf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ar),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ml=class extends ys{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Sl=new et,bl=new et,tp=new en,ga=new go,Zc=new qs,bu=new et,ep=new et,_o=class extends bi{constructor(t=new Cn,e=new Ml){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Sl.fromBufferAttribute(e,s-1),bl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Sl.distanceTo(bl);t.setAttribute("lineDistance",new Tn(i,1))}else _e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zc.copy(i.boundingSphere),Zc.applyMatrix4(s),Zc.radius+=r,t.ray.intersectsSphere(Zc)===!1)return;tp.copy(s).invert(),ga.copy(t.ray).applyMatrix4(tp);let c=r/s.getMaxScaleOnAxis(),a=c*c,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let y=p,g=m-1;y<g;y+=l){let x=h.getX(y),b=h.getX(y+1),E=Kc(this,t,ga,a,x,b,y);E&&e.push(E)}if(this.isLineLoop){let y=h.getX(m-1),g=h.getX(p),x=Kc(this,t,ga,a,y,g,m-1);x&&e.push(x)}}else{let p=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let y=p,g=m-1;y<g;y+=l){let x=Kc(this,t,ga,a,y,y+1,y);x&&e.push(x)}if(this.isLineLoop){let y=Kc(this,t,ga,a,m-1,p,m-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Kc(n,t,e,i,s,r,o){let c=n.geometry.attributes.position;if(Sl.fromBufferAttribute(c,s),bl.fromBufferAttribute(c,r),e.distanceSqToSegment(Sl,bl,bu,ep)>i)return;bu.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(bu);if(!(l<t.near||l>t.far))return{distance:l,point:ep.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var np=new et,ip=new et,vo=class extends _o{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)np.fromBufferAttribute(e,s),ip.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+np.distanceTo(ip);t.setAttribute("lineDistance",new Tn(i,1))}else _e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var wl=class extends ys{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sp=new en,Ru=new go,Qc=new qs,jc=new et,Xs=class extends bi{constructor(t=new Cn,e=new wl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qc.copy(i.boundingSphere),Qc.applyMatrix4(s),Qc.radius+=r,t.ray.intersectsSphere(Qc)===!1)return;sp.copy(s).invert(),Ru.copy(t.ray).applyMatrix4(sp);let c=r/s.getMaxScaleOnAxis(),a=c*c,l=i.index,d=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let m=f,y=p;m<y;m++){let g=l.getX(m);jc.fromBufferAttribute(d,g),rp(jc,g,a,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let m=f,y=p;m<y;m++)jc.fromBufferAttribute(d,m),rp(jc,m,a,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function rp(n,t,e,i,s,r,o){let c=Ru.distanceSqToPoint(n);if(c<e){let a=new et;Ru.closestPointToPoint(n,a),a.applyMatrix4(i);let l=s.ray.origin.distanceTo(a);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(c),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ta=class extends Wn{constructor(t=[],e=bs,i,s,r,o,c,a,l,h){super(t,e,i,s,r,o,c,a,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Ms=class extends Wn{constructor(t,e,i=zi,s,r,o,c=gn,a=gn,l,h=Zi,d=1){if(h!==Zi&&h!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,c,a,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ea=class extends Ms{constructor(t,e=zi,i=bs,s,r,o=gn,c=gn,a,l=Zi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,c,a,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ra=class extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},yo=class n extends Cn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let c=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],l=[],h=[],d=[],f=0,p=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(a),this.setAttribute("position",new Tn(l,3)),this.setAttribute("normal",new Tn(h,3)),this.setAttribute("uv",new Tn(d,2));function m(y,g,x,b,E,T,R,S,_,w,D){let P=T/_,F=R/w,k=T/2,O=R/2,q=S/2,K=_+1,$=w+1,X=0,st=0,V=new et;for(let Q=0;Q<$;Q++){let At=Q*F-O;for(let wt=0;wt<K;wt++){let Jt=wt*P-k;V[y]=Jt*b,V[g]=At*E,V[x]=q,l.push(V.x,V.y,V.z),V[y]=0,V[g]=0,V[x]=S>0?1:-1,h.push(V.x,V.y,V.z),d.push(wt/_),d.push(1-Q/w),X+=1}}for(let Q=0;Q<w;Q++)for(let At=0;At<_;At++){let wt=f+At+K*Q,Jt=f+At+K*(Q+1),nt=f+(At+1)+K*(Q+1),L=f+(At+1)+K*Q;a.push(wt,Jt,L),a.push(Jt,nt,L),st+=6}c.addGroup(p,st,D),p+=st,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Tr=class n extends Cn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,c=Math.floor(i),a=Math.floor(s),l=c+1,h=a+1,d=t/c,f=e/a,p=[],m=[],y=[],g=[];for(let x=0;x<h;x++){let b=x*f-o;for(let E=0;E<l;E++){let T=E*d-r;m.push(T,-b,0),y.push(0,0,1),g.push(E/c),g.push(1-x/a)}}for(let x=0;x<a;x++)for(let b=0;b<c;b++){let E=b+l*x,T=b+l*(x+1),R=b+1+l*(x+1),S=b+1+l*x;p.push(E,T,S),p.push(T,R,S)}this.setIndex(p),this.setAttribute("position",new Tn(m,3)),this.setAttribute("normal",new Tn(y,3)),this.setAttribute("uv",new Tn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function Cr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(op(s))s.isRenderTargetTexture?(_e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(op(s[0])){let r=[];for(let o=0,c=s.length;o<c;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Xn(n){let t={};for(let e=0;e<n.length;e++){let i=Cr(n[e]);for(let s in i)t[s]=i[s]}return t}function op(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function o2(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function sd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}var $p={clone:Cr,merge:Xn},a2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wi=class extends ys{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a2,this.fragmentShader=c2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cr(t.uniforms),this.uniformsGroups=o2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Be().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ue().fromArray(s.value);break;case"v3":this.uniforms[i].value=new et().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[i].value=new we().fromArray(s.value);break;case"m4":this.uniforms[i].value=new en().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Al=class extends wi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Tl=class extends ys{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},El=class extends ys{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function oo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function tl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var $s=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let c=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let c=e[1];t<c&&(i=2,r=c);for(let a=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let c=i+o>>>1;t<e[c]?o=c:i=c+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rl=class extends $s{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Au,endingEnd:Au}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,c=s[r],a=s[o];if(c===void 0)switch(this.getSettings_().endingStart){case Tu:r=t,c=2*e-i;break;case Eu:r=s.length-2,c=e+s[r]-s[r+1];break;default:r=t,c=i}if(a===void 0)switch(this.getSettings_().endingEnd){case Tu:o=t,a=2*i-e;break;case Eu:o=1,a=i+s[1]-s[0];break;default:o=t-1,a=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-c),this._weightNext=l/(a-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=t*c,l=a-c,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),y=m*m,g=y*m,x=-f*g+2*f*y-f*m,b=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*m+1,E=(-1-p)*g+(1.5+p)*y+.5*m,T=p*g-p*y;for(let R=0;R!==c;++R)r[R]=x*o[h+R]+b*o[l+R]+E*o[a+R]+T*o[d+R];return r}},Cl=class extends $s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=t*c,l=a-c,h=(i-e)/(s-e),d=1-h;for(let f=0;f!==c;++f)r[f]=o[l+f]*d+o[a+f]*h;return r}},Pl=class extends $s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Il=class extends $s{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=t*c,l=a-c,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-e)/(s-e),y=1-m;for(let g=0;g!==c;++g)r[g]=o[l+g]*y+o[a+g]*m;return r}let f=c*2,p=t-1;for(let m=0;m!==c;++m){let y=o[l+m],g=o[a+m],x=p*f+m*2,b=d[x],E=d[x+1],T=t*f+m*2,R=h[T],S=h[T+1],_=h2(i,e,b,R,s);r[m]=Yp(_,y,E,S,g)}return r}};function Yp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function l2(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function h2(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let c=Yp(r,t,e,i,s)-n;if(Math.abs(c)<1e-10)break;let a=l2(r,t,e,i,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-c/a))}return r}var gi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=oo(e,this.TimeBufferType),this.values=oo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:oo(t.times,Array),values:oo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),tl(t.settings)&&(i.settings={inTangents:oo(t.settings.inTangents,Array),outTangents:oo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Il(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case xa:e=this.InterpolantFactoryMethodDiscrete;break;case pl:e=this.InterpolantFactoryMethodLinear;break;case sl:e=this.InterpolantFactoryMethodSmooth;break;case wu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return _e("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xa;case this.InterpolantFactoryMethodLinear:return pl;case this.InterpolantFactoryMethodSmooth:return sl;case this.InterpolantFactoryMethodBezier:return wu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;tl(this.settings)&&(ap(this.settings.inTangents,t),ap(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;tl(this.settings)&&(cp(this.settings.inTangents,t),cp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(be("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(be("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let c=0;c!==r;c++){let a=i[c];if(typeof a=="number"&&isNaN(a)){be("KeyframeTrack: Time is not a valid number.",this,c,a),t=!1;break}if(o!==null&&o>a){be("KeyframeTrack: Out of order keys.",this,c,a,o),t=!1;break}o=a}if(s!==void 0&&Og(s))for(let c=0,a=s.length;c!==a;++c){let l=s[c];if(isNaN(l)){be("KeyframeTrack: Value is not a valid number.",this,c,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===sl,r=t.length-1,o=1;for(let c=1;c<r;++c){let a=!1,l=t[c],h=t[c+1];if(l!==h&&(c!==1||l!==t[0]))if(s)a=!0;else{let d=c*i,f=d-i,p=d+i;for(let m=0;m!==i;++m){let y=e[d+m];if(y!==e[f+m]||y!==e[p+m]){a=!0;break}}}if(a){if(c!==o){t[o]=t[c];let d=c*i,f=o*i;for(let p=0;p!==i;++p)e[f+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let c=r*i,a=o*i,l=0;l!==i;++l)e[a+l]=e[c+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,tl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ap(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function cp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=pl;var Ys=class extends gi{constructor(t,e,i){super(t,e,i)}};Ys.prototype.ValueTypeName="bool";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=xa;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends gi{constructor(t,e,i,s){super(t,e,i,s)}};Ll.prototype.ValueTypeName="color";var Dl=class extends gi{constructor(t,e,i,s){super(t,e,i,s)}};Dl.prototype.ValueTypeName="number";var Nl=class extends $s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=(i-e)/(s-e),l=t*c;for(let h=l+c;l!==h;l+=4)Qi.slerpFlat(r,0,o,l-c,o,l,a);return r}},Ca=class extends gi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends gi{constructor(t,e,i){super(t,e,i)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=xa;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends gi{constructor(t,e,i,s){super(t,e,i,s)}};Ul.prototype.ValueTypeName="vector";var Fl=class{constructor(t,e,i){let s=this,r=!1,o=0,c=0,a,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){c++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,c),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,c),o===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],m=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jp=new Fl,Ol=class{constructor(t){this.manager=t!==void 0?t:Jp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var el=new et,nl=new Qi,$i=new et,Pa=class extends bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(el,nl,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,nl,$i.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(el,nl,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,nl,$i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Gs=new et,lp=new Ue,hp=new Ue,Hn=class extends Pa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ml*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ml*2*Math.atan(Math.tan(tu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z)}getViewSize(t,e){return this.getViewBounds(t,lp,hp),e.subVectors(hp,lp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tu*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*i/l,s*=o.width/a,i*=o.height/l}let c=this.filmOffset;c!==0&&(r+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var zl=class extends Pa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,c=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,c-=h*this.view.offsetY,a=c-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ao=-90,co=1,Mo=class extends bi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hn(ao,co,t,e);s.layers=this.layers,this.add(s);let r=new Hn(ao,co,t,e);r.layers=this.layers,this.add(r);let o=new Hn(ao,co,t,e);o.layers=this.layers,this.add(o);let c=new Hn(ao,co,t,e);c.layers=this.layers,this.add(c);let a=new Hn(ao,co,t,e);a.layers=this.layers,this.add(a);let l=new Hn(ao,co,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,c,a]=e;for(let l of e)this.remove(l);if(t===Si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===va)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,a,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Bl=class extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var rd="\\[\\]\\.:\\/",u2=new RegExp("["+rd+"]","g"),od="[^"+rd+"]",d2="[^"+rd.replace("\\.","")+"]",f2=/((?:WC+[\/:])*)/.source.replace("WC",od),p2=/(WCOD+)?/.source.replace("WCOD",d2),m2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",od),g2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",od),x2=new RegExp("^"+f2+p2+m2+g2+"$"),_2=["material","materials","bones","map"],il=["__proto__","constructor","prototype"],Cu=class{constructor(t,e,i){let s=i||ln.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ln=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(u2,"")}static parseTrackName(t){let e=x2.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);_2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===e||c.uuid===e)return c;let a=i(c.children);if(a)return a}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){_e("PropertyBinding: No target node found for track: "+this.path+".");return}if(il.includes(i)||il.includes(e.objectIndex)||il.includes(s)||il.includes(r)){be("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;be("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){be("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=Cu;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ES=new Float32Array(1);var Pu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var _s=v2();function v2(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let a=0;a<256;++a){let l=a-127;l<-27?(i[a]=0,i[a|256]=32768,s[a]=24,s[a|256]=24):l<-14?(i[a]=1024>>-l-14,i[a|256]=1024>>-l-14|32768,s[a]=-l-1,s[a|256]=-l-1):l<=15?(i[a]=l+15<<10,i[a|256]=l+15<<10|32768,s[a]=13,s[a|256]=13):l<128?(i[a]=31744,i[a|256]=64512,s[a]=24,s[a|256]=24):(i[a]=31744,i[a|256]=64512,s[a]=13,s[a|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),c=new Uint32Array(64);for(let a=1;a<1024;++a){let l=a<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[a]=l|h}for(let a=1024;a<2048;++a)r[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(c[a]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:c}}function y2(n){Math.abs(n)>65504&&_e("DataUtils.toHalfFloat(): Value out of range."),n=Fe(n,-65504,65504),_s.floatView[0]=n;let t=_s.uint32View[0],e=t>>23&511;return _s.baseTable[e]+((t&8388607)>>_s.shiftTable[e])}function M2(n){let t=n>>10;return _s.uint32View[0]=_s.mantissaTable[_s.offsetTable[t]+(n&1023)]+_s.exponentTable[t],_s.floatView[0]}var Ia=class{static toHalfFloat(t){return y2(t)}static fromHalfFloat(t){return M2(t)}};function ad(n,t,e,i){let s=S2(i);switch(e){case Zu:return n*t;case Ao:return n*t/s.components*s.byteLength;case ql:return n*t/s.components*s.byteLength;case Qs:return n*t*2/s.components*s.byteLength;case Xl:return n*t*2/s.components*s.byteLength;case Ku:return n*t*3/s.components*s.byteLength;case ri:return n*t*4/s.components*s.byteLength;case $l:return n*t*4/s.components*s.byteLength;case Oa:case za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ba:case ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jl:case Kl:return Math.max(n,16)*Math.max(t,8)/4;case Yl:case Zl:return Math.max(n,8)*Math.max(t,8)/2;case Ql:case jl:case e0:case n0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case t0:case Va:case i0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case s0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case r0:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case o0:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case a0:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case c0:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case l0:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case h0:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case u0:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case d0:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case f0:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case p0:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case m0:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case g0:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case x0:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case _0:case v0:case y0:return Math.ceil(n/4)*Math.ceil(t/4)*16;case M0:case S0:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ga:case b0:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function S2(n){switch(n){case qn:case Xu:return{byteLength:1,components:1};case wo:case $u:case xi:return{byteLength:2,components:1};case Hl:case Wl:return{byteLength:2,components:4};case zi:case Gl:case si:return{byteLength:4,components:1};case Yu:case Ju:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?_e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function xm(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function w2(n){let t=new WeakMap;function e(a,l){let h=a.array,d=a.usage,f=h.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,h,d),a.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,h){let d=l.array,f=l.updateRanges;if(n.bindBuffer(h,a),f.length===0)n.bufferSubData(h,0,d);else{f.sort(s);let p=0;for(let m=1;m<f.length;m++){let y=f[p],g=f[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,f[p]=g)}f.length=p+1;for(let m=0,y=f.length;m<y;m++){let g=f[m];n.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a,l){return a.start-l.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function c(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,l),h.version=a.version}}return{get:r,remove:o,update:c}}var A2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T2=`#ifdef USE_ALPHAHASH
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
#endif`,E2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I2=`#ifdef USE_AOMAP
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
#endif`,L2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D2=`#ifdef USE_BATCHING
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
#endif`,N2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,U2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,z2=`#ifdef USE_IRIDESCENCE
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
#endif`,B2=`#ifdef USE_BUMPMAP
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
#endif`,k2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,q2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,X2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Y2=`#define PI 3.141592653589793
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
} // validated`,J2=`vec3 transformedNormal = objectNormal;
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
#endif`,Z2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ex=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ox=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ux=`#ifdef USE_GRADIENTMAP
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
}`,dx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gx=`#ifdef USE_ANISOTROPY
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
#endif`,xx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mx=`PhysicalMaterial material;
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
#endif`,Sx=`uniform sampler2D dfgLUT;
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
}`,bx=`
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
#endif`,wx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nx=`#if defined( USE_POINTS_UV )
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
#endif`,Ux=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`#ifdef USE_MORPHTARGETS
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
#endif`,Vx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$x=`#ifdef USE_NORMALMAP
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
#endif`,Yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l_=`float getShadowMask() {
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
}`,h_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u_=`#ifdef USE_SKINNING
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
#endif`,d_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f_=`#ifdef USE_SKINNING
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
#endif`,p_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,__=`#ifdef USE_TRANSMISSION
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
#endif`,v_=`#ifdef USE_TRANSMISSION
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A_=`uniform sampler2D t2D;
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E_=`uniform float backgroundBlurriness;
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
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`#include <common>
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
}`,I_=`#if DEPTH_PACKING == 3200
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
}`,L_=`#define DISTANCE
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
}`,D_=`#define DISTANCE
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
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`uniform float scale;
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
}`,O_=`uniform vec3 diffuse;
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
}`,z_=`#include <common>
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
}`,B_=`uniform vec3 diffuse;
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
}`,k_=`#define LAMBERT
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
}`,V_=`#define LAMBERT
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
}`,G_=`#define MATCAP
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
}`,H_=`#define MATCAP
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
}`,W_=`#define NORMAL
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
}`,q_=`#define NORMAL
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
}`,X_=`#define PHONG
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
}`,$_=`#define PHONG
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
}`,Y_=`#define STANDARD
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
}`,J_=`#define STANDARD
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
}`,Z_=`#define TOON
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
}`,K_=`#define TOON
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
}`,Q_=`uniform float size;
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
}`,j_=`uniform vec3 diffuse;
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
}`,t3=`#include <common>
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
}`,e3=`uniform vec3 color;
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
}`,n3=`uniform float rotation;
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
}`,i3=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:A2,alphahash_pars_fragment:T2,alphamap_fragment:E2,alphamap_pars_fragment:R2,alphatest_fragment:C2,alphatest_pars_fragment:P2,aomap_fragment:I2,aomap_pars_fragment:L2,batching_pars_vertex:D2,batching_vertex:N2,begin_vertex:U2,beginnormal_vertex:F2,bsdfs:O2,iridescence_fragment:z2,bumpmap_pars_fragment:B2,clipping_planes_fragment:k2,clipping_planes_pars_fragment:V2,clipping_planes_pars_vertex:G2,clipping_planes_vertex:H2,color_fragment:W2,color_pars_fragment:q2,color_pars_vertex:X2,color_vertex:$2,common:Y2,defaultnormal_vertex:J2,displacementmap_pars_vertex:Z2,displacementmap_vertex:K2,emissivemap_fragment:Q2,emissivemap_pars_fragment:j2,colorspace_fragment:tx,colorspace_pars_fragment:ex,envmap_fragment:nx,envmap_common_pars_fragment:ix,envmap_pars_fragment:sx,envmap_pars_vertex:rx,envmap_physical_pars_fragment:gx,envmap_vertex:ox,fog_vertex:ax,fog_pars_vertex:cx,fog_fragment:lx,fog_pars_fragment:hx,gradientmap_pars_fragment:ux,lightmap_pars_fragment:dx,lights_lambert_fragment:fx,lights_lambert_pars_fragment:px,lights_pars_begin:mx,lights_toon_fragment:xx,lights_toon_pars_fragment:_x,lights_phong_fragment:vx,lights_phong_pars_fragment:yx,lights_physical_fragment:Mx,lights_physical_pars_fragment:Sx,lights_fragment_begin:bx,lights_fragment_maps:wx,lights_fragment_end:Ax,lightprobes_pars_fragment:Tx,logdepthbuf_fragment:Ex,logdepthbuf_pars_fragment:Rx,logdepthbuf_pars_vertex:Cx,logdepthbuf_vertex:Px,map_fragment:Ix,map_pars_fragment:Lx,map_particle_fragment:Dx,map_particle_pars_fragment:Nx,metalnessmap_fragment:Ux,metalnessmap_pars_fragment:Fx,morphinstance_vertex:Ox,morphcolor_vertex:zx,morphnormal_vertex:Bx,morphtarget_pars_vertex:kx,morphtarget_vertex:Vx,normal_fragment_begin:Gx,normal_fragment_maps:Hx,normal_pars_fragment:Wx,normal_pars_vertex:qx,normal_vertex:Xx,normalmap_pars_fragment:$x,clearcoat_normal_fragment_begin:Yx,clearcoat_normal_fragment_maps:Jx,clearcoat_pars_fragment:Zx,iridescence_pars_fragment:Kx,opaque_fragment:Qx,packing:jx,premultiplied_alpha_fragment:t_,project_vertex:e_,dithering_fragment:n_,dithering_pars_fragment:i_,roughnessmap_fragment:s_,roughnessmap_pars_fragment:r_,shadowmap_pars_fragment:o_,shadowmap_pars_vertex:a_,shadowmap_vertex:c_,shadowmask_pars_fragment:l_,skinbase_vertex:h_,skinning_pars_vertex:u_,skinning_vertex:d_,skinnormal_vertex:f_,specularmap_fragment:p_,specularmap_pars_fragment:m_,tonemapping_fragment:g_,tonemapping_pars_fragment:x_,transmission_fragment:__,transmission_pars_fragment:v_,uv_pars_fragment:y_,uv_pars_vertex:M_,uv_vertex:S_,worldpos_vertex:b_,background_vert:w_,background_frag:A_,backgroundCube_vert:T_,backgroundCube_frag:E_,cube_vert:R_,cube_frag:C_,depth_vert:P_,depth_frag:I_,distance_vert:L_,distance_frag:D_,equirect_vert:N_,equirect_frag:U_,linedashed_vert:F_,linedashed_frag:O_,meshbasic_vert:z_,meshbasic_frag:B_,meshlambert_vert:k_,meshlambert_frag:V_,meshmatcap_vert:G_,meshmatcap_frag:H_,meshnormal_vert:W_,meshnormal_frag:q_,meshphong_vert:X_,meshphong_frag:$_,meshphysical_vert:Y_,meshphysical_frag:J_,meshtoon_vert:Z_,meshtoon_frag:K_,points_vert:Q_,points_frag:j_,shadow_vert:t3,shadow_frag:e3,sprite_vert:n3,sprite_frag:i3},$a=class extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ta(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yo(5,5,5),r=new wi({name:"CubemapFromEquirect",uniforms:Cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kn,blending:Ss});r.uniforms.tEquirect.value=e;let o=new Ln(s,r),c=e.minFilter;return e.minFilter===ws&&(e.minFilter=Bn),new Mo(1,10,this).update(t,o),e.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},E0=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Mo(1,10,null),this._boxMesh=new Ln(new yo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===bs||t.mapping===Ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function R0(n,t,e){return new $a(n,{minFilter:ws,generateMipmaps:t,type:xi,colorSpace:wr,depthBuffer:e})}function Eo(n,t,e){return new wi({name:n,uniforms:t,vertexShader:Ne.cube_vert,fragmentShader:e,side:Kn,blending:Ss,depthTest:!1,depthWrite:!1})}function Zp(n){return Eo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kp(n){return Eo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var s3=256,Qp=256,r3=512,hd=class{constructor(t){this._cubeMapGenerator=new E0(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(w0(6/r),16),s3),c=Math.min(2*o,Qp),a=2/c,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-a*a/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=R0(o,!1,!1),i.texture.minFilter=Bn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=o3());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/c),f.sourceSize.value=c,f.radius.value=o>16?Math.ceil(4*h/a):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===bs||t.mapping===Ks?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(w0(s),Qp),r3);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=R0(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function o3(){return Eo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Zt={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},ns={basic:{uniforms:Xn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:Xn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:Xn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:Xn([Zt.common,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.roughnessmap,Zt.metalnessmap,Zt.fog,Zt.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:Xn([Zt.common,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.gradientmap,Zt.fog,Zt.lights,{emissive:{value:new Be(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:Xn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:Xn([Zt.points,Zt.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:Xn([Zt.common,Zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:Xn([Zt.common,Zt.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:Xn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:Xn([Zt.sprite,Zt.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distance:{uniforms:Xn([Zt.common,Zt.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distance_vert,fragmentShader:Ne.distance_frag},shadow:{uniforms:Xn([Zt.lights,Zt.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};ns.physical={uniforms:Xn([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new we},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};var A0={r:0,b:0,g:0},a3=new en,_m=new we;_m.set(-1,0,0,0,1,0,0,0,1);function c3(n,t,e,i,s,r){let o=new Be(0),c=s===!0?0:1,a,l,h=null,d=0,f=null,p=new WeakMap,m=null;function y(R){let S=R.isScene===!0?R.background:null;if(S&&S.isTexture){let _=S.mapping;(_===bs||_===Ks||_===Ua||_===Fa)&&R.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(R):S=t.get(S)}return S}function g(R){let S=R.background,_=p.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(R,_));let w=R.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==w){let D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new hd(n)),_.renderTarget=m.fromTexture(S,w,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function x(R){let S=!1,_=y(R);_===null?E(o,c):_&&_.isColor&&(E(_,1),S=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(R,S){let _=y(S);_&&_.isCubeTexture?(l===void 0&&(l=new Ln(new yo(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:Cr(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(a3.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_m),l.material.toneMapped=Oe.getTransfer(_.colorSpace)!==$e,(h!==_||d!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,f=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(a===void 0&&(a=new Ln(new Tr(2,2),new wi({name:"BackgroundMaterial",uniforms:Cr(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:Zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=_,a.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,a.material.toneMapped=Oe.getTransfer(_.colorSpace)!==$e,_.matrixAutoUpdate===!0&&_.updateMatrix(),a.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==n.toneMapping)&&(a.material.needsUpdate=!0,h=_,d=_.version,f=n.toneMapping),a.layers.enableAll(),R.unshift(a,a.geometry,a.material,0,0,null))}function E(R,S){R.getRGB(A0,sd(n)),e.buffers.color.setClear(A0.r,A0.g,A0.b,S,r)}function T(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(R,S=1){o.set(R),c=S,E(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(R){c=R,E(o,c)},render:x,addToRenderList:b,dispose:T}}function l3(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function c(F,k,O,q,K){let $=!1,X=d(F,q,O,k);r!==X&&(r=X,l(r.object)),$=p(F,q,O,K),$&&m(F,q,O,K),K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,T(F,k,O,q),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function a(){return n.createVertexArray()}function l(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function d(F,k,O,q){let K=q.wireframe===!0,$=i[k.id];$===void 0&&($={},i[k.id]=$);let X=F.isInstancedMesh===!0?F.id:0,st=$[X];st===void 0&&(st={},$[X]=st);let V=st[O.id];V===void 0&&(V={},st[O.id]=V);let Q=V[K];return Q===void 0&&(Q=f(a()),V[K]=Q),Q}function f(F){let k=[],O=[],q=[];for(let K=0;K<e;K++)k[K]=0,O[K]=0,q[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:O,attributeDivisors:q,object:F,attributes:{},index:null}}function p(F,k,O,q){let K=r.attributes,$=k.attributes,X=0,st=O.getAttributes();for(let V in st)if(st[V].location>=0){let At=K[V],wt=$[V];if(wt===void 0&&(V==="instanceMatrix"&&F.instanceMatrix&&(wt=F.instanceMatrix),V==="instanceColor"&&F.instanceColor&&(wt=F.instanceColor)),At===void 0||At.attribute!==wt||wt&&At.data!==wt.data)return!0;X++}return r.attributesNum!==X||r.index!==q}function m(F,k,O,q){let K={},$=k.attributes,X=0,st=O.getAttributes();for(let V in st)if(st[V].location>=0){let At=$[V];At===void 0&&(V==="instanceMatrix"&&F.instanceMatrix&&(At=F.instanceMatrix),V==="instanceColor"&&F.instanceColor&&(At=F.instanceColor));let wt={};wt.attribute=At,At&&At.data&&(wt.data=At.data),K[V]=wt,X++}r.attributes=K,r.attributesNum=X,r.index=q}function y(){let F=r.newAttributes;for(let k=0,O=F.length;k<O;k++)F[k]=0}function g(F){x(F,0)}function x(F,k){let O=r.newAttributes,q=r.enabledAttributes,K=r.attributeDivisors;O[F]=1,q[F]===0&&(n.enableVertexAttribArray(F),q[F]=1),K[F]!==k&&(n.vertexAttribDivisor(F,k),K[F]=k)}function b(){let F=r.newAttributes,k=r.enabledAttributes;for(let O=0,q=k.length;O<q;O++)k[O]!==F[O]&&(n.disableVertexAttribArray(O),k[O]=0)}function E(F,k,O,q,K,$,X){X===!0?n.vertexAttribIPointer(F,k,O,K,$):n.vertexAttribPointer(F,k,O,q,K,$)}function T(F,k,O,q){y();let K=q.attributes,$=O.getAttributes(),X=k.defaultAttributeValues;for(let st in $){let V=$[st];if(V.location>=0){let Q=K[st];if(Q===void 0&&(st==="instanceMatrix"&&F.instanceMatrix&&(Q=F.instanceMatrix),st==="instanceColor"&&F.instanceColor&&(Q=F.instanceColor)),Q!==void 0){let At=Q.normalized,wt=Q.itemSize,Jt=t.get(Q);if(Jt===void 0)continue;let nt=Jt.buffer,L=Jt.type,ht=Jt.bytesPerElement,yt=L===n.INT||L===n.UNSIGNED_INT||Q.gpuType===Gl;if(Q.isInterleavedBufferAttribute){let gt=Q.data,H=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,Gt=Q.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Yt=0;Yt<V.locationSize;Yt++)x(V.location+Yt,gt.meshPerAttribute);F.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Yt=0;Yt<V.locationSize;Yt++)g(V.location+Yt);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let Yt=0;Yt<V.locationSize;Yt++)E(V.location+Yt,wt/V.locationSize,L,At,H*ht,(Gt+wt/V.locationSize*Yt)*ht,yt)}else{if(Q.isInstancedBufferAttribute){for(let gt=0;gt<V.locationSize;gt++)x(V.location+gt,Q.meshPerAttribute);F.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let gt=0;gt<V.locationSize;gt++)g(V.location+gt);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let gt=0;gt<V.locationSize;gt++)E(V.location+gt,wt/V.locationSize,L,At,wt*ht,wt/V.locationSize*gt*ht,yt)}}else if(X!==void 0){let At=X[st];if(At!==void 0)switch(At.length){case 2:n.vertexAttrib2fv(V.location,At);break;case 3:n.vertexAttrib3fv(V.location,At);break;case 4:n.vertexAttrib4fv(V.location,At);break;default:n.vertexAttrib1fv(V.location,At)}}}}b()}function R(){D();for(let F in i){let k=i[F];for(let O in k){let q=k[O];for(let K in q){let $=q[K];for(let X in $)h($[X].object),delete $[X];delete q[K]}}delete i[F]}}function S(F){if(i[F.id]===void 0)return;let k=i[F.id];for(let O in k){let q=k[O];for(let K in q){let $=q[K];for(let X in $)h($[X].object),delete $[X];delete q[K]}}delete i[F.id]}function _(F){for(let k in i){let O=i[k];for(let q in O){let K=O[q];if(K[F.id]===void 0)continue;let $=K[F.id];for(let X in $)h($[X].object),delete $[X];delete K[F.id]}}}function w(F){for(let k in i){let O=i[k],q=F.isInstancedMesh===!0?F.id:0,K=O[q];if(K!==void 0){for(let $ in K){let X=K[$];for(let st in X)h(X[st].object),delete X[st];delete K[$]}delete O[q],Object.keys(O).length===0&&delete i[k]}}}function D(){P(),o=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:D,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:g,disableUnusedAttributes:b}}function h3(n,t,e){let i;function s(a){i=a}function r(a,l){n.drawArrays(i,a,l),e.update(l,i,1)}function o(a,l,h){h!==0&&(n.drawArraysInstanced(i,a,l,h),e.update(l,i,h))}function c(a,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,l,0,h);let f=0;for(let p=0;p<h;p++)f+=l[p];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=c}function u3(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==ri&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(_){let w=_===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==qn&&_!==si&&!w&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function a(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=a(l);h!==l&&(_e("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&_e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&_e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:T,maxSamples:R,samples:S}}function d3(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Oi,c=new we,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||s;return s=f,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,p){let m=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,x=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let b=r?0:i,E=b*4,T=x.clippingState||null;a.value=T,T=h(m,f,E,p);for(let R=0;R!==E;++R)T[R]=e[R];x.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function l(){a.value!==e&&(a.value=e,a.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,p,m){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=a.value,m!==!0||g===null){let x=p+y*4,b=f.matrixWorldInverse;c.getNormalMatrix(b),(g===null||g.length<x)&&(g=new Float32Array(x));for(let E=0,T=p;E!==y;++E,T+=4)o.copy(d[E]).applyMatrix4(b,c),o.normal.toArray(g,T),g[T+3]=o.constant}a.value=g,a.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var jp=256,f3=3,p3=20,vm=256,ym=16,m3=3,g3=new et,x3=new Be,C0=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new E0(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:c=g3}=r,a=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=a.autoClear,f=a.autoClearColor,p=a.autoClearDepth,m=a.autoClearStencil,y=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,y===null&&(t.background=a.getClearColor(x3));let g=new Mo(i,s,h);return g.position.copy(c),g.update(a,t),a.autoClear=d,a.autoClearColor=f,a.autoClearDepth=p,a.autoClearStencil=m,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(jp,w0(t))}_fromTexture(t,e){t.mapping===bs||t.mapping===Ks?this._setSize(t.image.length===0?jp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=R0(t,!1,!1),i=Math.log2(t)-f3;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=R0(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_3(),this._integrationMaterial=v3());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ym);for(let o=0;o<=i;o++){let c=n.lodToRoughness(o,i);if(o>i-m3)r.roughness.value=c,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=c>0?Math.log2(e)+.5*Math.log2(6/(vm*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=y3());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function _3(){return Eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vm}u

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
	`)}function v3(){return Eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ym}},`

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
	`)}function y3(){return Eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${p3}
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
	`)}function M3(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Ua||p===Fa)if(t.has(f)){let m=t.get(f).texture;return c(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let y=new $a(m.height);return y.fromEquirectangularTexture(n,f),t.set(f,y),f.addEventListener("dispose",l),c(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,m=p===Ua||p===Fa,y=p===bs||p===Ks;if(m||y){let g=e.get(f),x=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new C0(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let b=f.image;return m&&b&&b.height>0||y&&b&&a(b)?(i===null&&(i=new C0(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function c(f,p){return p===Ua?f.mapping=bs:p===Fa&&(f.mapping=Ks),f}function a(f){let p=0,m=6;for(let y=0;y<m;y++)f[y]!==void 0&&p++;return p===m}function l(f){let p=f.target;p.removeEventListener("dispose",l);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function S3(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ji("WebGLRenderer: "+i+" extension not supported."),s}}}function b3(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function c(m){a(m.target)}function a(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",c),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",c),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)t.update(y[g],n.ARRAY_BUFFER)}function d(m){let y=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let b=y!==null?y.count:g.count-1,E=g.count>=65535?Aa:wa,T=new E(Math.ceil(b/3)*6,1),R=T.array;if(y!==null){let _=y.array;x=y.version;for(let w=0,D=0;w<b;w+=3){let P=_[w+0],F=_[w+1],k=_[w+2];R[D++]=P,R[D++]=F,R[D++]=F,R[D++]=k,R[D++]=k,R[D++]=P}}else{x=g.version;for(let _=0,w=0;_<b;_+=3){let D=_+0,P=_+1,F=_+2;R[w++]=D,R[w++]=P,R[w++]=P,R[w++]=F,R[w++]=F,R[w++]=D}}T.version=x;let S=r.get(m);S&&t.remove(S),r.set(m,T)}function f(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&d(m)}else d(m);return r.get(m)}function p(){for(let m in s){let y=s[m].deref();y!==void 0&&a(y)}}return{get:l,update:h,getWireframeAttribute:f,dispose:p}}function w3(n,t,e){let i;function s(d){i=d}let r,o;function c(d){r=d.type,o=d.bytesPerElement}function a(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function l(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,d*o,p),e.update(f,i,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,p);let y=0;for(let g=0;g<p;g++)y+=f[g];e.update(y,i,1)}this.setMode=s,this.setIndex=c,this.render=a,this.renderInstances=l,this.renderMultiDraw=h}function A3(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,c){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=c*(r/3);break;case n.LINES:e.lines+=c*(r/2);break;case n.LINE_STRIP:e.lines+=c*(r-1);break;case n.LINE_LOOP:e.lines+=c*r;break;case n.POINTS:e.points+=c*r;break;default:be("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function T3(n,t,e){let i=new WeakMap,s=new Ke;function r(o,c,a){let l=o.morphTargetInfluences,h=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(c);if(f===void 0||f.count!==d){let D=function(){_.dispose(),i.delete(c),c.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let p=c.morphAttributes.position!==void 0,m=c.morphAttributes.normal!==void 0,y=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],x=c.morphAttributes.normal||[],b=c.morphAttributes.color||[],E=0;p===!0&&(E=1),m===!0&&(E=2),y===!0&&(E=3);let T=c.attributes.position.count*E,R=1;T>t.maxTextureSize&&(R=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let S=new Float32Array(T*R*4*d),_=new Ma(S,T,R,d);_.type=si,_.needsUpdate=!0;let w=E*4;for(let P=0;P<d;P++){let F=g[P],k=x[P],O=b[P],q=T*R*4*P;for(let K=0;K<F.count;K++){let $=K*w;p===!0&&(s.fromBufferAttribute(F,K),S[q+$+0]=s.x,S[q+$+1]=s.y,S[q+$+2]=s.z,S[q+$+3]=0),m===!0&&(s.fromBufferAttribute(k,K),S[q+$+4]=s.x,S[q+$+5]=s.y,S[q+$+6]=s.z,S[q+$+7]=0),y===!0&&(s.fromBufferAttribute(O,K),S[q+$+8]=s.x,S[q+$+9]=s.y,S[q+$+10]=s.z,S[q+$+11]=O.itemSize===4?s.w:1)}}f={count:d,texture:_,size:new Ue(T,R)},i.set(c,f),c.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let m=c.morphTargetsRelative?1:1-p;a.getUniforms().setValue(n,"morphTargetBaseInfluence",m),a.getUniforms().setValue(n,"morphTargetInfluences",l)}a.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),a.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function E3(n,t,e,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,d=l.geometry,f=t.get(l,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function c(){r=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:c}}var R3={[Ou]:"LINEAR_TONE_MAPPING",[zu]:"REINHARD_TONE_MAPPING",[Bu]:"CINEON_TONE_MAPPING",[ku]:"ACES_FILMIC_TONE_MAPPING",[Gu]:"AGX_TONE_MAPPING",[Hu]:"NEUTRAL_TONE_MAPPING",[Vu]:"CUSTOM_TONE_MAPPING"};function C3(n,t,e,i,s,r){let o=new mi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,a=null,l=null,h=new Cn;h.setAttribute("position",new Tn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Tn([0,2,0,0,2,0],2));let d=new Al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ln(h,d),p=new zl(-1,1,1,-1,0,1),m=null,y=null,g=!1,x,b=null,E=[],T=!1,R=performance.now();this.setSize=function(S,_){o.setSize(S,_),c!==null&&c.setSize(S,_),a!==null&&a.setSize(S,_);for(let w=0;w<E.length;w++){let D=E[w];D.setSize&&D.setSize(S,_)}},this.setEffects=function(S){E=S,T=E.length>0&&E[0].isRenderPass===!0;let _=o.width,w=o.height;E.length>0&&c===null&&(c=new mi(_,w,{type:xi,depthBuffer:!1,stencilBuffer:!1}),a=new mi(_,w,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&E.some(P=>P.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&l===null&&(l=new Ms(_,w),r===!0&&(l.format=ts,l.type=Rr)),o.dispose(),o.depthTexture=D?l:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let P=0;P<E.length;P++){let F=E[P];F.setSize&&F.setSize(_,w),D&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(l)}},this.begin=function(S,_){if(g||S.toneMapping===ji&&E.length===0)return!1;if(b=_,_!==null){let w=_.width,D=_.height;(o.width!==w||o.height!==D)&&this.setSize(w,D)}return T===!1&&S.setRenderTarget(o),x=S.toneMapping,S.toneMapping=ji,!0},this.hasRenderPass=function(){return T},this.end=function(S){S.toneMapping=x,g=!0;let _=performance.now(),w=(_-R)/1e3;R=_;let D=o,P=c;for(let F=0;F<E.length;F++){let k=E[F];k.enabled!==!1&&(k.render(S,P,D,w),k.needsSwap!==!1&&(D=P,P=P===c?a:c))}if(m!==S.outputColorSpace||y!==S.toneMapping){m=S.outputColorSpace,y=S.toneMapping,d.defines={},Oe.getTransfer(m)===$e&&(d.defines.SRGB_TRANSFER="");let F=R3[y];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(b),S.render(f,p),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Mm=new Wn,Sm=new Ms(1,1),bm=new Ea(1),wm=new Ma,Am=new _l,Tm=new Ta,tm=[],em=[],nm=new Float32Array(16),im=new Float32Array(9),sm=new Float32Array(4);function Ro(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=tm[s];if(r===void 0&&(r=new Float32Array(s),tm[s]=r),t!==0){i.toArray(r,0);for(let o=1,c=0;o!==t;++o)c+=e,n[o].toArray(r,c)}return r}function Dn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Nn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function I0(n,t){let e=em[t];e===void 0&&(e=new Int32Array(t),em[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function P3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function I3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;n.uniform2fv(this.addr,t),Nn(e,t)}}function L3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Dn(e,t))return;n.uniform3fv(this.addr,t),Nn(e,t)}}function D3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;n.uniform4fv(this.addr,t),Nn(e,t)}}function N3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Dn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Nn(e,t)}else{if(Dn(e,i))return;sm.set(i),n.uniformMatrix2fv(this.addr,!1,sm),Nn(e,i)}}function U3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Dn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Nn(e,t)}else{if(Dn(e,i))return;im.set(i),n.uniformMatrix3fv(this.addr,!1,im),Nn(e,i)}}function F3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Dn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Nn(e,t)}else{if(Dn(e,i))return;nm.set(i),n.uniformMatrix4fv(this.addr,!1,nm),Nn(e,i)}}function O3(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function z3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;n.uniform2iv(this.addr,t),Nn(e,t)}}function B3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Dn(e,t))return;n.uniform3iv(this.addr,t),Nn(e,t)}}function k3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;n.uniform4iv(this.addr,t),Nn(e,t)}}function V3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function G3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;n.uniform2uiv(this.addr,t),Nn(e,t)}}function H3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Dn(e,t))return;n.uniform3uiv(this.addr,t),Nn(e,t)}}function W3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;n.uniform4uiv(this.addr,t),Nn(e,t)}}function L0(n){return n.version===0&&(n.compareFunction=ed,n.needsUpdate=!0),n}function q3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=L0(Sm):r=Mm,e.setTexture2D(t||r,s)}function X3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Am,s)}function $3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=L0(bm):r=Tm,e.setTextureCube(t||r,s)}function Y3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||wm,s)}function J3(n){switch(n){case 5126:return P3;case 35664:return I3;case 35665:return L3;case 35666:return D3;case 35674:return N3;case 35675:return U3;case 35676:return F3;case 5124:case 35670:return O3;case 35667:case 35671:return z3;case 35668:case 35672:return B3;case 35669:case 35673:return k3;case 5125:return V3;case 36294:return G3;case 36295:return H3;case 36296:return W3;case 35678:case 36198:case 36298:case 36306:case 35682:return q3;case 35679:case 36299:case 36307:return X3;case 35680:case 36300:case 36308:case 36293:return $3;case 36289:case 36303:case 36311:case 36292:return Y3}}function Z3(n,t){n.uniform1fv(this.addr,t)}function K3(n,t){let e=Ro(t,this.size,2);n.uniform2fv(this.addr,e)}function Q3(n,t){let e=Ro(t,this.size,3);n.uniform3fv(this.addr,e)}function j3(n,t){let e=Ro(t,this.size,4);n.uniform4fv(this.addr,e)}function tv(n,t){let e=Ro(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ev(n,t){let e=Ro(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function nv(n,t){let e=Ro(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function iv(n,t){n.uniform1iv(this.addr,t)}function sv(n,t){n.uniform2iv(this.addr,t)}function rv(n,t){n.uniform3iv(this.addr,t)}function ov(n,t){n.uniform4iv(this.addr,t)}function av(n,t){n.uniform1uiv(this.addr,t)}function cv(n,t){n.uniform2uiv(this.addr,t)}function lv(n,t){n.uniform3uiv(this.addr,t)}function hv(n,t){n.uniform4uiv(this.addr,t)}function uv(n,t,e){let i=this.cache,s=t.length,r=I0(e,s);Dn(i,r)||(n.uniform1iv(this.addr,r),Nn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=L0(Sm):o=Mm;for(let c=0;c!==s;++c)e.setTexture2D(t[c]||o,r[c])}function dv(n,t,e){let i=this.cache,s=t.length,r=I0(e,s);Dn(i,r)||(n.uniform1iv(this.addr,r),Nn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Am,r[o])}function fv(n,t,e){let i=this.cache,s=t.length,r=I0(e,s);Dn(i,r)||(n.uniform1iv(this.addr,r),Nn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=L0(bm):o=Tm;for(let c=0;c!==s;++c)e.setTextureCube(t[c]||o,r[c])}function pv(n,t,e){let i=this.cache,s=t.length,r=I0(e,s);Dn(i,r)||(n.uniform1iv(this.addr,r),Nn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wm,r[o])}function mv(n){switch(n){case 5126:return Z3;case 35664:return K3;case 35665:return Q3;case 35666:return j3;case 35674:return tv;case 35675:return ev;case 35676:return nv;case 5124:case 35670:return iv;case 35667:case 35671:return sv;case 35668:case 35672:return rv;case 35669:case 35673:return ov;case 5125:return av;case 36294:return cv;case 36295:return lv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return pv}}var ud=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=J3(e.type)}},dd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mv(e.type)}},fd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let c=s[r];c.setValue(t,e[c.id],i)}}},cd=/(\w+)(\])?(\[|\.)?/g;function rm(n,t){n.seq.push(t),n.map[t.id]=t}function gv(n,t,e){let i=n.name,s=i.length;for(cd.lastIndex=0;;){let r=cd.exec(i),o=cd.lastIndex,c=r[1],a=r[2]==="]",l=r[3];if(a&&(c=c|0),l===void 0||l==="["&&o+2===s){rm(e,l===void 0?new ud(c,n,t):new dd(c,n,t));break}else{let d=e.map[c];d===void 0&&(d=new fd(c),rm(e,d)),e=d}}}var To=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let c=t.getActiveUniform(e,o),a=t.getUniformLocation(e,c.name);gv(c,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let c=e[r],a=i[c.id];a.needsUpdate!==!1&&c.setValue(t,a.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function om(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var xv=37297,_v=0;function vv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let c=o+1;i.push(`${c===t?">":" "} ${c}: ${e[o]}`)}return i.join(`
`)}var am=new we;function yv(n){Oe._getMatrix(am,Oe.workingColorSpace,n);let t=`mat3( ${am.elements.map(e=>e.toFixed(4))} )`;switch(Oe.getTransfer(n)){case _a:return[t,"LinearTransferOETF"];case $e:return[t,"sRGBTransferOETF"];default:return _e("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function cm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let c=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+vv(n.getShaderSource(t),c)}else return r}function Mv(n,t){let e=yv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sv={[Ou]:"Linear",[zu]:"Reinhard",[Bu]:"Cineon",[ku]:"ACESFilmic",[Gu]:"AgX",[Hu]:"Neutral",[Vu]:"Custom"};function bv(n,t){let e=Sv[t];return e===void 0?(_e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var T0=new et;function wv(){Oe.getLuminanceCoefficients(T0);let n=T0.x.toFixed(4),t=T0.y.toFixed(4),e=T0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Av(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function Tv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ev(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,c=1;r.type===n.FLOAT_MAT2&&(c=2),r.type===n.FLOAT_MAT3&&(c=3),r.type===n.FLOAT_MAT4&&(c=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:c}}return e}function Xa(n){return n!==""}function lm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function pd(n){return n.replace(Rv,Cv)}function Cv(n,t){let e=Ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return pd(e)}var Pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function um(n){return n.replace(Pv,Iv)}function Iv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dm(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Lv={[La]:"SHADOWMAP_TYPE_PCF",[So]:"SHADOWMAP_TYPE_VSM"};function Dv(n){return Lv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Nv={[Ks]:"ENVMAP_MODE_REFRACTION"};function Uv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Nv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fv={[Fu]:"ENVMAP_BLENDING_MULTIPLY",[Pp]:"ENVMAP_BLENDING_MIX",[Ip]:"ENVMAP_BLENDING_ADD"};function Ov(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Fv[n.combine]||"ENVMAP_BLENDING_NONE"}function zv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,c=e.fragmentShader,a=Dv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Uv(e),d=Ov(e),f=Av(e),p=Tv(r),m=s.createProgram(),y,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Xa).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Xa).join(`
`),g.length>0&&(g+=`
`)):(y=[dm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),g=[dm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ji?"#define TONE_MAPPING":"",e.toneMapping!==ji?Ne.tonemapping_pars_fragment:"",e.toneMapping!==ji?bv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,Mv("linearToOutputTexel",e.outputColorSpace),wv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xa).join(`
`)),o=pd(o),o=lm(o,e),o=hm(o,e),c=pd(c),c=lm(c,e),c=hm(c,e),o=um(o),c=um(c),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Ha?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ha?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=x+y+o,E=x+g+c,T=om(s,s.VERTEX_SHADER,b),R=om(s,s.FRAGMENT_SHADER,E);s.attachShader(m,T),s.attachShader(m,R),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(P){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(m)||"",k=s.getShaderInfoLog(T)||"",O=s.getShaderInfoLog(R)||"",q=F.trim(),K=k.trim(),$=O.trim(),X=!0,st=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,T,R);else{let V=cm(s,T,"vertex"),Q=cm(s,R,"fragment");be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+V+`
`+Q)}else q!==""?_e("WebGLProgram: Program Info Log:",q):(K===""||$==="")&&(st=!1);st&&(P.diagnostics={runnable:X,programLog:q,vertexShader:{log:K,prefix:y},fragmentShader:{log:$,prefix:g}})}s.deleteShader(T),s.deleteShader(R),_=new To(s,m),w=Ev(s,m)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,xv)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_v++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=R,this}var Bv=0,md=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new gd(t),e.set(t,i)),i}},gd=class{constructor(t){this.id=Bv++,this.code=t,this.usedTimes=0}};function kv(n){return n===Qs||n===Va||n===Ga}function Vv(n,t,e,i,s,r){let o=new Sa,c=new md,a=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return a.add(_),_===0?"uv":`uv${_}`}function m(_,w,D,P,F,k){let O=P.fog,q=F.geometry,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=t.get(_.envMap||K,$),st=f[_.type],V=i.precision;_.precision!==null&&(V=i.getMaxPrecision(_.precision),V!==_.precision&&_e("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let Q=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,At=Q!==void 0?Q.length:0,wt=0;q.morphAttributes.position!==void 0&&(wt=1),q.morphAttributes.normal!==void 0&&(wt=2),q.morphAttributes.color!==void 0&&(wt=3);let Jt,nt,L,ht;if(st){let Ut=ns[st];Jt=Ut.vertexShader,nt=Ut.fragmentShader}else{Jt=_.vertexShader,nt=_.fragmentShader;let Ut=c.getVertexShaderStage(_),xe=c.getFragmentShaderStage(_);c.update(_,Ut,xe),L=Ut.id,ht=xe.id}let yt=n.getRenderTarget(),gt=n.state.buffers.depth.getReversed(),H=F.isInstancedMesh===!0,Gt=F.isBatchedMesh===!0,Yt=!!_.map,Mt=!!_.matcap,Xt=!!X,It=Xt&&X.isPMREMTexture===!0,ee=!!_.aoMap,Kt=!!_.lightMap,ne=!!_.bumpMap&&_.wireframe===!1,Qt=!!_.normalMap,ve=!!_.displacementMap,ie=!!_.emissiveMap,Vt=!!_.metalnessMap,Ae=!!_.roughnessMap,me=_.anisotropy>0,U=_.clearcoat>0,ye=_.diffuseRoughness>0,ge=_.dispersion>0,de=_.retroreflectivity>0,xt=_.iridescence>0,pe=_.sheen>0,se=_.transmission>0,re=me&&!!_.anisotropyMap,C=U&&!!_.clearcoatMap,u=U&&!!_.clearcoatNormalMap,Y=U&&!!_.clearcoatRoughnessMap,_t=ye&&!!_.diffuseRoughnessMap,dt=xt&&!!_.iridescenceMap,Rt=xt&&!!_.iridescenceThicknessMap,mt=pe&&!!_.sheenColorMap,ot=pe&&!!_.sheenRoughnessMap,ut=!!_.specularMap,St=!!_.specularColorMap,kt=!!_.specularIntensityMap,I=se&&!!_.transmissionMap,rt=se&&!!_.thicknessMap,lt=!!_.gradientMap,Tt=!!_.alphaMap,Dt=_.alphaTest>0,Nt=!!_.alphaHash,ae=!!_.extensions,vt=ji;_.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(vt=n.toneMapping);let Et=It?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Ht={shaderID:st,shaderType:_.type,shaderName:_.name,vertexShader:Jt,fragmentShader:nt,defines:_.defines,customVertexShaderID:L,customFragmentShaderID:ht,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:Gt,batchingColor:Gt&&F._colorsTexture!==null,instancing:H,instancingColor:H&&F.instanceColor!==null,instancingMorph:H&&F.morphTexture!==null,outputColorSpace:yt===null?n.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Yt,matcap:Mt,envMap:Xt,envMapMode:Xt&&X.mapping,envMapPMREM:It,envMapMaxLod:It?Et.length-1:null,envMapSize:It?Et[0].width:null,aoMap:ee,lightMap:Kt,bumpMap:ne,normalMap:Qt,displacementMap:ve,emissiveMap:ie,normalMapObjectSpace:Qt&&_.normalMapType===Np,normalMapTangentSpace:Qt&&_.normalMapType===Qu,packedNormalMap:Qt&&_.normalMapType===Qu&&kv(_.normalMap.format),metalnessMap:Vt,roughnessMap:Ae,anisotropy:me,anisotropyMap:re,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:u,clearcoatRoughnessMap:Y,diffuseRoughness:ye,diffuseRoughnessMap:_t,dispersion:ge,retroreflection:de,iridescence:xt,iridescenceMap:dt,iridescenceThicknessMap:Rt,sheen:pe,sheenColorMap:mt,sheenRoughnessMap:ot,specularMap:ut,specularColorMap:St,specularIntensityMap:kt,transmission:se,transmissionMap:I,thicknessMap:rt,gradientMap:lt,opaque:_.transparent===!1&&_.blending===bo&&_.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Dt,alphaHash:Nt,combine:_.combine,mapUv:Yt&&p(_.map.channel),aoMapUv:ee&&p(_.aoMap.channel),lightMapUv:Kt&&p(_.lightMap.channel),bumpMapUv:ne&&p(_.bumpMap.channel),normalMapUv:Qt&&p(_.normalMap.channel),displacementMapUv:ve&&p(_.displacementMap.channel),emissiveMapUv:ie&&p(_.emissiveMap.channel),metalnessMapUv:Vt&&p(_.metalnessMap.channel),roughnessMapUv:Ae&&p(_.roughnessMap.channel),anisotropyMapUv:re&&p(_.anisotropyMap.channel),clearcoatMapUv:C&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:u&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:ot&&p(_.sheenRoughnessMap.channel),specularMapUv:ut&&p(_.specularMap.channel),specularColorMapUv:St&&p(_.specularColorMap.channel),specularIntensityMapUv:kt&&p(_.specularIntensityMap.channel),transmissionMapUv:I&&p(_.transmissionMap.channel),thicknessMapUv:rt&&p(_.thicknessMap.channel),alphaMapUv:Tt&&p(_.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Qt||me),vertexNormals:!!q.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!q.attributes.uv&&(Yt||Tt),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||q.attributes.normal===void 0&&Qt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:gt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:wt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:vt,decodeVideoTexture:Yt&&_.map.isVideoTexture===!0&&Oe.getTransfer(_.map.colorSpace)===$e,decodeVideoTextureEmissive:ie&&_.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(_.emissiveMap.colorSpace)===$e,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ai,flipSided:_.side===Kn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ae&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&_.extensions.multiDraw===!0||Gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ht.vertexUv1s=a.has(1),Ht.vertexUv2s=a.has(2),Ht.vertexUv3s=a.has(3),a.clear(),Ht}function y(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)w.push(D),w.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(g(w,_),x(w,_)),w.push(_.customProgramCacheKey),w.join()}function g(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function x(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function b(_){let w=f[_.type],D;if(w){let P=ns[w];D=$p.clone(P.uniforms)}else D=_.uniforms;return D}function E(_,w){let D=h.get(w);return D!==void 0?++D.usedTimes:(D=new zv(n,w,_,s),l.push(D),h.set(w,D)),D}function T(_){if(--_.usedTimes===0){let w=l.indexOf(_);l[w]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){c.remove(_)}function S(){c.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:b,acquireProgram:E,releaseProgram:T,releaseShaderCache:R,programs:l,dispose:S}}function Gv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let c=n.get(o);return c===void 0&&(c={},n.set(o,c)),c}function i(o){n.delete(o)}function s(o,c,a){n.get(o)[c]=a}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Hv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function fm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function pm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function c(f,p,m,y,g,x){let b=n[t];return b===void 0?(b={id:f.id,object:f,geometry:p,material:m,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:x},n[t]=b):(b.id=f.id,b.object=f,b.geometry=p,b.material=m,b.materialVariant=o(f),b.groupOrder=y,b.renderOrder=f.renderOrder,b.z=g,b.group=x),t++,b}function a(f,p,m,y,g,x,b){b.reversedDepth===!0&&(g=-g);let E=c(f,p,m,y,g,x);m.transmission>0?i.push(E):m.transparent===!0?s.push(E):e.push(E)}function l(f,p,m,y,g,x){let b=c(f,p,m,y,g,x);m.transmission>0?i.unshift(b):m.transparent===!0?s.unshift(b):e.unshift(b)}function h(f,p){e.length>1&&e.sort(f||Hv),i.length>1&&i.sort(p||fm),s.length>1&&s.sort(p||fm)}function d(){for(let f=t,p=n.length;f<p;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:d,sort:h}}function Wv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new pm,n.set(i,[o])):s>=r.length?(o=new pm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function qv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new et,color:new Be};break;case"SpotLight":e={position:new et,direction:new et,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new et,color:new Be,distance:0,decay:0};break;case"HemisphereLight":e={direction:new et,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":e={color:new Be,position:new et,halfWidth:new et,halfHeight:new et};break}return n[t.id]=e,e}}}function Xv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var $v=0;function Yv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Jv(n){let t=new qv,e=Xv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new et,r=new en,o=new en;function c(l){let h=0,d=0,f=0,p=0,m=0,y=0,g=0,x=0,b=0,E=0,T=0,R=0,S=0,_=0,w=0,D=0;l.sort(Yv);for(let F=0,k=l.length;F<k;F++){let O=l[F],q=O.color,K=O.intensity,$=O.distance,X=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Qs?X=O.shadow.map.texture:X=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=q.r*K,d+=q.g*K,f+=q.b*K;else if(O.isSunLight){let st=t.get(O);if(st.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let V=O.shadow,Q=e.get(O);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[m]=Q,i.sunShadowMap[m]=X;let At=V.getViewportCount();for(let wt=0;wt<At;wt++)i.sunShadowMatrix[y+wt]=V.getMatrix(wt),i.sunShadowCascade[y+wt]=V._cascadeData[wt];y+=At,m++}i.sun[p]=st,p++}else if(O.isDirectionalLight){let st=t.get(O);if(st.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let V=O.shadow,Q=e.get(O);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,i.directionalShadow[g]=Q,i.directionalShadowMap[g]=X,i.directionalShadowMatrix[g]=O.shadow.matrix,R++}i.directional[g]=st,g++}else if(O.isSpotLight){let st=t.get(O);st.position.setFromMatrixPosition(O.matrixWorld),st.color.copy(q).multiplyScalar(K),st.distance=$,st.coneCos=Math.cos(O.angle),st.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),st.decay=O.decay,i.spot[b]=st;let V=O.shadow;if(O.map&&(i.spotLightMap[w]=O.map,w++,V.updateMatrices(O),O.castShadow&&D++),i.spotLightMatrix[b]=V.matrix,O.castShadow){let Q=e.get(O);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,i.spotShadow[b]=Q,i.spotShadowMap[b]=X,_++}b++}else if(O.isRectAreaLight){let st=t.get(O);st.color.copy(q).multiplyScalar(K),st.halfWidth.set(O.width*.5,0,0),st.halfHeight.set(0,O.height*.5,0),i.rectArea[E]=st,E++}else if(O.isPointLight){let st=t.get(O);if(st.color.copy(O.color).multiplyScalar(O.intensity),st.distance=O.distance,st.decay=O.decay,O.castShadow){let V=O.shadow,Q=e.get(O);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,Q.shadowCameraNear=V.camera.near,Q.shadowCameraFar=V.camera.far,i.pointShadow[x]=Q,i.pointShadowMap[x]=X,i.pointShadowMatrix[x]=O.shadow.matrix,S++}i.point[x]=st,x++}else if(O.isHemisphereLight){let st=t.get(O);st.skyColor.copy(O.color).multiplyScalar(K),st.groundColor.copy(O.groundColor).multiplyScalar(K),i.hemi[T]=st,T++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Zt.LTC_FLOAT_1,i.rectAreaLTC2=Zt.LTC_FLOAT_2):(i.rectAreaLTC1=Zt.LTC_HALF_1,i.rectAreaLTC2=Zt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let P=i.hash;(P.sunLength!==p||P.directionalLength!==g||P.pointLength!==x||P.spotLength!==b||P.rectAreaLength!==E||P.hemiLength!==T||P.numSunShadows!==m||P.numDirectionalShadows!==R||P.numPointShadows!==S||P.numSpotShadows!==_||P.numSpotMaps!==w)&&(i.sun.length=p,i.directional.length=g,i.spot.length=b,i.rectArea.length=E,i.point.length=x,i.hemi.length=T,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-D,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=D,P.sunLength=p,P.directionalLength=g,P.pointLength=x,P.spotLength=b,P.rectAreaLength=E,P.hemiLength=T,P.numSunShadows=m,P.numDirectionalShadows=R,P.numPointShadows=S,P.numSpotShadows=_,P.numSpotMaps=w,i.version=$v++)}function a(l,h){let d=0,f=0,p=0,m=0,y=0,g=0,x=h.matrixWorldInverse;for(let b=0,E=l.length;b<E;b++){let T=l[b];if(T.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(x),d++}else if(T.isDirectionalLight){let R=i.directional[f];R.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),f++}else if(T.isSpotLight){let R=i.spot[m];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),m++}else if(T.isRectAreaLight){let R=i.rectArea[y];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(x),o.identity(),r.copy(T.matrixWorld),r.premultiply(x),o.extractRotation(r),R.halfWidth.set(T.width*.5,0,0),R.halfHeight.set(0,T.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),y++}else if(T.isPointLight){let R=i.point[p];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(x),p++}else if(T.isHemisphereLight){let R=i.hemi[g];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(x),g++}}}return{setup:c,setupView:a,state:i}}function mm(n){let t=new Jv(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function c(d){i.push(d)}function a(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:c}}function Zv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),c;return o===void 0?(c=new mm(n),t.set(s,[c])):r>=o.length?(c=new mm(n),o.push(c)):c=o[r],c}function i(){t=new WeakMap}return{get:e,dispose:i}}var Kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qv=`uniform sampler2D shadow_pass;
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
}`,jv=[new et(1,0,0),new et(-1,0,0),new et(0,1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1)],ty=[new et(0,-1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1),new et(0,-1,0),new et(0,-1,0)],gm=new en,qa=new et,ld=new et;function ey(n,t,e){let i=new Ar,s=new Ue,r=new Ue,o=new Ke,c=new Tl,a=new El,l={},h=e.maxTextureSize,d={[Zs]:Kn,[Kn]:Zs,[Ai]:Ai},f=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:Kv,fragmentShader:Qv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Cn;m.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ln(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=La;let x=this.type;this.render=function(S,_,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===fp&&(_e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=La);let D=n.getRenderTarget(),P=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Ss),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let O=x!==this.type;O&&_.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(K=>K.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,K=S.length;q<K;q++){let $=S[q],X=$.shadow;if(X===void 0){_e("WebGLShadowMap:",$,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let st=X.getFrameExtents();s.multiply(st),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,X.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=V,X.map===null||O===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===So){if($.isPointLight){_e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new mi(s.x,s.y,{format:Qs,type:xi,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),X.map.texture.name=$.name+".shadowMap",X.map.depthTexture=new Ms(s.x,s.y,si),X.map.depthTexture.name=$.name+".shadowMapDepth",X.map.depthTexture.format=Zi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=gn,X.map.depthTexture.magFilter=gn}else $.isPointLight?(X.map=new $a(s.x),X.map.depthTexture=new Ea(s.x,zi)):(X.map=new mi(s.x,s.y),X.map.depthTexture=new Ms(s.x,s.y,zi)),X.map.depthTexture.name=$.name+".shadowMap",X.map.depthTexture.format=Zi,this.type===La?(X.map.depthTexture.compareFunction=V?td:ju,X.map.depthTexture.minFilter=Bn,X.map.depthTexture.magFilter=Bn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=gn,X.map.depthTexture.magFilter=gn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let Q=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();$.isPointLight!==!0&&X.updateMatrices($,w);let At=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:w.layers;for(let wt=0;wt<Q;wt++){let Jt=X.getCamera(wt);if($.isPointLight){let nt=X.camera,L=X.matrix,ht=$.distance||nt.far;ht!==nt.far&&(nt.far=ht,nt.updateProjectionMatrix()),qa.setFromMatrixPosition($.matrixWorld),nt.position.copy(qa),ld.copy(nt.position),ld.add(jv[wt]),nt.up.copy(ty[wt]),nt.lookAt(ld),nt.updateMatrixWorld(),L.makeTranslation(-qa.x,-qa.y,-qa.z),gm.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),X._frustum.setFromProjectionMatrix(gm,nt.coordinateSystem,nt.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,wt),n.clear();else{wt===0&&(n.setRenderTarget(X.map),n.clear());let nt=X.getViewport(wt);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),k.viewport(o)}i=X.getFrustum(wt),T(_,w,Jt,$,At,this.type)}X.isPointLightShadow!==!0&&this.type===So&&b(X,w),X.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(D,P,F)};function b(S,_){let w=t.update(y);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new mi(s.x,s.y,{format:Qs,type:xi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(_,null,w,f,y,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(_,null,w,p,y,null)}function E(S,_,w,D){let P=null,F=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)P=F;else if(P=w.isPointLight===!0?a:c,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let k=P.uuid,O=_.uuid,q=l[k];q===void 0&&(q={},l[k]=q);let K=q[O];K===void 0&&(K=P.clone(),q[O]=K,_.addEventListener("dispose",R)),P=K}if(P.visible=_.visible,P.wireframe=_.wireframe,D===So?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:d[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let k=n.properties.get(P);k.light=w}return P}function T(S,_,w,D,P,F){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===So)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let q=t.update(S),K=S.material;if(Array.isArray(K)){let $=q.groups;for(let X=0,st=$.length;X<st;X++){let V=$[X],Q=K[V.materialIndex];if(Q&&Q.visible){let At=E(S,Q,D,F);S.onBeforeShadow(n,S,_,w,q,At,V),n.renderBufferDirect(w,null,q,At,S,V),S.onAfterShadow(n,S,_,w,q,At,V)}}}else if(K.visible){let $=E(S,K,D,F);S.onBeforeShadow(n,S,_,w,q,$,null),n.renderBufferDirect(w,null,q,$,S,null),S.onAfterShadow(n,S,_,w,q,$,null)}}let O=S.children;for(let q=0,K=O.length;q<K;q++)T(O[q],_,w,D,P,F)}function R(S){S.target.removeEventListener("dispose",R);for(let w in l){let D=l[w],P=S.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function ny(n,t){function e(){let I=!1,rt=new Ke,lt=null,Tt=new Ke(0,0,0,0);return{setMask:function(Dt){lt!==Dt&&!I&&(n.colorMask(Dt,Dt,Dt,Dt),lt=Dt)},setLocked:function(Dt){I=Dt},setClear:function(Dt,Nt,ae,vt,Et){Et===!0&&(Dt*=vt,Nt*=vt,ae*=vt),rt.set(Dt,Nt,ae,vt),Tt.equals(rt)===!1&&(n.clearColor(Dt,Nt,ae,vt),Tt.copy(rt))},reset:function(){I=!1,lt=null,Tt.set(-1,0,0,0)}}}function i(){let I=!1,rt=!1,lt=null,Tt=null,Dt=null;return{setReversed:function(Nt){if(rt!==Nt){let ae=t.get("EXT_clip_control");Nt?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),rt=Nt;let vt=Dt;Dt=null,this.setClear(vt)}},getReversed:function(){return rt},setTest:function(Nt){Nt?gt(n.DEPTH_TEST):H(n.DEPTH_TEST)},setMask:function(Nt){lt!==Nt&&!I&&(n.depthMask(Nt),lt=Nt)},setFunc:function(Nt){if(rt&&(Nt=qp[Nt]),Tt!==Nt){switch(Nt){case ol:n.depthFunc(n.NEVER);break;case al:n.depthFunc(n.ALWAYS);break;case cl:n.depthFunc(n.LESS);break;case ho:n.depthFunc(n.LEQUAL);break;case ll:n.depthFunc(n.EQUAL);break;case hl:n.depthFunc(n.GEQUAL);break;case ul:n.depthFunc(n.GREATER);break;case dl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Tt=Nt}},setLocked:function(Nt){I=Nt},setClear:function(Nt){Dt!==Nt&&(Dt=Nt,rt&&(Nt=1-Nt),n.clearDepth(Nt))},reset:function(){I=!1,lt=null,Tt=null,Dt=null,rt=!1}}}function s(){let I=!1,rt=null,lt=null,Tt=null,Dt=null,Nt=null,ae=null,vt=null,Et=null;return{setTest:function(Ht){I||(Ht?gt(n.STENCIL_TEST):H(n.STENCIL_TEST))},setMask:function(Ht){rt!==Ht&&!I&&(n.stencilMask(Ht),rt=Ht)},setFunc:function(Ht,Ut,xe){(lt!==Ht||Tt!==Ut||Dt!==xe)&&(n.stencilFunc(Ht,Ut,xe),lt=Ht,Tt=Ut,Dt=xe)},setOp:function(Ht,Ut,xe){(Nt!==Ht||ae!==Ut||vt!==xe)&&(n.stencilOp(Ht,Ut,xe),Nt=Ht,ae=Ut,vt=xe)},setLocked:function(Ht){I=Ht},setClear:function(Ht){Et!==Ht&&(n.clearStencil(Ht),Et=Ht)},reset:function(){I=!1,rt=null,lt=null,Tt=null,Dt=null,Nt=null,ae=null,vt=null,Et=null}}}let r=new e,o=new i,c=new s,a={},l=new WeakMap,h={},d={},f={},p=new WeakMap,m=[],y=null,g=!1,x=null,b=null,E=null,T=null,R=null,S=null,_=null,w=new Be(0,0,0),D=0,P=!1,F=null,k=null,O=null,q=null,K=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,st=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=st>=1):V.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=st>=2);let Q=null,At={},wt=n.getParameter(n.SCISSOR_BOX),Jt=n.getParameter(n.VIEWPORT),nt=new Ke().fromArray(wt),L=new Ke().fromArray(Jt);function ht(I,rt,lt,Tt){let Dt=new Uint8Array(4),Nt=n.createTexture();n.bindTexture(I,Nt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ae=0;ae<lt;ae++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(rt,0,n.RGBA,1,1,Tt,0,n.RGBA,n.UNSIGNED_BYTE,Dt):n.texImage2D(rt+ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Dt);return Nt}let yt={};yt[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),yt[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),yt[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),gt(n.DEPTH_TEST),o.setFunc(ho),Qt(!1),ve(Iu),gt(n.CULL_FACE),Kt(Ss);function gt(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function H(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Gt(I,rt){return I===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===rt&&f[n.READ_FRAMEBUFFER]===rt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,rt),f[n.DRAW_FRAMEBUFFER]=rt,f[n.READ_FRAMEBUFFER]=rt,!0):f[I]===rt?!1:(n.bindFramebuffer(I,rt),f[I]=rt,!0)}function Yt(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),f[I]||null}function Mt(I,rt){let lt=m,Tt=!1;if(I){lt=p.get(rt),lt===void 0&&(lt=[],p.set(rt,lt));let Dt=I.textures;if(lt.length!==Dt.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let Nt=0,ae=Dt.length;Nt<ae;Nt++)lt[Nt]=n.COLOR_ATTACHMENT0+Nt;lt.length=Dt.length,Tt=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,Tt=!0);Tt&&n.drawBuffers(lt)}function Xt(I){return y!==I?(n.useProgram(I),y=I,!0):!1}let It={[Er]:n.FUNC_ADD,[pp]:n.FUNC_SUBTRACT,[mp]:n.FUNC_REVERSE_SUBTRACT};It[gp]=n.MIN,It[xp]=n.MAX;let ee={[_p]:n.ZERO,[Da]:n.ONE,[vp]:n.SRC_COLOR,[Uu]:n.SRC_ALPHA,[Ap]:n.SRC_ALPHA_SATURATE,[bp]:n.DST_COLOR,[Mp]:n.DST_ALPHA,[yp]:n.ONE_MINUS_SRC_COLOR,[Na]:n.ONE_MINUS_SRC_ALPHA,[wp]:n.ONE_MINUS_DST_COLOR,[Sp]:n.ONE_MINUS_DST_ALPHA,[Tp]:n.CONSTANT_COLOR,[Ep]:n.ONE_MINUS_CONSTANT_COLOR,[Rp]:n.CONSTANT_ALPHA,[Cp]:n.ONE_MINUS_CONSTANT_ALPHA};function Kt(I,rt,lt,Tt,Dt,Nt,ae,vt,Et,Ht){if(I===Ss){g===!0&&(H(n.BLEND),g=!1);return}if(g===!1&&(gt(n.BLEND),g=!0),I!==kl){if(I!==x||Ht!==P){if((b!==Er||R!==Er)&&(n.blendEquation(n.FUNC_ADD),b=Er,R=Er),Ht)switch(I){case bo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lu:n.blendFunc(n.ONE,n.ONE);break;case Du:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:be("WebGLState: Invalid blending: ",I);break}else switch(I){case bo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Du:be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nu:be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:be("WebGLState: Invalid blending: ",I);break}E=null,T=null,S=null,_=null,w.set(0,0,0),D=0,x=I,P=Ht}return}Dt=Dt||rt,Nt=Nt||lt,ae=ae||Tt,(rt!==b||Dt!==R)&&(n.blendEquationSeparate(It[rt],It[Dt]),b=rt,R=Dt),(lt!==E||Tt!==T||Nt!==S||ae!==_)&&(n.blendFuncSeparate(ee[lt],ee[Tt],ee[Nt],ee[ae]),E=lt,T=Tt,S=Nt,_=ae),(vt.equals(w)===!1||Et!==D)&&(n.blendColor(vt.r,vt.g,vt.b,Et),w.copy(vt),D=Et),x=I,P=!1}function ne(I,rt){I.side===Ai?H(n.CULL_FACE):gt(n.CULL_FACE);let lt=I.side===Kn;rt&&(lt=!lt),Qt(lt),I.blending===bo&&I.transparent===!1?Kt(Ss):Kt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let Tt=I.stencilWrite;c.setTest(Tt),Tt&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Vt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?gt(n.SAMPLE_ALPHA_TO_COVERAGE):H(n.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(I){F!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),F=I)}function ve(I){I!==up?(gt(n.CULL_FACE),I!==k&&(I===Iu?n.cullFace(n.BACK):I===dp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):H(n.CULL_FACE),k=I}function ie(I){I!==O&&(X&&n.lineWidth(I),O=I)}function Vt(I,rt,lt){I?(gt(n.POLYGON_OFFSET_FILL),(q!==rt||K!==lt)&&(q=rt,K=lt,o.getReversed()&&(rt=-rt,lt=-lt),n.polygonOffset(rt,lt))):H(n.POLYGON_OFFSET_FILL)}function Ae(I){I?gt(n.SCISSOR_TEST):H(n.SCISSOR_TEST)}function me(I){I===void 0&&(I=n.TEXTURE0+$-1),Q!==I&&(n.activeTexture(I),Q=I)}function U(I,rt,lt){lt===void 0&&(Q===null?lt=n.TEXTURE0+$-1:lt=Q);let Tt=At[lt];Tt===void 0&&(Tt={type:void 0,texture:void 0},At[lt]=Tt),(Tt.type!==I||Tt.texture!==rt)&&(Q!==lt&&(n.activeTexture(lt),Q=lt),n.bindTexture(I,rt||yt[I]),Tt.type=I,Tt.texture=rt)}function ye(){let I=At[Q];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ge(){try{n.compressedTexImage2D(...arguments)}catch(I){be("WebGLState:",I)}}function de(){try{n.compressedTexImage3D(...arguments)}catch(I){be("WebGLState:",I)}}function xt(){try{n.texSubImage2D(...arguments)}catch(I){be("WebGLState:",I)}}function pe(){try{n.texSubImage3D(...arguments)}catch(I){be("WebGLState:",I)}}function se(){try{n.compressedTexSubImage2D(...arguments)}catch(I){be("WebGLState:",I)}}function re(){try{n.compressedTexSubImage3D(...arguments)}catch(I){be("WebGLState:",I)}}function C(){try{n.texStorage2D(...arguments)}catch(I){be("WebGLState:",I)}}function u(){try{n.texStorage3D(...arguments)}catch(I){be("WebGLState:",I)}}function Y(){try{n.texImage2D(...arguments)}catch(I){be("WebGLState:",I)}}function _t(){try{n.texImage3D(...arguments)}catch(I){be("WebGLState:",I)}}function dt(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function Rt(I,rt){d[I]!==rt&&(n.pixelStorei(I,rt),d[I]=rt)}function mt(I){nt.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),nt.copy(I))}function ot(I){L.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),L.copy(I))}function ut(I,rt){let lt=l.get(rt);lt===void 0&&(lt=new WeakMap,l.set(rt,lt));let Tt=lt.get(I);Tt===void 0&&(Tt=n.getUniformBlockIndex(rt,I.name),n.uniformBlockBinding(rt,Tt,Tt),lt.set(I,Tt))}function St(I,rt,lt){let Dt=l.get(rt).get(I);a[Dt]!==lt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Dt,lt),a[Dt]=lt)}function kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,At={},f={},a={},p=new WeakMap,m=[],y=null,g=!1,x=null,b=null,E=null,T=null,R=null,S=null,_=null,w=new Be(0,0,0),D=0,P=!1,F=null,k=null,O=null,q=null,K=null,nt.set(0,0,n.canvas.width,n.canvas.height),L.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:gt,disable:H,bindFramebuffer:Gt,getBoundFramebuffer:Yt,drawBuffers:Mt,useProgram:Xt,setBlending:Kt,setMaterial:ne,setFlipSided:Qt,setCullFace:ve,setLineWidth:ie,setPolygonOffset:Vt,setScissorTest:Ae,activeTexture:me,bindTexture:U,unbindTexture:ye,compressedTexImage2D:ge,compressedTexImage3D:de,texImage2D:Y,texImage3D:_t,pixelStorei:Rt,getParameter:dt,updateUBOMapping:ut,uniformBlockBinding:St,texStorage2D:C,texStorage3D:u,texSubImage2D:xt,texSubImage3D:pe,compressedTexSubImage2D:se,compressedTexSubImage3D:re,scissor:mt,viewport:ot,reset:kt}}function iy(n,t,e,i,s,r,o){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ue,h=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,y=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,u){return g?new OffscreenCanvas(C,u):ya("canvas")}function b(C,u,Y){let _t=1,dt=re(C);if((dt.width>Y||dt.height>Y)&&(_t=Y/Math.max(dt.width,dt.height)),_t<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Rt=Math.floor(_t*dt.width),mt=Math.floor(_t*dt.height);f===void 0&&(f=x(Rt,mt));let ot=u?x(Rt,mt):f;return ot.width=Rt,ot.height=mt,ot.getContext("2d").drawImage(C,0,0,Rt,mt),_e("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Rt+"x"+mt+")."),ot}else return"data"in C&&_e("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),C;return C}function E(C){return C.type===si&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function T(C){n.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(C,u,Y,_t,dt,Rt=!1){if(C!==null){if(n[C]!==void 0)return n[C];_e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let mt;_t&&(mt=t.get("EXT_texture_norm16"),mt||_e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=u;if(u===n.RED&&(Y===n.FLOAT&&(ot=n.R32F),Y===n.HALF_FLOAT&&(ot=n.R16F),Y===n.UNSIGNED_BYTE&&(ot=n.R8),Y===n.UNSIGNED_SHORT&&mt&&(ot=mt.R16_EXT),Y===n.SHORT&&mt&&(ot=mt.R16_SNORM_EXT)),u===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ot=n.R8UI),Y===n.UNSIGNED_SHORT&&(ot=n.R16UI),Y===n.UNSIGNED_INT&&(ot=n.R32UI),Y===n.BYTE&&(ot=n.R8I),Y===n.SHORT&&(ot=n.R16I),Y===n.INT&&(ot=n.R32I)),u===n.RG&&(Y===n.FLOAT&&(ot=n.RG32F),Y===n.HALF_FLOAT&&(ot=n.RG16F),Y===n.UNSIGNED_BYTE&&(ot=n.RG8),Y===n.UNSIGNED_SHORT&&mt&&(ot=mt.RG16_EXT),Y===n.SHORT&&mt&&(ot=mt.RG16_SNORM_EXT)),u===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ot=n.RG8UI),Y===n.UNSIGNED_SHORT&&(ot=n.RG16UI),Y===n.UNSIGNED_INT&&(ot=n.RG32UI),Y===n.BYTE&&(ot=n.RG8I),Y===n.SHORT&&(ot=n.RG16I),Y===n.INT&&(ot=n.RG32I)),u===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ot=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(ot=n.RGB16UI),Y===n.UNSIGNED_INT&&(ot=n.RGB32UI),Y===n.BYTE&&(ot=n.RGB8I),Y===n.SHORT&&(ot=n.RGB16I),Y===n.INT&&(ot=n.RGB32I)),u===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ot=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(ot=n.RGBA16UI),Y===n.UNSIGNED_INT&&(ot=n.RGBA32UI),Y===n.BYTE&&(ot=n.RGBA8I),Y===n.SHORT&&(ot=n.RGBA16I),Y===n.INT&&(ot=n.RGBA32I)),u===n.RGB&&(Y===n.UNSIGNED_SHORT&&mt&&(ot=mt.RGB16_EXT),Y===n.SHORT&&mt&&(ot=mt.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(ot=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(ot=n.R11F_G11F_B10F)),u===n.RGBA){let ut=Rt?_a:Oe.getTransfer(dt);Y===n.FLOAT&&(ot=n.RGBA32F),Y===n.HALF_FLOAT&&(ot=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ot=ut===$e?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&mt&&(ot=mt.RGBA16_EXT),Y===n.SHORT&&mt&&(ot=mt.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function _(C,u){let Y;return C?u===null||u===zi||u===Rr?Y=n.DEPTH24_STENCIL8:u===si?Y=n.DEPTH32F_STENCIL8:u===wo&&(Y=n.DEPTH24_STENCIL8,_e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):u===null||u===zi||u===Rr?Y=n.DEPTH_COMPONENT24:u===si?Y=n.DEPTH_COMPONENT32F:u===wo&&(Y=n.DEPTH_COMPONENT16),Y}function w(C,u){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==gn&&C.minFilter!==Bn?Math.log2(Math.max(u.width,u.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?u.mipmaps.length:1}function D(C){let u=new WeakRef(C);i.get(C).__ref=u,m.add(u),y.register(C,u,u)}function P(C){let u=i.get(C).__ref;u!==void 0&&(m.delete(u),y.unregister(u))}function F(C){O(C.target)}function k(C){q(C.target)}function O(C){C.removeEventListener("dispose",F),P(C),$(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function q(C){C.removeEventListener("dispose",k),P(C),st(C)}function K(){for(let C of m){let u=C.deref();u!==void 0&&(u.isRenderTarget===!0?q(u):O(u))}m.clear(),d.clear()}function $(C){let u=i.get(C);if(u.__webglInit===void 0)return;let Y=C.source,_t=p.get(Y);if(_t){let dt=_t[u.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&X(C),Object.keys(_t).length===0&&p.delete(Y)}i.remove(C)}function X(C){let u=i.get(C);n.deleteTexture(u.__webglTexture);let Y=C.source,_t=p.get(Y);delete _t[u.__cacheKey],o.memory.textures--}function st(C){let u=i.get(C);u.__depthDisposeCallback&&u.__depthDisposeCallback();let Y=C.depthTexture;if(Y&&Y.renderTarget===C&&O(Y),C.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(u.__webglFramebuffer[dt]))for(let Rt=0;Rt<u.__webglFramebuffer[dt].length;Rt++)n.deleteFramebuffer(u.__webglFramebuffer[dt][Rt]);else n.deleteFramebuffer(u.__webglFramebuffer[dt]);u.__webglDepthbuffer&&n.deleteRenderbuffer(u.__webglDepthbuffer[dt])}else{if(Array.isArray(u.__webglFramebuffer))for(let dt=0;dt<u.__webglFramebuffer.length;dt++)n.deleteFramebuffer(u.__webglFramebuffer[dt]);else n.deleteFramebuffer(u.__webglFramebuffer);if(u.__webglDepthbuffer&&n.deleteRenderbuffer(u.__webglDepthbuffer),u.__webglMultisampledFramebuffer&&n.deleteFramebuffer(u.__webglMultisampledFramebuffer),u.__webglColorRenderbuffer)for(let dt=0;dt<u.__webglColorRenderbuffer.length;dt++)u.__webglColorRenderbuffer[dt]&&n.deleteRenderbuffer(u.__webglColorRenderbuffer[dt]);u.__webglDepthRenderbuffer&&n.deleteRenderbuffer(u.__webglDepthRenderbuffer)}let _t=C.textures;for(let dt=0,Rt=_t.length;dt<Rt;dt++){let mt=i.get(_t[dt]);mt.__webglTexture&&(n.deleteTexture(mt.__webglTexture),o.memory.textures--),i.remove(_t[dt])}i.remove(C)}let V=0;function Q(){V=0}function At(){return V}function wt(C){V=C}function Jt(){let C=V;return C>=s.maxTextures&&_e("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function nt(C){let u=[];return u.push(C.wrapS),u.push(C.wrapT),u.push(C.wrapR||0),u.push(C.magFilter),u.push(C.minFilter),u.push(C.anisotropy),u.push(C.internalFormat),u.push(C.format),u.push(C.type),u.push(C.generateMipmaps),u.push(C.mipmapsAutoUpdate),u.push(C.premultiplyAlpha),u.push(C.flipY),u.push(C.unpackAlignment),u.push(C.colorSpace),u.join()}function L(C,u){let Y=i.get(C);if(C.isVideoTexture&&pe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Y.__version!==C.version){let _t=C.image;if(_t===null)_e("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)_e("WebGLRenderer: Texture marked for update but image is incomplete");else{Kt(Y,C,u);return}}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+u)}function ht(C,u){let Y=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){Kt(Y,C,u);return}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+u)}function yt(C,u){let Y=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){Kt(Y,C,u);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+u)}function gt(C,u){let Y=i.get(C);if(C.version>0&&Y.__version!==C.version){ne(Y,C,u);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+u)}let H={[br]:n.REPEAT,[Yi]:n.CLAMP_TO_EDGE,[fl]:n.MIRRORED_REPEAT},Gt={[gn]:n.NEAREST,[Vl]:n.NEAREST_MIPMAP_NEAREST,[qu]:n.NEAREST_MIPMAP_LINEAR,[Bn]:n.LINEAR,[Lp]:n.LINEAR_MIPMAP_NEAREST,[ws]:n.LINEAR_MIPMAP_LINEAR},Yt={[Fp]:n.NEVER,[ed]:n.ALWAYS,[Op]:n.LESS,[ju]:n.LEQUAL,[zp]:n.EQUAL,[td]:n.GEQUAL,[Bp]:n.GREATER,[kp]:n.NOTEQUAL};function Mt(C,u){let Y=u.magFilter,_t=u.minFilter;if(u.type===si&&u.format!==Zi&&u.format!==ts&&t.has("OES_texture_float_linear")===!1&&((Y!==gn||_t!==gn&&_t!==Vl)&&Ji("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=gn,_t=_t!==gn&&_t!==Bn&&u.mipmaps.length>0?Vl:gn),n.texParameteri(C,n.TEXTURE_WRAP_S,H[u.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,H[u.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,H[u.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Gt[Y]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Gt[_t]),u.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Yt[u.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(u.magFilter===gn||u.minFilter!==qu&&u.minFilter!==ws||u.type===si&&t.has("OES_texture_float_linear")===!1)return;if(u.anisotropy>1||i.get(u).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(u.anisotropy,s.getMaxAnisotropy())),i.get(u).__currentAnisotropy=u.anisotropy}}}function Xt(C,u){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,u.addEventListener("dispose",F),D(u));let _t=u.source,dt=p.get(_t);dt===void 0&&(dt={},p.set(_t,dt));let Rt=nt(u);if(Rt!==C.__cacheKey){dt[Rt]===void 0&&(dt[Rt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),dt[Rt].usedTimes++;let mt=dt[C.__cacheKey];mt!==void 0&&(dt[C.__cacheKey].usedTimes--,mt.usedTimes===0&&X(u)),C.__cacheKey=Rt,C.__webglTexture=dt[Rt].texture}return Y}function It(C,u,Y){return Math.floor(Math.floor(C/Y)/u)}function ee(C,u,Y,_t){let Rt=C.updateRanges;if(Rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,u.width,u.height,Y,_t,u.data);else{Rt.sort((kt,I)=>kt.start-I.start);let mt=0;for(let kt=1;kt<Rt.length;kt++){let I=Rt[mt],rt=Rt[kt],lt=I.start+I.count,Tt=It(rt.start,u.width,4),Dt=It(I.start,u.width,4);rt.start<=lt+1&&Tt===Dt&&It(rt.start+rt.count-1,u.width,4)===Tt?I.count=Math.max(I.count,rt.start+rt.count-I.start):(++mt,Rt[mt]=rt)}Rt.length=mt+1;let ot=e.getParameter(n.UNPACK_ROW_LENGTH),ut=e.getParameter(n.UNPACK_SKIP_PIXELS),St=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,u.width);for(let kt=0,I=Rt.length;kt<I;kt++){let rt=Rt[kt],lt=Math.floor(rt.start/4),Tt=Math.ceil(rt.count/4),Dt=lt%u.width,Nt=Math.floor(lt/u.width),ae=Tt,vt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Dt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(n.TEXTURE_2D,0,Dt,Nt,ae,vt,Y,_t,u.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ot),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,St)}}function Kt(C,u,Y){let _t=n.TEXTURE_2D;(u.isDataArrayTexture||u.isCompressedArrayTexture)&&(_t=n.TEXTURE_2D_ARRAY),u.isData3DTexture&&(_t=n.TEXTURE_3D);let dt=Xt(C,u),Rt=u.source;e.bindTexture(_t,C.__webglTexture,n.TEXTURE0+Y);let mt=i.get(Rt);if(Rt.version!==mt.__version||dt===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&u.image instanceof ImageBitmap)===!1){let vt=Oe.getPrimaries(Oe.workingColorSpace),Et=u.colorSpace===Bi?null:Oe.getPrimaries(u.colorSpace),Ht=u.colorSpace===Bi||vt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,u.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,u.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(n.UNPACK_ALIGNMENT,u.unpackAlignment);let ut=b(u.image,!1,s.maxTextureSize);ut=se(u,ut);let St=r.convert(u.format,u.colorSpace),kt=r.convert(u.type),I=S(u.internalFormat,St,kt,u.normalized,u.colorSpace,u.isVideoTexture);Mt(_t,u);let rt,lt=u.mipmaps,Tt=u.isVideoTexture!==!0,Dt=mt.__version===void 0||dt===!0,Nt=Rt.dataReady,ae=w(u,ut);if(u.isDepthTexture)I=_(u.format===ts,u.type),Dt&&(Tt?e.texStorage2D(n.TEXTURE_2D,1,I,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,I,ut.width,ut.height,0,St,kt,null));else if(u.isDataTexture)if(lt.length>0){Tt&&Dt&&e.texStorage2D(n.TEXTURE_2D,ae,I,lt[0].width,lt[0].height);for(let vt=0,Et=lt.length;vt<Et;vt++)rt=lt[vt],Tt?Nt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,rt.width,rt.height,St,kt,rt.data):e.texImage2D(n.TEXTURE_2D,vt,I,rt.width,rt.height,0,St,kt,rt.data);u.generateMipmaps=!1}else Tt?(Dt&&e.texStorage2D(n.TEXTURE_2D,ae,I,ut.width,ut.height),Nt&&ee(u,ut,St,kt)):e.texImage2D(n.TEXTURE_2D,0,I,ut.width,ut.height,0,St,kt,ut.data);else if(u.isCompressedTexture)if(u.isCompressedArrayTexture){Tt&&Dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ae,I,lt[0].width,lt[0].height,ut.depth);for(let vt=0,Et=lt.length;vt<Et;vt++)if(rt=lt[vt],u.format!==ri)if(St!==null)if(Tt){if(Nt)if(u.layerUpdates.size>0){let Ht=ad(rt.width,rt.height,u.format,u.type);for(let Ut of u.layerUpdates){let xe=rt.data.subarray(Ut*Ht/rt.data.BYTES_PER_ELEMENT,(Ut+1)*Ht/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,Ut,rt.width,rt.height,1,St,xe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,rt.width,rt.height,ut.depth,St,rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,vt,I,rt.width,rt.height,ut.depth,0,rt.data,0,0);else _e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Nt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,rt.width,rt.height,ut.depth,St,kt,rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,vt,I,rt.width,rt.height,ut.depth,0,St,kt,rt.data);u.layerUpdates.size>0&&u.clearLayerUpdates()}else{Tt&&Dt&&e.texStorage2D(n.TEXTURE_2D,ae,I,lt[0].width,lt[0].height);for(let vt=0,Et=lt.length;vt<Et;vt++)rt=lt[vt],u.format!==ri?St!==null?Tt?Nt&&e.compressedTexSubImage2D(n.TEXTURE_2D,vt,0,0,rt.width,rt.height,St,rt.data):e.compressedTexImage2D(n.TEXTURE_2D,vt,I,rt.width,rt.height,0,rt.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Nt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,rt.width,rt.height,St,kt,rt.data):e.texImage2D(n.TEXTURE_2D,vt,I,rt.width,rt.height,0,St,kt,rt.data)}else if(u.isDataArrayTexture)if(Tt){if(Dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ae,I,ut.width,ut.height,ut.depth),Nt)if(u.layerUpdates.size>0){let vt=ad(ut.width,ut.height,u.format,u.type);for(let Et of u.layerUpdates){let Ht=ut.data.subarray(Et*vt/ut.data.BYTES_PER_ELEMENT,(Et+1)*vt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Et,ut.width,ut.height,1,St,kt,Ht)}u.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,St,kt,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,I,ut.width,ut.height,ut.depth,0,St,kt,ut.data);else if(u.isData3DTexture)Tt?(Dt&&e.texStorage3D(n.TEXTURE_3D,ae,I,ut.width,ut.height,ut.depth),Nt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,St,kt,ut.data)):e.texImage3D(n.TEXTURE_3D,0,I,ut.width,ut.height,ut.depth,0,St,kt,ut.data);else if(u.isFramebufferTexture){if(Dt)if(Tt)e.texStorage2D(n.TEXTURE_2D,ae,I,ut.width,ut.height);else{let vt=ut.width,Et=ut.height;for(let Ht=0;Ht<ae;Ht++)e.texImage2D(n.TEXTURE_2D,Ht,I,vt,Et,0,St,kt,null),vt>>=1,Et>>=1}}else if(u.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let vt=n.canvas;if(vt.getAttribute("content")!=="drawable"&&vt.setAttribute("content","drawable"),ut.hasAttribute("drawable")||ut.setAttribute("drawable",""),ut.parentNode!==vt){vt.appendChild(ut),d.add(u),vt.onpaint=xe=>{let fe=xe.changedElements;for(let un of d)fe.includes(un.image)&&(un.needsUpdate=!0)},vt.requestPaint();return}let Et;try{Et=vt.getElementImageDefaultSize(ut)}catch(xe){if(xe.name!=="InvalidStateError")throw xe;vt.requestPaint();return}let Ht=Math.ceil(Et.width),Ut=Math.ceil(Et.height);if(Ht===0||Ut===0)return;(Dt||C.__width!==Ht||C.__height!==Ut)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ht,Ut,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Ht,C.__height=Ut),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ut,{width:Ht,height:Ut}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(lt.length>0){if(Tt&&Dt){let vt=re(lt[0]);e.texStorage2D(n.TEXTURE_2D,ae,I,vt.width,vt.height)}for(let vt=0,Et=lt.length;vt<Et;vt++)rt=lt[vt],Tt?Nt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,St,kt,rt):e.texImage2D(n.TEXTURE_2D,vt,I,St,kt,rt);u.generateMipmaps=!1}else if(Tt){if(Dt){let vt=re(ut);e.texStorage2D(n.TEXTURE_2D,ae,I,vt.width,vt.height)}Nt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St,kt,ut)}else e.texImage2D(n.TEXTURE_2D,0,I,St,kt,ut);E(u)&&u.mipmapsAutoUpdate===!0&&T(_t),mt.__version=Rt.version,u.onUpdate&&u.onUpdate(u)}C.__version=u.version}function ne(C,u,Y){if(u.image.length!==6)return;let _t=Xt(C,u),dt=u.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+Y);let Rt=i.get(dt);if(dt.version!==Rt.__version||_t===!0){e.activeTexture(n.TEXTURE0+Y);let mt=Oe.getPrimaries(Oe.workingColorSpace),ot=u.colorSpace===Bi?null:Oe.getPrimaries(u.colorSpace),ut=u.colorSpace===Bi||mt===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,u.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,u.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,u.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let St=u.isCompressedTexture||u.image[0].isCompressedTexture,kt=u.image[0]&&u.image[0].isDataTexture,I=[];for(let Ut=0;Ut<6;Ut++)!St&&!kt?I[Ut]=b(u.image[Ut],!0,s.maxCubemapSize):I[Ut]=kt?u.image[Ut].image:u.image[Ut],I[Ut]=se(u,I[Ut]);let rt=I[0],lt=r.convert(u.format,u.colorSpace),Tt=r.convert(u.type),Dt=S(u.internalFormat,lt,Tt,u.normalized,u.colorSpace),Nt=u.isVideoTexture!==!0,ae=Rt.__version===void 0||_t===!0,vt=dt.dataReady,Et=w(u,rt);Mt(n.TEXTURE_CUBE_MAP,u);let Ht;if(u.isDepthTexture){if(Dt=_(u.format===ts,u.type),ae)if(Nt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Dt,rt.width,rt.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Dt,rt.width,rt.height,0,lt,Tt,null)}else if(St){Nt&&ae&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,Dt,rt.width,rt.height);for(let Ut=0;Ut<6;Ut++){Ht=I[Ut].mipmaps;for(let xe=0;xe<Ht.length;xe++){let fe=Ht[xe];u.format!==ri?lt!==null?Nt?vt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,xe,0,0,fe.width,fe.height,lt,fe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,xe,Dt,fe.width,fe.height,0,fe.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,xe,0,0,fe.width,fe.height,lt,Tt,fe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,xe,Dt,fe.width,fe.height,0,lt,Tt,fe.data)}}}else{if(Ht=u.mipmaps,Nt&&ae){Ht.length>0&&Et++;let Ut=re(I[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,Dt,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(kt){Nt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,I[Ut].width,I[Ut].height,lt,Tt,I[Ut].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Dt,I[Ut].width,I[Ut].height,0,lt,Tt,I[Ut].data);for(let xe=0;xe<Ht.length;xe++){let un=Ht[xe].image[Ut].image;Nt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,xe+1,0,0,un.width,un.height,lt,Tt,un.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,xe+1,Dt,un.width,un.height,0,lt,Tt,un.data)}}else{Nt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,lt,Tt,I[Ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Dt,lt,Tt,I[Ut]);for(let xe=0;xe<Ht.length;xe++){let fe=Ht[xe];Nt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,xe+1,0,0,lt,Tt,fe.image[Ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,xe+1,Dt,lt,Tt,fe.image[Ut])}}}E(u)&&u.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),Rt.__version=dt.version,u.onUpdate&&u.onUpdate(u)}C.__version=u.version}function Qt(C,u,Y,_t,dt,Rt){let mt=r.convert(Y.format,Y.colorSpace),ot=r.convert(Y.type),ut=S(Y.internalFormat,mt,ot,Y.normalized,Y.colorSpace),St=i.get(u),kt=i.get(Y);if(kt.__renderTarget=u,!St.__hasExternalTextures){let I=Math.max(1,u.width>>Rt),rt=Math.max(1,u.height>>Rt);dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?e.texImage3D(dt,Rt,ut,I,rt,u.depth,0,mt,ot,null):e.texImage2D(dt,Rt,ut,I,rt,0,mt,ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),xt(u)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,dt,kt.__webglTexture,0,de(u)):(dt===n.TEXTURE_2D||dt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_t,dt,kt.__webglTexture,Rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(C,u,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,C),u.depthBuffer){let _t=u.depthTexture,dt=_t&&_t.isDepthTexture?_t.type:null,Rt=_(u.stencilBuffer,dt),mt=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xt(u)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de(u),Rt,u.width,u.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,de(u),Rt,u.width,u.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,u.width,u.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,C)}else{let _t=u.textures;for(let dt=0;dt<_t.length;dt++){let Rt=_t[dt],mt=r.convert(Rt.format,Rt.colorSpace),ot=r.convert(Rt.type),ut=S(Rt.internalFormat,mt,ot,Rt.normalized,Rt.colorSpace);xt(u)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de(u),ut,u.width,u.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,de(u),ut,u.width,u.height):n.renderbufferStorage(n.RENDERBUFFER,ut,u.width,u.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ie(C,u,Y){let _t=u.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(u.depthTexture&&u.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=i.get(u.depthTexture);dt.__renderTarget=u;let Rt=_t?u.depthTexture.image[0]:u.depthTexture.image;(!dt.__webglTexture||Rt.width!==u.width||Rt.height!==u.height)&&(Rt.width=u.width,Rt.height=u.height,u.depthTexture.needsUpdate=!0),_t?gt(u.depthTexture,0):L(u.depthTexture,0);let mt=dt.__webglTexture,ot=de(u),ut=_t?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,St=u.depthTexture.format===ts?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(u.depthTexture.format===Zi)xt(u)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,ut,mt,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,St,ut,mt,0);else if(u.depthTexture.format===ts)xt(u)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,ut,mt,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,St,ut,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vt(C){let u=i.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(u.__boundDepthTexture!==C.depthTexture){let _t=C.depthTexture;if(u.__depthDisposeCallback&&u.__depthDisposeCallback(),_t){let dt=()=>{delete u.__boundDepthTexture,delete u.__depthDisposeCallback,_t.removeEventListener("dispose",dt)};_t.addEventListener("dispose",dt),u.__depthDisposeCallback=dt}u.__boundDepthTexture=_t}if(C.depthTexture&&!u.__autoAllocateDepthBuffer)if(Y)for(let _t=0;_t<6;_t++)ie(u.__webglFramebuffer[_t],C,_t);else C.texture.mipmaps.length>0?ie(u.__webglFramebuffer[0],C,0):ie(u.__webglFramebuffer,C,0);else if(Y){u.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(n.FRAMEBUFFER,u.__webglFramebuffer[_t]),u.__webglDepthbuffer[_t]===void 0)u.__webglDepthbuffer[_t]=n.createRenderbuffer(),ve(u.__webglDepthbuffer[_t],C,!1);else{let dt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=u.__webglDepthbuffer[_t];n.bindRenderbuffer(n.RENDERBUFFER,Rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,Rt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,u.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,u.__webglFramebuffer),u.__webglDepthbuffer===void 0)u.__webglDepthbuffer=n.createRenderbuffer(),ve(u.__webglDepthbuffer,C,!1);else{let dt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=u.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,Rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(C,u,Y){let _t=i.get(C);u!==void 0&&Qt(_t.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Vt(C)}function me(C){let u=C.texture,Y=i.get(C),_t=i.get(u);C.addEventListener("dispose",k),D(C);let dt=C.textures,Rt=C.isWebGLCubeRenderTarget===!0,mt=dt.length>1;if(mt||(_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture()),_t.__version=u.version,o.memory.textures++),Rt){Y.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(u.mipmaps.length>0){Y.__webglFramebuffer[ot]=[];for(let ut=0;ut<u.mipmaps.length;ut++)Y.__webglFramebuffer[ot][ut]=n.createFramebuffer()}else Y.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(u.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ot=0;ot<u.mipmaps.length;ot++)Y.__webglFramebuffer[ot]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(mt)for(let ot=0,ut=dt.length;ot<ut;ot++){let St=i.get(dt[ot]);St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&xt(C)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ot=0;ot<dt.length;ot++){let ut=dt[ot];Y.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[ot]);let St=r.convert(ut.format,ut.colorSpace),kt=r.convert(ut.type),I=S(ut.internalFormat,St,kt,ut.normalized,ut.colorSpace,C.isXRRenderTarget===!0),rt=de(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,I,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,Y.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),ve(Y.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(n.TEXTURE_CUBE_MAP,_t.__webglTexture),Mt(n.TEXTURE_CUBE_MAP,u);for(let ot=0;ot<6;ot++)if(u.mipmaps.length>0)for(let ut=0;ut<u.mipmaps.length;ut++)Qt(Y.__webglFramebuffer[ot][ut],C,u,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ut);else Qt(Y.__webglFramebuffer[ot],C,u,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);E(u)?T(n.TEXTURE_CUBE_MAP):u.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,u.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let ot=0,ut=dt.length;ot<ut;ot++){let St=dt[ot],kt=i.get(St),I=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,kt.__webglTexture),Mt(I,St),Qt(Y.__webglFramebuffer,C,St,n.COLOR_ATTACHMENT0+ot,I,0),E(St)&&T(I)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ot=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,_t.__webglTexture),Mt(ot,u),u.mipmaps.length>0)for(let ut=0;ut<u.mipmaps.length;ut++)Qt(Y.__webglFramebuffer[ut],C,u,n.COLOR_ATTACHMENT0,ot,ut);else Qt(Y.__webglFramebuffer,C,u,n.COLOR_ATTACHMENT0,ot,0);E(u)?T(ot):u.mipmaps.length>0&&n.texParameteri(ot,n.TEXTURE_MAX_LEVEL,u.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Vt(C)}function U(C){let u=C.textures;for(let Y=0,_t=u.length;Y<_t;Y++){let dt=u[Y];if(E(dt)&&dt.mipmapsAutoUpdate===!0){let Rt=R(C),mt=i.get(dt).__webglTexture;e.bindTexture(Rt,mt),T(Rt),e.unbindTexture()}}}let ye=[];function ge(C){if(C.samples>0){if(xt(C)===!1){let u=C.textures,Y=C.width,_t=C.height,dt=n.COLOR_BUFFER_BIT,Rt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=i.get(C),ot=u.length>1;if(ot)for(let St=0;St<u.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let St=0;St<u.length;St++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(dt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(dt|=n.STENCIL_BUFFER_BIT)),ot){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,mt.__webglColorRenderbuffer[St]);let kt=i.get(u[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,kt,0)}n.blitFramebuffer(0,0,Y,_t,0,0,Y,_t,dt,n.NEAREST),a===!0&&(ye.length=0,ye.push(n.COLOR_ATTACHMENT0+St),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ye.push(Rt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ye))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let St=0;St<u.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,mt.__webglColorRenderbuffer[St]);let kt=i.get(u[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,kt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&a){let u=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[u])}}}function de(C){return Math.min(s.maxSamples,C.samples)}function xt(C){let u=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&u.__useRenderToTexture!==!1}function pe(C){let u=o.render.frame;h.get(C)!==u&&(h.set(C,u),C.update())}function se(C,u){let Y=C.colorSpace,_t=C.format,dt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==wr&&Y!==Bi&&(Oe.getTransfer(Y)===$e?(_t!==ri||dt!==qn)&&_e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):be("WebGLTextures: Unsupported texture color space:",Y)),u}function re(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Jt,this.resetTextureUnits=Q,this.getTextureUnits=At,this.setTextureUnits=wt,this.setTexture2D=L,this.setTexture2DArray=ht,this.setTexture3D=yt,this.setTextureCube=gt,this.rebindTextures=Ae,this.setupRenderTarget=me,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=Qt,this.useMultisampledRTT=xt,this.dispose=K}function sy(n,t){function e(i,s=Bi){let r,o=Oe.getTransfer(s);if(i===qn)return n.UNSIGNED_BYTE;if(i===Hl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ju)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xu)return n.BYTE;if(i===$u)return n.SHORT;if(i===wo)return n.UNSIGNED_SHORT;if(i===Gl)return n.INT;if(i===zi)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===xi)return n.HALF_FLOAT;if(i===Zu)return n.ALPHA;if(i===Ku)return n.RGB;if(i===ri)return n.RGBA;if(i===Zi)return n.DEPTH_COMPONENT;if(i===ts)return n.DEPTH_STENCIL;if(i===Ao)return n.RED;if(i===ql)return n.RED_INTEGER;if(i===Qs)return n.RG;if(i===Xl)return n.RG_INTEGER;if(i===$l)return n.RGBA_INTEGER;if(i===Oa||i===za||i===Ba||i===ka)if(o===$e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yl||i===Jl||i===Zl||i===Kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ql||i===jl||i===t0||i===e0||i===n0||i===Va||i===i0)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ql||i===jl)return o===$e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===t0)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===e0)return r.COMPRESSED_R11_EAC;if(i===n0)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Va)return r.COMPRESSED_RG11_EAC;if(i===i0)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===s0||i===r0||i===o0||i===a0||i===c0||i===l0||i===h0||i===u0||i===d0||i===f0||i===p0||i===m0||i===g0||i===x0)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===s0)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===r0)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===o0)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===a0)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===c0)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===l0)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===h0)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===u0)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===d0)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===f0)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===p0)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===m0)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===g0)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===x0)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_0||i===v0||i===y0)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===_0)return o===$e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===v0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===y0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===M0||i===S0||i===Ga||i===b0)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===M0)return r.COMPRESSED_RED_RGTC1_EXT;if(i===S0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===b0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oy=`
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

}`,xd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ra(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new wi({vertexShader:ry,fragmentShader:oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ln(new Tr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_d=class extends Ki{constructor(t,e){super();let i=this,s=null,r=1,o=null,c="local-floor",a=1,l=null,h=null,d=null,f=null,p=null,m=null,y=typeof XRWebGLBinding<"u",g=new xd,x={},b=e.getContextAttributes(),E=null,T=null,R=[],S=[],_=new Ue,w=null,D=null,P=new Hn;P.viewport=new Ke;let F=new Hn;F.viewport=new Ke;let k=[P,F],O=new Bl,q=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let L=R[nt];return L===void 0&&(L=new po,R[nt]=L),L.getTargetRaySpace()},this.getControllerGrip=function(nt){let L=R[nt];return L===void 0&&(L=new po,R[nt]=L),L.getGripSpace()},this.getHand=function(nt){let L=R[nt];return L===void 0&&(L=new po,R[nt]=L),L.getHandSpace()};function $(nt){let L=S.indexOf(nt.inputSource);if(L===-1)return;let ht=R[L];ht!==void 0&&(ht.update(nt.inputSource,nt.frame,l||o),ht.dispatchEvent({type:nt.type,data:nt.inputSource}))}function X(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",st);for(let nt=0;nt<R.length;nt++){let L=S[nt];L!==null&&(S[nt]=null,R[nt].disconnect(L))}q=null,K=null,g.reset();for(let nt in x)delete x[nt];if(t.setRenderTarget(E),p=null,f=null,d=null,s=null,T=null,Jt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),D!==null){let nt=D.camera;nt.fov=D.fov,nt.zoom=D.zoom,nt.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,i.isPresenting===!0&&_e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){c=nt,i.isPresenting===!0&&_e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(nt){l=nt},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",X),s.addEventListener("inputsourceschange",st),b.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,yt=null,gt=null;b.depth&&(gt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=b.stencil?ts:Zi,yt=b.stencil?Rr:zi);let H={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(H),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),T=new mi(f.textureWidth,f.textureHeight,{format:ri,type:qn,depthTexture:new Ms(f.textureWidth,f.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ht={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new mi(p.framebufferWidth,p.framebufferHeight,{format:ri,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(a),l=null,o=await s.requestReferenceSpace(c),Jt.setContext(s),Jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function st(nt){for(let L=0;L<nt.removed.length;L++){let ht=nt.removed[L],yt=S.indexOf(ht);yt>=0&&(S[yt]=null,R[yt].disconnect(ht))}for(let L=0;L<nt.added.length;L++){let ht=nt.added[L],yt=S.indexOf(ht);if(yt===-1){for(let H=0;H<R.length;H++)if(H>=S.length){S.push(ht),yt=H;break}else if(S[H]===null){S[H]=ht,yt=H;break}if(yt===-1)break}let gt=R[yt];gt&&gt.connect(ht)}}function V(nt,L){L===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(L.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let L=nt.near,ht=nt.far;g.texture!==null&&(g.depthNear>0&&(L=g.depthNear),g.depthFar>0&&(ht=g.depthFar)),O.near=F.near=P.near=L,O.far=F.far=P.far=ht,(q!==O.near||K!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),q=O.near,K=O.far),O.layers.mask=nt.layers.mask|6,P.layers.mask=O.layers.mask&-5,F.layers.mask=O.layers.mask&-3;let yt=nt.parent,gt=O.cameras;V(O,yt);for(let H=0;H<gt.length;H++)V(gt[H],yt);O.projectionMatrix.copy(P.projectionMatrix),O.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&nt.isPerspectiveCamera&&(D={camera:nt,fov:nt.fov,zoom:nt.zoom}),Q(nt,O,yt)};function Q(nt,L,ht){ht===null?nt.matrix.copy(L.matrixWorld):(nt.matrix.copy(ht.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(L.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(L.projectionMatrix),nt.projectionMatrixInverse.copy(L.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=ml*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&p===null))return a},this.setFoveation=function(nt){a=nt,f!==null&&(f.fixedFoveation=nt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=nt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(nt){return x[nt]};let At=null;function wt(nt,L){if(h=L.getViewerPose(l||o),m=L,h!==null){let ht=h.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let yt=!1;ht.length!==O.cameras.length&&(O.cameras.length=0,yt=!0);for(let Yt=0;Yt<ht.length;Yt++){let Mt=ht[Yt],Xt=null;if(p!==null)Xt=p.getViewport(Mt);else{let ee=d.getViewSubImage(f,Mt);Xt=ee.viewport,Yt===0&&(t.setRenderTargetTextures(T,ee.colorTexture,ee.depthStencilTexture),t.setRenderTarget(T))}let It=k[Yt];It===void 0&&(It=new Hn,It.layers.enable(Yt),It.viewport=new Ke,k[Yt]=It),It.matrix.fromArray(Mt.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(Mt.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Yt===0&&(O.matrix.copy(It.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),yt===!0&&O.cameras.push(It)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Yt=d.getDepthInformation(ht[0]);Yt&&Yt.isValid&&Yt.texture&&g.init(Yt,s.renderState)}if(gt&&gt.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let Yt=0;Yt<ht.length;Yt++){let Mt=ht[Yt].camera;if(Mt){let Xt=x[Mt];Xt||(Xt=new Ra,x[Mt]=Xt);let It=d.getCameraImage(Mt);Xt.sourceTexture=It}}}}for(let ht=0;ht<R.length;ht++){let yt=S[ht],gt=R[ht];yt!==null&&gt!==void 0&&gt.update(yt,L,l||o)}At&&At(nt,L),L.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:L}),m=null}let Jt=new xm;Jt.setAnimationLoop(wt),this.setAnimationLoop=function(nt){At=nt},this.dispose=function(){}}},ay=new en,Em=new we;Em.set(-1,0,0,0,1,0,0,0,1);function cy(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,sd(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,b,E,T){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),d(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),f(g,x),x.isMeshPhysicalMaterial&&p(g,x,T)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&c(g,x)):x.isPointsMaterial?a(g,x,b,E):x.isSpriteMaterial?l(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Kn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Kn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let b=t.get(x),E=b.envMap,T=b.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(ay.makeRotationFromEuler(T)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Em),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function c(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function a(g,x,b,E){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*b,g.scale.value=E*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function l(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function d(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function f(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function p(g,x,b){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Kn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let b=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ly(n,t,e,i){let s={},r={};function o(b,E){let T=E.program;i.uniformBlockBinding(b,T,s[b.id])}function c(b,E){let T=s[b.id];T===void 0&&(m(b),T=a(b),s[b.id]=T,b.addEventListener("dispose",g));let R=E.program;i.updateUBOMapping(b,R);let S=t.render.frame;r[b.id]!==S&&(l(b),r[b.id]=S)}function a(b){let E=n.createBuffer(),T=b.__size,R=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,T,R),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function l(b){let E=s[b.id],T=b.uniforms,R=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let S=0,_=T.length;S<_;S++){let w=T[S];if(Array.isArray(w))for(let D=0,P=w.length;D<P;D++)h(w[D],S,D,R);else h(w,S,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,E,T,R){if(f(b,E,T,R)===!0){let S=b.__offset,_=b.value;if(Array.isArray(_)){let w=0;for(let D=0;D<_.length;D++){let P=_[D],F=y(P,!0);d(P,b.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,b.__data)}}function d(b,E,T){typeof b=="number"||typeof b=="boolean"?E[T]=b:b.isMatrix3?(E[T]=b.elements[0],E[T+1]=b.elements[1],E[T+2]=b.elements[2],E[T+3]=0,E[T+4]=b.elements[3],E[T+5]=b.elements[4],E[T+6]=b.elements[5],E[T+7]=0,E[T+8]=b.elements[6],E[T+9]=b.elements[7],E[T+10]=b.elements[8],E[T+11]=0):ArrayBuffer.isView(b)?E.set(b.subarray(0,E.length-T),T):b.toArray(E,T)}function f(b,E,T,R){let S=b.value,_=E+"_"+T;if(Array.isArray(S)){R[_]===void 0&&(R[_]=[]);let w=R[_],D=!1;for(let P=0;P<S.length;P++)p(S[P],w,P)===!0&&(D=!0);return D}return p(S,R,_)}function p(b,E,T){if(E[T]===void 0)return typeof b=="number"||typeof b=="boolean"?E[T]=b:ArrayBuffer.isView(b)?E[T]=b.slice():E[T]=b.clone(),!0;{let R=E[T];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return E[T]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(R.equals(b)===!1)return R.copy(b),!0}}return!1}function m(b){let E=b.uniforms,T=0,R=16;for(let _=0,w=E.length;_<w;_++){let D=Array.isArray(E[_])?E[_]:[E[_]];for(let P=0,F=D.length;P<F;P++){let k=D[P],O=Array.isArray(k.value)?k.value:[k.value],q=Array.isArray(E[_])||Array.isArray(k.value),K=T;for(let X=0,st=O.length;X<st;X++){let V=O[X],Q=y(V,q),At=T%R,wt=At%Q.boundary,Jt=At+wt;T+=wt,Jt!==0&&R-Jt<Q.storage&&(T+=R-Jt),X===0&&(K=T),T+=Q.storage}let $=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new $((T-K)/Float32Array.BYTES_PER_ELEMENT),k.__offset=K}}let S=T%R;return S>0&&(T+=R-S),b.__size=T,b.__cache={},this}function y(b,E){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=16,T.storage=48):b.isMatrix4?(T.boundary=16,T.storage=64):b.isTexture?_e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(T.boundary=16,T.storage=b.byteLength):_e("WebGLRenderer: Unsupported uniform value type.",b),E===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function g(b){let E=b.target;E.removeEventListener("dispose",g),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function x(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:c,dispose:x}}var hy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),es=null;function uy(){return es===null&&(es=new xo(hy,16,16,Qs,xi),es.name="DFG_LUT",es.minFilter=Bn,es.magFilter=Bn,es.wrapS=Yi,es.wrapT=Yi,es.generateMipmaps=!1,es.needsUpdate=!0),es}var P0=class{constructor(t={}){let{canvas:e=Gp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=qn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let y=p,g=new Set([$l,Xl,ql]),x=new Set([qn,zi,wo,Rr,Hl,Wl]),b=new Uint32Array(4),E=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,S=null,_=[],w=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,k=null,O=null,q=null,K=null;this._outputColorSpace=pi;let $=0,X=0,st=null,V=-1,Q=null,At=new Ke,wt=new Ke,Jt=null,nt=new Be(0),L=0,ht=e.width,yt=e.height,gt=1,H=null,Gt=null,Yt=new Ke(0,0,ht,yt),Mt=new Ke(0,0,ht,yt),Xt=!1,It=new Ar,ee=new yl,Kt=!1,ne=!1,Qt=new en,ve=new et,ie=new Ke,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function me(){return st===null?gt:1}let U=i;function ye(M,B){return e.getContext(M,B)}let ge,de,xt,pe,se,re,C,u,Y,_t,dt,Rt,mt,ot,ut,St,kt,I,rt,lt,Tt,Dt,Nt;try{let M={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),U===null){let B="webgl2";if(U=ye(B,M),U===null)throw ye(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(M){throw e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),be("WebGLRenderer: "+M.message),M}function ae(){ge=new S3(U),ge.init(),Tt=new sy(U,ge),de=new u3(U,ge,t,Tt),xt=new ny(U,ge),de.reversedDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),O=U.createFramebuffer(),q=U.createFramebuffer(),K=U.createFramebuffer(),pe=new A3(U),se=new Gv,re=new iy(U,ge,xt,se,de,Tt,pe),C=new M3(P),u=new w2(U),Dt=new l3(U,u),Y=new b3(U,u,pe,Dt),_t=new E3(U,Y,u,Dt,pe),I=new T3(U,de,re),ut=new d3(se),dt=new Vv(P,C,ge,de,Dt,ut),Rt=new cy(P,se),mt=new Wv,ot=new Zv(ge),kt=new c3(P,C,xt,_t,m,a),St=new ey(P,_t,de),Nt=new ly(U,pe,de,xt),rt=new h3(U,ge,pe),lt=new w3(U,ge,pe),pe.programs=dt.programs,P.capabilities=de,P.extensions=ge,P.properties=se,P.renderLists=mt,P.shadowMap=St,P.state=xt,P.info=pe}y!==qn&&(D=new C3(y,e.width,e.height,c,s,r));let vt=new _d(P,U);this.xr=vt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=ge.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ge.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(M){M===void 0||M===gt||(gt=M,this.setSize(ht,yt,!1))},this.getSize=function(M){return M.set(ht,yt)},this.setSize=function(M,B,G=!0){if(vt.isPresenting){_e("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=M,yt=B,e.width=Math.floor(M*gt),e.height=Math.floor(B*gt),G===!0&&(e.style.width=M+"px",e.style.height=B+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,M,B)},this.getDrawingBufferSize=function(M){return M.set(ht*gt,yt*gt).floor()},this.setDrawingBufferSize=function(M,B,G){ht=M,yt=B,gt=G,e.width=Math.floor(M*G),e.height=Math.floor(B*G),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,M,B)},this.setEffects=function(M){if(y===qn){be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let B=0;B<M.length;B++)if(M[B].isOutputPass===!0){_e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(At)},this.getViewport=function(M){return M.copy(Yt)},this.setViewport=function(M,B,G,J){M.isVector4?Yt.set(M.x,M.y,M.z,M.w):Yt.set(M,B,G,J),xt.viewport(At.copy(Yt).multiplyScalar(me()).round())},this.getScissor=function(M){return M.copy(Mt)},this.setScissor=function(M,B,G,J){M.isVector4?Mt.set(M.x,M.y,M.z,M.w):Mt.set(M,B,G,J),xt.scissor(wt.copy(Mt).multiplyScalar(me()).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(M){xt.setScissorTest(Xt=M)},this.setOpaqueSort=function(M){H=M},this.setTransparentSort=function(M){Gt=M},this.getClearColor=function(M){return M.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(M=!0,B=!0,G=!0){let J=0;if(M){let it=!1;if(st!==null){let Lt=st.texture.format;it=g.has(Lt)}if(it){let Lt=st.texture.type,jt=x.has(Lt),Bt=kt.getClearColor(),qt=kt.getClearAlpha(),ce=Bt.r,ue=Bt.g,Ee=Bt.b;jt?(b[0]=ce,b[1]=ue,b[2]=Ee,b[3]=qt,U.clearBufferuiv(U.COLOR,0,b)):(E[0]=ce,E[1]=ue,E[2]=Ee,E[3]=qt,U.clearBufferiv(U.COLOR,0,E))}else J|=U.COLOR_BUFFER_BIT}B&&(J|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(J|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&U.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),k=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),D!==null&&D.dispose(),kt.dispose(),mt.dispose(),ot.dispose(),re.dispose(),se.dispose(),C.dispose(),_t.dispose(),Y.dispose(),Dt.dispose(),Nt.dispose(),dt.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",_n),vt.removeEventListener("sessionend",nn),pn.stop()};function Et(M){M.preventDefault(),nd("WebGLRenderer: Context Lost."),F=!0}function Ht(){nd("WebGLRenderer: Context Restored."),F=!1;let M=pe.autoReset,B=St.enabled,G=St.autoUpdate,J=St.needsUpdate,it=St.type;ae(),pe.autoReset=M,St.enabled=B,St.autoUpdate=G,St.needsUpdate=J,St.type=it}function Ut(M){be("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function xe(M){let B=M.target;B.removeEventListener("dispose",xe),fe(B)}function fe(M){un(M),se.remove(M)}function un(M){let B=se.get(M).programs;B!==void 0&&(B.forEach(function(G){dt.releaseProgram(G)}),(M.isShaderMaterial||M.isNodeMaterial)&&dt.releaseShaderCache(M))}this.renderBufferDirect=function(M,B,G,J,it,Lt){B===null&&(B=Vt);let jt=it.isMesh&&it.matrixWorld.determinantAffine()<0,Bt=vi(M,B,G,J,it);xt.setMaterial(J,jt);let qt=G.index,ce=1;if(J.wireframe===!0){if(qt=Y.getWireframeAttribute(G),qt===void 0)return;ce=2}let ue=G.drawRange,Ee=G.attributes.position,te=ue.start*ce,Ce=(ue.start+ue.count)*ce;Lt!==null&&(te=Math.max(te,Lt.start*ce),Ce=Math.min(Ce,(Lt.start+Lt.count)*ce)),qt!==null?(te=Math.max(te,0),Ce=Math.min(Ce,qt.count)):Ee!=null&&(te=Math.max(te,0),Ce=Math.min(Ce,Ee.count));let sn=Ce-te;if(sn<0||sn===1/0)return;Dt.setup(it,J,Bt,G,qt);let Xe,Ge=rt;if(qt!==null&&(Xe=u.get(qt),Ge=lt,Ge.setIndex(Xe)),it.isMesh)J.wireframe===!0?(xt.setLineWidth(J.wireframeLinewidth*me()),Ge.setMode(U.LINES)):Ge.setMode(U.TRIANGLES);else if(it.isLine){let yn=J.linewidth;yn===void 0&&(yn=1),xt.setLineWidth(yn*me()),it.isLineSegments?Ge.setMode(U.LINES):it.isLineLoop?Ge.setMode(U.LINE_LOOP):Ge.setMode(U.LINE_STRIP)}else it.isPoints?Ge.setMode(U.POINTS):it.isSprite&&Ge.setMode(U.TRIANGLES);if(it.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))Ge.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let yn=it._multiDrawStarts,$t=it._multiDrawCounts,In=it._multiDrawCount,ze=qt?u.get(qt).bytesPerElement:1,ni=se.get(J).currentProgram.getUniforms();for(let wn=0;wn<In;wn++)ni.setValue(U,"_gl_DrawID",wn),Ge.render(yn[wn]/ze,$t[wn])}else if(it.isInstancedMesh)Ge.renderInstances(te,sn,it.count);else if(G.isInstancedBufferGeometry){let yn=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,$t=Math.min(G.instanceCount,yn);Ge.renderInstances(te,sn,$t)}else Ge.render(te,sn)};function Ii(M,B,G,J){k!==null&&M.isNodeMaterial&&k.setObject(J,M),Kt===!0&&ut.setState(M,G,!1),M.transparent===!0&&M.side===Ai&&M.forceSinglePass===!1?(M.side=Kn,M.needsUpdate=!0,ci(M,B,J),M.side=Zs,M.needsUpdate=!0,ci(M,B,J),M.side=Ai):ci(M,B,J)}this.compile=function(M,B,G=null){G===null&&(G=M),k!==null&&k.renderStart(M,B,G),S=ot.get(G),S.init(B),w.push(S),G.traverseVisible(function(it){it.isLight&&it.layers.test(B.layers)&&(S.pushLight(it),it.castShadow&&S.pushShadow(it))}),M!==G&&M.traverseVisible(function(it){it.isLight&&it.layers.test(B.layers)&&(S.pushLight(it),it.castShadow&&S.pushShadow(it))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),ne=this.localClippingEnabled,Kt=ut.init(this.clippingPlanes,ne),Kt===!0&&ut.setGlobalState(this.clippingPlanes,B),k!==null&&St.render(S.state.shadowsArray,G,B);let J=new Set;return M.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let Lt=it.material;if(Lt)if(Array.isArray(Lt))for(let jt=0;jt<Lt.length;jt++){let Bt=Lt[jt];Ii(Bt,G,B,it),J.add(Bt)}else Ii(Lt,G,B,it),J.add(Lt)}),S=w.pop(),k!==null&&k.renderEnd(),J},this.compileAsync=function(M,B,G=null){let J=this.compile(M,B,G);return new Promise(it=>{function Lt(){if(J.forEach(function(jt){let qt=se.get(jt).currentProgram;(qt===void 0||qt.isReady())&&J.delete(jt)}),J.size===0){it(M);return}setTimeout(Lt,10)}ge.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let oi=null;function ti(M){oi&&oi(M)}function _n(){pn.stop()}function nn(){pn.start()}let pn=new xm;pn.setAnimationLoop(ti),typeof self<"u"&&pn.setContext(self),this.setAnimationLoop=function(M){oi=M,vt.setAnimationLoop(M),M===null?pn.stop():pn.start()},vt.addEventListener("sessionstart",_n),vt.addEventListener("sessionend",nn),this.render=function(M,B){if(B!==void 0&&B.isCamera!==!0){be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;k!==null&&k.renderStart(M,B);let G=vt.enabled===!0&&vt.isPresenting===!0,J=D!==null&&(st===null||G)&&D.begin(P,st);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(B),B=vt.getCamera()),M.isScene===!0&&M.onBeforeRender(P,M,B,st),S=ot.get(M,w.length),S.init(B),S.state.textureUnits=re.getTextureUnits(),w.push(S),Qt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ee.setFromArrayCamera(B):It.setFromProjectionMatrix(Qt,Si,B.reversedDepth),ne=this.localClippingEnabled,Kt=ut.init(this.clippingPlanes,ne),R=mt.get(M,_.length),R.init(),_.push(R),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let jt=P.xr.getDepthSensingMesh();jt!==null&&Zn(jt,B,-1/0,P.sortObjects)}Zn(M,B,0,P.sortObjects),R.finish(),k!==null&&k.updateLights(S.state.lightsArray),P.sortObjects===!0&&R.sort(H,Gt),Ae=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,Ae&&kt.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),Kt===!0&&ut.beginShadows();let it=S.state.shadowsArray;if(St.render(it,M,B),Kt===!0&&ut.endShadows(),(J&&D.hasRenderPass())===!1){let jt=R.opaque,Bt=R.transmissive;if(S.setupLights(),B.isArrayCamera){let qt=B.cameras;if(Bt.length>0)for(let ce=0,ue=qt.length;ce<ue;ce++){let Ee=qt[ce];vn(jt,Bt,M,Ee)}Ae&&kt.render(M);for(let ce=0,ue=qt.length;ce<ue;ce++){let Ee=qt[ce];ai(R,M,Ee,Ee.viewport)}}else Bt.length>0&&vn(jt,Bt,M,B),Ae&&kt.render(M),ai(R,M,B)}st!==null&&X===0&&(re.updateMultisampleRenderTarget(st),re.updateRenderTargetMipmap(st)),J&&D.end(P),M.isScene===!0&&M.onAfterRender(P,M,B),Dt.resetDefaultState(),V=-1,Q=null,w.pop(),w.length>0?(S=w[w.length-1],re.setTextureUnits(S.state.textureUnits),Kt===!0&&ut.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,k!==null&&k.renderEnd()};function Zn(M,B,G,J){if(M.visible===!1)return;if(M.layers.test(B.layers)){if(M.isGroup)G=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(B);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let jt=B.isArrayCamera?ee:It;if(!M.frustumCulled||M.intersectsFrustum(jt)){J&&ie.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Qt);let Bt=_t.update(M),qt=M.material;qt.visible&&R.push(M,Bt,qt,G,ie.z,null,B)}}else if(M.isMesh||M.isLine||M.isPoints){let jt=B.isArrayCamera?ee:It;if(!M.frustumCulled||M.intersectsFrustum(jt)){let Bt=_t.update(M),qt=M.material;if(J&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ie.copy(M.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),ie.copy(Bt.boundingSphere.center)),ie.applyMatrix4(M.matrixWorld).applyMatrix4(Qt)),Array.isArray(qt)){let ce=Bt.groups;for(let ue=0,Ee=ce.length;ue<Ee;ue++){let te=ce[ue],Ce=qt[te.materialIndex];Ce&&Ce.visible&&R.push(M,Bt,Ce,G,ie.z,te,B)}}else qt.visible&&R.push(M,Bt,qt,G,ie.z,null,B)}}}let Lt=M.children;for(let jt=0,Bt=Lt.length;jt<Bt;jt++)Zn(Lt[jt],B,G,J)}function ai(M,B,G,J){let{opaque:it,transmissive:Lt,transparent:jt}=M;S.setupLightsView(G),Kt===!0&&ut.setGlobalState(P.clippingPlanes,G),J&&xt.viewport(At.copy(J)),it.length>0&&dn(it,B,G),Lt.length>0&&dn(Lt,B,G),jt.length>0&&dn(jt,B,G),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function vn(M,B,G,J){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[J.id]===void 0){let te=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[J.id]=new mi(1,1,{generateMipmaps:!0,type:te?xi:qn,minFilter:ws,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}let Lt=S.state.transmissionRenderTarget[J.id],jt=J.viewport||At;Lt.setSize(jt.z*P.transmissionResolutionScale,jt.w*P.transmissionResolutionScale);let Bt=P.getRenderTarget(),qt=P.getActiveCubeFace(),ce=P.getActiveMipmapLevel();P.setRenderTarget(Lt),P.getClearColor(nt),L=P.getClearAlpha(),L<1&&P.setClearColor(16777215,.5),P.clear(),Ae&&kt.render(G);let ue=P.toneMapping;P.toneMapping=ji;let Ee=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),S.setupLightsView(J),Kt===!0&&ut.setGlobalState(P.clippingPlanes,J),dn(M,G,J),re.updateMultisampleRenderTarget(Lt),re.updateRenderTargetMipmap(Lt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Ce=0,sn=B.length;Ce<sn;Ce++){let Xe=B[Ce],{object:Ge,geometry:yn,material:$t,group:In}=Xe;if($t.side===Ai&&Ge.layers.test(J.layers)){let ze=$t.side;$t.side=Kn,$t.needsUpdate=!0,Qe(Ge,G,J,yn,$t,In),$t.side=ze,$t.needsUpdate=!0,te=!0}}te===!0&&(re.updateMultisampleRenderTarget(Lt),re.updateRenderTargetMipmap(Lt))}P.setRenderTarget(Bt,qt,ce),P.setClearColor(nt,L),Ee!==void 0&&(J.viewport=Ee),P.toneMapping=ue}function dn(M,B,G){let J=B.isScene===!0?B.overrideMaterial:null;for(let it=0,Lt=M.length;it<Lt;it++){let jt=M[it],{object:Bt,geometry:qt,group:ce}=jt,ue=jt.material;ue.allowOverride===!0&&J!==null&&(ue=J),Bt.layers.test(G.layers)&&Qe(Bt,B,G,qt,ue,ce)}}function Qe(M,B,G,J,it,Lt){k!==null&&it.isNodeMaterial&&k.setObject(M,it),M.onBeforeRender(P,B,G,J,it,Lt),M.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),it.onBeforeRender(P,B,G,J,M,Lt),it.transparent===!0&&it.side===Ai&&it.forceSinglePass===!1?(it.side=Kn,it.needsUpdate=!0,P.renderBufferDirect(G,B,J,it,M,Lt),it.side=Zs,it.needsUpdate=!0,P.renderBufferDirect(G,B,J,it,M,Lt),it.side=Ai):P.renderBufferDirect(G,B,J,it,M,Lt),M.onAfterRender(P,B,G,J,it,Lt)}function ei(M){let B=0;for(let G of M)G.texture!==null&&B++;return B}function ci(M,B,G){B.isScene!==!0&&(B=Vt);let J=se.get(M),it=S.state.lights,Lt=S.state.shadowsArray,jt=it.state.version,Bt=dt.getParameters(M,it.state,Lt,B,G,S.state.lightProbeGridArray),qt=dt.getProgramCacheKey(Bt),ce=J.programs;J.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?B.environment:null,J.fog=B.fog;let ue=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;J.envMap=C.get(M.envMap||J.environment,ue),J.envMapRotation=J.environment!==null&&M.envMap===null?B.environmentRotation:M.envMapRotation,ce===void 0&&(M.addEventListener("dispose",xe),ce=new Map,J.programs=ce,J.programVariants=new Map);let Ee=ce.get(qt);if(Ee!==void 0){if(J.currentProgram===Ee&&J.lightsStateVersion===jt)return Ls(M,Bt),Ee}else Bt.uniforms=dt.getUniforms(M),k!==null&&M.isNodeMaterial&&k.build(M,G,Bt),M.onBeforeCompile(Bt,P),Ee=dt.acquireProgram(Bt,qt),ce.set(qt,Ee),J.uniforms=Bt.uniforms;let te=J.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(te.clippingPlanes=ut.uniform),Ls(M,Bt),J.needsLights=dr(M),J.lightsStateVersion=jt,J.needsLights&&(te.ambientLightColor.value=it.state.ambient,te.sunLights.value=it.state.sun,te.sunLightShadows.value=it.state.sunShadow,te.directionalLights.value=it.state.directional,te.directionalLightShadows.value=it.state.directionalShadow,te.spotLights.value=it.state.spot,te.spotLightShadows.value=it.state.spotShadow,te.rectAreaLights.value=it.state.rectArea,te.ltc_1.value=it.state.rectAreaLTC1,te.ltc_2.value=it.state.rectAreaLTC2,te.pointLights.value=it.state.point,te.pointLightShadows.value=it.state.pointShadow,te.hemisphereLights.value=it.state.hemi,te.sunShadowMatrix.value=it.state.sunShadowMatrix,te.sunShadowCascade.value=it.state.sunShadowCascade,te.directionalShadowMatrix.value=it.state.directionalShadowMatrix,te.spotLightMatrix.value=it.state.spotLightMatrix,te.spotLightMap.value=it.state.spotLightMap,te.pointShadowMatrix.value=it.state.pointShadowMatrix),J.numLightProbeGrids=ei(S.state.lightProbeGridArray),J.currentProgram=Ee,J.uniformsList=null,Ee}function ur(M,B,G,J,it){let Lt=se.get(M),jt=Lt.currentProgram.id+","+J+","+it,Bt=Lt.programVariants.get(jt);return Bt===void 0?(Bt=ci(M,B,G),Lt.programVariants.set(jt,Bt)):(Lt.currentProgram=Bt,Lt.uniformsList=null,Lt.outputColorSpace=J,Lt.toneMapping=it),Bt}function Li(M){if(M.uniformsList===null){let B=M.currentProgram.getUniforms();M.uniformsList=To.seqWithValue(B.seq,M.uniforms)}return M.uniformsList}function Ls(M,B){let G=se.get(M);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.batchingColor=B.batchingColor,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function vi(M,B,G,J,it){B.isScene!==!0&&(B=Vt),re.resetTextureUnits();let Lt=B.fog,jt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?B.environment:null,Bt=st===null?P.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Oe.workingColorSpace,qt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,ce=C.get(J.envMap||jt,qt),ue=J.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ee=!!G.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),te=!!G.morphAttributes.position,Ce=!!G.morphAttributes.normal,sn=!!G.morphAttributes.color,Xe=ji;J.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Xe=P.toneMapping);let Ge=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,yn=Ge!==void 0?Ge.length:0,$t=se.get(J),In=S.state.lights;if(Kt===!0&&(ne===!0||M!==Q)){let tn=M===Q&&J.id===V;ut.setState(J,M,tn)}let ze=!1,ni=!1;J.version===$t.__version?$t.needsLights&&$t.lightsStateVersion!==In.state.version||it.isBatchedMesh&&$t.batching===!1||!it.isBatchedMesh&&$t.batching===!0||it.isBatchedMesh&&$t.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&$t.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&$t.instancing===!1||!it.isInstancedMesh&&$t.instancing===!0||it.isSkinnedMesh&&$t.skinning===!1||!it.isSkinnedMesh&&$t.skinning===!0||it.isInstancedMesh&&$t.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&$t.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&$t.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&$t.instancingMorph===!1&&it.morphTexture!==null||$t.envMap!==ce||J.fog===!0&&$t.fog!==Lt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==ut.numPlanes||$t.numIntersection!==ut.numIntersection)||$t.vertexAlphas!==ue||$t.vertexTangents!==Ee||$t.morphTargets!==te||$t.morphNormals!==Ce||$t.morphColors!==sn||$t.morphTargetsCount!==yn||$t.numLightProbeGrids!==ei(S.state.lightProbeGridArray)?ze=!0:($t.outputColorSpace!==Bt||$t.toneMapping!==Xe)&&(ni=!0):(ze=!0,$t.__version=J.version);let wn=$t.currentProgram;(ze===!0||ni===!0)&&(wn=ni===!0?ur(J,B,it,Bt,Xe):ci(J,B,it),k&&J.isNodeMaterial&&k.onUpdateProgram(J,wn,$t));let Xr=!1,li=!1,Wi=!1,Pe=wn.getUniforms(),Mn=$t.uniforms;if(xt.useProgram(wn.program)&&(Xr=!0,li=!0,Wi=!0),J.id!==V&&(V=J.id,li=!0),Xr||Q!==M){xt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Pe.setValue(U,"projectionMatrix",M.projectionMatrix),Pe.setValue(U,"viewMatrix",M.matrixWorldInverse);let fn=Pe.map.cameraPosition;fn!==void 0&&fn.setValue(U,ve.setFromMatrixPosition(M.matrixWorld)),de.logarithmicDepthBuffer&&Pe.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Pe.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),Q!==M&&(Q=M,li=!0,Wi=!0)}if($t.needsLights&&(In.state.sunShadowMap.length>0&&Pe.setValue(U,"sunShadowMap",In.state.sunShadowMap,re),In.state.directionalShadowMap.length>0&&Pe.setValue(U,"directionalShadowMap",In.state.directionalShadowMap,re),In.state.spotShadowMap.length>0&&Pe.setValue(U,"spotShadowMap",In.state.spotShadowMap,re),In.state.pointShadowMap.length>0&&Pe.setValue(U,"pointShadowMap",In.state.pointShadowMap,re)),it.isSkinnedMesh){Pe.setOptional(U,it,"bindMatrix"),Pe.setOptional(U,it,"bindMatrixInverse");let tn=it.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Pe.setValue(U,"boneTexture",tn.boneTexture,re))}it.isBatchedMesh&&(Pe.setOptional(U,it,"batchingTexture"),Pe.setValue(U,"batchingTexture",it._matricesTexture,re),Pe.setOptional(U,it,"batchingIdTexture"),Pe.setValue(U,"batchingIdTexture",it._indirectTexture,re),Pe.setOptional(U,it,"batchingColorTexture"),it._colorsTexture!==null&&Pe.setValue(U,"batchingColorTexture",it._colorsTexture,re));let On=G.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&I.update(it,G,wn),(li||$t.receiveShadow!==it.receiveShadow)&&($t.receiveShadow=it.receiveShadow,Pe.setValue(U,"receiveShadow",it.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&B.environment!==null&&(Mn.envMapIntensity.value=B.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=uy()),li){if(Pe.setValue(U,"toneMappingExposure",P.toneMappingExposure),$t.needsLights&&ls(Mn,Wi),Lt&&J.fog===!0&&Rt.refreshFogUniforms(Mn,Lt),Rt.refreshMaterialUniforms(Mn,J,gt,yt,S.state.transmissionRenderTarget[M.id]),$t.needsLights&&$t.numLightProbeGrids>0){let tn=T,fn=0;for(let Je of S.state.lightProbeGridArray)Je.texture!==null&&(tn.textures[fn]=Je.texture,tn.min[fn]=Je.boundingBox.min,tn.max[fn]=Je.boundingBox.max,tn.resolution[fn]=Je.resolution,tn.intensity[fn]=Je.intensity,fn++);for(let Je in tn)tn[Je].length=fn;Mn.probesSH.value=tn.textures,Mn.probesMin.value=tn.min,Mn.probesMax.value=tn.max,Mn.probesResolution.value=tn.resolution,Mn.probesIntensity.value=tn.intensity}To.upload(U,Li($t),Mn,re)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(To.upload(U,Li($t),Mn,re),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Pe.setValue(U,"center",it.center),Pe.setValue(U,"modelViewMatrix",it.modelViewMatrix),Pe.setValue(U,"normalMatrix",it.normalMatrix),Pe.setValue(U,"modelMatrix",it.matrixWorld),J.uniformsGroups!==void 0){let tn=J.uniformsGroups;for(let fn=0,Je=tn.length;fn<Je;fn++){let An=tn[fn];Nt.update(An,wn),Nt.bind(An,wn)}}return wn}function ls(M,B){M.ambientLightColor.needsUpdate=B,M.sunLights.needsUpdate=B,M.sunLightShadows.needsUpdate=B,M.directionalLights.needsUpdate=B,M.directionalLightShadows.needsUpdate=B,M.pointLights.needsUpdate=B,M.pointLightShadows.needsUpdate=B,M.spotLights.needsUpdate=B,M.spotLightShadows.needsUpdate=B,M.rectAreaLights.needsUpdate=B,M.hemisphereLights.needsUpdate=B}function dr(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(M,B,G){let J=se.get(M);J.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),se.get(M.texture).__webglTexture=B,se.get(M.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:G,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,B){let G=se.get(M);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(M,B=0,G=0){st=M,$=B,X=G;let J=null,it=!1,Lt=!1;if(M){let Bt=se.get(M);if(Bt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(U.FRAMEBUFFER,Bt.__webglFramebuffer),At.copy(M.viewport),wt.copy(M.scissor),Jt=M.scissorTest,xt.viewport(At),xt.scissor(wt),xt.setScissorTest(Jt),V=-1;return}else if(Bt.__webglFramebuffer===void 0)re.setupRenderTarget(M);else if(Bt.__hasExternalTextures)re.rebindTextures(M,se.get(M.texture).__webglTexture,se.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ue=M.depthTexture;if(Bt.__boundDepthTexture!==ue){if(ue!==null&&se.has(ue)&&(M.width!==ue.image.width||M.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(M)}}let qt=M.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Lt=!0);let ce=se.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ce[B])?J=ce[B][G]:J=ce[B],it=!0):M.samples>0&&re.useMultisampledRTT(M)===!1?J=se.get(M).__webglMultisampledFramebuffer:Array.isArray(ce)?J=ce[G]:J=ce,At.copy(M.viewport),wt.copy(M.scissor),Jt=M.scissorTest}else At.copy(Yt).multiplyScalar(gt).round(),wt.copy(Mt).multiplyScalar(gt).round(),Jt=Xt;if(G!==0&&(J=O),xt.bindFramebuffer(U.FRAMEBUFFER,J)&&xt.drawBuffers(M,J),xt.viewport(At),xt.scissor(wt),xt.setScissorTest(Jt),it){let Bt=se.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,Bt.__webglTexture,G)}else if(Lt){let Bt=B;for(let qt=0;qt<M.textures.length;qt++){let ce=se.get(M.textures[qt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+qt,ce.__webglTexture,G,Bt)}}else if(M!==null&&G!==0){let Bt=se.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Bt.__webglTexture,G)}V=-1};function hs(M){let B=se.get(M);return(B.__readFormat!==M.format||B.__readType!==M.type)&&(B.__readFormat=M.format,B.__readType=M.type,B.__formatReadable=de.textureFormatReadable(M.format),B.__typeReadable=de.textureTypeReadable(M.type)),B}this.readRenderTargetPixels=function(M,B,G,J,it,Lt,jt,Bt=0){if(!(M&&M.isWebGLRenderTarget)){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=se.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&jt!==void 0&&(qt=qt[jt]),Array.isArray(qt)&&(qt=qt[0]),qt){let ce=xt.getBoundFramebuffer(U.READ_FRAMEBUFFER);xt.bindFramebuffer(U.READ_FRAMEBUFFER,qt);try{let ue=M.textures[Bt],Ee=ue.format,te=ue.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Bt);let Ce=hs(ue);if(Ce.__formatReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=M.width-J&&G>=0&&G<=M.height-it&&U.readPixels(B,G,J,it,Tt.convert(Ee),Tt.convert(te),Lt)}finally{xt.bindFramebuffer(U.READ_FRAMEBUFFER,ce)}}},this.readRenderTargetPixelsAsync=async function(M,B,G,J,it,Lt,jt,Bt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=se.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&jt!==void 0&&(qt=qt[jt]),Array.isArray(qt)&&(qt=qt[0]),qt)if(B>=0&&B<=M.width-J&&G>=0&&G<=M.height-it){let ce=xt.getBoundFramebuffer(U.READ_FRAMEBUFFER);xt.bindFramebuffer(U.READ_FRAMEBUFFER,qt);let ue=M.textures[Bt],Ee=ue.format,te=ue.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Bt);let Ce=hs(ue);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let sn=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,sn),U.bufferData(U.PIXEL_PACK_BUFFER,Lt.byteLength,U.STREAM_READ),U.readPixels(B,G,J,it,Tt.convert(Ee),Tt.convert(te),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(U.READ_FRAMEBUFFER,ce);let Xe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Wp(U,Xe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,sn),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Lt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(sn),U.deleteSync(Xe),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,B=null,G=0){let J=Math.pow(2,-G),it=Math.floor(M.image.width*J),Lt=Math.floor(M.image.height*J),jt=B!==null?B.x:0,Bt=B!==null?B.y:0;re.setTexture2D(M,0),xt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,G,0,0,jt,Bt,it,Lt),xt.unbindTexture()},this.copyTextureToTexture=function(M,B,G=null,J=null,it=0,Lt=0){let jt,Bt,qt,ce,ue,Ee,te,Ce,sn,Xe=M.isCompressedTexture?M.mipmaps[Lt]:M.image;if(G!==null)jt=G.max.x-G.min.x,Bt=G.max.y-G.min.y,qt=G.isBox3?G.max.z-G.min.z:1,ce=G.min.x,ue=G.min.y,Ee=G.isBox3?G.min.z:0;else{let Pe=Math.pow(2,-it);jt=Math.floor(M.width*Pe),Bt=Math.floor(M.height*Pe),M.isDataArrayTexture?qt=Xe.depth:M.isData3DTexture?qt=Math.floor(Xe.depth*Pe):qt=1,ce=0,ue=0,Ee=0}J!==null?(te=J.x,Ce=J.y,sn=J.z):(te=0,Ce=0,sn=0);let Ge=Tt.convert(B.format),yn=Tt.convert(B.type),$t;B.isData3DTexture?(re.setTexture3D(B,0),$t=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(re.setTexture2DArray(B,0),$t=U.TEXTURE_2D_ARRAY):(re.setTexture2D(B,0),$t=U.TEXTURE_2D),xt.activeTexture(U.TEXTURE0),xt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),xt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),xt.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let In=xt.getParameter(U.UNPACK_ROW_LENGTH),ze=xt.getParameter(U.UNPACK_IMAGE_HEIGHT),ni=xt.getParameter(U.UNPACK_SKIP_PIXELS),wn=xt.getParameter(U.UNPACK_SKIP_ROWS),Xr=xt.getParameter(U.UNPACK_SKIP_IMAGES);xt.pixelStorei(U.UNPACK_ROW_LENGTH,Xe.width),xt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Xe.height),xt.pixelStorei(U.UNPACK_SKIP_PIXELS,ce),xt.pixelStorei(U.UNPACK_SKIP_ROWS,ue),xt.pixelStorei(U.UNPACK_SKIP_IMAGES,Ee);let li=M.isDataArrayTexture||M.isData3DTexture,Wi=B.isDataArrayTexture||B.isData3DTexture;if(M.isDepthTexture){let Pe=se.get(M),Mn=se.get(B),On=se.get(Pe.__renderTarget),tn=se.get(Mn.__renderTarget);xt.bindFramebuffer(U.READ_FRAMEBUFFER,On.__webglFramebuffer),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let fn=0;fn<qt;fn++)li&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,se.get(M).__webglTexture,it,Ee+fn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,se.get(B).__webglTexture,Lt,sn+fn)),U.blitFramebuffer(ce,ue,ce+jt,ue+Bt,te,Ce,te+jt,Ce+Bt,U.DEPTH_BUFFER_BIT,U.NEAREST);xt.bindFramebuffer(U.READ_FRAMEBUFFER,null),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(it!==0||M.isRenderTargetTexture||se.has(M)){let Pe=se.get(M),Mn=se.get(B);xt.bindFramebuffer(U.READ_FRAMEBUFFER,q),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,K);for(let On=0;On<qt;On++)li?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pe.__webglTexture,it,Ee+On):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pe.__webglTexture,it),Wi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mn.__webglTexture,Lt,sn+On):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Mn.__webglTexture,Lt),it!==0?U.blitFramebuffer(ce,ue,ce+jt,ue+Bt,te,Ce,te+jt,Ce+Bt,U.COLOR_BUFFER_BIT,U.NEAREST):Wi?U.copyTexSubImage3D($t,Lt,te,Ce,sn+On,ce,ue,jt,Bt):U.copyTexSubImage2D($t,Lt,te,Ce,ce,ue,jt,Bt);xt.bindFramebuffer(U.READ_FRAMEBUFFER,null),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Wi?M.isDataTexture||M.isData3DTexture?U.texSubImage3D($t,Lt,te,Ce,sn,jt,Bt,qt,Ge,yn,Xe.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D($t,Lt,te,Ce,sn,Xe.width,Xe.height,qt,Ge,Xe.data):U.texSubImage3D($t,Lt,te,Ce,sn,jt,Bt,qt,Ge,yn,Xe):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Lt,te,Ce,jt,Bt,Ge,yn,Xe.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Lt,te,Ce,Xe.width,Xe.height,Ge,Xe.data):U.texSubImage2D(U.TEXTURE_2D,Lt,te,Ce,jt,Bt,Ge,yn,Xe);xt.pixelStorei(U.UNPACK_ROW_LENGTH,In),xt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ze),xt.pixelStorei(U.UNPACK_SKIP_PIXELS,ni),xt.pixelStorei(U.UNPACK_SKIP_ROWS,wn),xt.pixelStorei(U.UNPACK_SKIP_IMAGES,Xr),Lt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&U.generateMipmap($t),xt.unbindTexture()},this.initRenderTarget=function(M){se.get(M).__webglFramebuffer===void 0&&re.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?re.setTextureCube(M,0):M.isData3DTexture?re.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?re.setTexture2DArray(M,0):re.setTexture2D(M,0),xt.unbindTexture()},this.resetState=function(){$=0,X=0,st=null,xt.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Oe._getUnpackColorSpace()}};var Rm=`
float h21(vec2 p){ vec3 a = fract(vec3(p.xyx) * .1031); a += dot(a, a.yzx + 33.33); return fract((a.x + a.y) * a.z); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1.)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * vn(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3; a *= .5; } return s / .97; }
float grain(vec2 p){ return (h21(p) - .5) / 255.; }
`,Pr=`precision highp float; precision highp sampler2D;
uniform sampler2D tH, tF, tM, tL, tW, tG, tC; uniform float hu, moon, px; uniform vec3 mdir; uniform vec4 wave; uniform vec2 inout2;
const vec4 box = vec4(-116., -97., 352., 224.), fbx = vec4(-215., -204., 550., 430.);
vec2 uvb(vec2 p){ return (p - box.xy) / box.zw; } vec2 uvf(vec2 p){ return (p - fbx.xy) / fbx.zw; } vec2 uvw(vec2 p){ return vec2(p.x + 1433.6, p.y + 1900.) / 2867.2; }
bool inb(vec2 u){ return u.x > .001 && u.y > .001 && u.x < .999 && u.y < .999; }
float hgt(vec2 p){ vec2 u = uvb(p); return inb(u) ? texture(tH, u).r : texture(tF, uvf(p)).r; }
vec3 pos(vec2 q, float h){ return vec3(q.x, h * hu - dot(q, q) / 12742., q.y); }
// the lights go out from the chosen place outwards: wave = place, radius. inout2 = light inside and outside of the circle
float on(vec2 q){ return mix(inout2.x, inout2.y, smoothstep(wave.z - 40., wave.z + 4., distance(q, wave.xy))); }
vec3 lamp(float v){ return v * mix(vec3(1., .50, .17), vec3(1., .84, .58), smoothstep(.10, .95, v)); }
`+Rm,vd={v:Pr+"out vec2 q; void main(){ q = position.xz; gl_Position = projectionMatrix * viewMatrix * vec4(pos(q, max(hgt(q), 0.)), 1.); }",f:Pr+`in vec2 q; out vec4 o;
void main(){ vec2 u = uvb(q), v = uvf(q); vec4 m = inb(u) ? texture(tM, u) : vec4(0.); float ch = smoothstep(.4, .6, m.r), lake = m.g, h = max(hgt(q), 0.), k = max(.2, px * .7); if (!inb(u)) k = max(k, .55);
  vec2 g = vec2(hgt(q + vec2(k, 0.)) - hgt(q - vec2(k, 0.)), hgt(q + vec2(0., k)) - hgt(q - vec2(0., k))) / (2. * k) * (1. - lake); vec3 n = normalize(vec3(-g.x * .0032, 1., -g.y * .0032)); float lit = max(dot(n, mdir), 0.), st = length(g) / 1000.;
  float snow = smoothstep(1500., 2700., h) * (1. - .45 * smoothstep(.7, 1.4, st)); vec3 low = vec3(.026, .044, .118), top = vec3(.235, .300, .500), c = mix(low, vec3(.060, .090, .205), smoothstep(400., 1500., h)); c = mix(c, top, snow * .9); c *= .30 + (.62 + .75 * moon) * lit * 1.15; c = mix(c, vec3(.022, .042, .115) * (1. + .8 * moon), lake); c *= mix(.62, 1., ch);
  float l = on(q); c *= 1. + .55 * (1. - l); float L = texture(tL, v).r, B = textureLod(tL, v, 3.2).r, B2 = textureLod(tL, v, 5.2).r; float town = L * (1. - lake * .8); c += l * (lamp(town) * 1.15 + vec3(1., .52, .22) * (B * B * .30 + B2 * .10)) * mix(.50, 1., ch); if (lake > .01) c += l * lake * vec3(1., .6, .3) * B * .12;
  float e = min(min(v.x, 1. - v.x), min(v.y, 1. - v.y)), al = smoothstep(.0, .09, e); o = vec4((c + grain(gl_FragCoord.xy) * 2.) * al, al); }`},Cm={v:"out vec2 s; void main(){ s = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",f:Pr+`in vec2 s; out vec4 o; uniform mat4 iPV; uniform vec3 eye; const float R = 6371.;
void main(){ vec4 a = iPV * vec4(s, 1., 1.); vec3 d = normalize(a.xyz / a.w - eye), O = eye + vec3(0., R, 0.); float b = dot(O, d), c = dot(O, O) - R * R, D = b * b - c; vec3 col;
  if (D > 0. && b < 0.) { float t = -b - sqrt(D); vec3 p = O + d * t, n = p / R; float th = acos(clamp(n.y, -1., 1.)); vec2 q = normalize(n.xz + 1e-9) * th * R; float w = texture(tW, uvw(q)).r, gr = clamp(-dot(d, n), 0., 1.); col = vec3(.016, .028, .080) + on(q) * lamp(w) * (.62 * smoothstep(.0, .22, gr) + .10); float hz = pow(1. - gr, 5.); col = mix(col, vec3(.075, .135, .330), hz * .85); }
  else { float alt = sqrt(max(dot(O, O) - b * b, 0.)) - R; if (b > 0.) alt = 900.; col = vec3(.075, .135, .330) * exp(-alt / 22.) * .95 + vec3(.010, .016, .046) + vec3(.62, .60, .30) * .30 * exp(-pow((alt - 92.) / 9., 2.)) + vec3(.20, .30, .28) * .22 * exp(-max(alt - 20., 0.) / 60.); }
  o = vec4(col + grain(gl_FragCoord.xy) * 2., 1.); }`},Pm={v:Pr+"out vec2 q; void main(){ q = position.xz; gl_Position = projectionMatrix * viewMatrix * vec4(pos(q, 0.) + vec3(0., 6.5, 0.), 1.); }",f:Pr+`in vec2 q; out vec4 o; uniform float cover, tt; float puff(vec2 p){ vec2 w = vec2(vn(p * .021 + 3.), vn(p * .021 + 41.)) * 26.; p = mat2(.86, .5, -.5, .86) * p + w; return fbm(p * .026 + vec2(tt * .035, tt * .012)) * .60 + fbm(p * vec2(.10, .125) - vec2(tt * .07, 0.)) * .30 + vn(p * .52) * .10; }
void main(){ vec2 u = uvf(q); float c = texture(tC, u).r, x = puff(q), y = puff(q + vec2(-4.5, -4.5)), t = (1. - c), a = smoothstep(t - .10, t + .30, x * .96 + .02) * smoothstep(.03, .32, c); vec2 e = min(u, 1. - u); a *= smoothstep(0., .16, e.x) * smoothstep(0., .18, e.y) * cover;
  float L = textureLod(tL, u, 4.2).r, L1 = textureLod(tL, u, 2.6).r, sh = clamp(.80 + 2.9 * (x - y), .35, 1.6); vec3 col = vec3(.150, .182, .300) * (.52 + 1.55 * moon) * sh * (.55 + .9 * x) + on(q) * vec3(1., .62, .32) * (L * .30 + L1 * L1 * .30) * smoothstep(260., 60., length(q - vec2(60., 10.)) * .8); o = vec4(col * a * .84, a * .84); }`},Im={v:Pr+"void main(){ vec2 q = position.xz; gl_Position = projectionMatrix * viewMatrix * vec4(pos(q, hgt(q)) + vec3(0., .25, 0.), 1.); }",f:Pr+"out vec4 o; void main(){ o = vec4(vec3(.95, .80, .47) * .55, .55); }"},Lm=`precision highp float; uniform mat3 rot; uniform float lim, dpr, tt, town, twk, gain; in float m, c; out float a, s; out vec3 k;
vec3 tone(float b){ return b < .0 ? mix(vec3(.66, .76, 1.), vec3(.84, .90, 1.), (b + .5) * 2.) : b < .7 ? mix(vec3(.84, .90, 1.), vec3(1., .97, .88), b / .7) : mix(vec3(1., .97, .88), vec3(1., .74, .48), clamp((b - .7) / 1.1, 0., 1.)); }
float lossy(float u){ float al = degrees(asin(clamp(u, .001, 1.))), X = 1. / (sin(radians(al)) + .50572 * pow(al + 6.07995, -1.6364)); return .2 * (X - 1.15) + (1. - u) * (1. - u) * (.15 + .7 * town); }
`,D0={v:Lm+"void main(){ vec3 d = rot * position; float L = lim - lossy(d.y), v = L - m; a = smoothstep(-.22, .30, v); float tw = 1. + twk * (.10 + .30 * pow(1. - clamp(d.y, 0., 1.), 3.)) * sin(tt * (3. + mod(m * 97., 4.)) + m * 311.); float b = clamp(v, 0., 6.); s = (2.05 + .76 * b + .085 * b * b) * dpr * gain; a *= clamp(.62 + .20 * b, 0., 1.25) * tw; k = tone(c); vec4 p = projectionMatrix * viewMatrix * vec4(d * 100., 1.); gl_Position = p; gl_PointSize = s * 2.4; if (a < .004 || d.y < -.12) gl_Position = vec4(9., 9., 9., 1.); }",f:"precision highp float; in float a, s; in vec3 k; out vec4 o; void main(){ float r = length(gl_PointCoord - .5) * 2.; float core = smoothstep(.44, .14, r), halo = pow(max(1. - r, 0.), 2.6) * .42; o = vec4(mix(k, vec3(1.), core * .55) * (core + halo) * a, 0.); }"},yd={v:Lm.replace("uniform float lim","uniform vec3 eye; uniform float lim")+"void main(){ vec3 d = rot * position, O = eye + vec3(0., 6371., 0.); float b = dot(O, d), alt = sqrt(max(dot(O, O) - b * b, 0.)) - 6371.; bool gone = b < 0. && alt < 60.; float v = 5.6 - m; a = smoothstep(0., 1., v) * smoothstep(60., 170., b < 0. ? alt : 999.) * .9; s = (1.5 + .55 * clamp(v, 0., 7.)) * dpr; k = tone(c); a *= clamp(.35 + .17 * v, 0., 1.); gl_Position = projectionMatrix * viewMatrix * vec4(eye + d * 2500., 1.); gl_Position.z = gl_Position.w * .99999; gl_PointSize = s * 2.4; if (gone) gl_Position = vec4(9., 9., 9., 1.); }",f:null};yd.f=D0.f;var Md="precision highp float; precision highp sampler2D; uniform sampler2D tD, tK; uniform mat3 rot; uniform mat4 iPV; uniform float lit, sunA, sunZ, moon, dark, mw, cov, tt, zen; uniform vec3 mdir;"+Rm+`
vec3 glow(vec3 d){ float al = degrees(asin(clamp(d.y, -.2, 1.))), az = atan(d.x, -d.z) / 6.2831853; vec3 g = texture(tD, vec2(fract(az), .5)).rgb; float a = max(al, 0.); return vec3(g.r * exp(-a / 46.) + zen * .30, g.g * exp(-a / 19.), g.b * exp(-a / 7.5)); }
vec3 air(vec3 d){ float al = degrees(asin(clamp(d.y, -.3, 1.))), a = max(al, 0.); vec3 c = mix(vec3(.022, .034, .080), vec3(.010, .017, .050), smoothstep(0., 60., a)) + vec3(.010, .020, .018) * exp(-a / 14.);
  float g = max(dot(d, mdir), 0.); c += moon * (vec3(.050, .078, .165) * (.55 + .45 * exp(-a / 30.)) + vec3(.30, .34, .42) * (pow(g, 90.) * .30 + pow(g, 900.) * .55));
  if (sunA > -19.) { float s = clamp((sunA + 18.) / 18., 0., 1.), cs = max(cos(atan(d.x, -d.z) - sunZ), 0.), w = .35 + .65 * cs * cs; c += vec3(.10, .20, .46) * pow(s, 2.6) * (.55 + .7 * exp(-a / 40.)); c += vec3(1., .43, .13) * pow(s, 2.) * w * exp(-a / (4. + 9. * s)) * .85 + vec3(.55, .30, .32) * pow(s, 2.2) * w * exp(-a / (12. + 14. * s)) * .5; }
  vec3 q = glow(d) * lit; float t = q.x + q.y + q.z; c += (1. - exp(-.78 * (q.x * vec3(.62, .47, .34) + q.y * vec3(1., .62, .33) + q.z * vec3(1., .55, .24)))) * .66; return c; }
`,Sd={v:"out vec2 s; void main(){ s = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",f:Md+"in vec2 s; out vec4 o; void main(){ vec4 a = iPV * vec4(s, 1., 1.); vec3 d = normalize(a.xyz), c = air(d); if (mw > .002 && d.y > -.02) { vec3 e = transpose(rot) * d; float ra = atan(e.y, e.x) / 6.2831853, de = asin(clamp(e.z, -1., 1.)) / 3.14159265; vec2 u = vec2(fract(.5 - ra), .5 - de); vec3 k = textureGrad(tK, u, dFdx(vec2(d.x, d.y)) * .2, dFdy(vec2(d.x, d.y)) * .2).rgb; k = max(k - .26, 0.); k *= k * 2.4 + .52; float x = 1. / max(d.y + .06, .06); c += k * vec3(.86, .93, 1.12) * mw * exp(-.11 * x) * 1.15; } o = vec4(c + grain(gl_FragCoord.xy) * 2., 1.); }"},Dm={v:Sd.v,f:Md+`in vec2 s; out vec4 o; void main(){ vec4 e = iPV * vec4(s, 1., 1.); vec3 d = normalize(e.xyz); if (d.y < -.02) discard; vec2 p = d.xz / (d.y + .16); float n = fbm(p * 1.05 + vec2(tt * .020, 3.)) * .70 + fbm(p * 3.6 - vec2(tt * .034, 0.)) * .30, a = smoothstep(1. - cov - .14, 1. - cov + .26, n * .94 + .03) * smoothstep(.01, .25, cov), sh = .6 + 1.0 * (n - .3); vec3 q = glow(d) * lit; float t = q.x + q.y * .9 + q.z * .7;
  vec3 c = vec3(.034, .046, .086) * sh + moon * vec3(.105, .126, .188) * sh * (.6 + 1.5 * pow(max(dot(d, mdir), 0.), 14.)) + (1. - exp(-.80 * t * vec3(1., .68, .42))) * .40 * (.45 + .75 * sh); if (sunA > -14.) c += vec3(.22, .20, .30) * pow(clamp((sunA + 14.) / 14., 0., 1.), 2.) * sh; a *= .97; o = vec4(c * a, a); }`},Nm={v:"uniform vec3 at, ux, uy; uniform float size; out vec2 q; void main(){ q = position.xy; vec3 p = at * 100. + (ux * q.x + uy * q.y) * size * 100.; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",f:"precision highp float; uniform sampler2D tO; uniform vec3 sunL; uniform vec3 back; in vec2 q; out vec4 o; void main(){ float r = length(q); vec4 t = texture(tO, vec2(q.x * .5 + .5, .5 - q.y * .5)); float al = smoothstep(1., .965, r); if (al <= 0.) discard; vec3 n = vec3(q, sqrt(max(1. - r * r, 0.))); float l = smoothstep(-.03, .16, dot(n, sunL)); vec3 c = t.rgb * vec3(1.06, 1.02, .93); o = vec4(mix(back + c * .035, c * 1.12, l) * al, al); }"},Um={v:"precision highp float; in vec3 nn; in vec2 hl; out vec3 p, n; out vec2 w; void main(){ p = position; n = nn; w = hl; vec4 c = projectionMatrix * viewMatrix * vec4(position, 1.); float z = log(max(length(position), .012) / .01) / log(40000.); c.z = (z * 2. - 1.) * c.w; gl_Position = c; }",f:Md+`uniform sampler2D tL; uniform vec2 me2; in vec3 p, n; in vec2 w; out vec4 o; void main(){ float D = length(p), h = w.x, lake = w.y; vec3 N = normalize(n), d = p / D; float st = 1. - N.y, l = max(dot(N, mdir), 0.); float snow = smoothstep(900., 1700., h) * (1. - smoothstep(.35, .62, st) * .75); vec2 g2 = p.xz + me2; float n1 = fbm(g2 * 2.6), n2 = fbm(g2 * 11.), near = exp(-D / 9.); float wood = smoothstep(2050., 1650., h) * smoothstep(.44, .62, n1 + (n2 - .5) * .5) * (1. - lake); snow = clamp(snow + (n2 - .5) * .7 * near * step(.05, snow) - wood * .75, 0., 1.); vec3 alb = mix(vec3(.046, .058, .084) * (.7 + .6 * n2), vec3(.37, .40, .47) * (.80 + .36 * n1), snow); alb *= 1. - .35 * wood; alb = mix(alb, vec3(.030, .045, .085), lake);
  vec3 c = alb * (vec3(.150, .180, .285) * (1. + .5 * dark) + moon * (l * 1.05 + .10) * vec3(.88, .90, .98)); if (sunA > -14.) c += alb * vec3(.30, .30, .42) * pow(clamp((sunA + 14.) / 14., 0., 1.), 2.) * 1.6; vec2 u = (p.xz + me2 - vec2(-215., -204.)) / vec2(550., 430.); float T = textureLod(tL, u, 2.4).r; c += lit * T * vec3(1., .56, .25) * .10 * (1. - lake) * smoothstep(.05, 1.5, D); vec3 q = glow(vec3(d.x, .02, d.z)) * lit; c += alb * (q.x + q.y) * vec3(1., .66, .4) * .28;
  vec3 hz = air(normalize(vec3(d.x, .035, d.z))); float f = 1. - exp(-D / 58.); c = mix(c, hz * .92, f * .86); o = vec4(c + grain(gl_FragCoord.xy) * 2., 1.); }`},Fm={v:"precision highp float; in float b; uniform float dpr, lit; out float a; void main(){ float D = length(position); vec4 c = projectionMatrix * viewMatrix * vec4(position, 1.); float z = log(max(D * .996 - .004, .012) / .01) / log(40000.); c.z = (z * 2. - 1.) * c.w; gl_Position = c; gl_PointSize = clamp(3.4 / pow(D, .45), 1.5, 9.) * dpr; a = b * lit * clamp(1.5 / pow(D, .5), .16, 1.); if (lit < .01) gl_Position = vec4(9., 9., 9., 1.); }",f:"precision highp float; in float a; out vec4 o; void main(){ float r = length(gl_PointCoord - .5) * 2.; o = vec4(mix(vec3(1., .60, .26), vec3(1., .88, .66), smoothstep(.5, .0, r)) * pow(max(1. - r, 0.), 1.6) * a * 1.5, 0.); }"},bd={v:"uniform mat3 rot; void main(){ vec3 d = rot * position; gl_Position = projectionMatrix * viewMatrix * vec4(d * 100., 1.); }",f:"precision highp float; uniform vec4 ink; out vec4 o; void main(){ o = vec4(ink.rgb * ink.a, ink.a); }"};var cc={};Ng(cc,{AU_PER_LY:()=>Zm,AngleBetween:()=>mh,AngleFromSun:()=>qo,Apsis:()=>zr,ApsisKind:()=>ir,AstroTime:()=>os,Atmosphere:()=>x1,AtmosphereInfo:()=>j0,AxisInfo:()=>ic,BackdatePosition:()=>m1,BaryState:()=>aM,Body:()=>j,CALLISTO_RADIUS_KM:()=>yy,C_AUDAY:()=>fh,CalcMoonCount:()=>a1,CombineRotation:()=>or,Constellation:()=>OM,ConstellationInfo:()=>ih,CorrectLightTravel:()=>p1,DEG2RAD:()=>Ft,DefineStar:()=>Fy,DeltaT_EspenakMeeus:()=>$d,DeltaT_JplHorizons:()=>zy,EUROPA_RADIUS_KM:()=>_y,EclipseEvent:()=>ch,EclipseKind:()=>Ri,Ecliptic:()=>Qa,EclipticCoordinates:()=>X0,EclipticGeoMoon:()=>k0,EclipticLongitude:()=>Or,Elongation:()=>v1,ElongationEvent:()=>nh,Equator:()=>rr,EquatorFromVector:()=>ef,EquatorialCoordinates:()=>Ho,GANYMEDE_RADIUS_KM:()=>vy,GeoEmbState:()=>Kd,GeoMoon:()=>as,GeoMoonState:()=>rc,GeoVector:()=>_i,GlobalSolarEclipseInfo:()=>ah,GravitySimulator:()=>Wd,HOUR2RAD:()=>Ed,HelioDistance:()=>Nr,HelioState:()=>Z0,HelioVector:()=>ss,Horizon:()=>Br,HorizonFromVector:()=>EM,HorizontalCoordinates:()=>q0,HourAngle:()=>_M,HourAngleEvent:()=>th,IO_RADIUS_KM:()=>xy,IdentityMatrix:()=>AM,Illumination:()=>er,IlluminationInfo:()=>K0,InverseRefraction:()=>b1,InverseRotation:()=>Jo,JUPITER_EQUATORIAL_RADIUS_KM:()=>py,JUPITER_MEAN_RADIUS_KM:()=>gy,JUPITER_POLAR_RADIUS_KM:()=>my,JupiterMoons:()=>oM,JupiterMoonsInfo:()=>J0,KM_PER_AU:()=>on,LagrangePoint:()=>QM,LagrangePointFast:()=>k1,Libration:()=>Hy,LibrationInfo:()=>W0,LocalSolarEclipseInfo:()=>lh,LunarEclipseInfo:()=>sh,MakeRotation:()=>Yy,MakeTime:()=>oe,MassProduct:()=>Id,MoonPhase:()=>tf,MoonQuarter:()=>Q0,NextGlobalSolarEclipse:()=>WM,NextLocalSolarEclipse:()=>lf,NextLunarApsis:()=>SM,NextLunarEclipse:()=>cf,NextMoonNode:()=>JM,NextMoonQuarter:()=>dM,NextPlanetApsis:()=>wM,NextTransit:()=>YM,NodeEventInfo:()=>uh,NodeEventKind:()=>Ts,Observer:()=>Ur,ObserverGravity:()=>Qy,ObserverState:()=>Zy,ObserverVector:()=>Jy,PairLongitude:()=>jd,Pivot:()=>TM,PlanetOrbitalPeriod:()=>Oy,RAD2DEG:()=>xn,RAD2HOUR:()=>qd,Refraction:()=>nc,RotateState:()=>Sh,RotateVector:()=>Za,RotationAxis:()=>KM,RotationMatrix:()=>Pn,Rotation_ECL_EQD:()=>R1,Rotation_ECL_EQJ:()=>CM,Rotation_ECL_HOR:()=>C1,Rotation_ECT_EQD:()=>P1,Rotation_ECT_EQJ:()=>IM,Rotation_EQD_ECL:()=>E1,Rotation_EQD_ECT:()=>I1,Rotation_EQD_EQJ:()=>wh,Rotation_EQD_HOR:()=>sf,Rotation_EQJ_ECL:()=>w1,Rotation_EQJ_ECT:()=>PM,Rotation_EQJ_EQD:()=>bh,Rotation_EQJ_GAL:()=>DM,Rotation_EQJ_HOR:()=>rf,Rotation_GAL_EQJ:()=>NM,Rotation_HOR_ECL:()=>LM,Rotation_HOR_EQD:()=>A1,Rotation_HOR_EQJ:()=>T1,Search:()=>Un,SearchAltitude:()=>mM,SearchGlobalSolarEclipse:()=>U1,SearchHourAngle:()=>xM,SearchLocalSolarEclipse:()=>Th,SearchLunarApsis:()=>y1,SearchLunarEclipse:()=>Ah,SearchMaxElongation:()=>yM,SearchMoonNode:()=>B1,SearchMoonPhase:()=>kr,SearchMoonQuarter:()=>g1,SearchPeakMagnitude:()=>MM,SearchPlanetApsis:()=>M1,SearchRelativeLongitude:()=>Xo,SearchRiseSet:()=>oc,SearchSunLongitude:()=>yh,SearchTransit:()=>O1,SeasonInfo:()=>eh,Seasons:()=>vM,SetDeltaTFunction:()=>By,SiderealTime:()=>l1,SphereFromVector:()=>nf,Spherical:()=>nr,StateVector:()=>En,SunPosition:()=>u1,TransitInfo:()=>hh,Vector:()=>He,VectorFromHorizon:()=>RM,VectorFromSphere:()=>Mh,VectorObserver:()=>Ky,e_tilt:()=>sr});var fh=173.1446326846693,on=14959787069098932e-8,Zm=63241.07708807546,Ft=.017453292519943295,Ed=.26179938779914946,xn=57.29577951308232,qd=3.819718634205488,py=71492,my=66854,gy=69911,xy=1821.6,_y=1560.8,vy=2631.2,yy=2410.3,Km=365.24217,Om=new Date("2000-01-01T12:00:00Z"),ki=2*Math.PI,js=3600*(180/Math.PI),Io=484813681109536e-20,Qm=10800*60,My=2*Qm,zm=7292115e-11,Sy=Qm/Math.PI,by=-.17-5*Math.log10(Sy),V0=29.530588,ph=24*3600,wy=ph*1e3,jm=.9972695717592592,Ja=695700,t1=Ja/on,is=.996647180302104,Lo=is*is,Rs=6378.1366,Ay=Rs/on,Ty=Rs*is,e1=6371,Ey=88,Ry=e1+Ey,Cy=1738.1,Py=Cy/on,Ei=1737.4,n1=1736,Iy=n1/on,Ly=34/60,Xd=81.30056,sc=.0002959122082855911,Rd=4912547451450812e-26,Cd=7243452486162703e-25,Ka=8887692390113509e-25,Pd=9549535105779258e-26,Oo=2825345909524226e-22,zo=8459715185680659e-23,Bo=1292024916781969e-23,ko=1524358900784276e-23,Dy=218869976542597e-26,G0=Ka/Xd;function Id(n){switch(n){case j.Sun:return sc;case j.Mercury:return Rd;case j.Venus:return Cd;case j.Earth:return Ka;case j.Moon:return G0;case j.EMB:return Ka+G0;case j.Mars:return Pd;case j.Jupiter:return Oo;case j.Saturn:return zo;case j.Uranus:return Bo;case j.Neptune:return ko;case j.Pluto:return Dy;default:throw`Do not know mass product for body: ${n}`}}function H0(n){if(n!==!0&&n!==!1)throw console.trace(),`Value is not boolean: ${n}`;return n}function ke(n){if(!Number.isFinite(n))throw console.trace(),`Value is not a finite number: ${n}`;return n}function Co(n){return n-Math.floor(n)}function mh(n,t){let e=n.x*n.x+n.y*n.y+n.z*n.z;if(Math.abs(e)<1e-8)throw"AngleBetween: first vector is too short.";let i=t.x*t.x+t.y*t.y+t.z*t.z;if(Math.abs(i)<1e-8)throw"AngleBetween: second vector is too short.";let s=(n.x*t.x+n.y*t.y+n.z*t.z)/Math.sqrt(e*i);return s<=-1?180:s>=1?0:xn*Math.acos(s)}var j;(function(n){n.Sun="Sun",n.Moon="Moon",n.Mercury="Mercury",n.Venus="Venus",n.Earth="Earth",n.Mars="Mars",n.Jupiter="Jupiter",n.Saturn="Saturn",n.Uranus="Uranus",n.Neptune="Neptune",n.Pluto="Pluto",n.SSB="SSB",n.EMB="EMB",n.Star1="Star1",n.Star2="Star2",n.Star3="Star3",n.Star4="Star4",n.Star5="Star5",n.Star6="Star6",n.Star7="Star7",n.Star8="Star8"})(j||(j={}));var Ny=[j.Star1,j.Star2,j.Star3,j.Star4,j.Star5,j.Star6,j.Star7,j.Star8],Uy=[{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0}];function i1(n){let t=Ny.indexOf(n);return t>=0?Uy[t]:null}function gh(n){let t=i1(n);return t&&t.dist>0?t:null}function Fy(n,t,e,i){let s=i1(n);if(!s)throw`Invalid star body: ${n}`;if(ke(t),ke(e),ke(i),t<0||t>=24)throw`Invalid right ascension for star: ${t}`;if(e<-90||e>90)throw`Invalid declination for star: ${e}`;if(i<1)throw`Invalid star distance: ${i}`;s.ra=t,s.dec=e,s.dist=i*Zm}var hn;(function(n){n[n.From2000=0]="From2000",n[n.Into2000=1]="Into2000"})(hn||(hn={}));var rs={Mercury:{OrbitalPeriod:87.969},Venus:{OrbitalPeriod:224.701},Earth:{OrbitalPeriod:365.256},Mars:{OrbitalPeriod:686.98},Jupiter:{OrbitalPeriod:4332.589},Saturn:{OrbitalPeriod:10759.22},Uranus:{OrbitalPeriod:30685.4},Neptune:{OrbitalPeriod:60189},Pluto:{OrbitalPeriod:90560}};function Oy(n){if(n in rs)return rs[n].OrbitalPeriod;throw`Unknown orbital period for: ${n}`}var Qn={Mercury:[[[[4.40250710144,0,0],[.40989414977,1.48302034195,26087.9031415742],[.050462942,4.47785489551,52175.8062831484],[.00855346844,1.16520322459,78263.70942472259],[.00165590362,4.11969163423,104351.61256629678],[.00034561897,.77930768443,130439.51570787099],[7583476e-11,3.71348404924,156527.41884944518]],[[26087.90313685529,0,0],[.01131199811,6.21874197797,26087.9031415742],[.00292242298,3.04449355541,52175.8062831484],[.00075775081,6.08568821653,78263.70942472259],[.00019676525,2.80965111777,104351.61256629678]]],[[[.11737528961,1.98357498767,26087.9031415742],[.02388076996,5.03738959686,52175.8062831484],[.01222839532,3.14159265359,0],[.0054325181,1.79644363964,78263.70942472259],[.0012977877,4.83232503958,104351.61256629678],[.00031866927,1.58088495658,130439.51570787099],[7963301e-11,4.60972126127,156527.41884944518]],[[.00274646065,3.95008450011,26087.9031415742],[.00099737713,3.14159265359,0]]],[[[.39528271651,0,0],[.07834131818,6.19233722598,26087.9031415742],[.00795525558,2.95989690104,52175.8062831484],[.00121281764,6.01064153797,78263.70942472259],[.00021921969,2.77820093972,104351.61256629678],[4354065e-11,5.82894543774,130439.51570787099]],[[.0021734774,4.65617158665,26087.9031415742],[.00044141826,1.42385544001,52175.8062831484]]]],Venus:[[[[3.17614666774,0,0],[.01353968419,5.59313319619,10213.285546211],[.00089891645,5.30650047764,20426.571092422],[5477194e-11,4.41630661466,7860.4193924392],[3455741e-11,2.6996444782,11790.6290886588],[2372061e-11,2.99377542079,3930.2096962196],[1317168e-11,5.18668228402,26.2983197998],[1664146e-11,4.25018630147,1577.3435424478],[1438387e-11,4.15745084182,9683.5945811164],[1200521e-11,6.15357116043,30639.856638633]],[[10213.28554621638,0,0],[.00095617813,2.4640651111,10213.285546211],[7787201e-11,.6247848222,20426.571092422]]],[[[.05923638472,.26702775812,10213.285546211],[.00040107978,1.14737178112,20426.571092422],[.00032814918,3.14159265359,0]],[[.00287821243,1.88964962838,10213.285546211]]],[[[.72334820891,0,0],[.00489824182,4.02151831717,10213.285546211],[1658058e-11,4.90206728031,20426.571092422],[1378043e-11,1.12846591367,11790.6290886588],[1632096e-11,2.84548795207,7860.4193924392],[498395e-11,2.58682193892,9683.5945811164],[221985e-11,2.01346696541,19367.1891622328],[237454e-11,2.55136053886,15720.8387848784]],[[.00034551041,.89198706276,10213.285546211]]]],Earth:[[[[1.75347045673,0,0],[.03341656453,4.66925680415,6283.0758499914],[.00034894275,4.62610242189,12566.1516999828],[3417572e-11,2.82886579754,3.523118349],[3497056e-11,2.74411783405,5753.3848848968],[3135899e-11,3.62767041756,77713.7714681205],[2676218e-11,4.41808345438,7860.4193924392],[2342691e-11,6.13516214446,3930.2096962196],[1273165e-11,2.03709657878,529.6909650946],[1324294e-11,.74246341673,11506.7697697936],[901854e-11,2.04505446477,26.2983197998],[1199167e-11,1.10962946234,1577.3435424478],[857223e-11,3.50849152283,398.1490034082],[779786e-11,1.17882681962,5223.6939198022],[99025e-10,5.23268072088,5884.9268465832],[753141e-11,2.53339052847,5507.5532386674],[505267e-11,4.58292599973,18849.2275499742],[492392e-11,4.20505711826,775.522611324],[356672e-11,2.91954114478,.0673103028],[284125e-11,1.89869240932,796.2980068164],[242879e-11,.34481445893,5486.777843175],[317087e-11,5.84901948512,11790.6290886588],[271112e-11,.31486255375,10977.078804699],[206217e-11,4.80646631478,2544.3144198834],[205478e-11,1.86953770281,5573.1428014331],[202318e-11,2.45767790232,6069.7767545534],[126225e-11,1.08295459501,20.7753954924],[155516e-11,.83306084617,213.299095438]],[[6283.0758499914,0,0],[.00206058863,2.67823455808,6283.0758499914],[4303419e-11,2.63512233481,12566.1516999828]],[[8721859e-11,1.07253635559,6283.0758499914]]],[[],[[.00227777722,3.4137662053,6283.0758499914],[3805678e-11,3.37063423795,12566.1516999828]]],[[[1.00013988784,0,0],[.01670699632,3.09846350258,6283.0758499914],[.00013956024,3.05524609456,12566.1516999828],[308372e-10,5.19846674381,77713.7714681205],[1628463e-11,1.17387558054,5753.3848848968],[1575572e-11,2.84685214877,7860.4193924392],[924799e-11,5.45292236722,11506.7697697936],[542439e-11,4.56409151453,3930.2096962196],[47211e-10,3.66100022149,5884.9268465832],[85831e-11,1.27079125277,161000.6857376741],[57056e-11,2.01374292245,83996.84731811189],[55736e-11,5.2415979917,71430.69561812909],[174844e-11,3.01193636733,18849.2275499742],[243181e-11,4.2734953079,11790.6290886588]],[[.00103018607,1.10748968172,6283.0758499914],[1721238e-11,1.06442300386,12566.1516999828]],[[4359385e-11,5.78455133808,6283.0758499914]]]],Mars:[[[[6.20347711581,0,0],[.18656368093,5.0503710027,3340.6124266998],[.01108216816,5.40099836344,6681.2248533996],[.00091798406,5.75478744667,10021.8372800994],[.00027744987,5.97049513147,3.523118349],[.00010610235,2.93958560338,2281.2304965106],[.00012315897,.84956094002,2810.9214616052],[8926784e-11,4.15697846427,.0172536522],[8715691e-11,6.11005153139,13362.4497067992],[6797556e-11,.36462229657,398.1490034082],[7774872e-11,3.33968761376,5621.8429232104],[3575078e-11,1.6618650571,2544.3144198834],[4161108e-11,.22814971327,2942.4634232916],[3075252e-11,.85696614132,191.4482661116],[2628117e-11,.64806124465,3337.0893083508],[2937546e-11,6.07893711402,.0673103028],[2389414e-11,5.03896442664,796.2980068164],[2579844e-11,.02996736156,3344.1355450488],[1528141e-11,1.14979301996,6151.533888305],[1798806e-11,.65634057445,529.6909650946],[1264357e-11,3.62275122593,5092.1519581158],[1286228e-11,3.06796065034,2146.1654164752],[1546404e-11,2.91579701718,1751.539531416],[1024902e-11,3.69334099279,8962.4553499102],[891566e-11,.18293837498,16703.062133499],[858759e-11,2.4009381194,2914.0142358238],[832715e-11,2.46418619474,3340.5951730476],[83272e-10,4.49495782139,3340.629680352],[712902e-11,3.66335473479,1059.3819301892],[748723e-11,3.82248614017,155.4203994342],[723861e-11,.67497311481,3738.761430108],[635548e-11,2.92182225127,8432.7643848156],[655162e-11,.48864064125,3127.3133312618],[550474e-11,3.81001042328,.9803210682],[55275e-10,4.47479317037,1748.016413067],[425966e-11,.55364317304,6283.0758499914],[415131e-11,.49662285038,213.299095438],[472167e-11,3.62547124025,1194.4470102246],[306551e-11,.38052848348,6684.7479717486],[312141e-11,.99853944405,6677.7017350506],[293198e-11,4.22131299634,20.7753954924],[302375e-11,4.48618007156,3532.0606928114],[274027e-11,.54222167059,3340.545116397],[281079e-11,5.88163521788,1349.8674096588],[231183e-11,1.28242156993,3870.3033917944],[283602e-11,5.7688543494,3149.1641605882],[236117e-11,5.75503217933,3333.498879699],[274033e-11,.13372524985,3340.6797370026],[299395e-11,2.78323740866,6254.6266625236]],[[3340.61242700512,0,0],[.01457554523,3.60433733236,3340.6124266998],[.00168414711,3.92318567804,6681.2248533996],[.00020622975,4.26108844583,10021.8372800994],[3452392e-11,4.7321039319,3.523118349],[2586332e-11,4.60670058555,13362.4497067992],[841535e-11,4.45864030426,2281.2304965106]],[[.00058152577,2.04961712429,3340.6124266998],[.00013459579,2.45738706163,6681.2248533996]]],[[[.03197134986,3.76832042431,3340.6124266998],[.00298033234,4.10616996305,6681.2248533996],[.00289104742,0,0],[.00031365539,4.4465105309,10021.8372800994],[34841e-9,4.7881254926,13362.4497067992]],[[.00217310991,6.04472194776,3340.6124266998],[.00020976948,3.14159265359,0],[.00012834709,1.60810667915,6681.2248533996]]],[[[1.53033488271,0,0],[.1418495316,3.47971283528,3340.6124266998],[.00660776362,3.81783443019,6681.2248533996],[.00046179117,4.15595316782,10021.8372800994],[8109733e-11,5.55958416318,2810.9214616052],[7485318e-11,1.77239078402,5621.8429232104],[5523191e-11,1.3643630377,2281.2304965106],[382516e-10,4.49407183687,13362.4497067992],[2306537e-11,.09081579001,2544.3144198834],[1999396e-11,5.36059617709,3337.0893083508],[2484394e-11,4.9254563992,2942.4634232916],[1960195e-11,4.74249437639,3344.1355450488],[1167119e-11,2.11260868341,5092.1519581158],[1102816e-11,5.00908403998,398.1490034082],[899066e-11,4.40791133207,529.6909650946],[992252e-11,5.83861961952,6151.533888305],[807354e-11,2.10217065501,1059.3819301892],[797915e-11,3.44839203899,796.2980068164],[740975e-11,1.49906336885,2146.1654164752]],[[.01107433345,2.03250524857,3340.6124266998],[.00103175887,2.37071847807,6681.2248533996],[128772e-9,0,0],[.0001081588,2.70888095665,10021.8372800994]],[[.00044242249,.47930604954,3340.6124266998],[8138042e-11,.86998389204,6681.2248533996]]]],Jupiter:[[[[.59954691494,0,0],[.09695898719,5.06191793158,529.6909650946],[.00573610142,1.44406205629,7.1135470008],[.00306389205,5.41734730184,1059.3819301892],[.00097178296,4.14264726552,632.7837393132],[.00072903078,3.64042916389,522.5774180938],[.00064263975,3.41145165351,103.0927742186],[.00039806064,2.29376740788,419.4846438752],[.00038857767,1.27231755835,316.3918696566],[.00027964629,1.7845459182,536.8045120954],[.0001358973,5.7748104079,1589.0728952838],[8246349e-11,3.5822792584,206.1855484372],[8768704e-11,3.63000308199,949.1756089698],[7368042e-11,5.0810119427,735.8765135318],[626315e-10,.02497628807,213.299095438],[6114062e-11,4.51319998626,1162.4747044078],[4905396e-11,1.32084470588,110.2063212194],[5305285e-11,1.30671216791,14.2270940016],[5305441e-11,4.18625634012,1052.2683831884],[4647248e-11,4.69958103684,3.9321532631],[3045023e-11,4.31676431084,426.598190876],[2609999e-11,1.56667394063,846.0828347512],[2028191e-11,1.06376530715,3.1813937377],[1764763e-11,2.14148655117,1066.49547719],[1722972e-11,3.88036268267,1265.5674786264],[1920945e-11,.97168196472,639.897286314],[1633223e-11,3.58201833555,515.463871093],[1431999e-11,4.29685556046,625.6701923124],[973272e-11,4.09764549134,95.9792272178]],[[529.69096508814,0,0],[.00489503243,4.2208293947,529.6909650946],[.00228917222,6.02646855621,7.1135470008],[.00030099479,4.54540782858,1059.3819301892],[.0002072092,5.45943156902,522.5774180938],[.00012103653,.16994816098,536.8045120954],[6067987e-11,4.42422292017,103.0927742186],[5433968e-11,3.98480737746,419.4846438752],[4237744e-11,5.89008707199,14.2270940016]],[[.00047233601,4.32148536482,7.1135470008],[.00030649436,2.929777887,529.6909650946],[.00014837605,3.14159265359,0]]],[[[.02268615702,3.55852606721,529.6909650946],[.00109971634,3.90809347197,1059.3819301892],[.00110090358,0,0],[8101428e-11,3.60509572885,522.5774180938],[6043996e-11,4.25883108339,1589.0728952838],[6437782e-11,.30627119215,536.8045120954]],[[.00078203446,1.52377859742,529.6909650946]]],[[[5.20887429326,0,0],[.25209327119,3.49108639871,529.6909650946],[.00610599976,3.84115365948,1059.3819301892],[.00282029458,2.57419881293,632.7837393132],[.00187647346,2.07590383214,522.5774180938],[.00086792905,.71001145545,419.4846438752],[.00072062974,.21465724607,536.8045120954],[.00065517248,5.9799588479,316.3918696566],[.00029134542,1.67759379655,103.0927742186],[.00030135335,2.16132003734,949.1756089698],[.00023453271,3.54023522184,735.8765135318],[.00022283743,4.19362594399,1589.0728952838],[.00023947298,.2745803748,7.1135470008],[.00013032614,2.96042965363,1162.4747044078],[970336e-10,1.90669633585,206.1855484372],[.00012749023,2.71550286592,1052.2683831884],[7057931e-11,2.18184839926,1265.5674786264],[6137703e-11,6.26418240033,846.0828347512],[2616976e-11,2.00994012876,1581.959348283]],[[.0127180152,2.64937512894,529.6909650946],[.00061661816,3.00076460387,1059.3819301892],[.00053443713,3.89717383175,522.5774180938],[.00031185171,4.88276958012,536.8045120954],[.00041390269,0,0]]]],Saturn:[[[[.87401354025,0,0],[.11107659762,3.96205090159,213.299095438],[.01414150957,4.58581516874,7.1135470008],[.00398379389,.52112032699,206.1855484372],[.00350769243,3.30329907896,426.598190876],[.00206816305,.24658372002,103.0927742186],[792713e-9,3.84007056878,220.4126424388],[.00023990355,4.66976924553,110.2063212194],[.00016573588,.43719228296,419.4846438752],[.00014906995,5.76903183869,316.3918696566],[.0001582029,.93809155235,632.7837393132],[.00014609559,1.56518472,3.9321532631],[.00013160301,4.44891291899,14.2270940016],[.00015053543,2.71669915667,639.897286314],[.00013005299,5.98119023644,11.0457002639],[.00010725067,3.12939523827,202.2533951741],[5863206e-11,.23656938524,529.6909650946],[5227757e-11,4.20783365759,3.1813937377],[6126317e-11,1.76328667907,277.0349937414],[5019687e-11,3.17787728405,433.7117378768],[459255e-10,.61977744975,199.0720014364],[4005867e-11,2.24479718502,63.7358983034],[2953796e-11,.98280366998,95.9792272178],[387367e-10,3.22283226966,138.5174968707],[2461186e-11,2.03163875071,735.8765135318],[3269484e-11,.77492638211,949.1756089698],[1758145e-11,3.2658010994,522.5774180938],[1640172e-11,5.5050445305,846.0828347512],[1391327e-11,4.02333150505,323.5054166574],[1580648e-11,4.37265307169,309.2783226558],[1123498e-11,2.83726798446,415.5524906121],[1017275e-11,3.71700135395,227.5261894396],[848642e-11,3.1915017083,209.3669421749]],[[213.2990952169,0,0],[.01297370862,1.82834923978,213.299095438],[.00564345393,2.88499717272,7.1135470008],[.00093734369,1.06311793502,426.598190876],[.00107674962,2.27769131009,206.1855484372],[.00040244455,2.04108104671,220.4126424388],[.00019941774,1.2795439047,103.0927742186],[.00010511678,2.7488034213,14.2270940016],[6416106e-11,.38238295041,639.897286314],[4848994e-11,2.43037610229,419.4846438752],[4056892e-11,2.92133209468,110.2063212194],[3768635e-11,3.6496533078,3.9321532631]],[[.0011644133,1.17988132879,7.1135470008],[.00091841837,.0732519584,213.299095438],[.00036661728,0,0],[.00015274496,4.06493179167,206.1855484372]]],[[[.04330678039,3.60284428399,213.299095438],[.00240348302,2.85238489373,426.598190876],[.00084745939,0,0],[.00030863357,3.48441504555,220.4126424388],[.00034116062,.57297307557,206.1855484372],[.0001473407,2.11846596715,639.897286314],[9916667e-11,5.79003188904,419.4846438752],[6993564e-11,4.7360468972,7.1135470008],[4807588e-11,5.43305312061,316.3918696566]],[[.00198927992,4.93901017903,213.299095438],[.00036947916,3.14159265359,0],[.00017966989,.5197943111,426.598190876]]],[[[9.55758135486,0,0],[.52921382865,2.39226219573,213.299095438],[.01873679867,5.2354960466,206.1855484372],[.01464663929,1.64763042902,426.598190876],[.00821891141,5.93520042303,316.3918696566],[.00547506923,5.0153261898,103.0927742186],[.0037168465,2.27114821115,220.4126424388],[.00361778765,3.13904301847,7.1135470008],[.00140617506,5.70406606781,632.7837393132],[.00108974848,3.29313390175,110.2063212194],[.00069006962,5.94099540992,419.4846438752],[.00061053367,.94037691801,639.897286314],[.00048913294,1.55733638681,202.2533951741],[.00034143772,.19519102597,277.0349937414],[.00032401773,5.47084567016,949.1756089698],[.00020936596,.46349251129,735.8765135318],[9796004e-11,5.20477537945,1265.5674786264],[.00011993338,5.98050967385,846.0828347512],[208393e-9,1.52102476129,433.7117378768],[.00015298404,3.0594381494,529.6909650946],[6465823e-11,.17732249942,1052.2683831884],[.00011380257,1.7310542704,522.5774180938],[3419618e-11,4.94550542171,1581.959348283]],[[.0618298134,.2584351148,213.299095438],[.00506577242,.71114625261,206.1855484372],[.00341394029,5.79635741658,426.598190876],[.00188491195,.47215589652,220.4126424388],[.00186261486,3.14159265359,0],[.00143891146,1.40744822888,7.1135470008]],[[.00436902572,4.78671677509,213.299095438]]]],Uranus:[[[[5.48129294297,0,0],[.09260408234,.89106421507,74.7815985673],[.01504247898,3.6271926092,1.4844727083],[.00365981674,1.89962179044,73.297125859],[.00272328168,3.35823706307,149.5631971346],[.00070328461,5.39254450063,63.7358983034],[.00068892678,6.09292483287,76.2660712756],[.00061998615,2.26952066061,2.9689454166],[.00061950719,2.85098872691,11.0457002639],[.0002646877,3.14152083966,71.8126531507],[.00025710476,6.11379840493,454.9093665273],[.0002107885,4.36059339067,148.0787244263],[.00017818647,1.74436930289,36.6485629295],[.00014613507,4.73732166022,3.9321532631],[.00011162509,5.8268179635,224.3447957019],[.0001099791,.48865004018,138.5174968707],[9527478e-11,2.95516862826,35.1640902212],[7545601e-11,5.236265824,109.9456887885],[4220241e-11,3.23328220918,70.8494453042],[40519e-9,2.277550173,151.0476698429],[3354596e-11,1.0654900738,4.4534181249],[2926718e-11,4.62903718891,9.5612275556],[349034e-10,5.48306144511,146.594251718],[3144069e-11,4.75199570434,77.7505439839],[2922333e-11,5.35235361027,85.8272988312],[2272788e-11,4.36600400036,70.3281804424],[2051219e-11,1.51773566586,.1118745846],[2148602e-11,.60745949945,38.1330356378],[1991643e-11,4.92437588682,277.0349937414],[1376226e-11,2.04283539351,65.2203710117],[1666902e-11,3.62744066769,380.12776796],[1284107e-11,3.11347961505,202.2533951741],[1150429e-11,.93343589092,3.1813937377],[1533221e-11,2.58594681212,52.6901980395],[1281604e-11,.54271272721,222.8603229936],[1372139e-11,4.19641530878,111.4301614968],[1221029e-11,.1990065003,108.4612160802],[946181e-11,1.19253165736,127.4717966068],[1150989e-11,4.17898916639,33.6796175129]],[[74.7815986091,0,0],[.00154332863,5.24158770553,74.7815985673],[.00024456474,1.71260334156,1.4844727083],[9258442e-11,.4282973235,11.0457002639],[8265977e-11,1.50218091379,63.7358983034],[915016e-10,1.41213765216,149.5631971346]]],[[[.01346277648,2.61877810547,74.7815985673],[623414e-9,5.08111189648,149.5631971346],[.00061601196,3.14159265359,0],[9963722e-11,1.61603805646,76.2660712756],[992616e-10,.57630380333,73.297125859]],[[.00034101978,.01321929936,74.7815985673]]],[[[19.21264847206,0,0],[.88784984413,5.60377527014,74.7815985673],[.03440836062,.32836099706,73.297125859],[.0205565386,1.7829515933,149.5631971346],[.0064932241,4.52247285911,76.2660712756],[.00602247865,3.86003823674,63.7358983034],[.00496404167,1.40139935333,454.9093665273],[.00338525369,1.58002770318,138.5174968707],[.00243509114,1.57086606044,71.8126531507],[.00190522303,1.99809394714,1.4844727083],[.00161858838,2.79137786799,148.0787244263],[.00143706183,1.38368544947,11.0457002639],[.00093192405,.17437220467,36.6485629295],[.00071424548,4.24509236074,224.3447957019],[.00089806014,3.66105364565,109.9456887885],[.00039009723,1.66971401684,70.8494453042],[.00046677296,1.39976401694,35.1640902212],[.00039025624,3.36234773834,277.0349937414],[.00036755274,3.88649278513,146.594251718],[.00030348723,.70100838798,151.0476698429],[.00029156413,3.180563367,77.7505439839],[.00022637073,.72518687029,529.6909650946],[.00011959076,1.7504339214,984.6003316219],[.00025620756,5.25656086672,380.12776796]],[[.01479896629,3.67205697578,74.7815985673]]]],Neptune:[[[[5.31188633046,0,0],[.0179847553,2.9010127389,38.1330356378],[.01019727652,.48580922867,1.4844727083],[.00124531845,4.83008090676,36.6485629295],[.00042064466,5.41054993053,2.9689454166],[.00037714584,6.09221808686,35.1640902212],[.00033784738,1.24488874087,76.2660712756],[.00016482741,7727998e-11,491.5579294568],[9198584e-11,4.93747051954,39.6175083461],[899425e-10,.27462171806,175.1660598002]],[[38.13303563957,0,0],[.00016604172,4.86323329249,1.4844727083],[.00015744045,2.27887427527,38.1330356378]]],[[[.03088622933,1.44104372644,38.1330356378],[.00027780087,5.91271884599,76.2660712756],[.00027623609,0,0],[.00015355489,2.52123799551,36.6485629295],[.00015448133,3.50877079215,39.6175083461]]],[[[30.07013205828,0,0],[.27062259632,1.32999459377,38.1330356378],[.01691764014,3.25186135653,36.6485629295],[.00807830553,5.18592878704,1.4844727083],[.0053776051,4.52113935896,35.1640902212],[.00495725141,1.5710564165,491.5579294568],[.00274571975,1.84552258866,175.1660598002],[.0001201232,1.92059384991,1021.2488945514],[.00121801746,5.79754470298,76.2660712756],[.00100896068,.3770272493,73.297125859],[.00135134092,3.37220609835,39.6175083461],[7571796e-11,1.07149207335,388.4651552382]]]]};function $d(n){var t,e,i,s,r,o,c;let a=2e3+(n-14)/Km;return a<-500?(t=(a-1820)/100,-20+32*t*t):a<500?(t=a/100,e=t*t,i=t*e,s=e*e,r=e*i,o=i*i,10583.6-1014.41*t+33.78311*e-5.952053*i-.1798452*s+.022174192*r+.0090316521*o):a<1600?(t=(a-1e3)/100,e=t*t,i=t*e,s=e*e,r=e*i,o=i*i,1574.2-556.01*t+71.23472*e+.319781*i-.8503463*s-.005050998*r+.0083572073*o):a<1700?(t=a-1600,e=t*t,i=t*e,120-.9808*t-.01532*e+i/7129):a<1800?(t=a-1700,e=t*t,i=t*e,s=e*e,8.83+.1603*t-.0059285*e+13336e-8*i-s/1174e3):a<1860?(t=a-1800,e=t*t,i=t*e,s=e*e,r=e*i,o=i*i,c=i*s,13.72-.332447*t+.0068612*e+.0041116*i-37436e-8*s+121272e-10*r-1699e-10*o+875e-12*c):a<1900?(t=a-1860,e=t*t,i=t*e,s=e*e,r=e*i,7.62+.5737*t-.251754*e+.01680668*i-.0004473624*s+r/233174):a<1920?(t=a-1900,e=t*t,i=t*e,s=e*e,-2.79+1.494119*t-.0598939*e+.0061966*i-197e-6*s):a<1941?(t=a-1920,e=t*t,i=t*e,21.2+.84493*t-.0761*e+.0020936*i):a<1961?(t=a-1950,e=t*t,i=t*e,29.07+.407*t-e/233+i/2547):a<1986?(t=a-1975,e=t*t,i=t*e,45.45+1.067*t-e/260-i/718):a<2005?(t=a-2e3,e=t*t,i=t*e,s=e*e,r=e*i,63.86+.3345*t-.060374*e+.0017275*i+651814e-9*s+2373599e-11*r):a<2050?(t=a-2e3,62.92+.32217*t+.005589*t*t):a<2150?(t=(a-1820)/100,-20+32*t*t-.5628*(2150-a)):(t=(a-1820)/100,-20+32*t*t)}function zy(n){return $d(Math.min(n,17*Km))}var s1=$d;function By(n){s1=n}function Bm(n){return n+s1(n)/86400}var os=class n{constructor(t){if(t instanceof n){this.date=t.date,this.ut=t.ut,this.tt=t.tt;return}let e=1e3*3600*24;if(t instanceof Date&&Number.isFinite(t.getTime())){this.date=t,this.ut=(t.getTime()-Om.getTime())/e,this.tt=Bm(this.ut);return}if(Number.isFinite(t)){this.date=new Date(Om.getTime()+t*e),this.ut=t,this.tt=Bm(this.ut);return}throw"Argument must be a Date object, an AstroTime object, or a numeric UTC Julian date."}static FromTerrestrialTime(t){let e=new n(t);for(;;){let i=t-e.tt;if(Math.abs(i)<1e-12)return e;e=e.AddDays(i)}}toString(){return this.date.toISOString()}AddDays(t){return new n(this.ut+t)}};function ky(n,t,e){return new os(n.ut+e*(t.ut-n.ut))}function oe(n){return n instanceof os?n:new os(n)}function Vy(n){function t(f){return f%My*Io}let e=n.tt/36525,i=t(128710479305e-5+e*1295965810481e-4),s=t(335779.526232+e*17395272628478e-4),r=t(107226070369e-5+e*1602961601209e-3),o=t(450160.398036-e*69628905431e-4),c=Math.sin(o),a=Math.cos(o),l=(-172064161-174666*e)*c+33386*a,h=(92052331+9086*e)*a+15377*c,d=2*(s-r+o);return c=Math.sin(d),a=Math.cos(d),l+=(-13170906-1675*e)*c-13696*a,h+=(5730336-3015*e)*a-4587*c,d=2*(s+o),c=Math.sin(d),a=Math.cos(d),l+=(-2276413-234*e)*c+2796*a,h+=(978459-485*e)*a+1374*c,d=2*o,c=Math.sin(d),a=Math.cos(d),l+=(2074554+207*e)*c-698*a,h+=(-897492+470*e)*a-291*c,c=Math.sin(i),a=Math.cos(i),l+=(1475877-3633*e)*c+11817*a,h+=(73871-184*e)*a-1924*c,{dpsi:-135e-6+l*1e-7,deps:388e-6+h*1e-7}}function r1(n){var t=n.tt/36525,e=((((-434e-10*t-576e-9)*t+.0020034)*t-1831e-7)*t-46.836769)*t+84381.406;return e/3600}var N0;function sr(n){if(!N0||Math.abs(N0.tt-n.tt)>1e-6){let t=Vy(n),e=r1(n),i=e+t.deps/3600;N0={tt:n.tt,dpsi:t.dpsi,deps:t.deps,ee:t.dpsi*Math.cos(e*Ft)/15,mobl:e,tobl:i}}return N0}function o1(n,t){let e=n*Ft,i=Math.cos(e),s=Math.sin(e);return[t[0],t[1]*i-t[2]*s,t[1]*s+t[2]*i]}function Gy(n,t){return o1(r1(n),t)}var a1=0;function tr(n){++a1;let t=n.tt/36525;function e(Mt,Xt){let It=[],ee;for(ee=0;ee<=Xt-Mt;++ee)It.push(0);return{min:Mt,array:It}}function i(Mt,Xt,It,ee){let Kt=[];for(let ne=0;ne<=Xt-Mt;++ne)Kt.push(e(It,ee));return{min:Mt,array:Kt}}function s(Mt,Xt,It){let ee=Mt.array[Xt-Mt.min];return ee.array[It-ee.min]}function r(Mt,Xt,It,ee){let Kt=Mt.array[Xt-Mt.min];Kt.array[It-Kt.min]=ee}let o,c,a,l,h,d,f,p,m,y,g,x,b,E,T,R,S,_,w,D,P,F,k,O=i(-6,6,1,4),q=i(-6,6,1,4);function K(Mt,Xt){return s(O,Mt,Xt)}function $(Mt,Xt){return s(q,Mt,Xt)}function X(Mt,Xt,It){return r(O,Mt,Xt,It)}function st(Mt,Xt,It){return r(q,Mt,Xt,It)}function V(Mt,Xt,It,ee,Kt){Kt(Mt*It-Xt*ee,Xt*It+Mt*ee)}function Q(Mt){return Math.sin(ki*Mt)}f=t*t,m=0,k=0,g=0,x=3422.7;var At=Q(.19833+.05611*t),wt=Q(.27869+.04508*t),Jt=Q(.16827-.36903*t),nt=Q(.34734-5.37261*t),L=Q(.10498-5.37899*t),ht=Q(.42681-.41855*t),yt=Q(.14943-5.37511*t);for(_=.84*At+.31*wt+14.27*Jt+7.26*nt+.28*L+.24*ht,w=2.94*At+.31*wt+14.27*Jt+9.34*nt+1.12*L+.83*ht,D=-6.4*At-1.89*ht,P=.21*At+.31*wt+14.27*Jt-88.7*nt-15.3*L+.24*ht-1.86*yt,F=_-D,p=-3332e-9*Q(.59734-5.37261*t)-539e-9*Q(.35498-5.37899*t)-64e-9*Q(.39943-5.37511*t),b=ki*Co(.60643382+1336.85522467*t-313e-8*f)+_/js,E=ki*Co(.37489701+1325.55240982*t+2565e-8*f)+w/js,T=ki*Co(.99312619+99.99735956*t-44e-8*f)+D/js,R=ki*Co(.25909118+1342.2278298*t-892e-8*f)+P/js,S=ki*Co(.82736186+1236.85308708*t-397e-8*f)+F/js,h=1;h<=4;++h){switch(h){case 1:a=E,c=4,l=1.000002208;break;case 2:a=T,c=3,l=.997504612-.002495388*t;break;case 3:a=R,c=4,l=1.000002708+139.978*p;break;case 4:a=S,c=6,l=1;break;default:throw`Internal error: I = ${h}`}for(X(0,h,1),X(1,h,Math.cos(a)*l),st(0,h,0),st(1,h,Math.sin(a)*l),d=2;d<=c;++d)V(K(d-1,h),$(d-1,h),K(1,h),$(1,h),(Mt,Xt)=>(X(d,h,Mt),st(d,h,Xt)));for(d=1;d<=c;++d)X(-d,h,K(d,h)),st(-d,h,-$(d,h))}function gt(Mt,Xt,It,ee){for(var Kt={x:1,y:0},ne=[0,Mt,Xt,It,ee],Qt=1;Qt<=4;++Qt)ne[Qt]!==0&&V(Kt.x,Kt.y,K(ne[Qt],Qt),$(ne[Qt],Qt),(ve,ie)=>(Kt.x=ve,Kt.y=ie));return Kt}function H(Mt,Xt,It,ee,Kt,ne,Qt,ve){var ie=gt(Kt,ne,Qt,ve);m+=Mt*ie.y,k+=Xt*ie.y,g+=It*ie.x,x+=ee*ie.x}H(13.902,14.06,-.001,.2607,0,0,0,4),H(.403,-4.01,.394,.0023,0,0,0,3),H(2369.912,2373.36,.601,28.2333,0,0,0,2),H(-125.154,-112.79,-.725,-.9781,0,0,0,1),H(1.979,6.98,-.445,.0433,1,0,0,4),H(191.953,192.72,.029,3.0861,1,0,0,2),H(-8.466,-13.51,.455,-.1093,1,0,0,1),H(22639.5,22609.07,.079,186.5398,1,0,0,0),H(18.609,3.59,-.094,.0118,1,0,0,-1),H(-4586.465,-4578.13,-.077,34.3117,1,0,0,-2),H(3.215,5.44,.192,-.0386,1,0,0,-3),H(-38.428,-38.64,.001,.6008,1,0,0,-4),H(-.393,-1.43,-.092,.0086,1,0,0,-6),H(-.289,-1.59,.123,-.0053,0,1,0,4),H(-24.42,-25.1,.04,-.3,0,1,0,2),H(18.023,17.93,.007,.1494,0,1,0,1),H(-668.146,-126.98,-1.302,-.3997,0,1,0,0),H(.56,.32,-.001,-.0037,0,1,0,-1),H(-165.145,-165.06,.054,1.9178,0,1,0,-2),H(-1.877,-6.46,-.416,.0339,0,1,0,-4),H(.213,1.02,-.074,.0054,2,0,0,4),H(14.387,14.78,-.017,.2833,2,0,0,2),H(-.586,-1.2,.054,-.01,2,0,0,1),H(769.016,767.96,.107,10.1657,2,0,0,0),H(1.75,2.01,-.018,.0155,2,0,0,-1),H(-211.656,-152.53,5.679,-.3039,2,0,0,-2),H(1.225,.91,-.03,-.0088,2,0,0,-3),H(-30.773,-34.07,-.308,.3722,2,0,0,-4),H(-.57,-1.4,-.074,.0109,2,0,0,-6),H(-2.921,-11.75,.787,-.0484,1,1,0,2),H(1.267,1.52,-.022,.0164,1,1,0,1),H(-109.673,-115.18,.461,-.949,1,1,0,0),H(-205.962,-182.36,2.056,1.4437,1,1,0,-2),H(.233,.36,.012,-.0025,1,1,0,-3),H(-4.391,-9.66,-.471,.0673,1,1,0,-4),H(.283,1.53,-.111,.006,1,-1,0,4),H(14.577,31.7,-1.54,.2302,1,-1,0,2),H(147.687,138.76,.679,1.1528,1,-1,0,0),H(-1.089,.55,.021,0,1,-1,0,-1),H(28.475,23.59,-.443,-.2257,1,-1,0,-2),H(-.276,-.38,-.006,-.0036,1,-1,0,-3),H(.636,2.27,.146,-.0102,1,-1,0,-4),H(-.189,-1.68,.131,-.0028,0,2,0,2),H(-7.486,-.66,-.037,-.0086,0,2,0,0),H(-8.096,-16.35,-.74,.0918,0,2,0,-2),H(-5.741,-.04,0,-9e-4,0,0,2,2),H(.255,0,0,0,0,0,2,1),H(-411.608,-.2,0,-.0124,0,0,2,0),H(.584,.84,0,.0071,0,0,2,-1),H(-55.173,-52.14,0,-.1052,0,0,2,-2),H(.254,.25,0,-.0017,0,0,2,-3),H(.025,-1.67,0,.0031,0,0,2,-4),H(1.06,2.96,-.166,.0243,3,0,0,2),H(36.124,50.64,-1.3,.6215,3,0,0,0),H(-13.193,-16.4,.258,-.1187,3,0,0,-2),H(-1.187,-.74,.042,.0074,3,0,0,-4),H(-.293,-.31,-.002,.0046,3,0,0,-6),H(-.29,-1.45,.116,-.0051,2,1,0,2),H(-7.649,-10.56,.259,-.1038,2,1,0,0),H(-8.627,-7.59,.078,-.0192,2,1,0,-2),H(-2.74,-2.54,.022,.0324,2,1,0,-4),H(1.181,3.32,-.212,.0213,2,-1,0,2),H(9.703,11.67,-.151,.1268,2,-1,0,0),H(-.352,-.37,.001,-.0028,2,-1,0,-1),H(-2.494,-1.17,-.003,-.0017,2,-1,0,-2),H(.36,.2,-.012,-.0043,2,-1,0,-4),H(-1.167,-1.25,.008,-.0106,1,2,0,0),H(-7.412,-6.12,.117,.0484,1,2,0,-2),H(-.311,-.65,-.032,.0044,1,2,0,-4),H(.757,1.82,-.105,.0112,1,-2,0,2),H(2.58,2.32,.027,.0196,1,-2,0,0),H(2.533,2.4,-.014,-.0212,1,-2,0,-2),H(-.344,-.57,-.025,.0036,0,3,0,-2),H(-.992,-.02,0,0,1,0,2,2),H(-45.099,-.02,0,-.001,1,0,2,0),H(-.179,-9.52,0,-.0833,1,0,2,-2),H(-.301,-.33,0,.0014,1,0,2,-4),H(-6.382,-3.37,0,-.0481,1,0,-2,2),H(39.528,85.13,0,-.7136,1,0,-2,0),H(9.366,.71,0,-.0112,1,0,-2,-2),H(.202,.02,0,0,1,0,-2,-4),H(.415,.1,0,.0013,0,1,2,0),H(-2.152,-2.26,0,-.0066,0,1,2,-2),H(-1.44,-1.3,0,.0014,0,1,-2,2),H(.384,-.04,0,0,0,1,-2,-2),H(1.938,3.6,-.145,.0401,4,0,0,0),H(-.952,-1.58,.052,-.013,4,0,0,-2),H(-.551,-.94,.032,-.0097,3,1,0,0),H(-.482,-.57,.005,-.0045,3,1,0,-2),H(.681,.96,-.026,.0115,3,-1,0,0),H(-.297,-.27,.002,-9e-4,2,2,0,-2),H(.254,.21,-.003,0,2,-2,0,-2),H(-.25,-.22,.004,.0014,1,3,0,-2),H(-3.996,0,0,4e-4,2,0,2,0),H(.557,-.75,0,-.009,2,0,2,-2),H(-.459,-.38,0,-.0053,2,0,-2,2),H(-1.298,.74,0,4e-4,2,0,-2,0),H(.538,1.14,0,-.0141,2,0,-2,-2),H(.263,.02,0,0,1,1,2,0),H(.426,.07,0,-6e-4,1,1,-2,-2),H(-.304,.03,0,3e-4,1,-1,2,0),H(-.372,-.19,0,-.0027,1,-1,-2,2),H(.418,0,0,0,0,0,4,0),H(-.33,-.04,0,0,3,0,2,0);function Gt(Mt,Xt,It,ee,Kt){return Mt*gt(Xt,It,ee,Kt).y}y=0,y+=Gt(-526.069,0,0,1,-2),y+=Gt(-3.352,0,0,1,-4),y+=Gt(44.297,1,0,1,-2),y+=Gt(-6,1,0,1,-4),y+=Gt(20.599,-1,0,1,0),y+=Gt(-30.598,-1,0,1,-2),y+=Gt(-24.649,-2,0,1,0),y+=Gt(-2,-2,0,1,-2),y+=Gt(-22.571,0,1,1,-2),y+=Gt(10.985,0,-1,1,-2),m+=.82*Q(.7736-62.5512*t)+.31*Q(.0466-125.1025*t)+.35*Q(.5785-25.1042*t)+.66*Q(.4591+1335.8075*t)+.64*Q(.313-91.568*t)+1.14*Q(.148+1331.2898*t)+.21*Q(.5918+1056.5859*t)+.44*Q(.5784+1322.8595*t)+.24*Q(.2275-5.7374*t)+.28*Q(.2965+2.6929*t)+.33*Q(.3132+6.3368*t),o=R+k/js;let Yt=(1.000002708+139.978*p)*(18518.511+1.189+g)*Math.sin(o)-6.24*Math.sin(3*o)+y;return{geo_eclip_lon:ki*Co((b+m/js)/ki),geo_eclip_lat:Math.PI/(180*3600)*Yt,distance_au:js*Ay/(.999953253*x)}}var W0=class{constructor(t,e,i,s,r,o){this.elat=t,this.elon=e,this.mlat=i,this.mlon=s,this.dist_km=r,this.diam_deg=o}};function Hy(n){let t=oe(n),e=t.tt/36525,i=e*e,s=i*e,r=i*i,o=tr(t),c=o.geo_eclip_lon,a=o.geo_eclip_lat,l=o.distance_au*on,h=Ft*1.543,d=Ft*Po(93.272095+483202.0175233*e-.0036539*i-s/3526e3+r/86331e4),f=Ft*Po(125.0445479-1934.1362891*e+.0020754*i+s/467441-r/60616e3),p=Ft*Po(357.5291092+35999.0502909*e-1536e-7*i+s/2449e4),m=Ft*Po(134.9633964+477198.8675055*e+.0087414*i+s/69699-r/14712e3),y=Ft*Po(297.8501921+445267.1114034*e-.0018819*i+s/545868-r/113065e3),g=1-.002516*e-74e-7*i,x=c-f,b=Math.atan2(Math.sin(x)*Math.cos(a)*Math.cos(h)-Math.sin(a)*Math.sin(h),Math.cos(x)*Math.cos(a)),E=Yo(xn*(b-d)),T=Math.asin(-Math.sin(x)*Math.cos(a)*Math.sin(h)-Math.sin(a)*Math.cos(h)),R=Ft*(119.75+131.849*e),S=Ft*(72.56+20.186*e),_=-.02752*Math.cos(m)+-.02245*Math.sin(d)+.00684*Math.cos(m-2*d)+-.00293*Math.cos(2*d)+-85e-5*Math.cos(2*d-2*y)+-54e-5*Math.cos(m-2*y)+-2e-4*Math.sin(m+d)+-2e-4*Math.cos(m+2*d)+-2e-4*Math.cos(m-d)+14e-5*Math.cos(m+2*d-2*y),w=-.02816*Math.sin(m)+.02244*Math.cos(d)+-.00682*Math.sin(m-2*d)+-.00279*Math.sin(2*d)+-83e-5*Math.sin(2*d-2*y)+69e-5*Math.sin(m-2*y)+4e-4*Math.cos(m+d)+-25e-5*Math.sin(2*m)+-23e-5*Math.sin(m+2*d)+2e-4*Math.cos(m-d)+19e-5*Math.sin(m-d)+13e-5*Math.sin(m+2*d-2*y)+-1e-4*Math.cos(m-3*d),P=-(.0252*g*Math.sin(p)+.00473*Math.sin(2*m-2*d)+-.00467*Math.sin(m)+.00396*Math.sin(R)+.00276*Math.sin(2*m-2*y)+.00196*Math.sin(f)+-.00183*Math.cos(m-d)+.00115*Math.sin(m-2*y)+-96e-5*Math.sin(m-y)+46e-5*Math.sin(2*d-2*y)+-39e-5*Math.sin(m-d)+-32e-5*Math.sin(m-p-y)+27e-5*Math.sin(2*m-p-2*y)+23e-5*Math.sin(S)+-14e-5*Math.sin(2*y)+14e-5*Math.cos(2*m-2*d)+-12e-5*Math.sin(m-2*d)+-12e-5*Math.sin(2*m)+11e-5*Math.sin(2*m-2*p-2*y))+(_*Math.cos(b)+w*Math.sin(b))*Math.tan(T),F=w*Math.cos(b)-_*Math.sin(b),k=2*xn*Math.atan(Ei/Math.sqrt(l*l-Ei*Ei));return new W0(xn*T+F,E+P,xn*a,xn*c,l,k)}function c1(n,t){return[n.rot[0][0]*t[0]+n.rot[1][0]*t[1]+n.rot[2][0]*t[2],n.rot[0][1]*t[0]+n.rot[1][1]*t[1]+n.rot[2][1]*t[2],n.rot[0][2]*t[0]+n.rot[1][2]*t[1]+n.rot[2][2]*t[2]]}function Vo(n,t,e){let i=xh(t,e);return c1(i,n)}function km(n,t,e){let i=xh(t,e);return Sh(i,n)}function xh(n,t){let e=n.tt/36525,i=84381.406,s=((((-951e-10*e+132851e-9)*e-.00114045)*e-1.0790069)*e+5038.481507)*e,r=((((3337e-10*e-467e-9)*e-.00772503)*e+.0512623)*e-.025754)*e+i,o=((((-56e-9*e+170663e-9)*e-.00121197)*e-2.3814292)*e+10.556403)*e;i*=Io,s*=Io,r*=Io,o*=Io;let c=Math.sin(i),a=Math.cos(i),l=Math.sin(-s),h=Math.cos(-s),d=Math.sin(-r),f=Math.cos(-r),p=Math.sin(o),m=Math.cos(o),y=m*h-l*p*f,g=m*l*a+p*f*h*a-c*p*d,x=m*l*c+p*f*h*c+a*p*d,b=-p*h-l*m*f,E=-p*l*a+m*f*h*a-c*m*d,T=-p*l*c+m*f*h*c+a*m*d,R=l*d,S=-d*h*a-c*f,_=-d*h*c+f*a;if(t===hn.Into2000)return new Pn([[y,g,x],[b,E,T],[R,S,_]]);if(t===hn.From2000)return new Pn([[y,b,R],[g,E,S],[x,T,_]]);throw"Invalid precess direction"}function Wy(n){let t=.779057273264+.00273781191135448*n.ut,e=n.ut%1,i=360*((t+e)%1);return i<0&&(i+=360),i}var U0;function Cs(n){if(!U0||U0.tt!==n.tt){let t=n.tt/36525,e=15*sr(n).ee,i=Wy(n),r=((e+.014506+((((-368e-10*t-29956e-9)*t-44e-8)*t+1.3915817)*t+4612.156534)*t)/3600+i)%360/15;r<0&&(r+=24),U0={tt:n.tt,st:r}}return U0.st}function l1(n){let t=oe(n);return Cs(t)}function qy(n,t){let e=n[0]*on,i=n[1]*on,s=n[2]*on,r=Math.hypot(e,i),o,c,a;if(r<1e-6)o=0,c=s>0?90:-90,a=Math.abs(s)-Ty;else{let l=Math.atan2(i,e);for(o=xn*l-15*t;o<=-180;)o+=360;for(;o>180;)o-=360;let h=Math.atan2(s,r),d,f,p,m=0;for(;;){if(++m>10)throw"inverse_terra failed to converge.";d=Math.cos(h),f=Math.sin(h);let g=(Lo-1)*Rs,x=d*d,b=f*f,E=x+Lo*b;p=Math.sqrt(E);let T=g*f*d/p-s*d+r*f;if(Math.abs(T)<1e-8)break;let R=g*((x-b)/p-b*x*(Lo-1)/(g*E))+s*f+r*d;h-=T/R}c=xn*h;let y=Rs/p;Math.abs(f)>Math.abs(d)?a=s/f-Lo*y:a=r/d-y}return new Ur(c,o,1e3*a)}function Yd(n,t){let e=n.latitude*Ft,i=Math.sin(e),s=Math.cos(e),r=1/Math.hypot(s,is*i),o=Lo*r,c=n.height/1e3,a=Rs*r+c,l=Rs*o+c,h=(15*t+n.longitude)*Ft,d=Math.sin(h),f=Math.cos(h);return{pos:[a*s*f/on,a*s*d/on,l*i/on],vel:[-zm*a*s*d*86400/on,zm*a*s*f*86400/on,0]}}function Go(n,t,e){let i=_h(t,e);return c1(i,n)}function Vm(n,t,e){let i=_h(t,e);return Sh(i,n)}function _h(n,t){let e=sr(n),i=e.mobl*Ft,s=e.tobl*Ft,r=e.dpsi*Io,o=Math.cos(i),c=Math.sin(i),a=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r),f=h,p=-d*o,m=-d*c,y=d*a,g=h*o*a+c*l,x=h*c*a-o*l,b=d*l,E=h*o*l-c*a,T=h*c*l+o*a;if(t===hn.From2000)return new Pn([[f,y,b],[p,g,E],[m,x,T]]);if(t===hn.Into2000)return new Pn([[f,p,m],[y,g,x],[b,E,T]]);throw"Invalid precess direction"}function vh(n,t,e){return e===hn.Into2000?Vo(Go(n,t,e),t,e):Go(Vo(n,t,e),t,e)}function Xy(n,t,e){return e===hn.Into2000?km(Vm(n,t,e),t,e):Vm(km(n,t,e),t,e)}function h1(n,t){let e=Cs(n),i=Yd(t,e).pos;return vh(i,n,hn.Into2000)}var He=class{constructor(t,e,i,s){this.x=t,this.y=e,this.z=i,this.t=s}Length(){return Math.hypot(this.x,this.y,this.z)}},En=class{constructor(t,e,i,s,r,o,c){this.x=t,this.y=e,this.z=i,this.vx=s,this.vy=r,this.vz=o,this.t=c}},nr=class{constructor(t,e,i){this.lat=ke(t),this.lon=ke(e),this.dist=ke(i)}},Ho=class{constructor(t,e,i,s){this.ra=ke(t),this.dec=ke(e),this.dist=ke(i),this.vec=s}};function $y(n){if(!(n instanceof Array)||n.length!==3)return!1;for(let t=0;t<3;++t){if(!(n[t]instanceof Array)||n[t].length!==3)return!1;for(let e=0;e<3;++e)if(!Number.isFinite(n[t][e]))return!1}return!0}var Pn=class{constructor(t){this.rot=t}};function Yy(n){if(!$y(n))throw"Argument must be a [3][3] array of numbers";return new Pn(n)}var q0=class{constructor(t,e,i,s){this.azimuth=ke(t),this.altitude=ke(e),this.ra=ke(i),this.dec=ke(s)}},X0=class{constructor(t,e,i){this.vec=t,this.elat=ke(e),this.elon=ke(i)}};function Jd(n,t){return new He(n[0],n[1],n[2],t)}function Gm(n,t){let e=Jd(n,t),i=e.x*e.x+e.y*e.y,s=Math.sqrt(i+e.z*e.z);if(i===0){if(e.z===0)throw"Indeterminate sky coordinates";return new Ho(0,e.z<0?-90:90,s,e)}let r=qd*Math.atan2(e.y,e.x);r<0&&(r+=24);let o=xn*Math.atan2(n[2],Math.sqrt(i));return new Ho(r,o,s,e)}function Uo(n,t){let e=n*Ft,i=Math.cos(e),s=Math.sin(e);return[i*t[0]+s*t[1],i*t[1]-s*t[0],t[2]]}function Br(n,t,e,i,s){let r=oe(n);$o(t),ke(e),ke(i);let o=Math.sin(t.latitude*Ft),c=Math.cos(t.latitude*Ft),a=Math.sin(t.longitude*Ft),l=Math.cos(t.longitude*Ft),h=Math.sin(i*Ft),d=Math.cos(i*Ft),f=Math.sin(e*Ed),p=Math.cos(e*Ed),m=[c*l,c*a,o],y=[-o*l,-o*a,c],g=[a,-l,0],x=-15*Cs(r),b=Uo(x,m),E=Uo(x,y),T=Uo(x,g),R=[d*p,d*f,h],S=R[0]*b[0]+R[1]*b[1]+R[2]*b[2],_=R[0]*E[0]+R[1]*E[1]+R[2]*E[2],w=R[0]*T[0]+R[1]*T[1]+R[2]*T[2],D=Math.hypot(_,w),P;D>0?(P=-xn*Math.atan2(w,_),P<0&&(P+=360)):P=0;let F=xn*Math.atan2(D,S),k=e,O=i;if(s){let q=F,K=nc(s,90-F);if(F-=K,K>0&&F>3e-4){let $=Math.sin(F*Ft),X=Math.cos(F*Ft),st=Math.sin(q*Ft),V=Math.cos(q*Ft),Q=[];for(let At=0;At<3;++At)Q.push((R[At]-V*b[At])/st*$+b[At]*X);D=Math.hypot(Q[0],Q[1]),D>0?(k=qd*Math.atan2(Q[1],Q[0]),k<0&&(k+=24)):k=0,O=xn*Math.atan2(Q[2],D)}}return new q0(P,90-F,k,O)}function $o(n){if(!(n instanceof Ur))throw`Not an instance of the Observer class: ${n}`;if(ke(n.latitude),ke(n.longitude),ke(n.height),n.latitude<-90||n.latitude>90)throw`Latitude ${n.latitude} is out of range. Must be -90..+90.`;return n}var Ur=class{constructor(t,e,i){this.latitude=t,this.longitude=e,this.height=i,$o(this)}};function u1(n){let t=oe(n).AddDays(-1/fh),e=Fo(Qn.Earth,t),i=[-e.x,-e.y,-e.z],[s,r,o]=vh(i,t,hn.From2000),c=Ft*sr(t).tobl,a=Math.cos(c),l=Math.sin(c),h=new He(s,r,o,t);return Zd(h,a,l)}function rr(n,t,e,i,s){$o(e),H0(i),H0(s);let r=oe(t),o=h1(r,e),c=_i(n,r,s),a=[c.x-o[0],c.y-o[1],c.z-o[2]];if(!i)return Gm(a,r);let l=vh(a,r,hn.From2000);return Gm(l,r)}function Jy(n,t,e){let i=oe(n),s=Cs(i),r=Yd(t,s).pos;return e||(r=vh(r,i,hn.Into2000)),Jd(r,i)}function Zy(n,t,e){let i=oe(n),s=Cs(i),r=Yd(t,s),o=new En(r.pos[0],r.pos[1],r.pos[2],r.vel[0],r.vel[1],r.vel[2],i);return e?o:Xy(o,i,hn.Into2000)}function Ky(n,t){let e=Cs(n.t),i=[n.x,n.y,n.z];return t||(i=Vo(i,n.t,hn.From2000),i=Go(i,n.t,hn.From2000)),qy(i,e)}function Qy(n,t){let e=Math.sin(n*Ft),i=e*e;return 9.7803253359*(1+.00193185265241*i)/Math.sqrt(1-.00669437999013*i)*(1-(315704e-12-210269e-14*i)*t+737452e-19*t*t)}function Zd(n,t,e){let i=n.x,s=n.y*t+n.z*e,r=-n.y*e+n.z*t,o=Math.hypot(i,s),c=0;o>0&&(c=xn*Math.atan2(s,i),c<0&&(c+=360));let a=xn*Math.atan2(r,o),l=new He(i,s,r,n.t);return new X0(l,a,c)}function Qa(n){let t=sr(n.t),e=[n.x,n.y,n.z],i=Vo(e,n.t,hn.From2000),[s,r,o]=Go(i,n.t,hn.From2000),c=new He(s,r,o,n.t),a=t.tobl*Ft;return Zd(c,Math.cos(a),Math.sin(a))}function as(n){let t=oe(n),e=tr(t),i=e.distance_au*Math.cos(e.geo_eclip_lat),s=[i*Math.cos(e.geo_eclip_lon),i*Math.sin(e.geo_eclip_lon),e.distance_au*Math.sin(e.geo_eclip_lat)],r=Gy(t,s),o=Vo(r,t,hn.Into2000);return new He(o[0],o[1],o[2],t)}function k0(n){let t=oe(n),e=tr(t),i=e.distance_au*Math.cos(e.geo_eclip_lat),s=[i*Math.cos(e.geo_eclip_lon),i*Math.sin(e.geo_eclip_lon),e.distance_au*Math.sin(e.geo_eclip_lat)],r=sr(t),o=o1(r.mobl,s),c=Go(o,t,hn.From2000),a=Jd(c,t),l=r.tobl*Ft,h=Math.cos(l),d=Math.sin(l),f=Zd(a,h,d);return new nr(f.elat,f.elon,e.distance_au)}function rc(n){let t=oe(n),e=1e-5,i=t.AddDays(-e),s=t.AddDays(+e),r=as(i),o=as(s);return new En((r.x+o.x)/2,(r.y+o.y)/2,(r.z+o.z)/2,(o.x-r.x)/(2*e),(o.y-r.y)/(2*e),(o.z-r.z)/(2*e),t)}function Kd(n){let t=oe(n),e=rc(t),i=1+Xd;return new En(e.x/i,e.y/i,e.z/i,e.vx/i,e.vy/i,e.vz/i,t)}function Dr(n,t,e){let i=1,s=0;for(let r of n){let o=0;for(let[a,l,h]of r)o+=a*Math.cos(l+t*h);let c=i*o;e&&(c%=ki),s+=c,i*=t}return s}function wd(n,t){let e=1,i=0,s=0,r=0;for(let o of n){let c=0,a=0;for(let[l,h,d]of o){let f=h+t*d;c+=l*d*Math.sin(f),r>0&&(a+=l*Math.cos(f))}s+=r*i*a-e*c,i=e,e*=t,++r}return s}var Do=365250,Ld=0,Dd=1,$0=2;function Nd(n){return new kn(n[0]+44036e-11*n[1]-190919e-12*n[2],-479966e-12*n[0]+.917482137087*n[1]-.397776982902*n[2],.397776982902*n[1]+.917482137087*n[2])}function d1(n,t,e){let i=e*Math.cos(t),s=Math.cos(n),r=Math.sin(n);return[i*s,i*r,e*Math.sin(t)]}function Fo(n,t){let e=t.tt/Do,i=Dr(n[Ld],e,!0),s=Dr(n[Dd],e,!1),r=Dr(n[$0],e,!1),o=d1(i,s,r);return Nd(o).ToAstroVector(t)}function ja(n,t){let e=t/Do,i=Dr(n[Ld],e,!0),s=Dr(n[Dd],e,!1),r=Dr(n[$0],e,!1),o=wd(n[Ld],e),c=wd(n[Dd],e),a=wd(n[$0],e),l=Math.cos(i),h=Math.sin(i),d=Math.cos(s),f=Math.sin(s),p=+(a*d*l)-r*f*l*c-r*d*h*o,m=+(a*d*h)-r*f*h*c+r*d*l*o,y=+(a*f)+r*d*c,g=d1(i,s,r),x=[p/Do,m/Do,y/Do],b=Nd(g),E=Nd(x);return new Es(t,b,E)}function F0(n,t,e,i){let s=i/(i+sc),r=Fo(Qn[e],t);n.x+=s*r.x,n.y+=s*r.y,n.z+=s*r.z}function jy(n){let t=new He(0,0,0,n);return F0(t,n,j.Jupiter,Oo),F0(t,n,j.Saturn,zo),F0(t,n,j.Uranus,Bo),F0(t,n,j.Neptune,ko),t}var Ud=51,tM=29200,No=146,As=201,Lr=[[-73e4,[-26.118207232108,-14.376168177825,3.384402515299],[.0016339372163656,-.0027861699588508,-.0013585880229445]],[-700800,[41.974905202127,-.448502952929,-12.770351505989],[.00073458569351457,.0022785014891658,.00048619778602049]],[-671600,[14.706930780744,44.269110540027,9.353698474772],[-.00210001479998,.00022295915939915,.00070143443551414]],[-642400,[-29.441003929957,-6.43016153057,6.858481011305],[.00084495803960544,-.0030783914758711,-.0012106305981192]],[-613200,[39.444396946234,-6.557989760571,-13.913760296463],[.0011480029005873,.0022400006880665,.00035168075922288]],[-584e3,[20.2303809507,43.266966657189,7.382966091923],[-.0019754081700585,.00053457141292226,.00075929169129793]],[-554800,[-30.65832536462,2.093818874552,9.880531138071],[61010603013347e-18,-.0031326500935382,-.00099346125151067]],[-525600,[35.737703251673,-12.587706024764,-14.677847247563],[.0015802939375649,.0021347678412429,.00019074436384343]],[-496400,[25.466295188546,41.367478338417,5.216476873382],[-.0018054401046468,.0008328308359951,.00080260156912107]],[-467200,[-29.847174904071,10.636426313081,12.297904180106],[-.00063257063052907,-.0029969577578221,-.00074476074151596]],[-438e3,[30.774692107687,-18.236637015304,-14.945535879896],[.0020113162005465,.0019353827024189,-20937793168297e-19]],[-408800,[30.243153324028,38.656267888503,2.938501750218],[-.0016052508674468,.0011183495337525,.00083333973416824]],[-379600,[-27.288984772533,18.643162147874,14.023633623329],[-.0011856388898191,-.0027170609282181,-.00049015526126399]],[-350400,[24.519605196774,-23.245756064727,-14.626862367368],[.0024322321483154,.0016062008146048,-.00023369181613312]],[-321200,[34.505274805875,35.125338586954,.557361475637],[-.0013824391637782,.0013833397561817,.00084823598806262]],[-292e3,[-23.275363915119,25.818514298769,15.055381588598],[-.0016062295460975,-.0023395961498533,-.00024377362639479]],[-262800,[17.050384798092,-27.180376290126,-13.608963321694],[.0028175521080578,.0011358749093955,-.00049548725258825]],[-233600,[38.093671910285,30.880588383337,-1.843688067413],[-.0011317697153459,.0016128814698472,.00084177586176055]],[-204400,[-18.197852930878,31.932869934309,15.438294826279],[-.0019117272501813,-.0019146495909842,-19657304369835e-18]],[-175200,[8.528924039997,-29.618422200048,-11.805400994258],[.0031034370787005,.0005139363329243,-.00077293066202546]],[-146e3,[40.94685725864,25.904973592021,-4.256336240499],[-.00083652705194051,.0018129497136404,.0008156422827306]],[-116800,[-12.326958895325,36.881883446292,15.217158258711],[-.0021166103705038,-.001481442003599,.00017401209844705]],[-87600,[-.633258375909,-30.018759794709,-9.17193287495],[.0032016994581737,-.00025279858672148,-.0010411088271861]],[-58400,[42.936048423883,20.344685584452,-6.588027007912],[-.00050525450073192,.0019910074335507,.00077440196540269]],[-29200,[-5.975910552974,40.61180995846,14.470131723673],[-.0022184202156107,-.0010562361130164,.00033652250216211]],[0,[-9.875369580774,-27.978926224737,-5.753711824704],[.0030287533248818,-.0011276087003636,-.0012651326732361]],[29200,[43.958831986165,14.214147973292,-8.808306227163],[-.00014717608981871,.0021404187242141,.00071486567806614]],[58400,[.67813676352,43.094461639362,13.243238780721],[-.0022358226110718,-.00063233636090933,.00047664798895648]],[87600,[-18.282602096834,-23.30503958666,-1.766620508028],[.0025567245263557,-.0019902940754171,-.0013943491701082]],[116800,[43.873338744526,7.700705617215,-10.814273666425],[.00023174803055677,.0022402163127924,.00062988756452032]],[146e3,[7.392949027906,44.382678951534,11.629500214854],[-.002193281545383,-.00021751799585364,.00059556516201114]],[175200,[-24.981690229261,-16.204012851426,2.466457544298],[.001819398914958,-.0026765419531201,-.0013848283502247]],[204400,[42.530187039511,.845935508021,-12.554907527683],[.00065059779150669,.0022725657282262,.00051133743202822]],[233600,[13.999526486822,44.462363044894,9.669418486465],[-.0021079296569252,.00017533423831993,.00069128485798076]],[262800,[-29.184024803031,-7.371243995762,6.493275957928],[.00093581363109681,-.0030610357109184,-.0012364201089345]],[292e3,[39.831980671753,-6.078405766765,-13.909815358656],[.0011117769689167,.0022362097830152,.00036230548231153]],[321200,[20.294955108476,43.417190420251,7.450091985932],[-.0019742157451535,.00053102050468554,.00075938408813008]],[350400,[-30.66999230216,2.318743558955,9.973480913858],[45605107450676e-18,-.0031308219926928,-.00099066533301924]],[379600,[35.626122155983,-12.897647509224,-14.777586508444],[.0016015684949743,.0021171931182284,.00018002516202204]],[408800,[26.133186148561,41.232139187599,5.00640132622],[-.0017857704419579,.00086046232702817,.00080614690298954]],[438e3,[-29.57674022923,11.863535943587,12.631323039872],[-.00072292830060955,-.0029587820140709,-.000708242964503]],[467200,[29.910805787391,-19.159019294,-15.013363865194],[.0020871080437997,.0018848372554514,-38528655083926e-18]],[496400,[31.375957451819,38.050372720763,2.433138343754],[-.0015546055556611,.0011699815465629,.00083565439266001]],[525600,[-26.360071336928,20.662505904952,14.414696258958],[-.0013142373118349,-.0026236647854842,-.00042542017598193]],[554800,[22.599441488648,-24.508879898306,-14.484045731468],[.0025454108304806,.0014917058755191,-.00030243665086079]],[584e3,[35.877864013014,33.894226366071,-.224524636277],[-.0012941245730845,.0014560427668319,.00084762160640137]],[613200,[-21.538149762417,28.204068269761,15.321973799534],[-.001731211740901,-.0021939631314577,-.0001631691327518]],[642400,[13.971521374415,-28.339941764789,-13.083792871886],[.0029334630526035,.00091860931752944,-.00059939422488627]],[671600,[39.526942044143,28.93989736011,-2.872799527539],[-.0010068481658095,.001702113288809,.00083578230511981]],[700800,[-15.576200701394,34.399412961275,15.466033737854],[-.0020098814612884,-.0017191109825989,70414782780416e-18]],[73e4,[4.24325283709,-30.118201690825,-10.707441231349],[.0031725847067411,.0001609846120227,-.00090672150593868]]],kn=class n{constructor(t,e,i){this.x=t,this.y=e,this.z=i}clone(){return new n(this.x,this.y,this.z)}ToAstroVector(t){return new He(this.x,this.y,this.z,t)}static zero(){return new n(0,0,0)}quadrature(){return this.x*this.x+this.y*this.y+this.z*this.z}add(t){return new n(this.x+t.x,this.y+t.y,this.z+t.z)}sub(t){return new n(this.x-t.x,this.y-t.y,this.z-t.z)}incr(t){this.x+=t.x,this.y+=t.y,this.z+=t.z}decr(t){this.x-=t.x,this.y-=t.y,this.z-=t.z}mul(t){return new n(t*this.x,t*this.y,t*this.z)}div(t){return new n(this.x/t,this.y/t,this.z/t)}mean(t){return new n((this.x+t.x)/2,(this.y+t.y)/2,(this.z+t.z)/2)}neg(){return new n(-this.x,-this.y,-this.z)}},Es=class n{constructor(t,e,i){this.tt=t,this.r=e,this.v=i}clone(){return new n(this.tt,this.r,this.v)}sub(t){return new n(this.tt,this.r.sub(t.r),this.v.sub(t.v))}};function eM(n){let[t,[e,i,s],[r,o,c]]=n;return new Es(t,new kn(e,i,s),new kn(r,o,c))}function Ti(n,t,e,i){let s=i/(i+sc),r=ja(Qn[e],t);return n.r.incr(r.r.mul(s)),n.v.incr(r.v.mul(s)),r}function Ya(n,t,e){let i=e.sub(n),s=i.quadrature();return i.mul(t/(s*Math.sqrt(s)))}var Fr=class{constructor(t){let e=new Es(t,new kn(0,0,0),new kn(0,0,0));this.Jupiter=Ti(e,t,j.Jupiter,Oo),this.Saturn=Ti(e,t,j.Saturn,zo),this.Uranus=Ti(e,t,j.Uranus,Bo),this.Neptune=Ti(e,t,j.Neptune,ko),this.Jupiter.r.decr(e.r),this.Jupiter.v.decr(e.v),this.Saturn.r.decr(e.r),this.Saturn.v.decr(e.v),this.Uranus.r.decr(e.r),this.Uranus.v.decr(e.v),this.Neptune.r.decr(e.r),this.Neptune.v.decr(e.v),this.Sun=new Es(t,e.r.mul(-1),e.v.mul(-1))}Acceleration(t){let e=Ya(t,sc,this.Sun.r);return e.incr(Ya(t,Oo,this.Jupiter.r)),e.incr(Ya(t,zo,this.Saturn.r)),e.incr(Ya(t,Bo,this.Uranus.r)),e.incr(Ya(t,ko,this.Neptune.r)),e}},tc=class n{constructor(t,e,i,s){this.tt=t,this.r=e,this.v=i,this.a=s}clone(){return new n(this.tt,this.r.clone(),this.v.clone(),this.a.clone())}},Y0=class{constructor(t,e){this.bary=t,this.grav=e}};function Wo(n,t,e,i){return new kn(t.x+n*(e.x+n*i.x/2),t.y+n*(e.y+n*i.y/2),t.z+n*(e.z+n*i.z/2))}function Fd(n,t,e){return new kn(t.x+n*e.x,t.y+n*e.y,t.z+n*e.z)}function Od(n,t){let e=n-t.tt,i=new Fr(n),s=Wo(e,t.r,t.v,t.a),r=i.Acceleration(s).mean(t.a),o=Wo(e,t.r,t.v,r),c=t.v.add(r.mul(e)),a=i.Acceleration(o),l=new tc(n,o,c,a);return new Y0(i,l)}var nM=[];function f1(n,t){let e=Math.floor(n);return e<0?0:e>=t?t-1:e}function zd(n){let t=eM(n),e=new Fr(t.tt),i=t.r.add(e.Sun.r),s=t.v.add(e.Sun.v),r=e.Acceleration(i),o=new tc(t.tt,i,s,r);return new Y0(e,o)}function iM(n,t){let e=Lr[0][0];if(t<e||t>Lr[Ud-1][0])return null;let i=f1((t-e)/tM,Ud-1);if(!n[i]){let r=n[i]=[];r[0]=zd(Lr[i]).grav,r[As-1]=zd(Lr[i+1]).grav;let o,c=r[0].tt;for(o=1;o<As-1;++o)r[o]=Od(c+=No,r[o-1]).grav;c=r[As-1].tt;var s=[];for(s[As-1]=r[As-1],o=As-2;o>0;--o)s[o]=Od(c-=No,s[o+1]).grav;for(o=As-2;o>0;--o){let a=o/(As-1);r[o].r=r[o].r.mul(1-a).add(s[o].r.mul(a)),r[o].v=r[o].v.mul(1-a).add(s[o].v.mul(a)),r[o].a=r[o].a.mul(1-a).add(s[o].a.mul(a))}}return n[i]}function Hm(n,t,e){let i=zd(n),s=Math.ceil((t-i.grav.tt)/e);for(let r=0;r<s;++r)i=Od(r+1===s?t:i.grav.tt+e,i.grav);return i}function Qd(n,t){let e,i,s,r=iM(nM,n.tt);if(r){let o=f1((n.tt-r[0].tt)/No,As-1),c=r[o],a=r[o+1],l=c.a.mean(a.a),h=Wo(n.tt-c.tt,c.r,c.v,l),d=Fd(n.tt-c.tt,c.v,l),f=Wo(n.tt-a.tt,a.r,a.v,l),p=Fd(n.tt-a.tt,a.v,l),m=(n.tt-c.tt)/No;e=h.mul(1-m).add(f.mul(m)),i=d.mul(1-m).add(p.mul(m))}else{let o;n.tt<Lr[0][0]?o=Hm(Lr[0],n.tt,-No):o=Hm(Lr[Ud-1],n.tt,+No),e=o.grav.r,i=o.grav.v,s=o.bary}return t&&(s||(s=new Fr(n.tt)),e=e.sub(s.Sun.r),i=i.sub(s.Sun.v)),new En(e.x,e.y,e.z,i.x,i.y,i.z,n)}var sM=new Pn([[.999432765338654,-.0336771074697641,0],[.0303959428906285,.902057912352809,.430543388542295],[-.0144994559663353,-.430299169409101,.902569881273754]]),O0=[{mu:282489428433814e-21,al:[1.446213296021224,3.5515522861824],a:[[.0028210960212903,0,0]],l:[[-.0001925258348666,4.9369589722645,.01358483658305],[-970803596076e-16,4.3188796477322,.01303413843243],[-8988174165e-14,1.9080016428617,.00305064867158],[-553101050262e-16,1.4936156681569,.01293892891155]],z:[[.0041510849668155,4.089939635545,-.01290686414666],[.0006260521444113,1.446188898627,3.5515522949802],[352747346169e-16,2.1256287034578,.00012727416567]],zeta:[[.0003142172466014,2.7964219722923,-.002315096098],[904169207946e-16,1.0477061879627,-.00056920638196]]},{mu:282483274392893e-21,al:[-.3735263437471362,1.76932271112347],a:[[.0044871037804314,0,0],[4324367498e-16,1.819645606291,1.7822295777568]],l:[[.0008576433172936,4.3188693178264,.01303413830805],[.0004549582875086,1.4936531751079,.01293892881962],[.0003248939825174,1.8196494533458,1.7822295777568],[-.0003074250079334,4.9377037005911,.01358483286724],[.0001982386144784,1.907986905476,.00305101212869],[.0001834063551804,2.1402853388529,.00145009789338],[-.0001434383188452,5.622214036663,.89111478887838],[-771939140944e-16,4.300272437235,2.6733443704266]],z:[[-.0093589104136341,4.0899396509039,-.01290686414666],[.0002988994545555,5.9097265185595,1.7693227079462],[.000213903639035,2.1256289300016,.00012727418407],[.0001980963564781,2.743516829265,.00067797343009],[.0001210388158965,5.5839943711203,320566149e-13],[837042048393e-16,1.6094538368039,-.90402165808846],[823525166369e-16,1.4461887708689,3.5515522949802]],zeta:[[.0040404917832303,1.0477063169425,-.0005692064054],[.0002200421034564,3.3368857864364,-.00012491307307],[.0001662544744719,2.4134862374711,0],[590282470983e-16,5.9719930968366,-3056160225e-14]]},{mu:282498184184723e-21,al:[.2874089391143348,.878207923589328],a:[[.0071566594572575,0,0],[1393029911e-15,1.1586745884981,2.6733443704266]],l:[[.0002310797886226,2.1402987195942,.00145009784384],[-.0001828635964118,4.3188672736968,.01303413828263],[.0001512378778204,4.9373102372298,.01358483481252],[-.0001163720969778,4.300265986149,2.6733443704266],[-955478069846e-16,1.4936612842567,.01293892879857],[815246854464e-16,5.6222137132535,.89111478887838],[-801219679602e-16,1.2995922951532,1.0034433456729],[-607017260182e-16,.64978769669238,.50172167043264]],z:[[.0014289811307319,2.1256295942739,.00012727413029],[.000771093122676,5.5836330003496,320643411e-13],[.0005925911780766,4.0899396636448,-.01290686414666],[.0002045597496146,5.2713683670372,-.12523544076106],[.0001785118648258,.28743156721063,.8782079244252],[.0001131999784893,1.4462127277818,3.5515522949802],[-65877816921e-15,2.2702423990985,-1.7951364394537],[497058888328e-16,5.9096792204858,1.7693227129285]],zeta:[[.0015932721570848,3.3368862796665,-.00012491307058],[.0008533093128905,2.4133881688166,0],[.0003513347911037,5.9720789850127,-3056101771e-14],[-.0001441929255483,1.0477061764435,-.00056920632124]]},{mu:282492144889909e-21,al:[-.3620341291375704,.376486233433828],a:[[.0125879701715314,0,0],[3595204947e-15,.64965776007116,.50172168165034],[27580210652e-16,1.808423578151,3.1750660413359]],l:[[.0005586040123824,2.1404207189815,.00145009793231],[-.0003805813868176,2.7358844897853,2972965062e-14],[.0002205152863262,.649796525964,.5017216724358],[.0001877895151158,1.8084787604005,3.1750660413359],[766916975242e-16,6.2720114319755,1.3928364636651],[747056855106e-16,1.2995916202344,1.0034433456729]],z:[[.0073755808467977,5.5836071576084,3206509914e-14],[.0002065924169942,5.9209831565786,.37648624194703],[.0001589869764021,.28744006242623,.8782079244252],[-.0001561131605348,2.1257397865089,.00012727441285],[.0001486043380971,1.4462134301023,3.5515522949802],[635073108731e-16,5.9096803285954,1.7693227129285],[599351698525e-16,4.1125517584798,-2.7985797954589],[540660842731e-16,5.5390350845569,.00286834082283],[-489596900866e-16,4.6218149483338,-.62695712529519]],zeta:[[.0038422977898495,2.4133922085557,0],[.0022453891791894,5.9721736773277,-3056125525e-14],[-.0002604479450559,3.3368746306409,-.00012491309972],[33211214323e-15,5.5604137742337,.00290037688507]]}],J0=class{constructor(t,e,i,s){this.io=t,this.europa=e,this.ganymede=i,this.callisto=s}};function rM(n,t,e){let i=e[0],s=e[1],r=e[2],o=e[3],c=e[4],a=e[5],l=Math.sqrt(t/(i*i*i)),h,d,f,p=s+r*Math.sin(s)-o*Math.cos(s);do h=Math.cos(p),d=Math.sin(p),f=(s-p+r*d-o*h)/(1-r*h-o*d),p+=f;while(Math.abs(f)>=1e-12);h=Math.cos(p),d=Math.sin(p);let m=o*h-r*d,y=-r*h-o*d,g=1/(1+y),b=1/(1+Math.sqrt(1-r*r-o*o)),E=i*(h-r-b*o*m),T=i*(d-o+b*r*m),R=l*g*i*(-d-b*o*y),S=l*g*i*(+h+b*r*y),_=2*Math.sqrt(1-c*c-a*a),w=1-2*a*a,D=1-2*c*c,P=2*a*c;return new En(E*w+T*P,E*P+T*D,(c*T-E*a)*_,R*w+S*P,R*P+S*D,(c*S-R*a)*_,n)}function z0(n,t){let e=n.tt+18262.5,i=[0,t.al[0]+e*t.al[1],0,0,0,0];for(let[r,o,c]of t.a)i[0]+=r*Math.cos(o+e*c);for(let[r,o,c]of t.l)i[1]+=r*Math.sin(o+e*c);i[1]%=ki,i[1]<0&&(i[1]+=ki);for(let[r,o,c]of t.z){let a=o+e*c;i[2]+=r*Math.cos(a),i[3]+=r*Math.sin(a)}for(let[r,o,c]of t.zeta){let a=o+e*c;i[4]+=r*Math.cos(a),i[5]+=r*Math.sin(a)}let s=rM(n,t.mu,i);return Sh(sM,s)}function oM(n){let t=new os(n);return new J0(z0(t,O0[0]),z0(t,O0[1]),z0(t,O0[2]),z0(t,O0[3]))}function ss(n,t){var e=oe(t);if(n in Qn)return Fo(Qn[n],e);if(n===j.Pluto){let o=Qd(e,!0);return new He(o.x,o.y,o.z,e)}if(n===j.Sun)return new He(0,0,0,e);if(n===j.Moon){var i=Fo(Qn.Earth,e),s=as(e);return new He(i.x+s.x,i.y+s.y,i.z+s.z,e)}if(n===j.EMB){let o=Fo(Qn.Earth,e),c=as(e),a=1+Xd;return new He(o.x+c.x/a,o.y+c.y/a,o.z+c.z/a,e)}if(n===j.SSB)return jy(e);let r=gh(n);if(r){let o=new nr(r.dec,15*r.ra,r.dist);return Mh(o,e)}throw`HelioVector: Unknown body "${n}"`}function Nr(n,t){let e=gh(n);if(e)return e.dist;let i=oe(t);return n in Qn?Dr(Qn[n][$0],i.tt/Do,!1):ss(n,i).Length()}function p1(n,t){let e=t,i=0;for(let s=0;s<10;++s){let r=n(e),o=r.Length()/fh;if(o>1)throw"Object is too distant for light-travel solver.";let c=t.AddDays(-o);if(i=Math.abs(c.tt-e.tt),i<1e-9)return r;e=c}throw`Light-travel time solver did not converge: dt = ${i}`}var Bd=class{constructor(t,e,i,s){this.observerBody=t,this.targetBody=e,this.aberration=i,this.observerPos=s}Position(t){this.aberration&&(this.observerPos=ss(this.observerBody,t));let e=ss(this.targetBody,t);return new He(e.x-this.observerPos.x,e.y-this.observerPos.y,e.z-this.observerPos.z,t)}};function m1(n,t,e,i){H0(i);let s=oe(n);if(gh(e)){let c=ss(e,s);if(i){let l=Z0(t,s),h=new He(c.x-l.x,c.y-l.y,c.z-l.z,s),d=fh/h.Length();return new He(h.x+l.vx/d,h.y+l.vy/d,h.z+l.vz/d,s)}let a=ss(t,s);return new He(c.x-a.x,c.y-a.y,c.z-a.z,s)}let r;i?r=new He(0,0,0,s):r=ss(t,s);let o=new Bd(t,e,i,r);return p1(c=>o.Position(c),s)}function _i(n,t,e){H0(e);let i=oe(t);switch(n){case j.Earth:return new He(0,0,0,i);case j.Moon:return as(i);default:let s=m1(i,j.Earth,n,e);return s.t=i,s}}function Ir(n,t){return new En(n.r.x,n.r.y,n.r.z,n.v.x,n.v.y,n.v.z,t)}function aM(n,t){let e=oe(t);if(n===j.SSB)return new En(0,0,0,0,0,0,e);if(n===j.Pluto)return Qd(e,!1);let i=new Fr(e.tt);switch(n){case j.Sun:return Ir(i.Sun,e);case j.Jupiter:return Ir(i.Jupiter,e);case j.Saturn:return Ir(i.Saturn,e);case j.Uranus:return Ir(i.Uranus,e);case j.Neptune:return Ir(i.Neptune,e);case j.Moon:case j.EMB:let s=ja(Qn[j.Earth],e.tt),r=n===j.Moon?rc(e):Kd(e);return new En(r.x+i.Sun.r.x+s.r.x,r.y+i.Sun.r.y+s.r.y,r.z+i.Sun.r.z+s.r.z,r.vx+i.Sun.v.x+s.v.x,r.vy+i.Sun.v.y+s.v.y,r.vz+i.Sun.v.z+s.v.z,e)}if(n in Qn){let s=ja(Qn[n],e.tt);return new En(i.Sun.r.x+s.r.x,i.Sun.r.y+s.r.y,i.Sun.r.z+s.r.z,i.Sun.v.x+s.v.x,i.Sun.v.y+s.v.y,i.Sun.v.z+s.v.z,e)}throw`BaryState: Unsupported body "${n}"`}function Z0(n,t){let e=oe(t);switch(n){case j.Sun:return new En(0,0,0,0,0,0,e);case j.SSB:let i=new Fr(e.tt);return new En(-i.Sun.r.x,-i.Sun.r.y,-i.Sun.r.z,-i.Sun.v.x,-i.Sun.v.y,-i.Sun.v.z,e);case j.Mercury:case j.Venus:case j.Earth:case j.Mars:case j.Jupiter:case j.Saturn:case j.Uranus:case j.Neptune:let s=ja(Qn[n],e.tt);return Ir(s,e);case j.Pluto:return Qd(e,!0);case j.Moon:case j.EMB:let r=ja(Qn.Earth,e.tt),o=n==j.Moon?rc(e):Kd(e);return new En(o.x+r.r.x,o.y+r.r.y,o.z+r.r.z,o.vx+r.v.x,o.vy+r.v.y,o.vz+r.v.z,e);default:if(gh(n)){let c=ss(n,e);return new En(c.x,c.y,c.z,0,0,0,e)}throw`HelioState: Unsupported body "${n}"`}}function cM(n,t,e,i,s){let r=(s+e)/2-i,o=(s-e)/2,c=i,a;if(r==0){if(o==0||(a=-c/o,a<-1||a>1))return null}else{let d=o*o-4*r*c;if(d<=0)return null;let f=Math.sqrt(d),p=(-o+f)/(2*r),m=(-o-f)/(2*r);if(-1<=p&&p<=1){if(-1<=m&&m<=1)return null;a=p}else if(-1<=m&&m<=1)a=m;else return null}let l=n+a*t,h=(2*r*a+o)/t;return{t:l,df_dt:h}}function Un(n,t,e,i){let s=ke(i&&i.dt_tolerance_seconds||1),r=Math.abs(s/ph),o=i&&i.init_f1||n(t),c=i&&i.init_f2||n(e),a=NaN,l=0,h=i&&i.iter_limit||20,d=!0;for(;;){if(++l>h)throw"Excessive iteration in Search()";let f=ky(t,e,.5),p=f.ut-t.ut;if(Math.abs(p)<r)return f;d?a=n(f):d=!0;let m=cM(f.ut,e.ut-f.ut,o,a,c);if(m){let y=oe(m.t),g=n(y);if(m.df_dt!==0){if(Math.abs(g/m.df_dt)<r)return y;let x=1.2*Math.abs(g/m.df_dt);if(x<p/10){let b=y.AddDays(-x),E=y.AddDays(+x);if((b.ut-t.ut)*(b.ut-e.ut)<0&&(E.ut-t.ut)*(E.ut-e.ut)<0){let T=n(b),R=n(E);if(T<0&&R>=0){o=T,c=R,t=b,e=E,a=g,d=!1;continue}}}}}if(o<0&&a>=0){e=f,c=a;continue}if(a<0&&c>=0){t=f,o=a;continue}return null}}function Yo(n){let t=n;for(;t<=-180;)t+=360;for(;t>180;)t-=360;return t}function Po(n){for(;n<0;)n+=360;for(;n>=360;)n-=360;return n}function yh(n,t,e){function i(o){let c=u1(o);return Yo(c.elon-n)}ke(n),ke(e);let s=oe(t),r=s.AddDays(e);return Un(i,s,r,{dt_tolerance_seconds:.01})}function jd(n,t,e){if(n===j.Earth||t===j.Earth)throw"The Earth does not have a longitude as seen from itself.";let i=oe(e),s=_i(n,i,!1),r=Qa(s),o=_i(t,i,!1),c=Qa(o);return Po(r.elon-c.elon)}function qo(n,t){if(n==j.Earth)throw"The Earth does not have an angle as seen from itself.";let e=oe(t),i=_i(j.Sun,e,!0),s=_i(n,e,!0);return mh(i,s)}function Or(n,t){if(n===j.Sun)throw"Cannot calculate heliocentric longitude of the Sun.";let e=ss(n,t);return Qa(e).elon}function lM(n,t,e,i){let s,r=0,o=0,c=0;switch(n){case j.Mercury:s=-.6,r=4.98,o=-4.88,c=3.02;break;case j.Venus:t<163.6?(s=-4.47,r=1.03,o=.57,c=.13):(s=.98,r=-1.02);break;case j.Mars:s=-1.52,r=1.6;break;case j.Jupiter:s=-9.4,r=.5;break;case j.Uranus:s=-7.19,r=.25;break;case j.Neptune:s=-6.87;break;case j.Pluto:s=-1,r=4;break;default:throw`VisualMagnitude: unsupported body ${n}`}let a=t/100,l=s+a*(r+a*(o+a*c));return l+=5*Math.log10(e*i),l}function hM(n,t,e,i,s){let r=Qa(i),o=Ft*28.06,c=Ft*(169.51+382e-7*s.tt),a=Ft*r.elat,l=Ft*r.elon,h=Math.asin(Math.sin(a)*Math.cos(o)-Math.cos(a)*Math.sin(o)*Math.sin(l-c)),d=Math.sin(Math.abs(h)),f=-9+.044*n;return f+=d*(-2.6+1.2*d),f+=5*Math.log10(t*e),{mag:f,ring_tilt:xn*h}}function uM(n,t,e){let i=n*Ft,s=i*i,r=s*s,o=-12.717+1.49*Math.abs(i)+.0431*r,c=385000.6/on,a=e/c;return o+=5*Math.log10(t*a),o}var K0=class{constructor(t,e,i,s,r,o,c,a){this.time=t,this.mag=e,this.phase_angle=i,this.helio_dist=s,this.geo_dist=r,this.gc=o,this.hc=c,this.ring_tilt=a,this.phase_fraction=(1+Math.cos(Ft*i))/2}};function er(n,t){if(n===j.Earth)throw"The illumination of the Earth is not defined.";let e=oe(t),i=Fo(Qn.Earth,e),s,r,o,c;n===j.Sun?(o=new He(-i.x,-i.y,-i.z,e),r=new He(0,0,0,e),s=0):(n===j.Moon?(o=as(e),r=new He(i.x+o.x,i.y+o.y,i.z+o.z,e)):(r=ss(n,t),o=new He(r.x-i.x,r.y-i.y,r.z-i.z,e)),s=mh(o,r));let a=o.Length(),l=r.Length(),h;if(n===j.Sun)c=by+5*Math.log10(a);else if(n===j.Moon)c=uM(s,l,a);else if(n===j.Saturn){let d=hM(s,l,a,o,e);c=d.mag,h=d.ring_tilt}else c=lM(n,s,l,a);return new K0(e,c,s,l,a,o,r,h)}function ec(n){if(n===j.Earth)throw"The Earth does not have a synodic period as seen from itself.";if(n===j.Moon)return V0;let t=rs[n];if(!t)throw`Not a valid planet name: ${n}`;let e=rs.Earth.OrbitalPeriod,i=t.OrbitalPeriod;return Math.abs(e/(e/i-1))}function Xo(n,t,e){ke(t);let i=rs[n];if(!i)throw`Cannot search relative longitude because body is not a planet: ${n}`;if(n===j.Earth)throw"Cannot search relative longitude for the Earth (it is always 0)";let s=i.OrbitalPeriod>rs.Earth.OrbitalPeriod?1:-1;function r(l){let h=Or(n,l),d=Or(j.Earth,l),f=s*(d-h);return Yo(f-t)}let o=ec(n),c=oe(e),a=r(c);a>0&&(a-=360);for(let l=0;l<100;++l){let h=-a/360*o;if(c=c.AddDays(h),Math.abs(h)*ph<1)return c;let d=a;if(a=r(c),Math.abs(d)<30&&d!==a){let f=d/(d-a);f>.5&&f<2&&(o*=f)}}throw`Relative longitude search failed to converge for ${n} near ${c.toString()} (error_angle = ${a}).`}function tf(n){return jd(j.Moon,j.Sun,n)}function kr(n,t,e){function i(f){let p=tf(f);return Yo(p-n)}ke(n),ke(e);let s=1.5,r=oe(t),o=i(r),c,a,l;if(e<0){if(o<0&&(o+=360),c=-(V0*o)/360,l=c+s,l<e)return null;a=Math.max(e,c-s)}else{if(o>0&&(o-=360),c=-(V0*o)/360,a=c-s,a>e)return null;l=Math.min(e,c+s)}let h=r.AddDays(a),d=r.AddDays(l);return Un(i,h,d,{dt_tolerance_seconds:.1})}var Q0=class{constructor(t,e){this.quarter=t,this.time=e}};function g1(n){let t=tf(n),i=(Math.floor(t/90)+1)%4,s=kr(90*i,n,10);if(!s)throw"Cannot find moon quarter";return new Q0(i,s)}function dM(n){let t=new Date(n.time.date.getTime()+6*wy);return g1(t)}var j0=class{constructor(t,e,i){this.pressure=t,this.temperature=e,this.density=i}};function x1(n){if(!Number.isFinite(n)||n<-500||n>1e5)throw`Invalid elevation: ${n}`;let s,r;n<=11e3?(s=288.15-.0065*n,r=101325*Math.pow(288.15/s,-5.25577)):n<=2e4?(s=216.65,r=22632*Math.exp(-.00015768832*(n-11e3))):(s=216.65+.001*(n-2e4),r=5474.87*Math.pow(216.65/s,34.16319));let o=r/s/(101325/288.15);return new j0(r,s,o)}function fM(n,t){let e=n.latitude*Ft,i=Math.sin(e),s=Math.cos(e),r=1/Math.hypot(s,i*is),o=r*(is*is),c=(n.height-t)/1e3,a=Rs*r+c,l=Rs*o+c,h=1e3*Math.hypot(a*s,l*i),d=.175*Math.pow(1-.0065/283.15*(n.height-2/3*t),3.256);return xn*-(Math.sqrt(2*(1-d)*t/h)/(1-d))}function pM(n){switch(n){case j.Sun:return t1;case j.Moon:return Py;default:return 0}}function oc(n,t,e,i,s,r=0){if(!Number.isFinite(r)||r<0)throw`Invalid value for metersAboveGround: ${r}`;let o=pM(n),c=x1(t.height-r),l=fM(t,r)-Ly*c.density;return _1(n,t,e,i,s,o,l)}function mM(n,t,e,i,s,r){if(!Number.isFinite(r)||r<-90||r>90)throw`Invalid altitude angle: ${r}`;return _1(n,t,e,i,s,0,r)}var kd=class{constructor(t,e,i,s){this.tx=t,this.ty=e,this.ax=i,this.ay=s}};function Vd(n,t,e,i,s,r,o){if(r<0&&o>=0)return new kd(i,s,r,o);if(r>=0&&o<0)return null;if(n>17)throw"Excessive recursion in rise/set ascent search.";let c=s.ut-i.ut;if(c*ph<1||Math.min(Math.abs(r),Math.abs(o))>e*(c/2))return null;let l=new os((i.ut+s.ut)/2),h=t(l);return Vd(1+n,t,e,i,l,r,h)||Vd(1+n,t,e,l,s,h,o)}function gM(n,t){if(t<-90||t>90)throw`Invalid geographic latitude: ${t}`;let e,i;switch(n){case j.Moon:e=4.5,i=8.2;break;case j.Sun:e=.8,i=.5;break;case j.Mercury:e=-1.6,i=1;break;case j.Venus:e=-.8,i=.6;break;case j.Mars:e=-.5,i=.4;break;case j.Jupiter:case j.Saturn:case j.Uranus:case j.Neptune:case j.Pluto:e=-.2,i=.2;break;case j.Star1:case j.Star2:case j.Star3:case j.Star4:case j.Star5:case j.Star6:case j.Star7:case j.Star8:e=-.008,i=.008;break;default:throw`Body not allowed for altitude search: ${n}`}let s=Ft*t;return Math.abs((360/jm-e)*Math.cos(s))+Math.abs(i*Math.sin(s))}function _1(n,t,e,i,s,r,o){if($o(t),ke(s),ke(r),ke(o),o<-90||o>90)throw`Invalid target altitude angle: ${o}`;let c=.42,a=gM(n,t.latitude);function l(y){let g=rr(n,y,t,!0,!0),b=Br(y,t,g.ra,g.dec).altitude+xn*Math.asin(r/g.dist);return e*(b-o)}let h=oe(i),d=h,f=h,p=l(d),m=p;for(;;){s<0?(d=f.AddDays(-c),p=l(d)):(f=d.AddDays(+c),m=l(f));let y=Vd(0,l,a,d,f,p,m);if(y){let g=Un(l,y.tx,y.ty,{dt_tolerance_seconds:.1,init_f1:y.ax,init_f2:y.ay});if(g){if(s<0){if(g.ut<h.ut+s)return null}else if(g.ut>h.ut+s)return null;return g}throw`Rise/set search failed after finding ascent: t1=${d}, t2=${f}, a1=${p}, a2=${m}`}if(s<0){if(d.ut<h.ut+s)return null;f=d,m=p}else{if(f.ut>h.ut+s)return null;d=f,p=m}}}var th=class{constructor(t,e){this.time=t,this.hor=e}};function xM(n,t,e,i,s=1){$o(t);let r=oe(i),o=0;if(n===j.Earth)throw"Cannot search for hour angle of the Earth.";if(ke(e),e<0||e>=24)throw`Invalid hour angle ${e}`;if(ke(s),s===0)throw"Direction must be positive or negative.";for(;;){++o;let c=Cs(r),a=rr(n,r,t,!0,!0),l=(e+a.ra-t.longitude/15-c)%24;if(o===1?s>0?l<0&&(l+=24):l>0&&(l-=24):l<-12?l+=24:l>12&&(l-=24),Math.abs(l)*3600<.1){let d=Br(r,t,a.ra,a.dec,"normal");return new th(r,d)}let h=l/24*jm;r=r.AddDays(h)}}function _M(n,t,e){let i=oe(t),s=l1(i),r=rr(n,i,e,!0,!0),o=(e.longitude/15+s-r.ra)%24;return o<0&&(o+=24),o}var eh=class{constructor(t,e,i,s){this.mar_equinox=t,this.jun_solstice=e,this.sep_equinox=i,this.dec_solstice=s}};function vM(n){function t(o,c,a){let l=new Date(Date.UTC(n,c-1,a)),h=yh(o,l,20);if(!h)throw`Cannot find season change near ${l.toISOString()}`;return h}if(n instanceof Date&&Number.isFinite(n.getTime())&&(n=n.getUTCFullYear()),!Number.isSafeInteger(n))throw`Cannot calculate seasons because year argument ${n} is neither a Date nor a safe integer.`;let e=t(0,3,10),i=t(90,6,10),s=t(180,9,10),r=t(270,12,10);return new eh(e,i,s,r)}var nh=class{constructor(t,e,i,s){this.time=t,this.visibility=e,this.elongation=i,this.ecliptic_separation=s}};function v1(n,t){let e=oe(t),i=jd(n,j.Sun,e),s;i>180?(s="morning",i=360-i):s="evening";let r=qo(n,e);return new nh(e,s,r,i)}function yM(n,t){function i(a){let l=a.AddDays(-.005),h=a.AddDays(.01/2),d=qo(n,l),f=qo(n,h);return(d-f)/.01}let s=oe(t),o={Mercury:{s1:50,s2:85},Venus:{s1:40,s2:50}}[n];if(!o)throw"SearchMaxElongation works for Mercury and Venus only.";let c=0;for(;++c<=2;){let a=Or(n,s),l=Or(j.Earth,s),h=Yo(a-l),d,f,p;h>=-o.s1&&h<+o.s1?(p=0,d=+o.s1,f=+o.s2):h>=+o.s2||h<-o.s2?(p=0,d=-o.s2,f=-o.s1):h>=0?(p=-ec(n)/4,d=+o.s1,f=+o.s2):(p=-ec(n)/4,d=-o.s2,f=-o.s1);let m=s.AddDays(p),y=Xo(n,d,m),g=Xo(n,f,y),x=i(y);if(x>=0)throw`SearchMaxElongation: internal error: m1 = ${x}`;let b=i(g);if(b<=0)throw`SearchMaxElongation: internal error: m2 = ${b}`;let E=Un(i,y,g,{init_f1:x,init_f2:b,dt_tolerance_seconds:10});if(!E)throw`SearchMaxElongation: failed search iter ${c} (t1=${y.toString()}, t2=${g.toString()})`;if(E.tt>=s.tt)return v1(n,E);s=g.AddDays(1)}throw"SearchMaxElongation: failed to find event after 2 tries."}function MM(n,t){if(n!==j.Venus)throw"SearchPeakMagnitude currently works for Venus only.";let e=.01;function i(a){let l=a.AddDays(-e/2),h=a.AddDays(+e/2),d=er(n,l).mag;return(er(n,h).mag-d)/e}let s=oe(t),r=10,o=30,c=0;for(;++c<=2;){let a=Or(n,s),l=Or(j.Earth,s),h=Yo(a-l),d,f,p;h>=-r&&h<+r?(p=0,d=+r,f=+o):h>=+o||h<-o?(p=0,d=-o,f=-r):h>=0?(p=-ec(n)/4,d=+r,f=+o):(p=-ec(n)/4,d=-o,f=-r);let m=s.AddDays(p),y=Xo(n,d,m),g=Xo(n,f,y),x=i(y);if(x>=0)throw`SearchPeakMagnitude: internal error: m1 = ${x}`;let b=i(g);if(b<=0)throw`SearchPeakMagnitude: internal error: m2 = ${b}`;let E=Un(i,y,g,{init_f1:x,init_f2:b,dt_tolerance_seconds:10});if(!E)throw`SearchPeakMagnitude: failed search iter ${c} (t1=${y.toString()}, t2=${g.toString()})`;if(E.tt>=s.tt)return er(n,E);s=g.AddDays(1)}throw"SearchPeakMagnitude: failed to find event after 2 tries."}var ir;(function(n){n[n.Pericenter=0]="Pericenter",n[n.Apocenter=1]="Apocenter"})(ir||(ir={}));var zr=class{constructor(t,e,i){this.time=t,this.kind=e,this.dist_au=i,this.dist_km=i*on}};function y1(n){function e(a){let l=a.AddDays(-5e-4),h=a.AddDays(.001/2),d=tr(l).distance_au;return(tr(h).distance_au-d)/.001}function i(a){return-e(a)}let s=oe(n),r=e(s),o=5;for(var c=0;c*o<2*V0;++c){let a=s.AddDays(o),l=e(a);if(r*l<=0){if(r<0||l>0){let h=Un(e,s,a,{init_f1:r,init_f2:l});if(!h)throw"SearchLunarApsis INTERNAL ERROR: perigee search failed!";let d=tr(h).distance_au;return new zr(h,0,d)}if(r>0||l<0){let h=Un(i,s,a,{init_f1:-r,init_f2:-l});if(!h)throw"SearchLunarApsis INTERNAL ERROR: apogee search failed!";let d=tr(h).distance_au;return new zr(h,1,d)}throw"SearchLunarApsis INTERNAL ERROR: cannot classify apsis event!"}s=a,r=l}throw"SearchLunarApsis INTERNAL ERROR: could not find apsis within 2 synodic months of start date."}function SM(n){let e=y1(n.time.AddDays(11));if(e.kind+n.kind!==1)throw`NextLunarApsis INTERNAL ERROR: did not find alternating apogee/perigee: prev=${n.kind} @ ${n.time.toString()}, next=${e.kind} @ ${e.time.toString()}`;return e}function Wm(n,t,e,i){let s=t===ir.Apocenter?1:-1,r=10;for(;;){let o=i/(r-1);if(o<1/1440){let l=e.AddDays(o/2),h=Nr(n,l);return new zr(l,t,h)}let c=-1,a=0;for(let l=0;l<r;++l){let h=e.AddDays(l*o),d=s*Nr(n,h);(l==0||d>a)&&(c=l,a=d)}e=e.AddDays((c-1)*o),i=2*o}}function bM(n,t){let i=t.AddDays(rs[n].OrbitalPeriod*-.08333333333333333),s=t.AddDays(rs[n].OrbitalPeriod*(270/360)),r=i,o=i,c=-1,a=-1,l=(s.ut-i.ut)/99;for(let f=0;f<100;++f){let p=i.AddDays(f*l),m=Nr(n,p);f===0?a=c=m:(m>a&&(a=m,o=p),m<c&&(c=m,r=p))}let h=Wm(n,0,r.AddDays(-2*l),4*l),d=Wm(n,1,o.AddDays(-2*l),4*l);if(h.time.tt>=t.tt)return d.time.tt>=t.tt&&d.time.tt<h.time.tt?d:h;if(d.time.tt>=t.tt)return d;throw"Internal error: failed to find Neptune apsis."}function M1(n,t){if(t=oe(t),n===j.Neptune||n===j.Pluto)return bM(n,t);function e(a){let h=a.AddDays(-5e-4),d=a.AddDays(.001/2),f=Nr(n,h);return(Nr(n,d)-f)/.001}function i(a){return-e(a)}let s=rs[n].OrbitalPeriod,r=s/6,o=t,c=e(o);for(let a=0;a*r<2*s;++a){let l=o.AddDays(r),h=e(l);if(c*h<=0){let d,f;if(c<0||h>0)d=e,f=ir.Pericenter;else if(c>0||h<0)d=i,f=ir.Apocenter;else throw"Internal error with slopes in SearchPlanetApsis";let p=Un(d,o,l);if(!p)throw"Failed to find slope transition in planetary apsis search.";let m=Nr(n,p);return new zr(p,f,m)}o=l,c=h}throw"Internal error: should have found planetary apsis within 2 orbital periods."}function wM(n,t){if(t.kind!==ir.Pericenter&&t.kind!==ir.Apocenter)throw`Invalid apsis kind: ${t.kind}`;let e=.25*rs[n].OrbitalPeriod,i=t.time.AddDays(e),s=M1(n,i);if(s.kind+t.kind!==1)throw`Internal error: previous apsis was ${t.kind}, but found ${s.kind} for next apsis.`;return s}function Jo(n){return new Pn([[n.rot[0][0],n.rot[1][0],n.rot[2][0]],[n.rot[0][1],n.rot[1][1],n.rot[2][1]],[n.rot[0][2],n.rot[1][2],n.rot[2][2]]])}function or(n,t){return new Pn([[t.rot[0][0]*n.rot[0][0]+t.rot[1][0]*n.rot[0][1]+t.rot[2][0]*n.rot[0][2],t.rot[0][1]*n.rot[0][0]+t.rot[1][1]*n.rot[0][1]+t.rot[2][1]*n.rot[0][2],t.rot[0][2]*n.rot[0][0]+t.rot[1][2]*n.rot[0][1]+t.rot[2][2]*n.rot[0][2]],[t.rot[0][0]*n.rot[1][0]+t.rot[1][0]*n.rot[1][1]+t.rot[2][0]*n.rot[1][2],t.rot[0][1]*n.rot[1][0]+t.rot[1][1]*n.rot[1][1]+t.rot[2][1]*n.rot[1][2],t.rot[0][2]*n.rot[1][0]+t.rot[1][2]*n.rot[1][1]+t.rot[2][2]*n.rot[1][2]],[t.rot[0][0]*n.rot[2][0]+t.rot[1][0]*n.rot[2][1]+t.rot[2][0]*n.rot[2][2],t.rot[0][1]*n.rot[2][0]+t.rot[1][1]*n.rot[2][1]+t.rot[2][1]*n.rot[2][2],t.rot[0][2]*n.rot[2][0]+t.rot[1][2]*n.rot[2][1]+t.rot[2][2]*n.rot[2][2]]])}function AM(){return new Pn([[1,0,0],[0,1,0],[0,0,1]])}function TM(n,t,e){if(t!==0&&t!==1&&t!==2)throw`Invalid axis ${t}. Must be [0, 1, 2].`;let i=ke(e)*Ft,s=Math.cos(i),r=Math.sin(i),o=(t+1)%3,c=(t+2)%3,a=t,l=[[0,0,0],[0,0,0],[0,0,0]];return l[o][o]=s*n.rot[o][o]-r*n.rot[o][c],l[o][c]=r*n.rot[o][o]+s*n.rot[o][c],l[o][a]=n.rot[o][a],l[c][o]=s*n.rot[c][o]-r*n.rot[c][c],l[c][c]=r*n.rot[c][o]+s*n.rot[c][c],l[c][a]=n.rot[c][a],l[a][o]=s*n.rot[a][o]-r*n.rot[a][c],l[a][c]=r*n.rot[a][o]+s*n.rot[a][c],l[a][a]=n.rot[a][a],new Pn(l)}function Mh(n,t){t=oe(t);let e=n.lat*Ft,i=n.lon*Ft,s=n.dist*Math.cos(e);return new He(s*Math.cos(i),s*Math.sin(i),n.dist*Math.sin(e),t)}function ef(n){let t=nf(n);return new Ho(t.lon/15,t.lat,t.dist,n)}function nf(n){let t=n.x*n.x+n.y*n.y,e=Math.sqrt(t+n.z*n.z),i,s;if(t===0){if(n.z===0)throw"Zero-length vector not allowed.";s=0,i=n.z<0?-90:90}else s=xn*Math.atan2(n.y,n.x),s<0&&(s+=360),i=xn*Math.atan2(n.z,Math.sqrt(t));return new nr(i,s,e)}function S1(n){return n=360-n,n>=360?n-=360:n<0&&(n+=360),n}function EM(n,t){let e=nf(n);return e.lon=S1(e.lon),e.lat+=nc(t,e.lat),e}function RM(n,t,e){t=oe(t);let i=S1(n.lon),s=n.lat+b1(e,n.lat),r=new nr(s,i,n.dist);return Mh(r,t)}function nc(n,t){let e;if(ke(t),t<-90||t>90)return 0;if(n==="normal"||n==="jplhor"){let i=t;i<-1&&(i=-1),e=1.02/Math.tan((i+10.3/(i+5.11))*Ft)/60,n==="normal"&&t<-1&&(e*=(t+90)/89)}else if(!n)e=0;else throw`Invalid refraction option: ${n}`;return e}function b1(n,t){if(t<-90||t>90)return 0;let e=t-nc(n,t);for(;;){let i=e+nc(n,e)-t;if(Math.abs(i)<1e-14)return e-t;e-=i}}function Za(n,t){return new He(n.rot[0][0]*t.x+n.rot[1][0]*t.y+n.rot[2][0]*t.z,n.rot[0][1]*t.x+n.rot[1][1]*t.y+n.rot[2][1]*t.z,n.rot[0][2]*t.x+n.rot[1][2]*t.y+n.rot[2][2]*t.z,t.t)}function Sh(n,t){return new En(n.rot[0][0]*t.x+n.rot[1][0]*t.y+n.rot[2][0]*t.z,n.rot[0][1]*t.x+n.rot[1][1]*t.y+n.rot[2][1]*t.z,n.rot[0][2]*t.x+n.rot[1][2]*t.y+n.rot[2][2]*t.z,n.rot[0][0]*t.vx+n.rot[1][0]*t.vy+n.rot[2][0]*t.vz,n.rot[0][1]*t.vx+n.rot[1][1]*t.vy+n.rot[2][1]*t.vz,n.rot[0][2]*t.vx+n.rot[1][2]*t.vy+n.rot[2][2]*t.vz,t.t)}function w1(){let n=.9174821430670688,t=.3977769691083922;return new Pn([[1,0,0],[0,+n,-t],[0,+t,+n]])}function CM(){let n=.9174821430670688,t=.3977769691083922;return new Pn([[1,0,0],[0,+n,+t],[0,-t,+n]])}function bh(n){n=oe(n);let t=xh(n,hn.From2000),e=_h(n,hn.From2000);return or(t,e)}function PM(n){let t=oe(n),e=bh(t),i=I1(t);return or(e,i)}function IM(n){let t=oe(n),e=P1(t),i=wh(t);return or(e,i)}function wh(n){n=oe(n);let t=_h(n,hn.Into2000),e=xh(n,hn.Into2000);return or(t,e)}function sf(n,t){n=oe(n);let e=Math.sin(t.latitude*Ft),i=Math.cos(t.latitude*Ft),s=Math.sin(t.longitude*Ft),r=Math.cos(t.longitude*Ft),o=[i*r,i*s,e],c=[-e*r,-e*s,i],a=[s,-r,0],l=-15*Cs(n),h=Uo(l,o),d=Uo(l,c),f=Uo(l,a);return new Pn([[d[0],f[0],h[0]],[d[1],f[1],h[1]],[d[2],f[2],h[2]]])}function A1(n,t){let e=sf(n,t);return Jo(e)}function T1(n,t){n=oe(n);let e=A1(n,t),i=wh(n);return or(e,i)}function rf(n,t){let e=T1(n,t);return Jo(e)}function E1(n){let t=wh(n),e=w1();return or(t,e)}function R1(n){let t=E1(n);return Jo(t)}function C1(n,t){n=oe(n);let e=R1(n),i=sf(n,t);return or(e,i)}function LM(n,t){let e=C1(n,t);return Jo(e)}function DM(){return new Pn([[-.0548624779711344,.4941095946388765,-.8676668813529025],[-.8734572784246782,-.4447938112296831,-.1980677870294097],[-.483800052994852,.7470034631630423,.4559861124470794]])}function NM(){return new Pn([[-.0548624779711344,-.8734572784246782,-.483800052994852],[.4941095946388765,-.4447938112296831,.7470034631630423],[-.8676668813529025,-.1980677870294097,.4559861124470794]])}function P1(n){let e=sr(oe(n)).tobl*Ft,i=Math.cos(e),s=Math.sin(e);return new Pn([[1,0,0],[0,+i,+s],[0,-s,+i]])}function I1(n){let e=sr(oe(n)).tobl*Ft,i=Math.cos(e),s=Math.sin(e);return new Pn([[1,0,0],[0,+i,-s],[0,+s,+i]])}var UM=[["And","Andromeda"],["Ant","Antila"],["Aps","Apus"],["Aql","Aquila"],["Aqr","Aquarius"],["Ara","Ara"],["Ari","Aries"],["Aur","Auriga"],["Boo","Bootes"],["Cae","Caelum"],["Cam","Camelopardis"],["Cap","Capricornus"],["Car","Carina"],["Cas","Cassiopeia"],["Cen","Centaurus"],["Cep","Cepheus"],["Cet","Cetus"],["Cha","Chamaeleon"],["Cir","Circinus"],["CMa","Canis Major"],["CMi","Canis Minor"],["Cnc","Cancer"],["Col","Columba"],["Com","Coma Berenices"],["CrA","Corona Australis"],["CrB","Corona Borealis"],["Crt","Crater"],["Cru","Crux"],["Crv","Corvus"],["CVn","Canes Venatici"],["Cyg","Cygnus"],["Del","Delphinus"],["Dor","Dorado"],["Dra","Draco"],["Equ","Equuleus"],["Eri","Eridanus"],["For","Fornax"],["Gem","Gemini"],["Gru","Grus"],["Her","Hercules"],["Hor","Horologium"],["Hya","Hydra"],["Hyi","Hydrus"],["Ind","Indus"],["Lac","Lacerta"],["Leo","Leo"],["Lep","Lepus"],["Lib","Libra"],["LMi","Leo Minor"],["Lup","Lupus"],["Lyn","Lynx"],["Lyr","Lyra"],["Men","Mensa"],["Mic","Microscopium"],["Mon","Monoceros"],["Mus","Musca"],["Nor","Norma"],["Oct","Octans"],["Oph","Ophiuchus"],["Ori","Orion"],["Pav","Pavo"],["Peg","Pegasus"],["Per","Perseus"],["Phe","Phoenix"],["Pic","Pictor"],["PsA","Pisces Austrinus"],["Psc","Pisces"],["Pup","Puppis"],["Pyx","Pyxis"],["Ret","Reticulum"],["Scl","Sculptor"],["Sco","Scorpius"],["Sct","Scutum"],["Ser","Serpens"],["Sex","Sextans"],["Sge","Sagitta"],["Sgr","Sagittarius"],["Tau","Taurus"],["Tel","Telescopium"],["TrA","Triangulum Australe"],["Tri","Triangulum"],["Tuc","Tucana"],["UMa","Ursa Major"],["UMi","Ursa Minor"],["Vel","Vela"],["Vir","Virgo"],["Vol","Volans"],["Vul","Vulpecula"]],FM=[[83,0,8640,2112],[83,2880,5220,2076],[83,7560,8280,2068],[83,6480,7560,2064],[15,0,2880,2040],[10,3300,3840,1968],[15,0,1800,1920],[10,3840,5220,1920],[83,6300,6480,1920],[33,7260,7560,1920],[15,0,1263,1848],[10,4140,4890,1848],[83,5952,6300,1800],[15,7260,7440,1800],[10,2868,3300,1764],[33,3300,4080,1764],[83,4680,5952,1680],[13,1116,1230,1632],[33,7350,7440,1608],[33,4080,4320,1596],[15,0,120,1584],[83,5040,5640,1584],[15,8490,8640,1584],[33,4320,4860,1536],[33,4860,5190,1512],[15,8340,8490,1512],[10,2196,2520,1488],[33,7200,7350,1476],[15,7393.2,7416,1462],[10,2520,2868,1440],[82,2868,3030,1440],[33,7116,7200,1428],[15,7200,7393.2,1428],[15,8232,8340,1418],[13,0,876,1404],[33,6990,7116,1392],[13,612,687,1380],[13,876,1116,1368],[10,1116,1140,1368],[15,8034,8232,1350],[10,1800,2196,1344],[82,5052,5190,1332],[33,5190,6990,1332],[10,1140,1200,1320],[15,7968,8034,1320],[15,7416,7908,1316],[13,0,612,1296],[50,2196,2340,1296],[82,4350,4860,1272],[33,5490,5670,1272],[15,7908,7968,1266],[10,1200,1800,1260],[13,8232,8400,1260],[33,5670,6120,1236],[62,735,906,1212],[33,6120,6564,1212],[13,0,492,1200],[62,492,600,1200],[50,2340,2448,1200],[13,8400,8640,1200],[82,4860,5052,1164],[13,0,402,1152],[13,8490,8640,1152],[39,6543,6564,1140],[33,6564,6870,1140],[30,6870,6900,1140],[62,600,735,1128],[82,3030,3300,1128],[13,60,312,1104],[82,4320,4350,1080],[50,2448,2652,1068],[30,7887,7908,1056],[30,7875,7887,1050],[30,6900,6984,1044],[82,3300,3660,1008],[82,3660,3882,960],[8,5556,5670,960],[39,5670,5880,960],[50,3330,3450,954],[0,0,906,882],[62,906,924,882],[51,6969,6984,876],[62,1620,1689,864],[30,7824,7875,864],[44,7875,7920,864],[7,2352,2652,852],[50,2652,2790,852],[0,0,720,840],[44,7920,8214,840],[44,8214,8232,828],[0,8232,8460,828],[62,924,978,816],[82,3882,3960,816],[29,4320,4440,816],[50,2790,3330,804],[48,3330,3558,804],[0,258,507,792],[8,5466,5556,792],[0,8460,8550,770],[29,4440,4770,768],[0,8550,8640,752],[29,5025,5052,738],[80,870,978,736],[62,978,1620,736],[7,1620,1710,720],[51,6543,6969,720],[82,3960,4320,696],[30,7080,7530,696],[7,1710,2118,684],[48,3558,3780,684],[29,4770,5025,684],[0,0,24,672],[80,507,600,672],[7,2118,2352,672],[37,2838,2880,672],[30,7530,7824,672],[30,6933,7080,660],[80,690,870,654],[25,5820,5880,648],[8,5430,5466,624],[25,5466,5820,624],[51,6612,6792,624],[48,3870,3960,612],[51,6792,6933,612],[80,600,690,600],[66,258,306,570],[48,3780,3870,564],[87,7650,7710,564],[77,2052,2118,548],[0,24,51,528],[73,5730,5772,528],[37,2118,2238,516],[87,7140,7290,510],[87,6792,6930,506],[0,51,306,504],[87,7290,7404,492],[37,2811,2838,480],[87,7404,7650,468],[87,6930,7140,460],[6,1182,1212,456],[75,6792,6840,444],[59,2052,2076,432],[37,2238,2271,420],[75,6840,7140,388],[77,1788,1920,384],[39,5730,5790,384],[75,7140,7290,378],[77,1662,1788,372],[77,1920,2016,372],[23,4620,4860,360],[39,6210,6570,344],[23,4272,4620,336],[37,2700,2811,324],[39,6030,6210,308],[61,0,51,300],[77,2016,2076,300],[37,2520,2700,300],[61,7602,7680,300],[37,2271,2496,288],[39,6570,6792,288],[31,7515,7578,284],[61,7578,7602,284],[45,4146,4272,264],[59,2247,2271,240],[37,2496,2520,240],[21,2811,2853,240],[61,8580,8640,240],[6,600,1182,238],[31,7251,7308,204],[8,4860,5430,192],[61,8190,8580,180],[21,2853,3330,168],[45,3330,3870,168],[58,6570,6718.4,150],[3,6718.4,6792,150],[31,7500,7515,144],[20,2520,2526,132],[73,6570,6633,108],[39,5790,6030,96],[58,6570,6633,72],[61,7728,7800,66],[66,0,720,48],[73,6690,6792,48],[31,7308,7500,48],[34,7500,7680,48],[61,7680,7728,48],[61,7920,8190,48],[61,7800,7920,42],[20,2526,2592,36],[77,1290,1662,0],[59,1662,1680,0],[20,2592,2910,0],[85,5280,5430,0],[58,6420,6570,0],[16,954,1182,-42],[77,1182,1290,-42],[73,5430,5856,-78],[59,1680,1830,-96],[59,2100,2247,-96],[73,6420,6468,-96],[73,6570,6690,-96],[3,6690,6792,-96],[66,8190,8580,-96],[45,3870,4146,-144],[85,4146,4260,-144],[66,0,120,-168],[66,8580,8640,-168],[85,5130,5280,-192],[58,5730,5856,-192],[3,7200,7392,-216],[4,7680,7872,-216],[58,6180,6468,-240],[54,2100,2910,-264],[35,1770,1830,-264],[59,1830,2100,-264],[41,2910,3012,-264],[74,3450,3870,-264],[85,4260,4620,-264],[58,6330,6360,-280],[3,6792,7200,-288.8],[35,1740,1770,-348],[4,7392,7680,-360],[73,6180,6570,-384],[72,6570,6792,-384],[41,3012,3090,-408],[58,5856,5895,-438],[41,3090,3270,-456],[26,3870,3900,-456],[71,5856,5895,-462],[47,5640,5730,-480],[28,4530,4620,-528],[85,4620,5130,-528],[41,3270,3510,-576],[16,600,954,-585.2],[35,954,1350,-585.2],[26,3900,4260,-588],[28,4260,4530,-588],[47,5130,5370,-588],[58,5856,6030,-590],[16,0,600,-612],[11,7680,7872,-612],[4,7872,8580,-612],[16,8580,8640,-612],[41,3510,3690,-636],[35,1692,1740,-654],[46,1740,2202,-654],[11,7200,7680,-672],[41,3690,3810,-700],[41,4530,5370,-708],[47,5370,5640,-708],[71,5640,5760,-708],[35,1650,1692,-720],[58,6030,6336,-720],[76,6336,6420,-720],[41,3810,3900,-748],[19,2202,2652,-792],[41,4410,4530,-792],[41,3900,4410,-840],[36,1260,1350,-864],[68,3012,3372,-882],[35,1536,1650,-888],[76,6420,6900,-888],[65,7680,8280,-888],[70,8280,8400,-888],[36,1080,1260,-950],[1,3372,3960,-954],[70,0,600,-960],[36,600,1080,-960],[35,1392,1536,-960],[70,8400,8640,-960],[14,5100,5370,-1008],[49,5640,5760,-1008],[71,5760,5911.5,-1008],[9,1740,1800,-1032],[22,1800,2370,-1032],[67,2880,3012,-1032],[35,1230,1392,-1056],[71,5911.5,6420,-1092],[24,6420,6900,-1092],[76,6900,7320,-1092],[53,7320,7680,-1092],[35,1080,1230,-1104],[9,1620,1740,-1116],[49,5520,5640,-1152],[63,0,840,-1156],[35,960,1080,-1176],[40,1470,1536,-1176],[9,1536,1620,-1176],[38,7680,7920,-1200],[67,2160,2880,-1218],[84,2880,2940,-1218],[35,870,960,-1224],[40,1380,1470,-1224],[63,0,660,-1236],[12,2160,2220,-1260],[84,2940,3042,-1272],[40,1260,1380,-1276],[32,1380,1440,-1276],[63,0,570,-1284],[35,780,870,-1296],[64,1620,1800,-1296],[49,5418,5520,-1296],[84,3042,3180,-1308],[12,2220,2340,-1320],[14,4260,4620,-1320],[49,5100,5418,-1320],[56,5418,5520,-1320],[32,1440,1560,-1356],[84,3180,3960,-1356],[14,3960,4050,-1356],[5,6300,6480,-1368],[78,6480,7320,-1368],[38,7920,8400,-1368],[40,1152,1260,-1380],[64,1800,1980,-1380],[12,2340,2460,-1392],[63,0,480,-1404],[35,480,780,-1404],[63,8400,8640,-1404],[32,1560,1650,-1416],[56,5520,5911.5,-1440],[43,7320,7680,-1440],[64,1980,2160,-1464],[18,5460,5520,-1464],[5,5911.5,5970,-1464],[18,5370,5460,-1526],[5,5970,6030,-1526],[64,2160,2460,-1536],[12,2460,3252,-1536],[14,4050,4260,-1536],[27,4260,4620,-1536],[14,4620,5232,-1536],[18,4860,4920,-1560],[5,6030,6060,-1560],[40,780,1152,-1620],[69,1152,1650,-1620],[18,5310,5370,-1620],[5,6060,6300,-1620],[60,6300,6480,-1620],[81,7920,8400,-1620],[32,1650,2370,-1680],[18,4920,5310,-1680],[79,5310,6120,-1680],[81,0,480,-1800],[42,1260,1650,-1800],[86,2370,3252,-1800],[12,3252,4050,-1800],[55,4050,4920,-1800],[60,6480,7680,-1800],[43,7680,8400,-1800],[81,8400,8640,-1800],[81,270,480,-1824],[42,0,1260,-1980],[17,2760,4920,-1980],[2,4920,6480,-1980],[52,1260,2760,-2040],[57,0,8640,-2160]],Ad,qm,ih=class{constructor(t,e,i,s){this.symbol=t,this.name=e,this.ra1875=i,this.dec1875=s}};function OM(n,t){if(ke(n),ke(t),t<-90||t>90)throw"Invalid declination angle. Must be -90..+90.";n%=24,n<0&&(n+=24),Ad||(Ad=bh(new os(-45655.74141261017)),qm=new os(0));let e=new nr(t,15*n,1),i=Mh(e,qm),s=Za(Ad,i),r=ef(s),o=10/240,c=o/15;for(let a of FM){let l=a[3]*o,h=a[1]*c,d=a[2]*c;if(l<=r.dec&&h<=r.ra&&r.ra<d){let f=UM[a[0]];return new ih(f[0],f[1],r.ra,r.dec)}}throw"Unable to find constellation for given coordinates."}var Ri;(function(n){n.Penumbral="penumbral",n.Partial="partial",n.Annular="annular",n.Total="total"})(Ri||(Ri={}));var sh=class{constructor(t,e,i,s,r,o){this.kind=t,this.obscuration=e,this.peak=i,this.sd_penum=s,this.sd_partial=r,this.sd_total=o}},Gd=class{constructor(t,e,i,s,r,o,c){this.time=t,this.u=e,this.r=i,this.k=s,this.p=r,this.target=o,this.dir=c}};function ac(n,t,e,i){let s=(i.x*e.x+i.y*e.y+i.z*e.z)/(i.x*i.x+i.y*i.y+i.z*i.z),r=s*i.x-e.x,o=s*i.y-e.y,c=s*i.z-e.z,a=on*Math.hypot(r,o,c),l=+Ja-(1+s)*(Ja-n),h=-Ja+(1+s)*(Ja+n);return new Gd(t,s,a,l,h,e,i)}function rh(n){let t=_i(j.Sun,n,!0),e=new He(-t.x,-t.y,-t.z,t.t),i=as(n);return ac(Ry,n,i,e)}function Xm(n){let t=_i(j.Sun,n,!0),e=as(n),i=new He(-e.x,-e.y,-e.z,e.t);return e.x-=t.x,e.y-=t.y,e.z-=t.z,ac(Ei,n,i,e)}function Hd(n,t){let e=h1(n,t),i=_i(j.Sun,n,!0),s=as(n),r=new He(e[0]-s.x,e[1]-s.y,e[2]-s.z,n);return s.x-=i.x,s.y-=i.y,s.z-=i.z,ac(Ei,n,r,s)}function oh(n,t,e){let i=_i(n,e,!0),s=_i(j.Sun,e,!0),r=new He(i.x-s.x,i.y-s.y,i.z-s.z,e);return s.x=-i.x,s.y=-i.y,s.z=-i.z,ac(t,e,s,r)}function of(n,t){let e=11574074074074073e-21,i=t.AddDays(-e),s=t.AddDays(+e),r=n(i);return(n(s).r-r.r)/e}function zM(n,t,e){let i=11574074074074073e-21,s=oh(n,t,e.AddDays(-i));return(oh(n,t,e.AddDays(+i)).r-s.r)/i}function BM(n){let e=n.AddDays(-.03),i=n.AddDays(.03),s=Un(r=>of(rh,r),e,i);if(!s)throw"Failed to find peak Earth shadow time.";return rh(s)}function kM(n){let e=n.AddDays(-.03),i=n.AddDays(.03),s=Un(r=>of(Xm,r),e,i);if(!s)throw"Failed to find peak Moon shadow time.";return Xm(s)}function VM(n,t,e){let s=e.AddDays(-1),r=e.AddDays(1),o=Un(c=>zM(n,t,c),s,r);if(!o)throw"Failed to find peak planet shadow time.";return oh(n,t,o)}function GM(n,t){let i=n.AddDays(-.2),s=n.AddDays(.2);function r(c){return Hd(c,t)}let o=Un(c=>of(r,c),i,s);if(!o)throw`PeakLocalMoonShadow: search failure for search_center_time = ${n}`;return Hd(o,t)}function Td(n,t,e){let i=e/1440,s=n.AddDays(-i),r=n.AddDays(+i),o=Un(a=>-(rh(a).r-t),s,n),c=Un(a=>+(rh(a).r-t),n,r);if(!o||!c)throw"Failed to find shadow semiduration";return(c.ut-o.ut)*(1440/2)}function af(n){let t=tr(n);return xn*t.geo_eclip_lat}function L1(n,t,e){if(n<=0)throw"Radius of first disc must be positive.";if(t<=0)throw"Radius of second disc must be positive.";if(e<0)throw"Distance between discs is not allowed to be negative.";if(e>=n+t)return 0;if(e==0)return n<=t?1:t*t/(n*n);let i=(n*n-t*t+e*e)/(2*e),s=n*n-i*i;if(s<=0)return n<=t?1:t*t/(n*n);let r=Math.sqrt(s),o=n*n*Math.acos(i/n)-i*r,c=t*t*Math.acos((e-i)/t)-(e-i)*r;return(o+c)/(Math.PI*n*n)}function D1(n,t){let e=new He(n.x+t.x,n.y+t.y,n.z+t.z,n.t),i=Math.asin(t1/e.Length()),s=Math.asin(Iy/t.Length()),r=mh(t,e),o=L1(i,s,r*Ft);return Math.min(.9999,o)}function Ah(n){let e=oe(n);for(let i=0;i<12;++i){let s=kr(180,e,40);if(!s)throw"Cannot find full moon.";let r=af(s);if(Math.abs(r)<1.8){let o=BM(s);if(o.r<o.p+Ei){let c=Ri.Penumbral,a=0,l=0,h=0,d=Td(o.time,o.p+Ei,200);return o.r<o.k+Ei&&(c=Ri.Partial,h=Td(o.time,o.k+Ei,d),o.r+Ei<o.k?(c=Ri.Total,a=1,l=Td(o.time,o.k-Ei,h)):a=L1(Ei,o.k,o.r)),new sh(c,a,o.time,d,h,l)}}e=s.AddDays(10)}throw"Failed to find lunar eclipse within 12 full moons."}var ah=class{constructor(t,e,i,s,r,o){this.kind=t,this.obscuration=e,this.peak=i,this.distance=s,this.latitude=r,this.longitude=o}};function N1(n){return n>.014?Ri.Total:Ri.Annular}function HM(n){let t=Ri.Partial,e=n.time,i=n.r,s,r,o=bh(n.time),c=Za(o,n.dir),a=Za(o,n.target);c.x*=on,c.y*=on,c.z*=on/is,a.x*=on,a.y*=on,a.z*=on/is;let l=Rs,h=c.x*c.x+c.y*c.y+c.z*c.z,d=-2*(c.x*a.x+c.y*a.y+c.z*a.z),f=a.x*a.x+a.y*a.y+a.z*a.z-l*l,p=d*d-4*h*f,m;if(p>0){let y=(-d-Math.sqrt(p))/(2*h),g=y*c.x-a.x,x=y*c.y-a.y,b=(y*c.z-a.z)*is,E=Math.hypot(g,x)*Lo;E==0?s=b>0?90:-90:s=xn*Math.atan(b/E);let T=Cs(e);r=(xn*Math.atan2(x,g)-15*T)%360,r<=-180?r+=360:r>180&&(r-=360);let R=Jo(o),S=new He(g/on,x/on,b/on,n.time);S=Za(R,S),S.x+=n.target.x,S.y+=n.target.y,S.z+=n.target.z;let _=ac(n1,n.time,S,n.dir);if(_.r>1e-9||_.r<0)throw`Unexpected shadow distance from geoid intersection = ${_.r}`;t=N1(_.k),m=t===Ri.Total?1:D1(n.dir,S)}else m=void 0;return new ah(t,m,e,i,s,r)}function cf(n){n=oe(n);let t=n.AddDays(10);return Ah(t)}function U1(n){n=oe(n);let t=1.8,e=n,i;for(i=0;i<12;++i){let s=kr(0,e,40);if(!s)throw"Cannot find new moon";let r=af(s);if(Math.abs(r)<t){let o=kM(s);if(o.r<o.p+e1)return HM(o)}e=s.AddDays(10)}throw"Failed to find solar eclipse within 12 full moons."}function WM(n){n=oe(n);let t=n.AddDays(10);return U1(t)}var ch=class{constructor(t,e){this.time=t,this.altitude=e}},lh=class{constructor(t,e,i,s,r,o,c){this.kind=t,this.obscuration=e,this.partial_begin=i,this.total_begin=s,this.peak=r,this.total_end=o,this.partial_end=c}};function $m(n){return n.p-n.r}function Ym(n){return Math.abs(n.k)-n.r}function qM(n,t){let s=F1(t,n.time),r=n.time.AddDays(-.2),o=n.time.AddDays(.2),c=B0(t,1,$m,r,n.time),a=B0(t,-1,$m,n.time,o),l,h,d;n.r<Math.abs(n.k)?(r=n.time.AddDays(-.01),o=n.time.AddDays(.01),l=B0(t,1,Ym,r,n.time),h=B0(t,-1,Ym,n.time,o),d=N1(n.k)):d=Ri.Partial;let f=d===Ri.Total?1:D1(n.dir,n.target);return new lh(d,f,c,l,s,h,a)}function B0(n,t,e,i,s){function r(c){let a=Hd(c,n);return t*e(a)}let o=Un(r,i,s);if(!o)throw"Local eclipse transition search failed.";return F1(n,o)}function F1(n,t){let e=XM(t,n);return new ch(t,e)}function XM(n,t){let e=rr(j.Sun,n,t,!0,!0);return Br(n,t,e.ra,e.dec,"normal").altitude}function Th(n,t){n=oe(n),$o(t);let e=1.8,i=n;for(;;){let s=kr(0,i,40);if(!s)throw"Cannot find next new moon";let r=af(s);if(Math.abs(r)<e){let o=GM(s,t);if(o.r<o.p){let c=qM(o,t);if(c.partial_begin.altitude>0||c.partial_end.altitude>0)return c}}i=s.AddDays(10)}}function lf(n,t){n=oe(n);let e=n.AddDays(10);return Th(e,t)}var hh=class{constructor(t,e,i,s){this.start=t,this.peak=e,this.finish=i,this.separation=s}};function $M(n,t,e,i){let s=oh(t,e,n);return i*(s.r-s.p)}function Jm(n,t,e,i,s){let r=Un(o=>$M(o,n,t,s),e,i);if(!r)throw"Planet transit boundary search failed";return r}function O1(n,t){t=oe(t);let e=.4,i=1,s;switch(n){case j.Mercury:s=2439.7;break;case j.Venus:s=6051.8;break;default:throw`Invalid body: ${n}`}let r=t;for(;;){let o=Xo(n,0,r);if(qo(n,o)<e){let a=VM(n,s,o);if(a.r<a.p){let l=a.time.AddDays(-i),h=Jm(n,s,l,a.time,-1),d=a.time.AddDays(+i),f=Jm(n,s,a.time,d,1),p=60*qo(n,a.time);return new hh(h,a.time,f,p)}}r=o.AddDays(10)}}function YM(n,t){t=oe(t);let e=t.AddDays(100);return O1(n,e)}var Ts;(function(n){n[n.Invalid=0]="Invalid",n[n.Ascending=1]="Ascending",n[n.Descending=-1]="Descending"})(Ts||(Ts={}));var uh=class{constructor(t,e){this.kind=t,this.time=e}},z1=10;function B1(n){let t=oe(n),e=k0(t);for(;;){let i=t.AddDays(z1),s=k0(i);if(e.lat*s.lat<=0){let r=s.lat>e.lat?Ts.Ascending:Ts.Descending,o=Un(c=>r*k0(c).lat,t,i);if(!o)throw"Could not find moon node.";return new uh(r,o)}t=i,e=s}}function JM(n){let t=n.time.AddDays(z1),e=B1(t);switch(n.kind){case Ts.Ascending:if(e.kind!==Ts.Descending)throw`Internal error: previous node was ascending, but this node was: ${e.kind}`;break;case Ts.Descending:if(e.kind!==Ts.Ascending)throw`Internal error: previous node was descending, but this node was: ${e.kind}`;break;default:throw`Previous node has an invalid node kind: ${n.kind}`}return e}var ic=class{constructor(t,e,i,s){this.ra=t,this.dec=e,this.spin=i,this.north=s}};function ZM(n){let t=Go([0,0,1],n,hn.Into2000),e=Vo(t,n,hn.Into2000),i=new He(e[0],e[1],e[2],n),s=ef(i),r=190.41375788700253+360.9856122880876*n.ut;return new ic(s.ra,s.dec,r,i)}function KM(n,t){let e=oe(t),i=e.tt,s=i/36525,r,o,c;switch(n){case j.Sun:r=286.13,o=63.87,c=84.176+14.1844*i;break;case j.Mercury:r=281.0103-.0328*s,o=61.4155-.0049*s,c=329.5988+6.1385108*i+.01067257*Math.sin(Ft*(174.7910857+4.092335*i))-.00112309*Math.sin(Ft*(349.5821714+8.18467*i))-1104e-7*Math.sin(Ft*(164.3732571+12.277005*i))-2539e-8*Math.sin(Ft*(339.1643429+16.36934*i))-571e-8*Math.sin(Ft*(153.9554286+20.461675*i));break;case j.Venus:r=272.76,o=67.16,c=160.2-1.4813688*i;break;case j.Earth:return ZM(e);case j.Moon:let f=Ft*(125.045-.0529921*i),p=Ft*(250.089-.1059842*i),m=Ft*(260.008+13.0120009*i),y=Ft*(176.625+13.3407154*i),g=Ft*(357.529+.9856003*i),x=Ft*(311.589+26.4057084*i),b=Ft*(134.963+13.064993*i),E=Ft*(276.617+.3287146*i),T=Ft*(34.226+1.7484877*i),R=Ft*(15.134-.1589763*i),S=Ft*(119.743+.0036096*i),_=Ft*(239.961+.1643573*i),w=Ft*(25.053+12.9590088*i);r=269.9949+.0031*s-3.8787*Math.sin(f)-.1204*Math.sin(p)+.07*Math.sin(m)-.0172*Math.sin(y)+.0072*Math.sin(x)-.0052*Math.sin(R)+.0043*Math.sin(w),o=66.5392+.013*s+1.5419*Math.cos(f)+.0239*Math.cos(p)-.0278*Math.cos(m)+.0068*Math.cos(y)-.0029*Math.cos(x)+9e-4*Math.cos(b)+8e-4*Math.cos(R)-9e-4*Math.cos(w),c=38.3213+(13.17635815-14e-13*i)*i+3.561*Math.sin(f)+.1208*Math.sin(p)-.0642*Math.sin(m)+.0158*Math.sin(y)+.0252*Math.sin(g)-.0066*Math.sin(x)-.0047*Math.sin(b)-.0046*Math.sin(E)+.0028*Math.sin(T)+.0052*Math.sin(R)+.004*Math.sin(S)+.0019*Math.sin(_)-.0044*Math.sin(w);break;case j.Mars:r=317.269202-.10927547*s+68e-6*Math.sin(Ft*(198.991226+19139.4819985*s))+238e-6*Math.sin(Ft*(226.292679+38280.8511281*s))+52e-6*Math.sin(Ft*(249.663391+57420.7251593*s))+9e-6*Math.sin(Ft*(266.18351+76560.636795*s))+.419057*Math.sin(Ft*(79.398797+.5042615*s)),o=54.432516-.05827105*s+51e-6*Math.cos(Ft*(122.433576+19139.9407476*s))+141e-6*Math.cos(Ft*(43.058401+38280.8753272*s))+31e-6*Math.cos(Ft*(57.663379+57420.7517205*s))+5e-6*Math.cos(Ft*(79.476401+76560.6495004*s))+1.591274*Math.cos(Ft*(166.325722+.5042615*s)),c=176.049863+350.891982443297*i+145e-6*Math.sin(Ft*(129.071773+19140.0328244*s))+157e-6*Math.sin(Ft*(36.352167+38281.0473591*s))+4e-5*Math.sin(Ft*(56.668646+57420.929536*s))+1e-6*Math.sin(Ft*(67.364003+76560.2552215*s))+1e-6*Math.sin(Ft*(104.79268+95700.4387578*s))+.584542*Math.sin(Ft*(95.391654+.5042615*s));break;case j.Jupiter:let D=Ft*(99.360714+4850.4046*s),P=Ft*(175.895369+1191.9605*s),F=Ft*(300.323162+262.5475*s),k=Ft*(114.012305+6070.2476*s),O=Ft*(49.511251+64.3*s);r=268.056595-.006499*s+117e-6*Math.sin(D)+938e-6*Math.sin(P)+.001432*Math.sin(F)+3e-5*Math.sin(k)+.00215*Math.sin(O),o=64.495303+.002413*s+5e-5*Math.cos(D)+404e-6*Math.cos(P)+617e-6*Math.cos(F)-13e-6*Math.cos(k)+926e-6*Math.cos(O),c=284.95+870.536*i;break;case j.Saturn:r=40.589-.036*s,o=83.537-.004*s,c=38.9+810.7939024*i;break;case j.Uranus:r=257.311,o=-15.175,c=203.81-501.1600928*i;break;case j.Neptune:let q=Ft*(357.85+52.316*s);r=299.36+.7*Math.sin(q),o=43.46-.51*Math.cos(q),c=249.978+541.1397757*i-.48*Math.sin(q);break;case j.Pluto:r=132.993,o=-6.163,c=302.695+56.3625225*i;break;default:throw`Invalid body: ${n}`}let a=o*Ft,l=r*Ft,h=Math.cos(a),d=new He(h*Math.cos(l),h*Math.sin(l),Math.sin(a),e);return new ic(r/15,o,c,d)}function QM(n,t,e,i){let s=oe(t),r=Id(e),o=Id(i),c,a;return e===j.Earth&&i===j.Moon?(c=new En(0,0,0,0,0,0,s),a=rc(s)):(c=Z0(e,s),a=Z0(i,s)),k1(n,c,r,a,o)}function k1(n,t,e,i,s){let o=.8660254037844386;if(n<1||n>5)throw`Invalid lagrange point ${n}`;if(!Number.isFinite(e)||e<=0)throw"Major mass must be a positive number.";if(!Number.isFinite(s)||s<=0)throw"Minor mass must be a negative number.";let c=i.x-t.x,a=i.y-t.y,l=i.z-t.z,h=c*c+a*a+l*l,d=Math.sqrt(h),f=i.vx-t.vx,p=i.vy-t.vy,m=i.vz-t.vz,y;if(n===4||n===5){let g=a*m-l*p,x=l*f-c*m,b=c*p-a*f,E=x*l-b*a,T=b*c-g*l,R=g*a-x*c,S=Math.sqrt(E*E+T*T+R*R);E/=S,T/=S,R/=S,c/=d,a/=d,l/=d;let _=n==4?+o:-o,w=.5*c+_*E,D=.5*a+_*T,P=.5*l+_*R,F=.5*E-_*c,k=.5*T-_*a,O=.5*R-_*l,q=d*w,K=d*D,$=d*P,X=f*c+p*a+m*l,st=f*E+p*T+m*R,V=X*w+st*F,Q=X*D+st*k,At=X*P+st*O;y=new En(q,K,$,V,Q,At,t.t)}else{let g=-d*(s/(e+s)),x=+d*(e/(e+s)),b=(e+s)/(h*d),E,T,R;if(n===1||n===2)E=e/(e+s)*Math.cbrt(s/(3*e)),T=-e,n==1?(E=1-E,R=+s):(E=1+E,R=-s);else if(n===3)E=(7/12*s-e)/(s+e),T=+e,R=+s;else throw`Invalid Langrage point ${n}. Must be an integer 1..5.`;let S=d*E-g,_;do{let w=S-g,D=S-x,P=b*S+T/(w*w)+R/(D*D),F=b-2*T/(w*w*w)-2*R/(D*D*D);_=P/F,S-=_}while(Math.abs(_/d)>1e-14);E=(S-g)/d,y=new En(E*c,E*a,E*l,E*f,E*p,E*m,t.t)}return y}var Wd=class n{constructor(t,e,i){let s=oe(e);this.originBody=t;for(let a of i)if(a.t.tt!==s.tt)throw"Inconsistent times in bodyStates";let r=[],o=n.CalcSolarSystem(s);this.curr=new dh(s,o,r);let c=this.InternalBodyState(t);for(let a of i){let l=new kn(a.x+c.r.x,a.y+c.r.y,a.z+c.r.z),h=new kn(a.vx+c.v.x,a.vy+c.v.y,a.vz+c.v.z),d=kn.zero();r.push(new tc(s.tt,l,h,d))}this.CalcBodyAccelerations(),this.prev=this.Duplicate()}get OriginBody(){return this.originBody}get Time(){return this.curr.time}Update(t){let e=oe(t),i=e.tt-this.curr.time.tt;if(i===0)this.prev=this.Duplicate();else{this.Swap(),this.curr.time=e,this.curr.gravitators=n.CalcSolarSystem(e);for(let o=0;o<this.curr.bodies.length;++o){let c=this.prev.bodies[o];this.curr.bodies[o].r=Wo(i,c.r,c.v,c.a)}this.CalcBodyAccelerations();for(let o=0;o<this.curr.bodies.length;++o){let c=this.prev.bodies[o],a=this.curr.bodies[o],l=c.a.mean(a.a);a.tt=e.tt,a.r=Wo(i,c.r,c.v,l),a.v=Fd(i,c.v,l)}this.CalcBodyAccelerations()}let s=[],r=this.InternalBodyState(this.originBody);for(let o of this.curr.bodies)s.push(new En(o.r.x-r.r.x,o.r.y-r.r.y,o.r.z-r.r.z,o.v.x-r.v.x,o.v.y-r.v.y,o.v.z-r.v.z,e));return s}Swap(){let t=this.curr;this.curr=this.prev,this.prev=t}SolarSystemBodyState(t){let e=this.InternalBodyState(t),i=this.InternalBodyState(this.originBody);return Ir(e.sub(i),this.curr.time)}InternalBodyState(t){if(t===j.SSB)return new Es(this.curr.time.tt,kn.zero(),kn.zero());let e=this.curr.gravitators[t];if(e)return e;throw`Invalid body: ${t}`}static CalcSolarSystem(t){let e={},i=new Es(t.tt,kn.zero(),kn.zero());e[j.Mercury]=Ti(i,t.tt,j.Mercury,Rd),e[j.Venus]=Ti(i,t.tt,j.Venus,Cd),e[j.Earth]=Ti(i,t.tt,j.Earth,Ka+G0),e[j.Mars]=Ti(i,t.tt,j.Mars,Pd),e[j.Jupiter]=Ti(i,t.tt,j.Jupiter,Oo),e[j.Saturn]=Ti(i,t.tt,j.Saturn,zo),e[j.Uranus]=Ti(i,t.tt,j.Uranus,Bo),e[j.Neptune]=Ti(i,t.tt,j.Neptune,ko);for(let s in e)e[s].r.decr(i.r),e[s].v.decr(i.v);return e[j.Sun]=new Es(t.tt,i.r.neg(),i.v.neg()),e}CalcBodyAccelerations(){for(let t of this.curr.bodies)t.a=kn.zero(),n.AddAcceleration(t.a,t.r,this.curr.gravitators[j.Sun].r,sc),n.AddAcceleration(t.a,t.r,this.curr.gravitators[j.Mercury].r,Rd),n.AddAcceleration(t.a,t.r,this.curr.gravitators[j.Venus].r,Cd),n.AddAcceleration(t.a,t.r,this.curr.gravitators[j.Earth].r,Ka+G0),n.AddAcceleration(t.a,t.r,this.curr.gravitators[j.Mars].r,Pd),n.AddAcceleration(t.a,t.r,this.curr.gravitators[j.Jupiter].r,Oo),n.AddAcceleration(t.a,t.r,this.curr.gravitators[j.Saturn].r,zo),n.AddAcceleration(t.a,t.r,this.curr.gravitators[j.Uranus].r,Bo),n.AddAcceleration(t.a,t.r,this.curr.gravitators[j.Neptune].r,ko)}static AddAcceleration(t,e,i,s){let r=i.x-e.x,o=i.y-e.y,c=i.z-e.z,a=r*r+o*o+c*c,l=s/(a*Math.sqrt(a));t.x+=r*l,t.y+=o*l,t.z+=c*l}Duplicate(){let t={};for(let i in this.curr.gravitators)t[i]=this.curr.gravitators[i].clone();let e=[];for(let i of this.curr.bodies)e.push(i.clone());return new dh(this.curr.time,t,e)}},dh=class{constructor(t,e,i){this.time=t,this.gravitators=e,this.bodies=i}};var $n=Math.PI,Ye=$n*2,ar=$n/180,jM=180/$n,V1=1440,tS=398600.8,jn=6378.135,Ci=60/Math.sqrt(jn*jn*jn/tS),Eh=jn*Ci/60,G1=1/Ci,cs=.001082616,eS=-253881e-11,H1=-165597e-11,Ps=eS/cs,Is=2/3,Rh=1440/(2*$n);function q1(n,t){let e=[31,n%4===0?29:28,31,30,31,30,31,31,30,31,30,31],i=Math.floor(t),s=1,r=0;for(;i>r+e[s-1]&&s<12;)r+=e[s-1],s+=1;let o=s,c=i-r,a=(t-i)*24,l=Math.floor(a);a=(a-l)*60;let h=Math.floor(a),d=(a-h)*60;return{mon:o,day:c,hr:l,minute:h,sec:d}}function W1(n,t,e,i,s,r,o=0){return 367*n-Math.floor(7*(n+Math.floor((t+9)/12))*.25)+Math.floor(275*t/9)+e+17210135e-1+((o/6e4+r/60+s)/60+i)/24}function Vr(n,t,e,i,s,r,o=0){if(n instanceof Date){let c=n;return W1(c.getUTCFullYear(),c.getUTCMonth()+1,c.getUTCDate(),c.getUTCHours(),c.getUTCMinutes(),c.getUTCSeconds(),c.getUTCMilliseconds())}return W1(n,t,e,i,s,r,o)}function Ch(n,t){let{e3:e,ee2:i,peo:s,pgho:r,pho:o,pinco:c,plo:a,se2:l,se3:h,sgh2:d,sgh3:f,sgh4:p,sh2:m,sh3:y,si2:g,si3:x,sl2:b,sl3:E,sl4:T,t:R,xgh2:S,xgh3:_,xgh4:w,xh2:D,xh3:P,xi2:F,xi3:k,xl2:O,xl3:q,xl4:K,zmol:$,zmos:X}=n,{init:st,opsmode:V}=t,{ep:Q,inclp:At,nodep:wt,argpp:Jt,mp:nt}=t,L,ht,yt,gt,H,Gt,Yt,Mt,Xt,It,ee,Kt,ne,Qt,ve,ie,Vt,Ae,me,U,ye,ge=119459e-10,de=.01675,xt=.00015835218,pe=.0549;ye=X+ge*R,st==="y"&&(ye=X),U=ye+2*de*Math.sin(ye),Vt=Math.sin(U),It=.5*Vt*Vt-.25,ee=-.5*Vt*Math.cos(U);let se=l*It+h*ee,re=g*It+x*ee,C=b*It+E*ee+T*Vt,u=d*It+f*ee+p*Vt,Y=m*It+y*ee;ye=$+xt*R,st==="y"&&(ye=$),U=ye+2*pe*Math.sin(ye),Vt=Math.sin(U),It=.5*Vt*Vt-.25,ee=-.5*Vt*Math.cos(U);let _t=i*It+e*ee,dt=F*It+k*ee,Rt=O*It+q*ee+K*Vt,mt=S*It+_*ee+w*Vt,ot=D*It+P*ee;return Kt=se+_t,ve=re+dt,ie=C+Rt,ne=u+mt,Qt=Y+ot,st==="n"&&(Kt-=s,ve-=c,ie-=a,ne-=r,Qt-=o,At+=ve,Q+=Kt,gt=Math.sin(At),yt=Math.cos(At),At>=.2?(Qt/=gt,ne-=yt*Qt,Jt+=ne,wt+=Qt,nt+=ie):(Gt=Math.sin(wt),H=Math.cos(wt),L=gt*Gt,ht=gt*H,Yt=Qt*H+ve*yt*Gt,Mt=-Qt*Gt+ve*yt*H,L+=Yt,ht+=Mt,wt%=Ye,wt<0&&V==="a"&&(wt+=Ye),Ae=nt+Jt+yt*wt,Xt=ie+ne-ve*wt*gt,Ae+=Xt,me=wt,wt=Math.atan2(L,ht),wt<0&&V==="a"&&(wt+=Ye),Math.abs(me-wt)>$n&&(wt<me?wt+=Ye:wt-=Ye),nt+=ie,Jt=Ae-nt-yt*wt)),{ep:Q,inclp:At,nodep:wt,argpp:Jt,mp:nt}}function X1(n){let{epoch:t,ep:e,argpp:i,tc:s,inclp:r,nodep:o,np:c}=n,a,l,h,d,f,p,m,y,g,x,b,E,T,R,S,_,w,D,P,F,k,O,q,K,$,X,st,V,Q,At,wt,Jt,nt,L,ht,yt,gt,H,Gt,Yt,Mt,Xt,It,ee,Kt,ne,Qt,ve,ie,Vt,Ae,me,U,ye,ge,de,xt,pe,se,re,C,u,Y,_t=.01675,dt=.0549,Rt=29864797e-13,mt=47968065e-14,ot=.39785416,ut=.91744867,St=.1945905,kt=-.98088458,I=c,rt=e,lt=Math.sin(o),Tt=Math.cos(o),Dt=Math.sin(i),Nt=Math.cos(i),ae=Math.sin(r),vt=Math.cos(r),Et=rt*rt,Ht=1-Et,Ut=Math.sqrt(Ht),xe=0,fe=0,un=0,Ii=0,oi=0,ti=t+18261.5+s/1440,_n=(4.523602-.00092422029*ti)%Ye,nn=Math.sin(_n),pn=Math.cos(_n),Zn=.91375164-.03568096*pn,ai=Math.sqrt(1-Zn*Zn),vn=.089683511*nn/ai,dn=Math.sqrt(1-vn*vn),Qe=5.8351514+.001944368*ti,ei=.39785416*nn/ai,ci=dn*pn+.91744867*vn*nn;ei=Math.atan2(ei,ci),ei+=Qe-_n;let ur=Math.cos(ei),Li=Math.sin(ei);F=St,k=kt,K=ut,$=ot,O=Tt,q=lt,b=Rt;let Ls=1/I,vi=0;for(;vi<2;)vi+=1,a=F*O+k*K*q,h=-k*O+F*K*q,m=-F*q+k*K*O,y=k*$,g=k*q+F*K*O,x=F*$,l=vt*m+ae*y,d=vt*g+ae*x,f=-ae*m+vt*y,p=-ae*g+vt*x,E=a*Nt+l*Dt,T=h*Nt+d*Dt,R=-a*Dt+l*Nt,S=-h*Dt+d*Nt,_=f*Dt,w=p*Dt,D=f*Nt,P=p*Nt,C=12*E*E-3*R*R,u=24*E*T-6*R*S,Y=12*T*T-3*S*S,me=3*(a*a+l*l)+C*Et,U=6*(a*h+l*d)+u*Et,ye=3*(h*h+d*d)+Y*Et,ge=-6*a*f+Et*(-24*E*D-6*R*_),de=-6*(a*p+h*f)+Et*(-24*(T*D+E*P)+-6*(R*w+S*_)),xt=-6*h*p+Et*(-24*T*P-6*S*w),pe=6*l*f+Et*(24*E*_-6*R*D),se=6*(d*f+l*p)+Et*(24*(T*_+E*w)-6*(S*D+R*P)),re=6*d*p+Et*(24*T*w-6*S*P),me=me+me+Ht*C,U=U+U+Ht*u,ye=ye+ye+Ht*Y,Qt=b*Ls,ne=-.5*Qt/Ut,ve=Qt*Ut,Kt=-15*rt*ve,ie=E*R+T*S,Vt=T*R+E*S,Ae=T*S-E*R,vi===1&&(X=Kt,st=ne,V=Qt,Q=ve,At=ie,wt=Vt,Jt=Ae,nt=me,L=U,ht=ye,yt=ge,gt=de,H=xt,Gt=pe,Yt=se,Mt=re,Xt=C,It=u,ee=Y,F=ur,k=Li,K=Zn,$=ai,O=dn*Tt+vn*lt,q=lt*dn-Tt*vn,b=mt);let ls=(4.7199672+(.2299715*ti-Qe))%Ye,dr=(6.2565837+.017201977*ti)%Ye,hs=2*X*wt,M=2*X*Jt,B=2*st*gt,G=2*st*(H-yt),J=-2*V*L,it=-2*V*(ht-nt),Lt=-2*V*(-21-9*Et)*_t,jt=2*Q*It,Bt=2*Q*(ee-Xt),qt=-18*Q*_t,ce=-2*st*Yt,ue=-2*st*(Mt-Gt),Ee=2*Kt*Vt,te=2*Kt*Ae,Ce=2*ne*de,sn=2*ne*(xt-ge),Xe=-2*Qt*U,Ge=-2*Qt*(ye-me),yn=-2*Qt*(-21-9*Et)*dt,$t=2*ve*u,In=2*ve*(Y-C),ze=-18*ve*dt,ni=-2*ne*se,wn=-2*ne*(re-pe);return{snodm:lt,cnodm:Tt,sinim:ae,cosim:vt,sinomm:Dt,cosomm:Nt,day:ti,e3:te,ee2:Ee,em:rt,emsq:Et,gam:Qe,peo:xe,pgho:Ii,pho:oi,pinco:fe,plo:un,rtemsq:Ut,se2:hs,se3:M,sgh2:jt,sgh3:Bt,sgh4:qt,sh2:ce,sh3:ue,si2:B,si3:G,sl2:J,sl3:it,sl4:Lt,s1:Kt,s2:ne,s3:Qt,s4:ve,s5:ie,s6:Vt,s7:Ae,ss1:X,ss2:st,ss3:V,ss4:Q,ss5:At,ss6:wt,ss7:Jt,sz1:nt,sz2:L,sz3:ht,sz11:yt,sz12:gt,sz13:H,sz21:Gt,sz22:Yt,sz23:Mt,sz31:Xt,sz32:It,sz33:ee,xgh2:$t,xgh3:In,xgh4:ze,xh2:ni,xh3:wn,xi2:Ce,xi3:sn,xl2:Xe,xl3:Ge,xl4:yn,nm:I,z1:me,z2:U,z3:ye,z11:ge,z12:de,z13:xt,z21:pe,z22:se,z23:re,z31:C,z32:u,z33:Y,zmol:ls,zmos:dr}}function $1(n){let{cosim:t,argpo:e,s1:i,s2:s,s3:r,s4:o,s5:c,sinim:a,ss1:l,ss2:h,ss3:d,ss4:f,ss5:p,sz1:m,sz3:y,sz11:g,sz13:x,sz21:b,sz23:E,sz31:T,sz33:R,t:S,tc:_,gsto:w,mo:D,mdot:P,no:F,nodeo:k,nodedot:O,xpidot:q,z1:K,z3:$,z11:X,z13:st,z21:V,z23:Q,z31:At,z33:wt,ecco:Jt,eccsq:nt}=n,{emsq:L,em:ht,argpm:yt,inclm:gt,mm:H,nm:Gt,nodem:Yt,irez:Mt,atime:Xt,d2201:It,d2211:ee,d3210:Kt,d3222:ne,d4410:Qt,d4422:ve,d5220:ie,d5232:Vt,d5421:Ae,d5433:me,dedt:U,didt:ye,dmdt:ge,dnodt:de,domdt:xt,del1:pe,del2:se,del3:re,xfact:C,xlamo:u,xli:Y,xni:_t}=n,dt,Rt,mt,ot,ut,St,kt,I,rt,lt,Tt,Dt,Nt,ae,vt,Et,Ht,Ut,xe,fe,un,Ii,oi,ti,_n,nn,pn,Zn,ai,vn,dn,Qe,ei=17891679e-13,ci=21460748e-13,ur=22123015e-14,Li=17891679e-13,Ls=73636953e-16,vi=21765803e-16,ls=.0043752690880113,dr=37393792e-14,hs=11428639e-14,M=.00015835218,B=119459e-10;Mt=0,Gt<.0052359877&&Gt>.0034906585&&(Mt=1),Gt>=.00826&&Gt<=.00924&&ht>=.5&&(Mt=2);let G=l*B*p,J=h*B*(g+x),it=-B*d*(m+y-14-6*L),Lt=f*B*(T+R-6),jt=-B*h*(b+E);(gt<.052359877||gt>$n-.052359877)&&(jt=0),a!==0&&(jt/=a);let Bt=Lt-t*jt;U=G+i*M*c,ye=J+s*M*(X+st),ge=it-M*r*(K+$-14-6*L);let qt=o*M*(At+wt-6),ce=-M*s*(V+Q);(gt<.052359877||gt>$n-.052359877)&&(ce=0),xt=Bt+qt,de=jt,a!==0&&(xt-=t/a*ce,de+=ce/a);let ue=0,Ee=(w+_*ls)%Ye;if(ht+=U*S,gt+=ye*S,yt+=xt*S,Yt+=de*S,H+=ge*S,Mt!==0){if(vn=(Gt/Ci)**Is,Mt===2){dn=t*t;let te=ht;ht=Jt;let Ce=L;L=nt,Qe=ht*L,ae=-.306-(ht-.64)*.44,ht<=.65?(vt=3.616-13.247*ht+16.29*L,Ht=-19.302+117.39*ht-228.419*L+156.591*Qe,Ut=-18.9068+109.7927*ht-214.6334*L+146.5816*Qe,xe=-41.122+242.694*ht-471.094*L+313.953*Qe,fe=-146.407+841.88*ht-1629.014*L+1083.435*Qe,un=-532.114+3017.977*ht-5740.032*L+3708.276*Qe):(vt=-72.099+331.819*ht-508.738*L+266.724*Qe,Ht=-346.844+1582.851*ht-2415.925*L+1246.113*Qe,Ut=-342.585+1554.908*ht-2366.899*L+1215.972*Qe,xe=-1052.797+4758.686*ht-7193.992*L+3651.957*Qe,fe=-3581.69+16178.11*ht-24462.77*L+12422.52*Qe,ht>.715?un=-5149.66+29936.92*ht-54087.36*L+31324.56*Qe:un=1464.74-4664.75*ht+3763.64*L),ht<.7?(ti=-919.2277+4988.61*ht-9064.77*L+5542.21*Qe,Ii=-822.71072+4568.6173*ht-8491.4146*L+5337.524*Qe,oi=-853.666+4690.25*ht-8624.77*L+5341.4*Qe):(ti=-37995.78+161616.52*ht-229838.2*L+109377.94*Qe,Ii=-51752.104+218913.95*ht-309468.16*L+146349.42*Qe,oi=-40023.88+170470.89*ht-242699.48*L+115605.82*Qe),_n=a*a,dt=.75*(1+2*t+dn),Rt=1.5*_n,ot=1.875*a*(1-2*t-3*dn),ut=-1.875*a*(1+2*t-3*dn),kt=35*_n*dt,I=39.375*_n*_n,rt=9.84375*a*(_n*(1-2*t-5*dn)+.33333333*(-2+4*t+6*dn)),lt=a*(4.92187512*_n*(-2-4*t+10*dn)+6.56250012*(1+2*t-3*dn)),Tt=29.53125*a*(2-8*t+dn*(-12+8*t+10*dn)),Dt=29.53125*a*(-2-8*t+dn*(12+8*t-10*dn)),Zn=Gt*Gt,ai=vn*vn,pn=3*Zn*ai,nn=pn*Li,It=nn*dt*ae,ee=nn*Rt*vt,pn*=vn,nn=pn*dr,Kt=nn*ot*Ht,ne=nn*ut*Ut,pn*=vn,nn=2*pn*Ls,Qt=nn*kt*xe,ve=nn*I*fe,pn*=vn,nn=pn*hs,ie=nn*rt*un,Vt=nn*lt*oi,nn=2*pn*vi,Ae=nn*Tt*Ii,me=nn*Dt*ti,u=(D+k+k-(Ee+Ee))%Ye,C=P+ge+2*(O+de-ls)-F,ht=te,L=Ce}Mt===1&&(Nt=1+L*(-2.5+.8125*L),Ht=1+2*L,Et=1+L*(-6+6.60937*L),dt=.75*(1+t)*(1+t),mt=.9375*a*a*(1+3*t)-.75*(1+t),St=1+t,St=1.875*St*St*St,pe=3*Gt*Gt*vn*vn,se=2*pe*dt*Nt*ei,re=3*pe*St*Et*ur*vn,pe=pe*mt*Ht*ci*vn,u=(D+k+e-Ee)%Ye,C=P+q+ge+xt+de-(F+ls)),Y=u,_t=F,Xt=0,Gt=F+ue}return{em:ht,argpm:yt,inclm:gt,mm:H,nm:Gt,nodem:Yt,irez:Mt,atime:Xt,d2201:It,d2211:ee,d3210:Kt,d3222:ne,d4410:Qt,d4422:ve,d5220:ie,d5232:Vt,d5421:Ae,d5433:me,dedt:U,didt:ye,dmdt:ge,dndt:ue,dnodt:de,domdt:xt,del1:pe,del2:se,del3:re,xfact:C,xlamo:u,xli:Y,xni:_t}}function hf(n){let t=(n-2451545)/36525,e=-62e-7*t*t*t+.093104*t*t+(876600*3600+8640184812866e-6)*t+67310.54841;return e=e*ar/240%Ye,e<0&&(e+=Ye),e}function Zo(n,t,e,i,s,r,o){return n instanceof Date?hf(Vr(n)):hf(t!==void 0?Vr(n,t,e,i,s,r,o):n)}function Y1(n){let{ecco:t,epoch:e,inclo:i,opsmode:s}=n,{no:r}=n,o=t*t,c=1-o,a=Math.sqrt(c),l=Math.cos(i),h=l*l,d=(Ci/r)**Is,f=.75*cs*(3*h-1)/(a*c),p=f/(d*d),m=d*(1-p*p-p*(1/3+134*p*p/81));p=f/(m*m),r/=1+p;let y=(Ci/r)**Is,g=Math.sin(i),x=y*c,b=1-5*h,E=-b-h-h,T=1/y,R=x*x,S=y*(1-t),_="n",w;if(s==="a"){let D=e-7305,P=Math.floor(D+1e-8),F=D-P,k=.017202791694070362,O=1.7321343856509375,q=5075514194322695e-30,K=k+Ye;w=(O+k*P+K*F+D*D*q)%Ye,w<0&&(w+=Ye)}else w=Zo(e+24332815e-1);return{no:r,method:_,ainv:T,ao:y,con41:E,con42:b,cosio:l,cosio2:h,eccsq:o,omeosq:c,posq:R,rp:S,rteosq:a,sinio:g,gsto:w}}function J1(n){let{irez:t,d2201:e,d2211:i,d3210:s,d3222:r,d4410:o,d4422:c,d5220:a,d5232:l,d5421:h,d5433:d,dedt:f,del1:p,del2:m,del3:y,didt:g,dmdt:x,dnodt:b,domdt:E,argpo:T,argpdot:R,t:S,tc:_,gsto:w,xfact:D,xlamo:P,no:F}=n,{atime:k,em:O,argpm:q,inclm:K,xli:$,mm:X,xni:st,nodem:V,nm:Q}=n,At=.13130908,wt=2.8843198,Jt=.37448087,nt=5.7686396,L=.95240898,ht=1.8014998,yt=1.050833,gt=4.4108898,H=.0043752690880113,Gt=720,Yt=-720,Mt=259200,Xt,It,ee,Kt,ne,Qt,ve,ie,Vt=0,Ae=0,me=(w+_*H)%Ye;if(O+=f*S,K+=g*S,q+=E*S,V+=b*S,X+=x*S,t!==0){(k===0||S*k<=0||Math.abs(S)<Math.abs(k))&&(k=0,st=F,$=P),S>0?Xt=Gt:Xt=Yt;let U=381;for(;U===381;)t!==2?(ve=p*Math.sin($-At)+m*Math.sin(2*($-wt))+y*Math.sin(3*($-Jt)),ne=st+D,Qt=p*Math.cos($-At)+2*m*Math.cos(2*($-wt))+3*y*Math.cos(3*($-Jt)),Qt*=ne):(ie=T+R*k,ee=ie+ie,It=$+$,ve=e*Math.sin(ee+$-nt)+i*Math.sin($-nt)+s*Math.sin(ie+$-L)+r*Math.sin(-ie+$-L)+o*Math.sin(ee+It-ht)+c*Math.sin(It-ht)+a*Math.sin(ie+$-yt)+l*Math.sin(-ie+$-yt)+h*Math.sin(ie+It-gt)+d*Math.sin(-ie+It-gt),ne=st+D,Qt=e*Math.cos(ee+$-nt)+i*Math.cos($-nt)+s*Math.cos(ie+$-L)+r*Math.cos(-ie+$-L)+a*Math.cos(ie+$-yt)+l*Math.cos(-ie+$-yt)+2*(o*Math.cos(ee+It-ht)+c*Math.cos(It-ht)+h*Math.cos(ie+It-gt)+d*Math.cos(-ie+It-gt)),Qt*=ne),Math.abs(S-k)>=Gt?U=381:(Ae=S-k,U=0),U===381&&($+=ne*Xt+ve*Mt,st+=ve*Xt+Qt*Mt,k+=Xt);Q=st+ve*Ae+Qt*Ae*Ae*.5,Kt=$+ne*Ae+ve*Ae*Ae*.5,t!==1?(X=Kt-2*V+2*me,Vt=Q-F):(X=Kt-V-q+me,Vt=Q-F),Q=F+Vt}return{atime:k,em:O,argpm:q,inclm:K,xli:$,mm:X,xni:st,nodem:V,dndt:Vt,nm:Q}}var Vi;(function(n){n[n.None=0]="None",n[n.MeanEccentricityOutOfRange=1]="MeanEccentricityOutOfRange",n[n.MeanMotionBelowZero=2]="MeanMotionBelowZero",n[n.PerturbedEccentricityOutOfRange=3]="PerturbedEccentricityOutOfRange",n[n.SemiLatusRectumBelowZero=4]="SemiLatusRectumBelowZero",n[n.Decayed=6]="Decayed"})(Vi||(Vi={}));function lc(n,t){let e,i,s,r,o,c,a,l,h,d,f,p,m,y,g,x,b,E,T,R,S,_,w,D,P,F,k;n.t=t,n.error=Vi.None;let q=n.mo+n.mdot*n.t,K=n.argpo+n.argpdot*n.t,$=n.nodeo+n.nodedot*n.t;h=K,S=q;let X=n.t*n.t;if(w=$+n.nodecf*X,b=1-n.cc1*n.t,E=n.bstar*n.cc4*n.t,T=n.t2cof*X,n.isimp!==1){a=n.omgcof*n.t;let rt=1+n.eta*Math.cos(q);c=n.xmcof*(rt*rt*rt-n.delmo),x=a+c,S=q+x,h=K-x,p=X*n.t,m=p*n.t,b=b-n.d2*X-n.d3*p-n.d4*m,E+=n.bstar*n.cc5*(Math.sin(S)-n.sinmao),T=T+n.t3cof*p+m*(n.t4cof+n.t*n.t5cof)}n.tempa=b,_=n.no;let st=n.ecco;if(R=n.inclo,n.method==="d"){y=n.t;let rt={irez:n.irez,d2201:n.d2201,d2211:n.d2211,d3210:n.d3210,d3222:n.d3222,d4410:n.d4410,d4422:n.d4422,d5220:n.d5220,d5232:n.d5232,d5421:n.d5421,d5433:n.d5433,dedt:n.dedt,del1:n.del1,del2:n.del2,del3:n.del3,didt:n.didt,dmdt:n.dmdt,dnodt:n.dnodt,domdt:n.domdt,argpo:n.argpo,argpdot:n.argpdot,t:n.t,tc:y,gsto:n.gsto,xfact:n.xfact,xlamo:n.xlamo,no:n.no,atime:n.atime,em:st,argpm:h,inclm:R,xli:n.xli,mm:S,xni:n.xni,nodem:w,nm:_},lt=J1(rt);({em:st,argpm:h,inclm:R,mm:S,nodem:w,nm:_}=lt),n.atime=lt.atime,n.xli=lt.xli,n.xni=lt.xni}if(_<=0)return n.error=Vi.MeanMotionBelowZero,null;let V=(Ci/_)**Is*b*b;if(_=Ci/V**1.5,st-=E,st>=1||st<-.001)return n.error=Vi.MeanEccentricityOutOfRange,null;st<1e-6&&(st=1e-6),S+=n.no*T,P=S+h+w,w%=Ye,h%=Ye,P%=Ye,S=(P-h-w)%Ye;let Q={am:V,em:st,im:R,Om:w,om:h,mm:S,nm:_},At=Math.sin(R),wt=Math.cos(R),Jt=st;if(D=R,d=h,k=w,F=S,r=At,s=wt,n.method==="d"){let rt={inclo:n.inclo,init:"n",ep:Jt,inclp:D,nodep:k,argpp:d,mp:F,opsmode:n.operationmode},lt=Ch(n,rt);if({ep:Jt,nodep:k,argpp:d,mp:F}=lt,D=lt.inclp,D<0&&(D=-D,k+=$n,d-=$n),Jt<0||Jt>1)return n.error=Vi.PerturbedEccentricityOutOfRange,null}n.method==="d"&&(r=Math.sin(D),s=Math.cos(D),n.aycof=-.5*Ps*r,Math.abs(s+1)>15e-13?n.xlcof=-.25*Ps*r*(3+5*s)/(1+s):n.xlcof=-.25*Ps*r*(3+5*s)/15e-13);let nt=Jt*Math.cos(d);x=1/(V*(1-Jt*Jt));let L=Jt*Math.sin(d)+x*n.aycof,yt=(F+d+k+x*n.xlcof*nt-k)%Ye;l=yt,g=9999.9;let gt=1;for(;Math.abs(g)>=1e-12&&gt<=10;)i=Math.sin(l),e=Math.cos(l),g=1-e*nt-i*L,g=(yt-L*e+nt*i-l)/g,Math.abs(g)>=.95&&(g>0?g=.95:g=-.95),l+=g,gt+=1;let H=nt*e+L*i,Gt=nt*i-L*e,Yt=nt*nt+L*L,Mt=V*(1-Yt);if(Mt<0)return n.error=Vi.SemiLatusRectumBelowZero,null;let Xt=V*(1-H),It=Math.sqrt(V)*Gt/Xt,ee=Math.sqrt(Mt)/Xt,Kt=Math.sqrt(1-Yt);x=Gt/(1+Kt);let ne=V/Xt*(i-L-nt*x),Qt=V/Xt*(e-nt+L*x);f=Math.atan2(ne,Qt);let ve=(Qt+Qt)*ne,ie=1-2*ne*ne;x=1/Mt;let Vt=.5*cs*x,Ae=Vt*x;n.method==="d"&&(o=s*s,n.con41=3*o-1,n.x1mth2=1-o,n.x7thm1=7*o-1);let me=Xt*(1-1.5*Ae*Kt*n.con41)+.5*Vt*n.x1mth2*ie;if(me<1)return n.error=Vi.Decayed,null;f-=.25*Ae*n.x7thm1*ve;let U=k+1.5*Ae*s*ve,ye=D+1.5*Ae*s*r*ie,ge=It-_*Vt*n.x1mth2*ve/Ci,de=ee+_*Vt*(n.x1mth2*ie+1.5*n.con41)/Ci,xt=Math.sin(f),pe=Math.cos(f),se=Math.sin(U),re=Math.cos(U),C=Math.sin(ye),u=Math.cos(ye),Y=-se*u,_t=re*u,dt=Y*xt+re*pe,Rt=_t*xt+se*pe,mt=C*xt,ot=Y*pe-re*xt,ut=_t*pe-se*xt,St=C*pe,kt={x:me*dt*jn,y:me*Rt*jn,z:me*mt*jn},I={x:(ge*dt+de*ot)*Eh,y:(ge*Rt+de*ut)*Eh,z:(ge*mt+de*St)*Eh};return{position:kt,velocity:I,meanElements:Q}}function Z1(n,t){let{opsmode:e,satn:i,epoch:s,xbstar:r,xecco:o,xargpo:c,xinclo:a,xmo:l,xno:h,xnodeo:d}=t,f,p,m,y,g,x,b,E,T,R,S,_,w,D,P,F,k,O,q,K,$,X,st,V,Q,At,wt,Jt,nt,L,ht,yt,gt,H,Gt,Yt,Mt,Xt,It,ee,Kt,ne,Qt,ve,ie,Vt,Ae,me,U,ye,ge,de,xt,pe,se,re,C=15e-13,u=n;u.isimp=0,u.method="n",u.aycof=0,u.con41=0,u.cc1=0,u.cc4=0,u.cc5=0,u.d2=0,u.d3=0,u.d4=0,u.delmo=0,u.eta=0,u.argpdot=0,u.omgcof=0,u.sinmao=0,u.t=0,u.t2cof=0,u.t3cof=0,u.t4cof=0,u.t5cof=0,u.x1mth2=0,u.x7thm1=0,u.mdot=0,u.nodedot=0,u.xlcof=0,u.xmcof=0,u.nodecf=0,u.irez=0,u.d2201=0,u.d2211=0,u.d3210=0,u.d3222=0,u.d4410=0,u.d4422=0,u.d5220=0,u.d5232=0,u.d5421=0,u.d5433=0,u.dedt=0,u.del1=0,u.del2=0,u.del3=0,u.didt=0,u.dmdt=0,u.dnodt=0,u.domdt=0,u.e3=0,u.ee2=0,u.peo=0,u.pgho=0,u.pho=0,u.pinco=0,u.plo=0,u.se2=0,u.se3=0,u.sgh2=0,u.sgh3=0,u.sgh4=0,u.sh2=0,u.sh3=0,u.si2=0,u.si3=0,u.sl2=0,u.sl3=0,u.sl4=0,u.gsto=0,u.xfact=0,u.xgh2=0,u.xgh3=0,u.xgh4=0,u.xh2=0,u.xh3=0,u.xi2=0,u.xi3=0,u.xl2=0,u.xl3=0,u.xl4=0,u.xlamo=0,u.zmol=0,u.zmos=0,u.atime=0,u.xli=0,u.xni=0,u.bstar=r,u.ecco=o,u.argpo=c,u.inclo=a,u.mo=l,u.no=h,u.nokozai=h,u.nodeo=d,u.operationmode=e;let Y=78/jn+1,_t=42/jn,dt=_t*_t*_t*_t;u.init="y",u.t=0;let Rt={satn:i,ecco:u.ecco,epoch:s,inclo:u.inclo,no:u.no,method:u.method,opsmode:u.operationmode},mt=Y1(Rt),{ao:ot,con42:ut,cosio:St,cosio2:kt,eccsq:I,omeosq:rt,posq:lt,rp:Tt,rteosq:Dt,sinio:Nt}=mt;if(u.no=mt.no,u.con41=mt.con41,u.gsto=mt.gsto,u.a=(u.no*G1)**(-2/3),u.alta=u.a*(1+u.ecco)-1,u.altp=u.a*(1-u.ecco)-1,u.error=0,rt>=0||u.no>=0){if(u.isimp=0,Tt<220/jn+1&&(u.isimp=1),wt=Y,$=dt,O=(Tt-1)*jn,O<156){wt=O-78,O<98&&(wt=20);let vt=(120-wt)/jn;$=vt*vt*vt*vt,wt=wt/jn+1}q=1/lt,Vt=1/(ot-wt),u.eta=ot*u.ecco*Vt,_=u.eta*u.eta,S=u.ecco*u.eta,K=Math.abs(1-_),x=$*Vt**4,b=x/K**3.5,y=b*u.no*(ot*(1+1.5*_+S*(4+_))+.375*cs*Vt/K*u.con41*(8+3*_*(8+_))),u.cc1=u.bstar*y,g=0,u.ecco>1e-4&&(g=-2*x*Vt*Ps*u.no*Nt/u.ecco),u.x1mth2=1-kt,u.cc4=2*u.no*b*ot*rt*(u.eta*(2+.5*_)+u.ecco*(.5+2*_)-cs*Vt/(ot*K)*(-3*u.con41*(1-2*S+_*(1.5-.5*S))+.75*u.x1mth2*(2*_-S*(1+_))*Math.cos(2*u.argpo))),u.cc5=2*b*ot*rt*(1+2.75*(_+S)+S*_),E=kt*kt,Qt=1.5*cs*q*u.no,ve=.5*Qt*cs*q,ie=-.46875*H1*q*q*u.no,u.mdot=u.no+.5*Qt*Dt*u.con41+.0625*ve*Dt*(13-78*kt+137*E),u.argpdot=-.5*Qt*ut+.0625*ve*(7-114*kt+395*E)+ie*(3-36*kt+49*E),me=-Qt*St,u.nodedot=me+(.5*ve*(4-19*kt)+2*ie*(3-7*kt))*St,Ae=u.argpdot+u.nodedot,u.omgcof=u.bstar*g*Math.cos(u.argpo),u.xmcof=0,u.ecco>1e-4&&(u.xmcof=-Is*x*u.bstar/S),u.nodecf=3.5*rt*me*u.cc1,u.t2cof=1.5*u.cc1,Math.abs(St+1)>15e-13?u.xlcof=-.25*Ps*Nt*(3+5*St)/(1+St):u.xlcof=-.25*Ps*Nt*(3+5*St)/C,u.aycof=-.5*Ps*Nt;let ae=1+u.eta*Math.cos(u.mo);if(u.delmo=ae*ae*ae,u.sinmao=Math.sin(u.mo),u.x7thm1=7*kt-1,2*$n/u.no>=225){u.method="d",u.isimp=1,Kt=0,P=u.inclo;let vt={epoch:s,ep:u.ecco,argpp:u.argpo,tc:Kt,inclp:u.inclo,nodep:u.nodeo,np:u.no,e3:u.e3,ee2:u.ee2,peo:u.peo,pgho:u.pgho,pho:u.pho,pinco:u.pinco,plo:u.plo,se2:u.se2,se3:u.se3,sgh2:u.sgh2,sgh3:u.sgh3,sgh4:u.sgh4,sh2:u.sh2,sh3:u.sh3,si2:u.si2,si3:u.si3,sl2:u.sl2,sl3:u.sl3,sl4:u.sl4,xgh2:u.xgh2,xgh3:u.xgh3,xgh4:u.xgh4,xh2:u.xh2,xh3:u.xh3,xi2:u.xi2,xi3:u.xi3,xl2:u.xl2,xl3:u.xl3,xl4:u.xl4,zmol:u.zmol,zmos:u.zmos},Et=X1(vt);u.e3=Et.e3,u.ee2=Et.ee2,u.peo=Et.peo,u.pgho=Et.pgho,u.pho=Et.pho,u.pinco=Et.pinco,u.plo=Et.plo,u.se2=Et.se2,u.se3=Et.se3,u.sgh2=Et.sgh2,u.sgh3=Et.sgh3,u.sgh4=Et.sgh4,u.sh2=Et.sh2,u.sh3=Et.sh3,u.si2=Et.si2,u.si3=Et.si3,u.sl2=Et.sl2,u.sl3=Et.sl3,u.sl4=Et.sl4,{sinim:p,cosim:f,em:T,emsq:R,s1:X,s2:st,s3:V,s4:Q,s5:At,ss1:Jt,ss2:nt,ss3:L,ss4:ht,ss5:yt,sz1:gt,sz3:H,sz11:Gt,sz13:Yt,sz21:Mt,sz23:Xt,sz31:It,sz33:ee}=Et,u.xgh2=Et.xgh2,u.xgh3=Et.xgh3,u.xgh4=Et.xgh4,u.xh2=Et.xh2,u.xh3=Et.xh3,u.xi2=Et.xi2,u.xi3=Et.xi3,u.xl2=Et.xl2,u.xl3=Et.xl3,u.xl4=Et.xl4,u.zmol=Et.zmol,u.zmos=Et.zmos,{nm:k,z1:U,z3:ye,z11:ge,z13:de,z21:xt,z23:pe,z31:se,z33:re}=Et;let Ht={inclo:P,init:u.init,ep:u.ecco,inclp:u.inclo,nodep:u.nodeo,argpp:u.argpo,mp:u.mo,opsmode:u.operationmode},Ut=Ch(u,Ht);u.ecco=Ut.ep,u.inclo=Ut.inclp,u.nodeo=Ut.nodep,u.argpo=Ut.argpp,u.mo=Ut.mp,w=0,D=0,F=0;let xe={cosim:f,emsq:R,argpo:u.argpo,s1:X,s2:st,s3:V,s4:Q,s5:At,sinim:p,ss1:Jt,ss2:nt,ss3:L,ss4:ht,ss5:yt,sz1:gt,sz3:H,sz11:Gt,sz13:Yt,sz21:Mt,sz23:Xt,sz31:It,sz33:ee,t:u.t,tc:Kt,gsto:u.gsto,mo:u.mo,mdot:u.mdot,no:u.no,nodeo:u.nodeo,nodedot:u.nodedot,xpidot:Ae,z1:U,z3:ye,z11:ge,z13:de,z21:xt,z23:pe,z31:se,z33:re,ecco:u.ecco,eccsq:I,em:T,argpm:w,inclm:P,mm:F,nm:k,nodem:D,irez:u.irez,atime:u.atime,d2201:u.d2201,d2211:u.d2211,d3210:u.d3210,d3222:u.d3222,d4410:u.d4410,d4422:u.d4422,d5220:u.d5220,d5232:u.d5232,d5421:u.d5421,d5433:u.d5433,dedt:u.dedt,didt:u.didt,dmdt:u.dmdt,dnodt:u.dnodt,domdt:u.domdt,del1:u.del1,del2:u.del2,del3:u.del3,xfact:u.xfact,xlamo:u.xlamo,xli:u.xli,xni:u.xni},fe=$1(xe);u.irez=fe.irez,u.atime=fe.atime,u.d2201=fe.d2201,u.d2211=fe.d2211,u.d3210=fe.d3210,u.d3222=fe.d3222,u.d4410=fe.d4410,u.d4422=fe.d4422,u.d5220=fe.d5220,u.d5232=fe.d5232,u.d5421=fe.d5421,u.d5433=fe.d5433,u.dedt=fe.dedt,u.didt=fe.didt,u.dmdt=fe.dmdt,u.dnodt=fe.dnodt,u.domdt=fe.domdt,u.del1=fe.del1,u.del2=fe.del2,u.del3=fe.del3,u.xfact=fe.xfact,u.xlamo=fe.xlamo,u.xli=fe.xli,u.xni=fe.xni}u.isimp!==1&&(m=u.cc1*u.cc1,u.d2=4*ot*Vt*m,ne=u.d2*Vt*u.cc1/3,u.d3=(17*ot+wt)*ne,u.d4=.5*ne*ot*Vt*(221*ot+31*wt)*u.cc1,u.t3cof=u.d2+2*m,u.t4cof=.25*(3*u.d3+u.cc1*(12*u.d2+10*m)),u.t5cof=.2*(3*u.d4+12*u.cc1*u.d3+6*u.d2*u.d2+15*m*(2*u.d2+m)))}lc(u,0),u.init="n"}function nS(n,t){Z1(n,{opsmode:t,satn:n.satnum,epoch:n.jdsatepoch-24332815e-1,xbstar:n.bstar,xecco:n.ecco,xargpo:n.argpo,xinclo:n.inclo,xmo:n.mo,xno:n.no,xnodeo:n.nodeo})}function uf(n,t){let s=n.substring(2,7),r=Number(n.substring(18,20)),o=Number(n.substring(20,32)),c=Number(n.substring(33,43)),a=+`${n.substring(44,45)}.${n.substring(45,50)}E${n.substring(50,52)}`,l=+`${n.substring(53,54)}.${n.substring(54,59)}E${n.substring(59,61)}`,h=Number(t.substring(8,16))*ar,d=Number(t.substring(17,25))*ar,f=+`.${t.substring(26,33).replace(/\s/g,"0")}`,p=Number(t.substring(34,42))*ar,m=Number(t.substring(43,51))*ar,y=Number(t.substring(52,63))/Rh;c/=Rh*1440,a/=Rh*1440*1440;let g=r<57?r+2e3:r+1900,x=q1(g,o),{mon:b,day:E,hr:T,minute:R,sec:S}=x,_=Vr(g,b,E,T,R,S),w={error:0,satnum:s,epochyr:r,epochdays:o,ndot:c,nddot:a,bstar:l,inclo:h,nodeo:d,ecco:f,argpo:p,mo:m,no:y,jdsatepoch:_};return nS(w,"i"),w}var K1=n=>n.tempa<=0;function Ph(n,...t){let e=t.at(-1),i=typeof e=="object"&&!(e instanceof Date)?e:void 0,s=i?t.slice(0,-1):t,o=(Vr(...s)-n.jdsatepoch)*V1,c=lc(n,o);return i?.communityDecayCheckEnabled&&c&&K1(n)?(n.error=Vi.Decayed,null):c}function iS({longitude:n,latitude:t,height:e}){let r=(6378.137-6356.7523142)/6378.137,o=2*r-r*r,c=6378.137/Math.sqrt(1-o*(Math.sin(t)*Math.sin(t))),a=(c+e)*Math.cos(t)*Math.cos(n),l=(c+e)*Math.cos(t)*Math.sin(n),h=(c*(1-o)+e)*Math.sin(t);return{x:a,y:l,z:h}}function df(n,t){let e=n.x*Math.cos(t)+n.y*Math.sin(t),i=n.x*-Math.sin(t)+n.y*Math.cos(t),{z:s}=n;return{x:e,y:i,z:s}}function sS(n,t){let{longitude:e,latitude:i}=n,s=iS(n),r=t.x-s.x,o=t.y-s.y,c=t.z-s.z,a=Math.sin(i)*Math.cos(e)*r+Math.sin(i)*Math.sin(e)*o-Math.cos(i)*c,l=-Math.sin(e)*r+Math.cos(e)*o,h=Math.cos(i)*Math.cos(e)*r+Math.cos(i)*Math.sin(e)*o+Math.sin(i)*c;return{topS:a,topE:l,topZ:h}}function rS(n){let{topS:t,topE:e,topZ:i}=n,s=Math.sqrt(t*t+e*e+i*i),r=Math.asin(i/s);return{azimuth:Math.atan2(-e,t)+$n,elevation:r,rangeSat:s}}function ff(n,t){let e=sS(n,t);return rS(e)}var mf=(n,t=0,e=1)=>n<t?t:n>e?e:n,Gi=Math.PI/180,pf=6e4,oS=(n,t)=>{let e=n/1e3,i=t/1e3;return[(16.9023892+3.238272*i-.270978*e*e-.002528*i*i-.0447*e*e*i-.014*i**3)*100/36,(2.6779094+4.728982*e+.791484*e*i+.1306*e*i*i-.0436*e**3)*100/36]},tg=(n,t,e=500)=>{let[i,s]=oS(n,t);return new Ur(i,s,e)};function eg(n){let t=new DataView(n).getUint32(0,!0),e=new Uint16Array(n.slice(4,4+2*t)),i=new Uint16Array(n.slice(4+2*t,4+4*t)),s=new Uint8Array(n,4+4*t,t),r=new Uint8Array(n,4+5*t,t),o=new Float32Array(3*t),c=new Float32Array(t),a=new Float32Array(t);for(let l=0;l<t;l++){let h=e[l]/65536*2*Math.PI,d=(i[l]/65535*180-90)*Gi;o[3*l]=Math.cos(d)*Math.cos(h),o[3*l+1]=Math.cos(d)*Math.sin(h),o[3*l+2]=Math.sin(d),c[l]=s[l]/25-2,a[l]=r[l]/100-.5}return{n:t,V:o,M:c,C:a}}var hc=(n,t)=>{let e=rf(oe(new Date(n)),t).rot;return[e[0][0],e[1][0],e[2][0],e[0][1],e[1][1],e[2][1],e[0][2],e[1][2],e[2][2]]},Ih=n=>34.08*Math.exp(20.7233-.92104*n),aS=n=>(20.7233-Math.log(n/34.08))/.92104,cS=n=>1/(Math.sin(n*Gi)+.50572*Math.pow(Math.max(n,-4)+6.07995,-1.6364)),lS=(n,t)=>{if(t<=0)return 0;let e=10**(-.4*(3.84+.026*n+4e-9*n**4)),i=90-t,s=10**5.36*(1.06+Math.cos(i*Gi)**2)+10**(6.15-i/40),r=(1-.96*Math.sin(i*Gi)**2)**-.5;return s*e*10**(-.08*r)*(1-10**-.08)},hS=n=>{if(n<-18)return 0;let t=mf(-n-5,0,15),e=Ih(11.84+1.518*t-.057*t*t),i=Ih(11.84+1.518*13-.057*169);return Math.max(0,e-i)},cr=(n,t)=>{let e=oe(new Date(n)),i=l=>{let h=rr(l,e,t,!0,!0),d=Br(e,t,h.ra,h.dec,"normal");return[d.altitude,d.azimuth]},[s,r]=i(j.Sun),[o,c]=i(j.Moon),a=er(j.Moon,e);return{sun:s,sunAz:r,moon:o,moonAz:c,phase:a.phase_angle,lit:a.phase_fraction}},Gr=(n,t,e,i)=>{let s=Ih(e.nat),r=i?0:Math.max(0,Ih(n)-s),o=lS(t.phase,t.moon)+hS(t.sun),c=aS(s+r+o),a=e.eye.slope*(i?e.nat:Math.min(n,e.nat))+e.eye.base,l=7.93-5*Math.log10(10**(4.316-c/5)+1);return{L:t.sun>-3?-9:Math.min(a,l),all:c,town:r/(s+r+o),more:o/s}},ng=(n,t)=>{let e=Math.asin(mf(n,.001))/Gi;return .2*(cS(e)-1.15)+(1-n)*(1-n)*(.15+.7*t)},Q1=new Float32Array(201),j1=-1;function Ko(n,t,e,i,s=9){let{V:r,M:o,n:c}=n,{L:a,town:l}=e;if(a<-1.6)return 0;if(j1!==l){j1=l;for(let d=0;d<=200;d++)Q1[d]=ng(d/200,l)}let h=0;for(let d=0;d<c;d++){let f=o[d];if(f>a+.55||f>s)break;let p=r[3*d],m=r[3*d+1],y=r[3*d+2],g=t[6]*p+t[7]*m+t[8]*y;if(!(g<.02)){if(i){let x=t[0]*p+t[1]*m+t[2]*y,b=t[3]*p+t[4]*m+t[5]*y,E=Math.atan2(-b,x)/Gi;E<0&&(E+=360);let T=E/5,R=T|0;if(g<Math.sin((i[R]*(1-T+R)+i[(R+1)%72]*(T-R))*Gi))continue}h+=1/(1+Math.exp((f-a+Q1[g*200+.5|0])/.1))}}return h}function ig(n,t){let{V:e,M:i,n:s}=n,r=new Float32Array(80);for(let o=0;o<s;o++){let c=t[6]*e[3*o]+t[7]*e[3*o+1]+t[8]*e[3*o+2];if(c<.07)continue;let a=Math.ceil((i[o]+ng(c,.3)+1)*10);a<80&&r[Math.max(0,a)]++}for(let o=1;o<80;o++)r[o]+=r[o-1];return o=>{let c=mf((o+1)*10,0,78.9),a=c|0;return o<-1?0:r[a]+(r[a+1]-r[a])*(c-a)}}var Hr=n=>n<100?Math.round(n):n<1e3?Math.round(n/10)*10:Math.round(n/50)*50;function sg(n,t){let e=oc(j.Sun,t,-1,oe(new Date(n)),1).date.getTime(),i=oc(j.Sun,t,1,oe(new Date(e)),1).date.getTime();return[e,i]}var rg=(n,t,e,i=j.Moon)=>{let s=r=>oc(i,n,r,oe(new Date(t)),(e-t)/864e5)?.date.getTime()??null;return{up:s(1),down:s(-1)}},Lh=[["Venus","Venus"],["Jupiter","Jupiter"],["Saturn","Saturn"],["Mars","Mars"],["Mercury","Merkur"]],gf=(n,t,e)=>{let i=oe(new Date(t)),s=j[n],r=rr(s,i,e,!0,!0),o=Br(i,e,r.ra,r.dec,"normal");return{alt:o.altitude,az:o.azimuth,mag:er(s,i).mag}};function og(n,t,e,i,s){let r=0,o=0,c=null;for(let a=t;a<=e;a+=10*pf){let l=gf(n,a,i);if(l.alt<5||s&&l.alt<s[Math.round(l.az/5)%72]+.5)continue;let h=cr(a,i).sun,d=l.mag<-3?-3:l.mag<-1?-6:l.mag<.8?-8:l.mag<1.6?-10:-99;h>d||(r||(r=a),o=a,(!c||l.alt>c.alt)&&(c={...l,t:a}))}return r&&o-r>=20*pf?{from:r,to:o,top:c}:null}function ag(n,t,e,i,s){if(!n)return[];let r=uf(n[0],n[1]);if(Math.abs(t/864e5+24405875e-1-r.jdsatepoch)>12)return[];let c={latitude:i.latitude*Gi,longitude:i.longitude*Gi,height:i.height/1e3},a=[],l=null,h=f=>{let p=new Date(f),m=Ph(r,p)?.position;if(!m)return null;let y=ff(c,df(m,Zo(p)));return{alt:y.elevation/Gi,az:(y.azimuth/Gi+360)%360,km:y.rangeSat,p:m}},d=(f,p)=>{let m=_i(j.Sun,oe(new Date(p)),!0),y=Math.hypot(m.x,m.y,m.z),g=(f.x*m.x+f.y*m.y+f.z*m.z)/y;return g>0||Math.hypot(f.x-g*m.x/y,f.y-g*m.y/y,f.z-g*m.z/y)>6385};for(let f=t;f<e;){let p=h(f);if(!p)return a;if(p.alt<-25){f+=3*pf;continue}if(p.alt<0&&!l){f+=3e4;continue}p.alt>Math.max(10,s?s[Math.round(p.az/5)%72]:0)&&d(p.p,f)&&cr(f,i).sun<-5?(l||={path:[],top:p},l.path.push({t:f,alt:p.alt,az:p.az}),p.alt>l.top.alt&&(l.top=p)):l&&(l.path.length>5&&a.push({from:l.path[0].t,to:l.path.at(-1).t,high:l.top.alt,path:l.path}),l=null),f+=1e4}return a}var uS=[["Quadrantids","Quadrantiden",283.15],["Lyrids","Lyriden",32.32],["Perseids","Perseiden",140],["Orionids","Orioniden",208],["Leonids","Leoniden",235.27],["Geminids","Geminiden",262.2]];function cg(n,t){let e=oe(new Date(n)),i=[];i.push({k:"full",t:kr(180,e,40).date.getTime()});for(let[o,c,a]of uS){let l=yh(a,e,366);if(l){let h=l.date.getTime();i.push({k:"rain",en:o,de:c,t:h,lit:er(j.Moon,l).phase_fraction})}}let s=Th(e,t);for(let o=0;o<8&&s&&Math.max(s.partial_begin.altitude,s.partial_end.altitude)<2;o++)s=lf(s.peak.time,t);s&&i.push({k:"sun",t:s.peak.time.date.getTime(),part:s.obscuration});let r=Ah(e);for(let o=0;o<12;o++){let c=r.peak.date.getTime();if(r.kind!=="penumbral"&&cr(c,t).moon>3){i.push({k:"moon",t:c,kind:r.kind});break}r=cf(r.peak)}return i.filter(o=>o.t>n).sort((o,c)=>o.t-c.t)}var lg=(n,t,e)=>n<t?t:n>e?e:n,hg=2*Math.PI,uc={w:1760,h:1120,x:-116,y:97,c:.2},lr={w:1100,h:860,x:-215,y:204,c:.5},xf=500*(1-.13)/6371;function Dh(n,t,e){let i=new Uint8Array(n),s=t*e,r=new Int16Array(s);for(let o=0,c=0;o<e;o++)for(let a=0;a<t;a++,c++){let l=i[c]|i[s+c]<<8,h=l>>>1^-(l&1);r[c]=h+(a?o?r[c-1]+r[c-t]-r[c-t-1]:r[c-1]:o?r[c-t]:0)}return r}var ug=(n,t,e,i)=>{let s=(e-t.x)/t.c-.5,r=(t.y-i)/t.c-.5;s=lg(s,0,t.w-1.001),r=lg(r,0,t.h-1.001);let o=s|0,c=r|0,a=s-o,l=r-c,h=c*t.w+o;return(n[h]*(1-a)+n[h+1]*a)*(1-l)+(n[h+t.w]*(1-a)+n[h+t.w+1]*a)*l},_f=(n,t,e,i=0)=>t>n.x+i&&e<n.y-i&&t<n.x+n.w*n.c-i&&e>n.y-n.h*n.c+i;function dg(n,t,e){let i=(a,l)=>{let h=(a+116)*50-.5,d=(97-l)*50-.5,f=Math.floor(h),p=Math.floor(d);if(f<0||p<0)return null;let m=Math.floor(f/640),y=Math.floor(p/640),g=e.get(m+100*y);if(!g)return null;let x=f-m*640,b=p-y*640,E=h-f,T=d-p;if(x<639&&b<639){let P=b*640+x;return(g[P]*(1-E)+g[P+1]*E)*(1-T)+(g[P+640]*(1-E)+g[P+641]*E)*T}let R=(P,F)=>{let k=e.get(Math.floor(P/640)+100*Math.floor(F/640));return k?k[F%640*640+P%640]:null},S=R(f,p),_=R(f+1,p),w=R(f,p+1),D=R(f+1,p+1);return S==null||_==null||w==null||D==null?null:(S*(1-E)+_*E)*(1-T)+(w*(1-E)+D*E)*T},s=(a,l)=>_f(uc,a,l,.1)?ug(n,uc,a,l):ug(t,lr,a,l),r=(a,l)=>i(a,l)??s(a,l);return{alt:r,mid1:s,near:i,rim:(a,l,h)=>{let d=new Float32Array(72),f=h+5;for(let p=0;p<72;p++){let m=p/72*hg,y=Math.sin(m),g=Math.cos(m),x=0;for(let b=.3;b<120;b*=1.05){let E=a+y*b,T=l+g*b;if(!_f(lr,E,T,.5))break;let R=(s(E,T)-xf*b*b-f)/b;R>x&&(x=R)}d[p]=Math.atan(x/1e3)/Math.PI*180}return d},net:(a,l,h,d,f,p=6)=>{let m=h+p,y=new Float32Array((d+1)*f*3),g=new Float32Array(y.length),x=new Float32Array((d+1)*f*2),b=new Float32Array(d),E=.03,T=235,R=Array.from({length:f+1},(S,_)=>E*(T/E)**(_/f));for(let S=0;S<=d;S++){let _=S/d*hg,w=Math.sin(_),D=Math.cos(_),P=-1e9;for(let F=0;F<f;F++){let k=R[F],O=R[F+1],q=Math.max(1,Math.min(14,Math.ceil((O-k)/(k<12?.05:k<60?.15:.35)))),K=-1e9,$=k,X=0;for(let ht=0;ht<q;ht++){let yt=k+(O-k)*ht/q,gt=a+w*yt,H=l+D*yt,Gt=_f(lr,gt,H,.5)?yt<19?r(gt,H):s(gt,H):0,Yt=(Gt-xf*yt*yt-m)/yt;Yt>K&&(K=Yt,$=yt,X=Gt)}let st=a+w*$,V=l+D*$,Q=F*(d+1)+S,At=$<12?Math.max(.03,$*.008):Math.max(.2,$*.006);F?(y[Q*3]=w*$,y[Q*3+1]=(X-xf*$*$-m)/1e3,y[Q*3+2]=-D*$):y[Q*3+1]=Math.min(X-m,-3)/1e3;let wt=$<19?r:s,Jt=(wt(st+At,V)-wt(st-At,V))/(2e3*At),nt=(wt(st,V+At)-wt(st,V-At))/(2e3*At),L=Math.hypot(Jt,nt,1);g[Q*3]=-Jt/L,g[Q*3+1]=1/L,g[Q*3+2]=nt/L,x[Q*2]=X,K>P&&(P=K)}S<d&&(b[S]=Math.atan(P/1e3)/Math.PI*180)}return{P:y,N:g,W:x,HZ:b,NA:d,NR:f}}}}var zt=n=>document.getElementById(n),Ve=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Qo=(n,t,e)=>(e=Ve((e-n)/(t-n)),e*e*(3-2*e)),Jn=(n,t,e)=>n+(t-n)*e,Nh=(n,t,e)=>Math.exp(Jn(Math.log(n),Math.log(t),e)),bn=Math.PI/180,hr=2*Math.PI,Hi=6e4,fg=864e5,Oh=document.documentElement.lang==="de",Ot=(n,t)=>Oh?t:n,gc=n=>document.querySelector(`meta[name=${n}]`)?.content||"",ia=gc("root"),fS=gc("live")||ia+"live/",pS=gc("tiles")?ia+gc("tiles"):ia+"data/h/",pc=Oh?"de-CH":"en-GB",dc=n=>String(n??"").replace(/[&<"]/g,t=>({"&":"&amp;","<":"&lt;",'"':"&quot;"})[t]),mc=new URLSearchParams(location.search),yf=matchMedia("(prefers-reduced-motion:reduce)").matches,Wr=Math.min(screen.width,innerWidth)<700,fc=mc.has("still"),vf=mc.has("bare"),Yn=yf||fc,mS=!!gc("packed"),xc=async(n,t,e=2)=>{for(let i=0;;i++)try{let s=await fetch(n);if(!s.ok)throw Error(n+" "+s.status);return await t(s)}catch(s){if(i>=e)throw s;await new Promise(r=>setTimeout(r,400*(i+1)))}},xg=n=>mS?xc(n+".gz",t=>new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):xc(n,t=>t.arrayBuffer()),Uh=n=>xg(ia+n),jo=n=>xc(ia+n,t=>t.json()),ta=n=>xc(ia+n,async t=>createImageBitmap(await t.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"})),Pi=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""),gS=n=>{let t;return()=>t||=n().catch(e=>{throw t=null,e})},xS={ZH:"Z\xFCrich",BE:"Bern",LU:"Luzern",UR:"Uri",SZ:"Schwyz",OW:"Obwalden",NW:"Nidwalden",GL:"Glarus",ZG:"Zug",FR:"Fribourg",SO:"Solothurn",BS:"Basel-Stadt",BL:"Basel-Landschaft",SH:"Schaffhausen",AR:"Appenzell Ausserrhoden",AI:"Appenzell Innerrhoden",SG:"St. Gallen",GR:"Graub\xFCnden",AG:"Aargau",TG:"Thurgau",TI:"Ticino",VD:"Vaud",VS:"Valais",NE:"Neuch\xE2tel",GE:"Gen\xE8ve",JU:"Jura"},pg=["Z\xFCrich","Bern","Gen\xE8ve","Basel","Lugano","Zermatt","Davos","Luzern","St. Gallen","Lausanne","Chur","Sion","Val M\xFCstair","La Br\xE9vine","Andermatt","St. Moritz","Guggisberg","Scuol","Neuch\xE2tel","Schaffhausen","Adelboden","Einsiedeln","Fribourg","Bellinzona","Winterthur","Elm","Airolo","Arosa","Del\xE9mont","Glarus","Leukerbad","Vals","Thun","Zug","Aarau"],_S=[["Sirius","Sirius",101.287,-16.716],["Arcturus","Arktur",213.915,19.182],["Vega","Wega",279.235,38.784],["Capella","Capella",79.172,45.998],["Rigel","Rigel",78.634,-8.202],["Procyon","Prokyon",114.825,5.225],["Betelgeuse","Beteigeuze",88.793,7.407],["Altair","Atair",297.696,8.868],["Aldebaran","Aldebaran",68.98,16.509],["Antares","Antares",247.352,-26.432],["Spica","Spica",201.298,-11.161],["Pollux","Pollux",116.329,28.026],["Castor","Kastor",113.65,31.888],["Fomalhaut","Fomalhaut",344.413,-29.622],["Deneb","Deneb",310.358,45.28],["Regulus","Regulus",152.093,11.967],["North Star","Polarstern",37.955,89.264],["Pleiades","Plejaden",56.75,24.117]],vS="Europe/Zurich",qr=n=>{let t=new Intl.DateTimeFormat(pc,{timeZone:vS,...n});return e=>t.format(new Date(e))},qe=qr({hour:"2-digit",minute:"2-digit",hour12:!1}),Fh=qr({weekday:"long"}),yS=qr({weekday:"short"}),ea=qr({day:"numeric",month:"long"}),mg=qr({day:"numeric",month:"long",year:"numeric"}),MS=qr({day:"numeric"}),SS=qr({hour:"numeric",hour12:!1}),gg=n=>parseInt(SS(n))%24,Fn=n=>Hr(n).toLocaleString(pc),bS=Ot(["north","northeast","east","southeast","south","southwest","west","northwest"],["Norden","Nordosten","Osten","S\xFCdosten","S\xFCden","S\xFCdwesten","Westen","Nordwesten"]),na=n=>bS[Math.round((n%360+360)%360/45)%8];function wS(){let n=zt("how"),t=(i,s)=>`<a href="${i}" target="_blank" rel="noopener">${s}</a>`,e=Ot(["We take every star that human eyes can see, turn them to your place and time, leave out those behind the mountains, and count the ones bright enough to show.","How bright your sky is comes from satellite pictures of all lights within 200 km. We compared it with 37 instruments that measure the night sky in and around Switzerland and left each one out in turn. Nine out of ten times we were right to within a third more or less light.","How faint a star people really see comes from 837 people who looked up on clear nights in and around Switzerland and wrote down what they saw. Under a street lamp you will see fewer than our number. With good eyes and after 20 minutes in the dark you will see more.","The clouds are the forecast of MeteoSwiss in squares of 5 km. It can miss small gaps and be wrong about fog. High, thin clouds count a little more than half.",`Northern lights show in Switzerland from about 7 on the scale of 0 to 9, according to ${t("https://www.srf.ch/meteo/meteo-stories/spektakel-am-nachthimmel-heute-abend-erneut-chance-auf-polarlichter","SRF Meteo")}.`,`Lights from ${t("https://www.earthdata.nasa.gov/","NASA")} (VIIRS on Suomi NPP, 32 nights of 2025 and 2026). Sky meters from ${t("https://tess.stars4all.eu/","STARS4ALL")} (ODbL) and ${t("https://www.oasi.ti.ch/","OASI, canton of Ticino")}. What people saw from ${t("https://globeatnight.org/","Globe at Night")} (CC BY 4.0). Stars from the Yale Bright Star Catalogue, constellations from ${t("https://github.com/ofrohn/d3-celestial","d3-celestial")}, Milky Way and Moon from ${t("https://svs.gsfc.nasa.gov/4851","NASA Scientific Visualization Studio")}. Clouds from ${t("https://www.meteoswiss.admin.ch/","MeteoSwiss")} (CC BY 4.0), northern lights from ${t("https://www.swpc.noaa.gov/","NOAA")}, space station from ${t("https://celestrak.org/","CelesTrak")}. Heights and place names from ${t("https://www.swisstopo.admin.ch/en","swisstopo")}, homes from the ${t("https://www.bfs.admin.ch/","Federal Statistical Office")}. The Moon is drawn larger than it looks, and on the map mountains are drawn higher than they are.`],["Wir nehmen alle Sterne, die das menschliche Auge sehen kann, drehen sie auf deinen Ort und deine Zeit, lassen die weg, die hinter den Bergen stehen, und z\xE4hlen alle, die hell genug sind.","Wie hell dein Himmel ist, wissen wir von Satellitenbildern aller Lichter im Umkreis von 200 km. Wir haben das mit 37 Messger\xE4ten f\xFCr den Nachthimmel in und um die Schweiz verglichen und jedes einmal weggelassen. In neun von zehn F\xE4llen lagen wir h\xF6chstens um einen Drittel daneben.","Wie schwache Sterne Menschen wirklich sehen, wissen wir von 837 Personen, die in klaren N\xE4chten in und um die Schweiz hochgeschaut und es aufgeschrieben haben. Unter einer Strassenlampe siehst du weniger als unsere Zahl. Mit guten Augen und nach 20 Minuten im Dunkeln siehst du mehr.","Die Wolken sind die Prognose von MeteoSchweiz in Quadraten von 5 km. Sie kann kleine L\xFCcken \xFCbersehen und sich beim Nebel irren. Hohe, d\xFCnne Wolken z\xE4hlen etwas mehr als halb.",`Polarlichter sieht man in der Schweiz etwa ab 7 auf der Skala von 0 bis 9, schreibt ${t("https://www.srf.ch/meteo/meteo-stories/spektakel-am-nachthimmel-heute-abend-erneut-chance-auf-polarlichter","SRF Meteo")}.`,`Lichter von der ${t("https://www.earthdata.nasa.gov/","NASA")} (VIIRS auf Suomi NPP, 32 N\xE4chte aus 2025 und 2026). Messger\xE4te von ${t("https://tess.stars4all.eu/","STARS4ALL")} (ODbL) und ${t("https://www.oasi.ti.ch/","OASI, Kanton Tessin")}. Was Menschen sahen von ${t("https://globeatnight.org/","Globe at Night")} (CC BY 4.0). Sterne aus dem Yale Bright Star Catalogue, Sternbilder von ${t("https://github.com/ofrohn/d3-celestial","d3-celestial")}, Milchstrasse und Mond vom ${t("https://svs.gsfc.nasa.gov/4851","NASA Scientific Visualization Studio")}. Wolken von ${t("https://www.meteoschweiz.admin.ch/","MeteoSchweiz")} (CC BY 4.0), Polarlichter von der ${t("https://www.swpc.noaa.gov/","NOAA")}, Raumstation von ${t("https://celestrak.org/","CelesTrak")}. H\xF6hen und Ortsnamen von ${t("https://www.swisstopo.admin.ch/de","swisstopo")}, Wohnorte vom ${t("https://www.bfs.admin.ch/","Bundesamt f\xFCr Statistik")}. Der Mond ist gr\xF6sser gezeichnet, als er aussieht, und auf der Karte sind die Berge h\xF6her gezeichnet, als sie sind.`]);n.innerHTML=`<button aria-label="${Ot("Close","Schliessen")}"><svg viewBox="0 0 16 16"><path d="M2 2l12 12M14 2L2 14"/></svg></button><h2>${Ot("How we count the stars","So z\xE4hlen wir die Sterne")}</h2>`+e.map(i=>`<p>${i}</p>`).join(""),n.onclick=i=>{(i.target===n||i.target.closest("button"))&&n.close()}}async function AS(){let[n,t,e,i,s,r,o,c,a]=await Promise.all([Uh("data/r200.bin"),Uh("data/far.bin"),jo("data/border.json"),ta("data/mask.webp"),jo("data/places.json"),Uh("data/stars.bin"),Uh("data/glow.bin"),ta("data/lights.webp"),jo("data/spots.json")]),l=uc.w,h=uc.h,d=Dh(n,l,h),f=Dh(t,lr.w,lr.h),p=new Map,m=dg(d,f,p),y=eg(r),g=new DataView(o).getUint32(0,!0),x=JSON.parse(new TextDecoder().decode(new Uint8Array(o,4,g))),[b,E]=x.mu,T=new Uint8Array(o,4+g,b*E),[R,S,_,w,D]=x.li,P=new Uint8Array(o,4+g+b*E,R*S),F=(v,A,N,z=[0])=>{let tt=document.createElement("canvas");tt.width=A,tt.height=N;let ft=tt.getContext("2d",{willReadFrequently:!0});ft.drawImage(v,0,0,A,N);let Z=ft.getImageData(0,0,A,N).data;return z.map(pt=>{let W=new Uint8Array(A*N);for(let bt=0;bt<W.length;bt++)W[bt]=Z[bt*4+pt];return W})},[k]=F(i,l,h),O=(v,A)=>{let N=Math.floor((v+116)*5),z=Math.floor((97-A)*5);return N>=0&&z>=0&&N<l&&z<h&&k[z*l+N]>127},q=(v,A)=>O(v,A)||O(v+.4,A)||O(v-.4,A)||O(v,A+.4)||O(v,A-.4),K=(v,A)=>{let N=Ve((v+116)*2-.5,0,b-1.001),z=Ve((97-A)*2-.5,0,E-1.001),tt=N|0,ft=z|0,Z=N-tt,pt=z-ft,W=ft*b+tt;return 17+.02*((T[W]*(1-Z)+T[W+1]*Z)*(1-pt)+(T[W+b]*(1-Z)+T[W+b+1]*Z)*pt)},$=s.map(v=>({n:v[0],k:v[1],pop:v[2],x:v[3],y:v[4]})),X=a.map(v=>({n:Oh&&v[1]||v[0],x:v[2],y:v[3],h:v[4],spot:!0})),st=v=>(v.o||(v.h??=m.alt(v.x,v.y),v.o=tg(v.x,v.y,v.h),v.mu=K(v.x,v.y),v.hz=m.rim(v.x,v.y,v.h)),v),V=null,Q=!1,At=xc(fS+"sky.bin",v=>v.arrayBuffer(),1).then(v=>{let A=new DataView(v).getUint32(0,!0),N=JSON.parse(new TextDecoder().decode(new Uint8Array(v,4,A))),z=new Uint8Array(v,4+A),tt=N.w*N.h,ft=new Uint8Array(z.length);for(let Z=0;Z<ft.length;Z++)ft[Z]=(Z>=tt?ft[Z-tt]:0)+z[Z];N.t=N.t.map(Z=>Z*1e3),V={...N,A:ft,m:tt}}).catch(v=>{console.warn(v),Q=!0}),wt=v=>{if(!V||v<V.t[0]-36e5||v>V.t.at(-1)+36e5)return null;let A=V.t.findIndex(tt=>tt>=v);A<0&&(A=V.t.length-1);let N=Math.max(0,A-1),z=A===N?0:Ve((v-V.t[N])/(V.t[A]-V.t[N]));return V.t[A]-V.t[N]>13*36e5&&z>.15&&z<.85?null:[N,A,z]},Jt=(v,A,N)=>{let z=wt(N);if(!z)return null;let tt=Ve((v-V.x)/V.c-.5,0,V.w-1.001),ft=Ve((V.y-A)/V.c-.5,0,V.h-1.001),Z=tt|0,pt=ft|0,W=tt-Z,bt=ft-pt,ct=Ct=>{let Wt=Ct*V.m+pt*V.w+Z,Te=V.A;return(Te[Wt]*(1-W)+Te[Wt+1]*W)*(1-bt)+(Te[Wt+V.w]*(1-W)+Te[Wt+V.w+1]*W)*bt};return Jn(ct(z[0]),ct(z[1]),z[2])/100},nt=mc.has("now")?Date.parse(mc.get("now")):Date.now(),L=null,ht=0,yt=nt,gt=!1,H=!1,Gt=!1,Yt=0,Mt=[],Xt=(()=>{let v=+gg(nt),A=new Date(nt+36e5);return Date.UTC(A.getUTCFullYear(),A.getUTCMonth(),A.getUTCDate(),11)-(v<9?fg:0)})(),It=(v,A,N,z,tt)=>{let ft=cr(A,v.o),Z=Gr(v.mu,ft,x,N),pt=Ko(y,tt||hc(A,v.o),Z,v.hz),W=Jt(v.x,v.y,A);return{all:pt,c:W,n:pt*(z||W==null?1:1-W),lim:Z,a:ft}},ee=v=>{let[A,N]=sg(Xt+v*fg,L.o),z=Math.max(2,Math.round((N-A)/(10*Hi))),tt=[];for(let ft=0;ft<=z;ft++){let Z=A+(N-A)*ft/z,pt=hc(Z,L.o),W=cr(Z,L.o),bt=Jt(L.x,L.y,Z),ct=Ko(y,pt,Gr(L.mu,W,x,!1),L.hz),Ct=Ko(y,pt,Gr(L.mu,W,x,!0),L.hz);tt.push({t:Z,c:bt,on:ct,off:Ct,sun:W.sun,moon:W.moon,lit:W.lit})}return{i:v,a:A,b:N,L:tt,mid:(A+N)/2,wax:cc.MoonPhase(cc.MakeTime(new Date((A+N)/2)))<180,known:tt.filter(ft=>ft.c!=null).length>tt.length*.6}},Kt=v=>(gt?v.off:v.on)*(H||v.c==null?1:1-v.c),ne=v=>{let A=v.L,N=v.i?0:nt-5*Hi,z=Z=>{let pt=null,W=-1;for(let bt=0;bt<A.length;bt++){if(A[bt].t<N)continue;let ct=[-2,-1,0,1,2].reduce((Ct,Wt)=>Ct+Z(A[Ve(bt+Wt,0,A.length-1)]),0)/5;ct>W+.4&&(W=ct,pt=A[bt])}return[pt,W]},[tt,ft]=z(Kt);return(ft<1?z(Z=>gt?Z.off:Z.on)[0]:tt)||A.at(-1)},Qt=v=>!H&&Kt(ne(v))<1&&(gt?ne(v).off:ne(v).on)>=1,ve=v=>{let A=v.L.filter(N=>N.c!=null&&N.sun<-9);return A.length?A.reduce((N,z)=>N+z.c,0)/A.length:null},ie=.0028,Vt=3,Ae="",me=zt("c"),U=zt("map"),ye=new P0({canvas:me,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:fc});ye.outputColorSpace=wr,ye.autoClear=!1,ye.setClearColor(462116,1);let ge=new mo,de=new mo,xt=new Hn(46,1,5,4e3),pe=new Hn(60,1,.01,1e3),se=Ia.toHalfFloat,re=(v,A,N,z=Ao,tt=xi)=>{let ft=new xo(v,A,N,z,tt);return ft.minFilter=ft.magFilter=Bn,ft.unpackAlignment=1,ft.needsUpdate=!0,ft},C=(v,A={})=>{let N=new Wn(v);return N.flipY=!1,N.colorSpace=Bi,N.minFilter=ws,N.anisotropy=4,Object.assign(N,A),N.needsUpdate=!0,N},u=(v,A,N,z)=>{let tt=A/z,ft=N/z,Z=new Uint16Array(tt*ft);for(let pt=0,W=0;pt<ft;pt++)for(let bt=0;bt<tt;bt++,W++)Z[W]=se(v[pt*z*A+bt*z]);return re(Z,tt,ft)},Y=new Uint8Array(9460),_t=re(Y,110,86,Ao,qn),dt=re(new Uint8Array(4),1,1,ri,qn),Rt=Wr?2:1,mt={tH:{value:u(d,l,h,Rt)},tF:{value:u(f,lr.w,lr.h,Rt)},tM:{value:C(i)},tL:{value:C(c)},tW:{value:dt},tG:{value:dt},tC:{value:_t},hu:{value:ie},moon:{value:0},px:{value:.3},mdir:{value:new et(-.5,.72,-.42).normalize()},wave:{value:new Ke(0,0,-99,0)},inout2:{value:new Ue(1,1)},iPV:{value:new en},eye:{value:new et},cover:{value:0},tt:{value:0},rot:{value:new we},lim:{value:5},dpr:{value:1},town:{value:0},twk:{value:0},gain:{value:1}},ot={transparent:!0,blending:kl,blendSrc:Da,blendDst:Da,depthWrite:!1},ut={...ot,blendDst:Na},St=(v,A,N,z,tt,ft,Z={})=>{let pt=new A(N,new wi({glslVersion:Ha,vertexShader:z.v,fragmentShader:z.f,uniforms:ft,...Z}));return pt.frustumCulled=!1,pt.renderOrder=tt,v.add(pt),pt},kt=()=>{let v=new Cn;return v.setAttribute("position",new Tn([-1,-1,0,3,-1,0,-1,3,0],3)),v};St(ge,Ln,kt(),Cm,0,mt,{depthTest:!1,depthWrite:!1});let I=(()=>{let v=new Cn;return v.setAttribute("position",new mn(y.V,3)),v.setAttribute("m",new mn(y.M,1)),v.setAttribute("c",new mn(y.C,1)),v})();St(ge,Xs,I,yd,1,mt,{...ot,depthTest:!1});let rt=(v,A,N)=>{let z=Math.round(v[2]/A)+1,tt=Math.round(v[3]/A)+1,ft=new Float32Array(z*tt*3),Z=[];for(let W=0,bt=0;W<tt;W++)for(let ct=0;ct<z;ct++,bt++)ft[bt*3]=v[0]+ct*A,ft[bt*3+2]=v[1]+W*A;for(let W=0;W<tt-1;W++)for(let bt=0;bt<z-1;bt++){if(N&&N(v[0]+(bt+.5)*A,v[1]+(W+.5)*A))continue;let ct=W*z+bt,Ct=ct+z;Z.push(ct,Ct,ct+1,ct+1,Ct,Ct+1)}let pt=new Cn;return pt.setAttribute("position",new mn(ft,3)),pt.setIndex(new mn(Uint32Array.from(Z),1)),pt};St(ge,Ln,rt([-215,-204,550,430],2,(v,A)=>v>-112&&v<232&&A>-93&&A<123),vd,2,mt,ut).material.depthWrite=!0,St(ge,Ln,rt([-116,-97,352,224],Wr?1:.5),vd,3,mt,ut).material.depthWrite=!0;{let v=[],A=[];for(let z of e)for(let tt=0;tt<z.length;tt++){let ft=z[tt],Z=z[(tt+1)%z.length],pt=Math.max(1,Math.ceil(Math.hypot(Z[0]-ft[0],Z[1]-ft[1])/500));for(let W=0;W<pt;W++)for(let bt of[W/pt,(W+1)/pt])v.push(Jn(ft[0],Z[0],bt)/1e3,0,-Jn(ft[1],Z[1],bt)/1e3)}let N=new Cn;N.setAttribute("position",new Tn(v,3)),St(ge,vo,N,Im,4,mt,ut)}St(ge,Ln,rt([-215,-204,550,430],10),Pm,5,mt,ut),ta("data/wide.webp").then(v=>{mt.tW.value=C(v,{anisotropy:8}),Vt=3}).catch(()=>{});let lt={tD:{value:re(new Float32Array(288),72,1,ri,si)},tK:{value:dt},tL:mt.tL,rot:mt.rot,iPV:{value:new en},lit:{value:1},sunA:{value:-40},sunZ:{value:0},moon:{value:0},dark:{value:0},mw:{value:0},cov:{value:0},tt:mt.tt,zen:{value:0},mdir:{value:new et(0,-1,0)},me2:{value:new Ue},lim:mt.lim,dpr:mt.dpr,town:mt.town,twk:mt.twk,gain:mt.gain},Tt={value:new we};lt.tD.value.wrapS=br,St(de,Ln,kt(),Sd,0,lt,{depthTest:!1,depthWrite:!1}),St(de,Xs,I,D0,2,lt,{...ot,depthTest:!1});let Dt={ink:{value:new Ke(.7,.78,1,.2)}},Nt=new Cn,ae=St(de,vo,Nt,bd,1,{rot:mt.rot,...Dt},{...ut,depthTest:!1}),vt=Lh.map(v=>v[0]),Et=new Cn;ae.visible=!1,Et.setAttribute("position",new mn(new Float32Array(15),3)),Et.setAttribute("m",new mn(new Float32Array(5),1)),Et.setAttribute("c",new mn(new Float32Array([.3,.55,.9,1.7,.6]),1)),St(de,Xs,Et,D0,3,{...lt,rot:Tt,gain:{value:1.12}},{...ot,depthTest:!1});let Ht={tO:{value:dt},at:{value:new et},ux:{value:new et},uy:{value:new et},size:{value:innerWidth<=860?.03:.021},sunL:{value:new et},back:{value:new et(.02,.03,.07)}},Ut=St(de,Ln,new Tr(2,2),Nm,4,Ht,{...ut,depthTest:!1}),xe=new Cn,fe=St(de,_o,xe,bd,5,{rot:Tt,ink:{value:new Ke(1,.84,.5,.8)}},{...ut,depthTest:!1});fe.visible=!1,St(de,Ln,kt(),Dm,6,lt,{...ut,depthTest:!1});let un=new Cn,Ii=St(de,Ln,un,Um,7,lt,{side:Ai,transparent:!0,blending:Ss}),oi=new Cn,ti=St(de,Xs,oi,Fm,8,lt,ot);Ii.visible=ti.visible=!1;let _n=Wr?900:1440,nn=Wr?130:180,pn=new mn(new Uint32Array(_n*(nn-1)*6),1);{let v=pn.array,A=0;for(let N=0;N<nn-1;N++)for(let z=0;z<_n;z++){let tt=N*(_n+1)+z,ft=tt+_n+1;v[A++]=tt,v[A++]=tt+1,v[A++]=ft,v[A++]=ft,v[A++]=tt+1,v[A++]=ft+1}}let Zn=null,ai=null,vn=null,dn=null,Qe=null,ei="",ci=null,ur=gS(async()=>{let[v,A,N,z,tt,ft]=await Promise.all([jo("data/sky.json"),ta("data/milky.webp"),ta("data/moon.webp"),jo("data/peaks.json"),ta("data/town.webp"),jo("data/have.json")]);Zn=Object.values(v.cons).map(([pt,W,bt,ct,Ct,Wt])=>({n:Ot(pt,W),v:Li(bt,ct),r:Ct,L:Wt})),lt.tK.value=C(A,{wrapS:br}),Ht.tO.value=C(N),ai=z,vn=F(tt,3520,2240)[0],dn=F(c,2e3,1564)[0],Qe=new Set(ft);let Z=[];for(let pt of Zn)for(let W of pt.L)for(let bt=0;bt+3<W.length;bt+=2)Z.push(...Li(W[bt],W[bt+1]),...Li(W[bt+2],W[bt+3]));Nt.setAttribute("position",new Tn(Z,3)),ae.visible=!0}),Li=(v,A)=>[Math.cos(A*bn)*Math.cos(v*bn),Math.cos(A*bn)*Math.sin(v*bn),Math.sin(A*bn)];function Ls(){let v=lt.tD.value.image.data.fill(0),A=new Float32Array(216);for(let z=0,tt=0;z<S;z++)for(let ft=0;ft<R;ft++,tt++){let Z=P[tt];if(!Z)continue;let pt=(Z/255)**2*45*9,W=_+(ft+.5)*D-L.x,bt=w-(z+.5)*D-L.y,ct=Math.hypot(W,bt);if(ct>210)continue;let Ct=pt*Math.exp(-ct/110)/(ct*ct+12)**.855,Wt=(Math.atan2(W,bt)/hr*72+72)%72,Te=ct<7?1-ct/7:0,Me=Qo(14,45,ct),Le=1-Te-Me,he=ct<3?14:ct<8?7:ct<20?3:1.6,Re=0,at=Math.ceil(he*2);for(let Pt=-at;Pt<=at;Pt++)Re+=Math.exp(-.5*(Pt/he)**2);for(let Pt=-at;Pt<=at;Pt++){let le=((Math.floor(Wt)+Pt)%72+72)%72,Se=Ct*Math.exp(-.5*((Pt+.5-Wt%1)/he)**2)/Re;A[le*3]+=Se*Math.max(0,Te),A[le*3+1]+=Se*Math.max(0,Le),A[le*3+2]+=Se*Me}}for(let z=0;z<72;z++)for(let tt=0;tt<3;tt++)v[z*4+tt]=[.042,.075,.125][tt]*(A[z*3+tt]*72)**.62;lt.tD.value.needsUpdate=!0;let N=10**(.4*(x.nat-L.mu))-1;return lt.zen.value=.42*(1-Math.exp(-N/8)),v}function vi(){let v=m.net(L.x,L.y,L.h,_n,nn);ci=v.HZ,un.setAttribute("position",new mn(v.P,3)),un.setAttribute("nn",new mn(v.N,3));let A=v.W;for(let ct=0;ct<A.length/2;ct++){let Ct=Math.floor((L.x+v.P[ct*3]+116)*5),Wt=Math.floor((97-L.y+v.P[ct*3+2])*5);A[ct*2+1]=Ct>=0&&Wt>=0&&Ct<l&&Wt<h&&ls[Wt*l+Ct]>127?1:0}un.setAttribute("hl",new mn(A,2)),un.setIndex(pn),Ii.visible=!0;let N=[],z=[],tt=(ct,Ct)=>{let Wt=Math.sin(ct*127.1+Ct*311.7)*43758.5453;return Wt-Math.floor(Wt)},ft=L.h+6,Z=(ct,Ct,Wt,Te)=>{let Me=Math.hypot(ct-L.x,Ct-L.y);N.push(ct-L.x,(m.alt(ct,Ct)+Te-500*.87/6371*Me*Me-ft)/1e3,-(Ct-L.y)),z.push(Wt)},pt=Math.floor((L.x+116)*10),W=Math.floor((97-L.y)*10),bt=420;for(let ct=Math.max(0,W-bt);ct<Math.min(2240,W+bt);ct++)for(let Ct=Math.max(0,pt-bt);Ct<Math.min(3520,pt+bt);Ct++){let Wt=vn[ct*3520+Ct];if(!Wt)continue;let Te=Math.hypot(Ct-pt,ct-W)/10,Me=tt(Ct,ct);if(Te<.12||Te>42||Me>(Te<3?1:3.4/Te)*(Wr?.5:1)*Ve(Wt/90+.25))continue;let Le=-116+(Ct+tt(ct,Ct+5))/10,he=97-(ct+tt(Ct+9,ct))/10;Z(Le,he,.45+.75*tt(Ct,ct+77),5+9*tt(ct+3,Ct)),Te<5&&Wt>60&&Z(Le+(tt(Ct,ct+1)-.5)*.12,he+(tt(Ct+1,ct)-.5)*.12,.4+.5*Me,4+12*Me)}for(let ct=0;ct<1564;ct++){let Ct=204-(ct+.5)*.275;if(!(Math.abs(Ct-L.y)>42))for(let Wt=0;Wt<2e3;Wt++){let Te=dn[ct*2e3+Wt];if(Te<60)continue;let Me=-215+(Wt+.5)*.275,Le=Math.hypot(Me-L.x,Ct-L.y);if(Le>42||O(Me,Ct))continue;let he=Te/255*(Le<8?3:1);for(let Re=0;Re<he;Re++)tt(Wt+Re,ct)<Ve(6/Le)*Te/200&&Z(Me+(tt(Wt,ct+Re)-.5)*.3,Ct+(tt(ct,Wt+Re)-.5)*.3,.4+.6*tt(Re,Wt+ct),7)}}oi.setAttribute("position",new Tn(N,3)),oi.setAttribute("b",new Tn(z,1)),ti.visible=!0,vi.n=z.length,lt.me2.value.set(L.x,-L.y),Vt=3,Ae=""}let ls=F(i,l,h,[1])[0],dr=async v=>{let A=Math.floor((v.x+116)/12.8),N=Math.floor((97-v.y)/12.8),z=[];for(let tt=-1;tt<2;tt++)for(let ft=-1;ft<2;ft++){let Z=A+ft+100*(N+tt);Qe.has(Z)&&!p.has(Z)&&z.push([A+ft,N+tt,Z])}return p.size>40&&p.clear(),await Promise.all(z.map(async([tt,ft,Z])=>p.set(Z,Dh(await xg(`${pS}${tt}_${ft}.bin`),640,640)))),z.length};async function hs(){let v=L,A=v.x+"_"+v.y;await ur(),ei!==A&&L===v&&(Ls(),vi(),ei=A),dr(v).then(N=>{N&&L===v&&ei===A&&vi()}).catch(()=>{})}let M=1,B=1,G=null,J=9999,it=v=>[-v[3],-v[4],-v[5],v[6],v[7],v[8],-v[0],-v[1],-v[2]],Lt=(v,A)=>[Math.sin(v*bn)*Math.cos(A*bn),Math.sin(A*bn),-Math.cos(v*bn)*Math.cos(A*bn)];function jt(){if(!L)return;let v=hc(yt,L.o),A=cr(yt,L.o),N=Jt(L.x,L.y,yt),z=Gr(L.mu,A,x,!1),tt=Gr(L.mu,A,x,!0),ft=Ko(y,v,z,L.hz),Z=Ko(y,v,tt,L.hz);G={Rt:v,a:A,c:N,on:z,off:tt,nOn:ft,nOff:Z,n:(gt?Z:ft)*(H||N==null?1:1-N)};let pt=it(v);mt.rot.value.set(...pt),lt.sunA.value=A.sun,lt.sunZ.value=A.sunAz*bn;let W=Lt(A.moonAz,A.moon),bt=A.lit**1.7*Qo(-2,14,A.moon);lt.moon.value=bt,mt.moon.value=bt,lt.mdir.value.set(...W),Ht.at.value.set(...W),Ut.visible=A.moon>-1.5;let ct=[pt[2],pt[5],pt[8]],Ct=ct[0]*W[0]+ct[1]*W[1]+ct[2]*W[2],Wt=new et(...ct.map((Re,at)=>Re-Ct*W[at])).normalize(),Te=new et(...W),Me=new et().crossVectors(Te,Wt),Le=new et(...Lt(A.sunAz,A.sun));Ht.ux.value.copy(Me),Ht.uy.value.copy(Wt),Ht.sunL.value.set(Le.dot(Me),Le.dot(Wt),-Le.dot(Te)),Ht.back.value.set(.012+.05*bt,.02+.07*bt,.055+.12*bt),G.pl=vt.map((Re,at)=>{let Pt=gf(Re,yt,L.o),le=Lt(Pt.az,Pt.alt);return Et.attributes.position.array.set(Pt.alt>0?le:[0,-1,0],at*3),Et.attributes.m.array[at]=Pt.mag,{...Pt,d:le,n:Lh[at][Oh?1:0]}}),Et.attributes.position.needsUpdate=Et.attributes.m.needsUpdate=!0;let he=wt(yt);if(he){let Re=V.A,at=V.w,Pt=V.h;for(let le=0,Se=0;le<Pt;le++)for(let rn=0;rn<at;rn++,Se++){let De=0,cn=0;for(let[ui,zs,gr]of[[0,0,4],[1,0,2],[-1,0,2],[0,1,2],[0,-1,2],[1,1,1],[-1,1,1],[1,-1,1],[-1,-1,1]]){let Qh=rn+ui,jh=le+zs;if(Qh<0||jh<0||Qh>=at||jh>=Pt)continue;let Nf=jh*at+Qh;De+=gr*Jn(Re[he[0]*V.m+Nf],Re[he[1]*V.m+Nf],he[2]),cn+=gr}Y[Se]=De/cn*2.55}}else Y.fill(0);_t.needsUpdate=!0,Bt(),Vt=Math.max(Vt,2)}function Bt(){if(!G)return;lt.lit.value=M,lt.dark.value=1-M;let v=Jn(G.off.L,G.on.L,M);mt.lim.value=v,mt.town.value=G.on.town*M,lt.mw.value=Ve((v-4.5)/1)**1.4*1.15,lt.cov.value=(G.c??0)*B,mt.cover.value=B}let qt=()=>L.n.startsWith(Ot("Near ","Bei ")),ce=()=>qt()?L.n[0].toLowerCase()+L.n.slice(1):Ot(`in ${L.n}`,`in ${L.n}`),ue=v=>v===0?Ot("tonight","heute Nacht"):v===1?Ot("tomorrow night","morgen Nacht"):Ot(`${Fh(Mt[v].a)} night`,`${Fh(Mt[v].a)}nacht`),Ee=v=>v<2?ue(v):Ot(`on ${ue(v)}`,`in der ${ue(v)}`),te=(v,A)=>{let N=+v.dataset.v||0,z=Hr(A);if(v.dataset.v=z,Yn||te.now||N===z){v.textContent=z.toLocaleString(pc);return}let tt=performance.now(),ft=Z=>{if(+v.dataset.v!==z)return;let pt=Qo(0,1,(Z-tt)/1500);v.textContent=Hr(Jn(N,z,pt)).toLocaleString(pc),pt<1&&requestAnimationFrame(ft)};requestAnimationFrame(ft)},Ce=v=>Kt(ne(v)),sn=()=>{if(!V||!Mt.length)return null;let v=Kt(ne(Mt[ht])),A=null;for(let N of Mt)if(N.i!==ht&&N.known){let z=Kt(ne(N)),tt=ne(N);if(tt.c<.35){A=[N,tt];break}}return A};function Xe(){if(!L||!G)return;let v=G.c,A=G.n,N=Hr(A),z=zt("num");te(z.children[0],A),z.classList.toggle("k",N>999),z.children[1].innerHTML=(N===1?Ot("star","Stern"):Ot("stars","Sterne"))+Ot(` at ${qe(yt)}`,` um ${qe(yt)}`)+`<br>${Ee(ht)}<br><button id="ask">${Ot("How we count","So z\xE4hlen wir")}</button>`;let tt,ft=gt?G.nOff:G.nOn,Z=Math.round((v??0)*100);if(G.a.sun>-6)tt=Ot("It is still too light for stars.","Es ist noch zu hell f\xFCr Sterne.");else if(gt)tt=(v>.3&&!H?Ot(`Clouds still cover ${Z}% of the sky. Without them it would be ${Fn(ft)}. `,`Wolken bedecken noch ${Z}% des Himmels. Ohne sie w\xE4ren es ${Fn(ft)}. `):"")+(G.nOff>G.nOn*1.25?Ot(`On a clear night the lights hide ${Fn(G.nOff-G.nOn)} of ${Fn(G.nOff)} stars here.`,`In einer klaren Nacht verstecken die Lichter hier ${Fn(G.nOff-G.nOn)} von ${Fn(G.nOff)} Sternen.`):Ot("Almost nothing changes. This is one of the darkest places in Switzerland.","Fast nichts \xE4ndert sich. Das ist einer der dunkelsten Orte der Schweiz."));else if(H)tt=Ot(`This is what a clear sky shows here. The lights of the towns hide ${Fn(Math.max(0,G.nOff-G.nOn))} more.`,`Das zeigt ein klarer Himmel hier. Die Lichter der Orte verstecken ${Fn(Math.max(0,G.nOff-G.nOn))} weitere.`);else if(v==null)tt=Q?Ot("The cloud forecast could not be loaded. This is the number for a clear sky.","Die Wolkenprognose konnte nicht geladen werden. Das ist die Zahl f\xFCr einen klaren Himmel."):V?Ot("There is no cloud forecast for this night yet. This is the number for a clear sky.","F\xFCr diese Nacht gibt es noch keine Wolkenprognose. Das ist die Zahl f\xFCr einen klaren Himmel."):Ot("This is the number for a clear sky.","Das ist die Zahl f\xFCr einen klaren Himmel.");else if(v>.3){let W=sn();tt=Ot(`Clouds cover ${Z}% of the sky. Without them it would be ${Fn(ft)}.`,`Wolken bedecken ${Z}% des Himmels. Ohne sie w\xE4ren es ${Fn(ft)}.`)+(W?` <button data-n="${W[0].i}">${Ot(`${W[0].i===0?"Tonight":W[0].i===1?"Tomorrow night":`${Fh(W[0].a)} night`} looks clear.`,`${W[0].i===0?"Heute Nacht sieht es":W[0].i===1?"Morgen Nacht sieht es":`Die ${Fh(W[0].a)}nacht sieht`} klar aus.`)}</button>`:v>.7?Ot(" No clear night in sight for the next days."," In den n\xE4chsten Tagen ist keine klare Nacht in Sicht."):"")}else tt=Ot(`${Z<6?"The sky is clear.":"The sky is almost clear."} The lights of the towns hide ${Fn(Math.max(0,G.nOff-G.nOn))} more.`,`${Z<6?"Der Himmel ist klar.":"Der Himmel ist fast klar."} Die Lichter der Orte verstecken ${Fn(Math.max(0,G.nOff-G.nOn))} weitere.`);zt("why").innerHTML!==tt&&(zt("why").innerHTML=tt),Ge()}let Ge=()=>{let v=Gt?Ot(`Looking ${na(Ze.az)}. Drag to look around.`,`Blick nach ${na(Ze.az)}. Ziehe, um dich umzusehen.`):gt?Ot(`Stars at ${qe(yt)} if all lights were off`,`Sterne um ${qe(yt)}, wenn alle Lichter aus w\xE4ren`):H?Ot(`Stars at ${qe(yt)} without clouds`,`Sterne um ${qe(yt)} ohne Wolken`):Ot(`Stars at ${qe(yt)}, clouds counted in`,`Sterne um ${qe(yt)}, mit Wolken gerechnet`);zt("cap").textContent!==v&&(zt("cap").textContent=v)};function yn(){if(!L||!Mt.length)return;let v=Mt[ht],A=ne(v),N=L.o,z=[],tt=(at,Pt,le="")=>z.push(`<dt class="${le}">${at}</dt><dd class="${le}">${Pt}</dd>`),ft=(at,Pt,le)=>`<button data-t="${at}" data-a="${Pt}">${le}</button>`;tt(Ot("Best time","Beste Zeit"),Qt(v)?Ot("none, clouds all night","keine, die ganze Nacht Wolken"):`<button data-t="${A.t}">${Ot(`around ${qe(A.t)}`,`gegen ${qe(A.t)}`)}</button>`);let Z=rg(N,v.a,v.b),pt=Math.round(v.L[v.L.length>>1].lit*100),W=pt>97?Ot("full","voll"):pt<3?Ot("new, not to be seen","Neumond, nicht zu sehen"):Ot(`${pt}% lit`,`zu ${pt}% beleuchtet`),bt=v.L[0].moon>0;tt(Ot("Moon","Mond"),W+(pt<3?"":Z.up&&Z.down?Z.up<Z.down?Ot(`, up from ${qe(Z.up)} to ${qe(Z.down)}`,`, da von ${qe(Z.up)} bis ${qe(Z.down)}`):Ot(`, sets at ${qe(Z.down)}, back at ${qe(Z.up)}`,`, geht um ${qe(Z.down)} unter, um ${qe(Z.up)} auf`):Z.up?Ot(`, rises at ${qe(Z.up)}`,`, geht um ${qe(Z.up)} auf`):Z.down?Ot(`, sets at ${qe(Z.down)}`,`, geht um ${qe(Z.down)} unter`):bt?Ot(", up all night",", die ganze Nacht da"):Ot(", not up tonight",", in dieser Nacht nicht da")));let ct=Lh.map(([at,Pt])=>[Ot(at,Pt),og(at,v.a,v.b,N,L.hz)]).filter(at=>at[1]).sort((at,Pt)=>at[1].from-Pt[1].from);tt(Ot("Planets","Planeten"),ct.length?ct.map(([at,Pt])=>ft(Pt.top.t,`${Pt.top.az.toFixed(0)},${Pt.top.alt.toFixed(0)}`,at)+(Pt.from-v.a<80*Hi?v.b-Pt.to<80*Hi?"":Ot(` until ${qe(Pt.to)}`,` bis ${qe(Pt.to)}`):Ot(` from ${qe(Pt.from)}`,` ab ${qe(Pt.from)}`))).join(", "):Ot("none","keiner"));let Ct=V?.iss?ag(V.iss,v.a,v.b,N,L.hz).sort((at,Pt)=>Pt.high-at.high):[],Wt=Ct[0];$t=Wt||null,Wt&&(tt(Ot("Space station","Raumstation"),ft((Wt.from+Wt.to)/2,`${In(Wt).toFixed(0)},${(Wt.high*.7).toFixed(0)}`,qe(Wt.from))+Ot(` for ${Math.max(1,Math.round((Wt.to-Wt.from)/Hi))} minutes, ${na(Wt.path[0].az)} to ${na(Wt.path.at(-1).az)}`,`, ${Math.max(1,Math.round((Wt.to-Wt.from)/Hi))} Minuten lang, von ${na(Wt.path[0].az)} nach ${na(Wt.path.at(-1).az)}`),"y"),xe.setAttribute("position",new Tn(Wt.path.flatMap(at=>Lt(at.az,at.alt)),3)));let Te=V?.kp.filter(at=>at[0]*1e3>v.a-3*36e5&&at[0]*1e3<v.b).map(at=>at[1])||[];if(Te.length){let at=Math.max(...Te),Pt=Math.round(at);tt(Ot("Northern lights","Polarlichter"),at>=6.7?Ot(`possible, the index reaches ${Pt}`,`m\xF6glich, der Index erreicht ${Pt}`):at>=5.7?Ot(`a small chance, the index reaches ${Pt} of the 7 it takes`,`kleine Chance, der Index erreicht ${Pt} von n\xF6tigen 7`):Ot(`not expected, the index is ${Pt} and it takes 7`,`nicht zu erwarten, der Index ist ${Pt}, n\xF6tig sind 7`),at<5.7?"z":"")}let Me=ze(v);Me&&tt(Ot("More stars","Mehr Sterne"),`<button data-p="${Me.p.x},${Me.p.y},${dc(Me.p.n)}">${dc(Me.p.n)}</button>`+Ot(`, ${Math.round(Me.d)} km away, ${Fn(Me.n)}`,`, ${Math.round(Me.d)} km entfernt, ${Fn(Me.n)}`));let Le=cg(nt,N),he=at=>Le.find(Pt=>Pt.k===at),Re=at=>at.k==="full"?Ot(`full moon on ${ea(at.t)}`,`Vollmond am ${ea(at.t)}`):at.k==="rain"?Ot(`shooting stars around ${ea(at.t)}`,`Sternschnuppen um den ${ea(at.t)}`):at.k==="sun"?Ot(`the sun ${Math.round(at.part*100)}% covered on ${mg(at.t)}`,`die Sonne zu ${Math.round(at.part*100)}% verdeckt am ${mg(at.t)}`):"";tt(Ot("Coming up","Demn\xE4chst"),["rain","full","sun"].map(he).filter(Boolean).sort((at,Pt)=>at.t-Pt.t).map(Re).join(", "),"x"),zt("facts").innerHTML=`<dl>${z.join("")}</dl>`}let $t=null,In=v=>v.path[v.path.length>>1].az;function ze(v){let A=v.L.filter((W,bt)=>bt%6===3&&W.sun<-9&&(v.i||W.t>nt-20*Hi));if(!A.length)return null;let N=A.map(W=>ig(y,hc(W.t,L.o))),z=A.map(W=>cr(W.t,L.o)),tt=W=>{W.mu??=K(W.x,W.y);let bt=0;for(let ct=0;ct<A.length;ct++){let Ct=Jt(W.x,W.y,A[ct].t)??0,Wt=N[ct](Gr(W.mu,z[ct],x,gt).L)*(H?1:1-Ct);Wt>bt&&(bt=Wt)}return bt},ft=Math.max(tt({x:L.x,y:L.y}),12),Z=[];if(gt&&H)return null;for(let W of[...X,...$]){let bt=Math.hypot(W.x-L.x,W.y-L.y);if(bt<4||bt>75)continue;let ct=tt(W);ct>ft*2.4&&ct>90&&Z.push({p:W,d:bt,n:ct})}if(!Z.length)return null;let pt=Math.max(...Z.map(W=>W.n));return Z.filter(W=>W.n>pt*.55).sort((W,bt)=>W.d-(W.p.spot?9:0)-bt.d+(bt.p.spot?9:0))[0]}zt("facts").onclick=zt("why").onclick=zt("num").onclick=v=>{if(v.target.closest("#ask")){zt("how").showModal(),zt("how").scrollTop=0;return}let A=v.target.closest("[data-n]");if(A)return Mn(+A.dataset.n);let N=v.target.closest("[data-p]");if(N){let[tt,ft,Z]=N.dataset.p.split(",");return li(+tt,+ft,Z,{town:!0})}let z=v.target.closest("[data-t]");if(z){if($r(),Pe(+z.dataset.t),z.dataset.a){let[tt,ft]=z.dataset.a.split(",").map(Number);yc(tt,ft),Gt||(Ns.aim=!0,Ns())}us()&&U.scrollIntoView({behavior:yf?"auto":"smooth",block:"center"})}},window.first=()=>"";let ni=()=>{if(fc||!L)return;let v=[];L.n==="Z\xFCrich"&&L.town||v.push(`at=${L.x.toFixed(2)},${L.y.toFixed(2)},${encodeURIComponent(L.n)}`),Gt&&v.push("up"),gt&&v.push("dark"),H&&v.push("clear"),history.replaceState(null,"",v.length?"#"+v.join("&"):location.pathname+location.search)},wn=(v,A)=>$.reduce((N,z)=>{let tt=Math.hypot(z.x-v,z.y-A)-Math.min(2,z.pop/4e4);return tt<N[0]?[tt,z]:N},[1e9,null])[1],Xr=async(v,A)=>{try{return+(await(await fetch(`https://api3.geo.admin.ch/rest/services/height?easting=${(26e5+v*1e3).toFixed(0)}&northing=${(12e5+A*1e3).toFixed(0)}&sr=2056`,{signal:AbortSignal.timeout(1500)})).json()).height||null}catch{return null}};async function li(v,A,N,z={}){let tt=++Yt,ft=wn(v,A);wc();let Z=z.h||(z.town?m.alt(v,A):await Xr(v,A)||m.alt(v,A));if(tt===Yt){if(L=st({x:v,y:A,h:Z,n:N?N.split(",")[0]:Ot(`Near ${ft.n}`,`Bei ${ft.n}`),town:!!z.town}),zt("q").value=L.n,zt("q").blur(),z.quiet||(document.title=Ot(`The night sky ${ce()} tonight`,`Der Sternenhimmel ${ce()} heute Nacht`)),Wi(z.quiet),Gt){if(zt("fade").classList.add("on"),await hs().catch(()=>{}),tt!==Yt)return;zt("fade").classList.remove("on")}else z.quiet||(yi=!1,Ie=ds(L));z.quiet||ni(),Vt=3}}function Wi(v){Mt=[0,1,2,3,4].map(ee),te.now=v,Pe(ne(Mt[ht]).t),te.now=!1,yn(),fn()}function Pe(v){let A=Mt[ht];yt=Ve(v,A.a,A.b),jt(),Xe(),kh()}function Mn(v){$r(),ht=Ve(v,0,4),Pe(ne(Mt[ht]).t),yn(),fn()}function On(v){let A=Mt.length&&Math.abs(yt-ne(Mt[ht]).t)<11*Hi;v==="dark"?(gt=!gt,zt("lights").setAttribute("aria-pressed",gt),zt("lights").lastElementChild.textContent=gt?Ot("Switch the lights back on","Lichter wieder einschalten"):Ot("Switch off all the lights","Alle Lichter ausschalten"),mt.wave.value.x=L.x,mt.wave.value.y=-L.y,mt.inout2.value.set(gt?0:1,gt?1:0),J=Yn?9999:0):(H=!H,zt("clouds").setAttribute("aria-pressed",H),zt("clouds").lastElementChild.textContent=H?Ot("Bring the clouds back","Wolken zur\xFCckholen"):Ot("Take away the clouds","Wolken wegschieben")),A&&!Ds&&(yt=ne(Mt[ht]).t),jt(),Xe(),kh(),yn(),fn(),ni(),Vt=3}zt("lights").onclick=()=>On("dark"),zt("clouds").onclick=()=>On("clear");let tn=(v,A,N,z,tt,ft)=>{v.beginPath(),v.arc(A,N,z,0,hr),v.fillStyle="rgba(242,200,105,.13)",v.fill();let Z=1-2*tt;v.beginPath(),v.arc(A,N,z,-Math.PI/2,Math.PI/2,!ft),v.ellipse(A,N,Math.abs(Z)*z,z,0,Math.PI/2,-Math.PI/2,ft?Z>0:Z<0),v.fillStyle="#f2c869",v.fill()};function fn(){let v=zt("nights");v.children.length||(v.innerHTML=Mt.map((A,N)=>`<button data-i="${N}"><small></small><canvas></canvas><b></b></button>`).join(""),v.onclick=A=>{let N=A.target.closest("[data-i]");N&&Mn(+N.dataset.i)}),Mt.forEach((A,N)=>{let z=v.children[N],tt=z.children[1],ft=ne(A),Z=Hr(Kt(ft)),pt=H?0:ft.c,W=Math.min(2,devicePixelRatio||1),bt=tt.clientWidth||62;z.setAttribute("aria-pressed",N===ht),z.children[0].textContent=N?`${yS(A.a).replace(".","")} ${MS(A.a)}`:Ot("Tonight","Heute"),z.children[2].textContent=Z.toLocaleString(pc),z.setAttribute("aria-label",Ot(`${N?ea(A.a):"Tonight"}, up to ${Z} stars`,`${N?ea(A.a):"Heute Nacht"}, bis zu ${Z} Sterne`)),tt.width=tt.height=bt*W;let ct=tt.getContext("2d");ct.scale(W,W);let Ct=bt/2;ct.beginPath(),ct.arc(Ct,Ct,Ct-1.5,0,hr);let Wt=ct.createRadialGradient(Ct,Ct*.7,2,Ct,Ct,Ct);Wt.addColorStop(0,"#26408f"),Wt.addColorStop(1,"#101f5c"),ct.fillStyle=Wt,ct.fill(),ct.save(),ct.clip();let Te=Math.min(26,Math.round(Math.sqrt(Z)*.9));for(let Le=0;Le<Te;Le++){let he=Le*2.39996+N,Re=(Ct-6)*Math.sqrt((Le+5)/32);ct.fillStyle=`rgba(255,232,170,${.55+.4*(Le*7%5)/5})`;let at=Le%6===0?1.5:.95;ct.beginPath(),ct.arc(Ct+Math.cos(he)*Re,Ct+Math.sin(he)*Re,at,0,hr),ct.fill()}let Me=A.L[A.L.length>>1];if(tn(ct,Ct,Ct,bt*.235,Me.lit,A.wax),pt>.3){ct.globalAlpha=.55+.4*pt;for(let[Le,he,Re,at]of[[-.34,.52,.3,"#8f9cc4"],[.36,.5,.27,"#8f9cc4"],[.02,.38,.33,"#b9c3de"],[-.62,.66,.28,"#a4b0d2"],[.66,.66,.28,"#a4b0d2"]])ct.fillStyle=at,ct.beginPath(),ct.arc(Ct+Le*Ct,Ct+he*Ct+(1-pt)*10,Re*Ct,0,hr),ct.fill();ct.fillStyle="#a4b0d2",ct.fillRect(0,Ct*1.62+(1-pt)*10,bt,Ct),ct.globalAlpha=1}ct.restore(),ct.beginPath(),ct.arc(Ct,Ct,Ct-1.2,0,hr),ct.strokeStyle=N===ht?"#f2c869":"rgba(242,200,105,.5)",ct.lineWidth=N===ht?2:1.2,ct.stroke()})}let Je=zt("line"),An=0,ii=1,zh=v=>An+(ii-An)*(v-Mt[ht].a)/(Mt[ht].b-Mt[ht].a),Bh=v=>Mt[ht].a+(Mt[ht].b-Mt[ht].a)*Ve((v-An)/(ii-An));function kh(){let v=Je.clientWidth,A=Je.clientHeight,N=Math.min(2,devicePixelRatio||1);if(!v||!Mt.length)return;(Je.width!==Math.round(v*N)||Je.height!==Math.round(A*N))&&(Je.width=Math.round(v*N),Je.height=Math.round(A*N));let z=Je.getContext("2d"),tt=Mt[ht],ft=tt.L,Z=us();z.setTransform(N,0,0,N,0,0),z.clearRect(0,0,v,A),An=Z?20:22,ii=v-(Z?20:34);let pt=A-34,W=32,bt=he=>pt-(pt-W-8)*Math.sqrt(Ve(he/1150)),ct=z.createLinearGradient(An,0,ii,0);ft.forEach((he,Re)=>{if(Re%3&&Re!==ft.length-1)return;let at=Qo(-17,1,he.sun),le=((Se,rn)=>Se.map((De,cn)=>Jn(De,rn[cn],at)))([17,28,78],at>.5?[150,118,128]:[96,92,146]);ct.addColorStop(Re/(ft.length-1),`rgb(${le.map(Math.round)})`)}),z.fillStyle=ct,z.beginPath(),z.roundRect(An,W,ii-An,pt-W,3),z.fill(),z.save(),z.clip();let Ct=(he,Re)=>{z.beginPath(),z.moveTo(An,pt),ft.forEach(at=>z.lineTo(zh(at.t),bt(he(at)))),z.lineTo(ii,pt),z.closePath(),z.fillStyle=Re,z.fill()};if(H||Ct(he=>gt?he.off:he.on,"rgba(242,200,105,.22)"),Ct(Kt,"#f2c869"),!H&&ft.some(he=>he.c!=null))for(let[he,Re,at,Pt]of[[0,.28,1,37],[5,.4,.6,29]]){let le=De=>{let cn=Vh(Bh(Ve(De,An,ii))).c??0;return cn<.06?-9:at*(4+26*cn)+5*Math.sin(De*.043+he)*cn};z.beginPath(),z.moveTo(An-30,W-12);let Se=An-30,rn=0;for(z.lineTo(Se,W+le(Se));Se<ii+20;){let De=Pt*(.72+.5*Math.abs(Math.sin(rn*1.7+he))),cn=Vh(Bh(Ve(Se+De/2,An,ii))).c??0;z.quadraticCurveTo(Se+De/2,W+le(Se+De/2)+(cn<.06?0:5+11*cn),Se+De,W+le(Se+De)),Se+=De,rn++}z.lineTo(Se,W-12),z.closePath(),z.fillStyle=`rgba(178,190,222,${Re})`,z.fill()}z.restore(),z.font="500 14.500px Jost,sans-serif",z.textBaseline="alphabetic",z.fillStyle="#b3bddf",z.textAlign="center";let Wt=zh(yt);for(let he=Math.ceil(tt.a/36e5)*36e5;he<tt.b;he+=36e5){let Re=parseInt(gg(he)),at=zh(he);Re%(Z?3:2)||at<An+62||at>ii-62||(z.fillRect(at-.5,pt,1,5),z.fillText(Ot(`${String(Re).padStart(2,"0")}:00`,`${Re} Uhr`),at,pt+21))}z.textAlign="left",z.fillText(qe(tt.a),An,pt+21),z.textAlign="right",z.fillText(qe(tt.b),ii,pt+21),z.fillStyle="#f8f1e0",z.fillRect(Wt-1,W-7,2,pt-W+7),z.beginPath(),z.arc(Wt,bt(Kt(Vh(yt))),5.5,0,hr),z.fill(),z.strokeStyle="#101c4a",z.lineWidth=2,z.stroke(),z.font="600 16px Jost,sans-serif";let Te=qe(yt),Me=z.measureText(Te).width;z.textAlign="left";let Le=Ve(Wt-Me/2,An,ii-Me);if(z.fillText(Te,Le,W-12),z.font="400 14.500px Jost,sans-serif",z.fillStyle="#b3bddf",!Z){let he=Ot("Sunset","Sonnenuntergang"),Re=Ot("Sunrise","Sonnenaufgang");Le>An+130&&z.fillText(he,An,W-12),z.textAlign="right",Le+Me<ii-130&&z.fillText(Re,ii,W-12)}Je.setAttribute("aria-valuemin",0),Je.setAttribute("aria-valuemax",ft.length-1),Je.setAttribute("aria-valuenow",Math.round((yt-tt.a)/(tt.b-tt.a)*(ft.length-1))),Je.setAttribute("aria-valuetext",Te)}let Vh=v=>{let A=Mt[ht],N=Ve((v-A.a)/(A.b-A.a)*(A.L.length-1),0,A.L.length-1.001),z=N|0,tt=N-z,ft=A.L[z],Z=A.L[z+1],pt=W=>ft[W]==null||Z[W]==null?null:Jn(ft[W],Z[W],tt);return{on:pt("on"),off:pt("off"),c:pt("c")}};{let v=!1,A=N=>{$r(),Pe(Bh(N.clientX-Je.getBoundingClientRect().left))};Je.onpointerdown=N=>{L&&(v=!0,Je.setPointerCapture(N.pointerId),te.now=!0,A(N))},Je.onpointermove=N=>{v&&A(N)},Je.onpointerup=Je.onpointercancel=()=>{v=!1,te.now=!1},Je.onkeydown=N=>{let z={ArrowLeft:-10,ArrowRight:10,ArrowDown:-10,ArrowUp:10,PageDown:-60,PageUp:60}[N.key];z&&(N.preventDefault(),$r(),Pe(yt+z*Hi))}}let Ds=!1,$r=()=>{Ds&&(Ds=!1,te.now=!1,zt("play").classList.remove("on"),zt("play").setAttribute("aria-label",Ot("Play the night","Die Nacht abspielen")))};zt("play").onclick=()=>{if(Ds)return $r();let v=Mt[ht];yt>v.b-20*Hi&&Pe(v.a),Ds=!0,te.now=!0,zt("play").classList.add("on"),zt("play").setAttribute("aria-label",Ot("Pause","Anhalten"))};let Sn=1,je=1,fr=500,zn=new et,sa=null,yi=!1,qi={x:60,z:15,d:400,a:0,e:33},Ie={...qi},We={...qi},us=()=>innerWidth<=860,Yr=()=>us()||vf?0:440,ra=()=>us()||vf?0:zt("band").offsetHeight,Gh=(v,A)=>-(v*v+A*A)/12742,Hh=v=>{let A=v.a*bn,N=v.e*bn,z=(v.y||0)+Gh(v.x,v.z);xt.position.set(v.x+v.d*Math.cos(N)*Math.sin(A),z+v.d*Math.sin(N),v.z+v.d*Math.cos(N)*Math.cos(A)),xt.near=v.d*.1,xt.far=v.d*2+2500,xt.lookAt(v.x,z,v.z),xt.updateProjectionMatrix(),xt.updateMatrixWorld()},Wh=(v,A,N)=>(zn.set(v,A+Gh(v,N),N).project(xt),[(zn.x+1)/2*Sn,(1-zn.y)/2*je,zn.z]),_g=(v,A,[N,z,tt,ft])=>{let Z=ft,pt=Sn-z,W=N,bt=je-tt,ct={...A},Ct=40,Wt=3e3,Te=Me=>{ct.d=Me;let Le,he;for(let Re=0;Re<9;Re++){Hh(ct);let at=1e9,Pt=-1e9,le=1e9,Se=-1e9;for(let De of v){let[cn,ui]=Wh(...De);at=Math.min(at,cn),Pt=Math.max(Pt,cn),le=Math.min(le,ui),Se=Math.max(Se,ui)}let rn=2*Me*Math.tan(xt.fov*bn/2)/je;ct.x+=((at+Pt)/2-(Z+pt)/2)*rn,ct.z+=((le+Se)/2-(W+bt)/2)*rn/Math.sin(ct.e*bn)*.9,Le=Pt-at,he=Se-le}return Le<=pt-Z&&he<=bt-W};for(let Me=0;Me<17;Me++){let Le=Math.sqrt(Ct*Wt);Te(Le)?Wt=Le:Ct=Le}return Te(Wt),Hh(We),{...ct}},vg=()=>{let v=[];for(let A of e)for(let N=0;N<A.length;N+=14){let z=A[N][0]/1e3,tt=A[N][1]/1e3;v.push([z,m.mid1(z,tt)*.0028,-tt])}return v},oa=(v,A)=>{let N=(A-v)%360;return N>180&&(N-=360),N<-180&&(N+=360),v+N},ds=v=>({x:v.x,z:-v.y-2,y:1,d:us()?150:165,a:0,e:38});function _c(){if(Sn=U.clientWidth,je=U.clientHeight,!Sn||!je)return;let v=Math.min(devicePixelRatio||1,2,Math.sqrt((Wr?24e5:5e6)/(Sn*je)));ye.setPixelRatio(v),ye.setSize(Sn,je,!1),mt.dpr.value=v*(Wr?.9:1);for(let tt of[xt,pe])tt.aspect=Sn/je,tt.setViewOffset(Sn,je,-Yr()/2,ra()/2,Sn,je);let A=zt("over"),N=Math.min(2,devicePixelRatio||1);A.width=Sn*N,A.height=je*N;let z=us();xt.fov=z?50:46,Object.assign(qi,_g(vg(),{...qi,e:z?36:29},vf?[je*.32,40,40,40]:z?[je*.28,10,je*.06,10]:[Math.max(170,je*.27),44,ra()+26,Yr()+30])),fr=qi.d,!yi&&!Gt&&(Ie=L&&ds.on?ds(L):{...qi}),_c.did||(We={...qi}),_c.did=1,kh(),fn(),Vt=3,Ae=""}let qh=(v,A)=>m.mid1(v,A)*ie,vc=()=>{Ie.d=Ve(Ie.d,34,fr*1.25),Ie.e=Ve(Ie.e,13,82),Ie.x=Ve(Ie.x,-110,230),Ie.z=Ve(Ie.z,-95,125)},Mf=(v,A)=>{zn.set(v/Sn*2-1,1-A/je*2,.5).unproject(xt).sub(xt.position)},Xh=(v,A)=>{Mf(v,A);let N=-(xt.position.y-1.2)/zn.y;return N>0&&N<2500?[xt.position.x+zn.x*N,xt.position.z+zn.z*N]:null},Sf=(v,A)=>{if(Mf(v,A),zn.normalize(),zn.y>=0)return null;let N=xt.position,z=Math.max(0,(4700*ie+1-N.y)/zn.y),tt=(-12-N.y)/zn.y,ft=z,Z=(tt-z)/240,pt=W=>{let bt=N.x+zn.x*W,ct=N.z+zn.z*W;return N.y+zn.y*W<qh(bt,-ct)+Gh(bt,ct)};for(let W=0;W<240;W++){let bt=ft+Z;if(pt(bt)){let ct=ft,Ct=bt;for(let Wt=0;Wt<8;Wt++){let Te=(ct+Ct)/2;pt(Te)?Ct=Te:ct=Te}return[N.x+zn.x*Ct,-(N.z+zn.z*Ct)]}ft=bt}return null},Ze={az:180,al:24,f:74},an={...Ze},yg=()=>an.f/2*(je-ra())/je,yc=(v,A)=>{an.az=oa(an.az,v);let N=yg();an.al=A<2*N-14?N-7:A-N+9},Mg=()=>{let v=G.pl.filter(A=>A.alt>14&&A.alt<60).sort((A,N)=>A.mag-N.mag)[0];v&&G.a.sun<-6?yc(v.az,v.alt):G.a.moon>12&&G.a.moon<60?yc(G.a.moonAz,G.a.moon):yc(180,40)},aa=0;async function Ns(){if(Gt||!L)return;let v=++aa,A=zt("go");A.disabled=!0;let N=!0,z=hs().catch(tt=>{console.warn(tt),N=!1});if(Yn||(yi=!0,Ie={x:L.x,z:-L.y,y:L.h*ie,d:13,a:oa(We.a,180-an.az),e:11},await new Promise(tt=>setTimeout(tt,1500))),zt("fade").classList.add("on"),await Promise.all([z,new Promise(tt=>setTimeout(tt,Yn?0:390))]),A.disabled=!1,v===aa){if(!N)return zt("fade").classList.remove("on"),Mc();Gt=!0,zt("page").classList.add("up"),A.textContent=Ot("Back to the map","Zur\xFCck zur Karte"),Ns.aim||Mg(),Ns.aim=!1,Object.assign(Ze,an),Yn||(Ze.al=an.al-22),zt("pins").hidden=!0,zt("flag").hidden=!0,zt("tip").hidden=!0,zt("all").hidden=!0,me.setAttribute("aria-label",Ot("The night sky from here. Look around with the arrow keys, plus and minus.","Der Nachthimmel von hier. Mit den Pfeiltasten umsehen, plus und minus.")),Ge(),ni(),Vt=3,requestAnimationFrame(()=>requestAnimationFrame(()=>zt("fade").classList.remove("on")))}}function Mc(){let v=++aa;zt("fade").classList.add("on"),setTimeout(()=>{v===aa&&(Gt=!1,zt("page").classList.remove("up"),zt("go").textContent=Ot("Stand there and look up","Stell dich hin und schau hoch"),zt("pins").hidden=!1,zt("over").getContext("2d").clearRect(0,0,9999,9999),yi=!1,ds.on=!0,Ie=ds(L),We={...Ie,d:40,e:16,a:0},Yn&&(We={...Ie}),Ge(),ni(),Vt=3,zt("fade").classList.remove("on"))},Yn?0:390)}zt("go").onclick=()=>{Gt?Mc():Ns(),us()&&U.scrollIntoView({behavior:yf?"auto":"smooth",block:"center"})},addEventListener("keydown",v=>{v.key==="Escape"&&Gt&&!zt("how").open&&document.activeElement!==zt("q")&&Mc()});let Us=new Map,bf=!1,ca=0,pr=null,Sc=v=>{let A=U.getBoundingClientRect();return[v.clientX-A.left,v.clientY-A.top]};me.oncontextmenu=v=>v.preventDefault(),me.onpointerdown=v=>{me.setPointerCapture(v.pointerId),Us.set(v.pointerId,Sc(v)),bf=v.button===2||v.shiftKey||v.ctrlKey,ca=0,pr=null,me.classList.add("drag"),Jh(null)},me.onpointermove=v=>{let A=Us.get(v.pointerId),N=Sc(v);if(!A){sa=v.pointerType==="mouse"?N:null,Vt=Math.max(Vt,1);return}let z=N[0]-A[0],tt=N[1]-A[1];if(Us.size===1&&(ca+=Math.abs(z)+Math.abs(tt),ca>4))if(Gt){let ft=Ze.f/je;an.az-=z*ft/Math.max(.35,Math.cos(Ze.al*bn)),an.al=Ve(an.al+tt*ft,-14,88),Ze.az=oa(an.az,Ze.az)}else if(yi=!0,bf)Ie.a-=z*.28,Ie.e+=tt*.22;else{let ft=Xh(...A),Z=Xh(...N);if(ft&&Z)for(let pt of[Ie,We])pt.x+=Ve(ft[0]-Z[0],-We.d*.4,We.d*.4),pt.z+=Ve(ft[1]-Z[1],-We.d*.4,We.d*.4)}if(A[0]=N[0],A[1]=N[1],Us.size===2){ca=99;let[ft,Z]=[...Us.values()],pt=Math.hypot(ft[0]-Z[0],ft[1]-Z[1]),W=Math.atan2(Z[1]-ft[1],Z[0]-ft[0]);if(pr)if(Gt)an.f=Ve(an.f*pr[0]/pt,18,95);else{yi=!0,Ie.d*=pr[0]/pt;let bt=W-pr[1];bt>3&&(bt-=2*Math.PI),bt<-3&&(bt+=2*Math.PI),Ie.a+=bt/bn}pr=[pt,W]}vc()},me.onpointerup=me.onpointercancel=v=>{if(Us.delete(v.pointerId),pr=null,Us.size||me.classList.remove("drag"),!Gt&&ca<=5&&v.type==="pointerup"){let A=Sf(...Sc(v));A&&O(...A)&&(ds.on=!0,li(A[0],A[1]))}},me.onpointerleave=()=>{sa=null,Jh(null)},me.addEventListener("wheel",v=>{v.preventDefault();let A=Ve(v.deltaY*(v.deltaMode?24:1),-160,160)*(v.ctrlKey?.009:.0022);if(Gt){an.f=Ve(an.f*Math.exp(A),18,95);return}yi=!0;let N=Xh(...Sc(v)),z=Ie.d;if(Ie.d*=Math.exp(A),vc(),N){let tt=1-Ie.d/z;Ie.x+=(N[0]-Ie.x)*tt,Ie.z+=(N[1]-Ie.z)*tt,vc()}},{passive:!1});let Sg=()=>{yi=!1,ds.on=!1,Ie={...qi},Vt=3};zt("all").onclick=Sg,me.onkeydown=v=>{let A={ArrowLeft:[-1,0,0],ArrowRight:[1,0,0],ArrowUp:[0,-1,0],ArrowDown:[0,1,0],"+":[0,0,-1],"=":[0,0,-1],"-":[0,0,1]}[v.key];if(A){if(v.preventDefault(),Gt){an.az+=A[0]*Ze.f*.12,an.al=Ve(an.al-A[1]*Ze.f*.1,-14,88),an.f=Ve(an.f*(1+A[2]*.15),18,95);return}yi=!0,Ie.x+=A[0]*Ie.d*.05,Ie.z+=A[1]*Ie.d*.05,Ie.d*=1+A[2]*.15,vc()}},wS();let Jr=0,hi=[],bc=0,$h=0,wc=()=>{zt("sug").hidden=!0,zt("q").setAttribute("aria-expanded","false")},Ac=()=>{zt("sug").innerHTML=hi.map((v,A)=>`<li role="option" id="o${A}" aria-selected="${A===Jr}" data-i="${A}">${dc(v.addr||v.n)}<span>${v.addr?v.kind:xS[v.k]}</span></li>`).join("")||`<li class="none">${Ot("No place with this name","Kein Ort mit diesem Namen")}</li>`,zt("sug").hidden=!1,zt("q").setAttribute("aria-expanded","true")},mr=Ot("Mountain","Berg"),wf=Ot("Hill","H\xFCgel"),Yh="Pass",Af=Ot("Address","Adresse"),bg=(v,A)=>v.startsWith(A)||v.includes(" "+A)||v.includes("-"+A)||v.includes("/"+A),wg=v=>$.map(A=>[A,Pi(A.n)]).filter(([,A])=>bg(A,v)).sort((A,N)=>N[1].startsWith(v)-A[1].startsWith(v)||N[0].pop-A[0].pop).slice(0,5).map(A=>A[0]),Tf={Hauptgipfel:mr,Gipfel:mr,"Alpiner Gipfel":mr,Haupthuegel:wf,Huegel:wf,Pass:Yh,Strassenpass:Yh,Felskopf:mr,Aussichtspunkt:Ot("Viewpoint","Aussichtspunkt")},Ef=v=>{let A=v.attrs.label.match(/<i>(.*?)<\/i>/)?.[1]||"";return Tf[A]&&A!=="Aussichtspunkt"||/gipfel|berg|horn/i.test(A)?0:A==="Aussichtspunkt"?1:A==="Ort"?2:3},Ag=async(v,A)=>{try{let N=async W=>(await(await fetch("https://api3.geo.admin.ch/rest/services/api/SearchServer?type=locations&lang=de&origins="+W+"&sr=2056&limit=8&searchText="+encodeURIComponent(v))).json()).results||[],[z,tt]=await Promise.all([/\d/.test(v)||v.length>6?N("address"):[],/\d/.test(v)?[]:N("gazetteer")]);if(A!==bc)return;let ft=new Set(hi.map(W=>Pi(W.n||""))),Z=[];for(let{attrs:W}of[...tt.sort((bt,ct)=>Ef(bt)-Ef(ct)),...z]){let bt=W.label.match(/<i>(.*?)<\/i>/)?.[1],ct=W.origin==="gazetteer"?Tf[bt]||(/gipfel|berg|horn/i.test(bt||"")?mr:/pass/i.test(bt||"")?Yh:/see/i.test(bt||"")?Ot("Lake","See"):Ot("Place","Ort")):Af,Ct=(W.origin==="gazetteer"?W.label.match(/<b>(.*?)<\/b>/)?.[1]||"":W.label.replace(/ #/,"").replace(/ ?<b>/,", ")).replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim().replace(/^((?:(?:Monte?|Piz|Pizzo|Cima|Punta|Pass|Passo|Col|Lago|Lac|Lai|Lej|Val|Vadret|Glacier|Le|La|Les|St\.)(?: (?:della|del|dal|de|la|di|da|dla|dal|il))* )?\S+) .*\|.*$/,"$1"),Wt=(W.y-26e5)/1e3,Te=(W.x-12e5)/1e3;!Ct||ct===Af&&!/\d/.test(v)&&!Pi(Ct).startsWith(Pi(v))||/bahn|lift|strasse|areal|gebaeude|platz|station/i.test(bt||"")||/^(pass|alp|val|piz)$/i.test(Ct)||ft.has(Pi(Ct))||!q(Wt,Te)||(ft.add(Pi(Ct)),Z.push({addr:Ct,kind:ct,x:Wt,y:Te}))}let pt=Pi(v);Z.sort((W,bt)=>(Pi(bt.addr)===pt)-(Pi(W.addr)===pt)||Pi(bt.addr).startsWith(pt)-Pi(W.addr).startsWith(pt)||(bt.kind===mr)-(W.kind===mr)),hi=[...hi.filter(W=>!W.addr),...Z].slice(0,8),document.activeElement===zt("q")&&Ac()}catch{A===bc&&!hi.length&&Ac()}},Rf=()=>{let v=zt("q").value.trim(),A=Pi(v),N=++bc;if(clearTimeout($h),!A)return wc();Jr=0,hi=wg(A);let z=v.length>2;z&&($h=setTimeout(()=>Ag(v,N),260)),(hi.length||!z)&&Ac()},Cf=v=>{bc++,clearTimeout($h),ds.on=!0,li(v.x,v.y,v.addr||v.n,{town:!v.addr})};zt("q").oninput=Rf,zt("q").onfocus=()=>{L&&zt("q").value===L.n&&(zt("q").placeholder=L.n,zt("q").value="")},zt("q").onblur=()=>setTimeout(()=>{document.activeElement!==zt("q")&&L&&(zt("q").value=L.n,wc())},150),zt("q").onkeydown=v=>{if(v.key==="Escape")return wc(),zt("q").blur();if(v.key==="Enter"){v.preventDefault(),zt("sug").hidden&&Rf(),hi[Jr]&&zt("q").value.trim()&&Cf(hi[Jr]);return}zt("sug").hidden||!hi.length||(v.key==="ArrowDown"||v.key==="ArrowUp")&&(v.preventDefault(),Jr=(Jr+(v.key==="ArrowDown"?1:-1)+hi.length)%hi.length,Ac())},zt("me").onsubmit=v=>v.preventDefault(),zt("sug").onpointerdown=v=>v.preventDefault(),zt("sug").onclick=v=>{let A=v.target.closest("[data-i]");A&&Cf(hi[+A.dataset.i])};let Tg=pg.map(v=>$.find(A=>A.n===v)).filter(Boolean),Tc=new Map,Eg=v=>Math.hypot(v.x-mt.wave.value.x,v.y+mt.wave.value.y)<J-20?gt:!gt,Rg=v=>{let A=J>900?gt:Eg(v),N=`${Math.round(yt/12e4)}${A}${H}${!!V}`;return v.vk!==N&&(v.vk=N,v.v=Fn(It(st(v),yt,A,H).n)),v.v};function Jh(v){let A=zt("tip"),N=v&&!Gt&&!Ds&&Sf(...v);if(!(N&&O(...N))){A.hidden=!0;return}let tt=st({x:N[0],y:N[1]}),ft=It(tt,yt,gt,H),Z=Hr(ft.n);A.innerHTML=`<b>${Z===1?Ot("1 star","1 Stern"):Ot(`${Fn(ft.n)} stars`,`${Fn(ft.n)} Sterne`)}</b>${Ot("Near","Bei")} ${dc(wn(...N).n)}, ${Math.round(tt.h/10)*10} m`,A.hidden=!1;let pt=U.getBoundingClientRect(),W=A.offsetWidth;A.style.transform=`translate(${Ve(pt.left+v[0]+16,8,innerWidth-W-8).toFixed()}px,${Ve(pt.top+v[1]-A.offsetHeight-14,6,innerHeight-70).toFixed()}px)`}function Cg(){let v=us(),A=Yr(),N=je-ra(),z=new Set,tt=[[zt("cap").offsetLeft-6,zt("cap").offsetTop-4,zt("cap").offsetLeft+zt("cap").offsetWidth+6,zt("cap").offsetTop+zt("cap").offsetHeight+4]];if(v&&!zt("all").hidden&&tt.push([Sn-150,0,Sn,56]),L){let[Z,pt]=Wh(L.x,qh(L.x,L.y),-L.y),W=zt("flag");W.hidden=!1,W.style.transform=`translate(${Z.toFixed(1)}px,${pt.toFixed(1)}px)`;let bt=`${L.n} ${Fn(G.n)}`;W.children[1].textContent!==bt&&(W.children[1].textContent=bt);let ct=W.children[1].offsetWidth/2+5;tt.push([Z-ct,pt-70,Z+ct,pt-30],[Z-8,pt-34,Z+8,pt+8])}else zt("flag").hidden=!0;let ft=We.d<fr*.6?$.filter(Z=>!pg.includes(Z.n)&&Math.hypot(Z.x-We.x,Z.y+We.z)<We.d*.42).sort((Z,pt)=>pt.pop-Z.pop).slice(0,14):[];for(let Z of[...Tg.slice(0,v?15:40),...ft]){if(L&&Math.hypot(Z.x-L.x,Z.y-L.y)<3)continue;let[pt,W,bt]=Wh(Z.x,qh(Z.x,Z.y),-Z.y);if(bt>1||pt<A+8||pt>Sn-8||W<80&&!v||W<10||W>N-10)continue;let ct=Rg(Z),Ct=(Z.n.length+ct.length)*7.9+22,Wt=at=>tt.some(Pt=>at[0]<Pt[2]&&at[2]>Pt[0]&&at[1]<Pt[3]&&at[3]>Pt[1])||at[0]<A||at[2]>Sn-4,Te=[pt-6,W-12,pt+Ct,W+12],Me=[pt-Ct,W-12,pt+6,W+12],Le=Wt(Te);if(Le&&Wt(Me))continue;tt.push(Le?Me:Te),z.add(Z);let he=Tc.get(Z);he||(he=document.createElement("div"),he.innerHTML=`<i></i><span>${dc(Z.n.replace("/Bienne",""))}<b></b></span>`,zt("pins").append(he),Tc.set(Z,he));let Re=he.children[1].children[0];Re.textContent!==ct&&(Re.textContent=ct),he.className!==(Le?"l":"")&&(he.className=Le?"l":""),he.style.transform=`translate(${pt.toFixed(1)}px,${W.toFixed(1)}px)`}for(let[Z,pt]of Tc)z.has(Z)||(pt.remove(),Tc.delete(Z))}let la=new et,Fs=v=>(la.set(v[0],v[1],v[2]).multiplyScalar(50).project(pe),la.z>1||la.z<-1?null:[(la.x+1)/2*Sn,(1-la.y)/2*je]),Os=v=>{let A=pe.getWorldDirection(new et);return A.x*v[0]+A.y*v[1]+A.z*v[2]>.2},Zh=v=>{if(!ci)return 0;let A=(v%360+360)%360/360*_n;return ci[Math.round(A)%_n]};function Pg(){let v=zt("over"),A=v.getContext("2d"),N=v.width/Sn,z=[[0,0,Yr()-30,je]],tt=at=>z.some(Pt=>at[0]<Pt[2]&&at[2]>Pt[0]&&at[1]<Pt[3]&&at[3]>Pt[1]),ft=je-ra();if(A.setTransform(N,0,0,N,0,0),A.clearRect(0,0,Sn,je),!G||!Zn)return;let Z=mt.rot.value.elements,pt=at=>[Z[0]*at[0]+Z[3]*at[1]+Z[6]*at[2],Z[1]*at[0]+Z[4]*at[1]+Z[7]*at[2],Z[2]*at[0]+Z[5]*at[1]+Z[8]*at[2]],W=(at,Pt,le,Se,rn,De="left",cn=1)=>{A.font=rn;let ui=A.measureText(at).width,zs=De==="left"?Pt:De==="center"?Pt-ui/2:Pt-ui,gr=[zs-5,le-13,zs+ui+5,le+6];return tt(gr)||gr[2]<Yr()||gr[0]>Sn||le>ft-6||le<12?!1:(z.push(gr),A.globalAlpha=cn,A.fillStyle=Se,A.textAlign="left",A.shadowColor="rgba(5,10,30,.9)",A.shadowBlur=5,A.fillText(at,zs,le),A.shadowBlur=0,A.globalAlpha=1,!0)},bt=at=>Math.asin(Ve(at[1],-1,1))/bn>Zh(Math.atan2(at[0],-at[2])/bn)+.6,ct=1-.8*Qo(.4,.95,lt.cov.value),Ct=zt("cap");z.push([Ct.offsetLeft-6,Ct.offsetTop-2,Ct.offsetLeft+Ct.offsetWidth+6,Ct.offsetTop+Ct.offsetHeight+2]);let Wt=(at,Pt,le,...Se)=>W(at,Pt[0]+le,Pt[1]+5,...Se,"left",ct)||W(at,Pt[0]-le,Pt[1]+5,...Se,"right",ct)||W(at,Pt[0],Pt[1]-le-3,...Se,"center",ct)||W(at,Pt[0],Pt[1]+le+15,...Se,"center",ct),Te=lt.mdir.value.toArray(),Me=G.a.moon>Zh(G.a.moonAz)&&Os(Te)&&Fs(Te),Le=G.a.sun<-3?G.pl.filter(at=>at.alt>1&&at.mag<G.on.L+1&&bt(at.d)&&Os(at.d)).map(at=>[at,Fs(at.d)]).filter(at=>at[1]):[],he=Ht.size.value/Math.tan(Ze.f*bn/2)*je/2;Me&&z.push([Me[0]-he,Me[1]-he,Me[0]+he,Me[1]+he]);for(let[,at]of Le)z.push([at[0]-6,at[1]-6,at[0]+6,at[1]+6]);for(let[at,Pt]of Le)Wt(at.n,Pt,12,"#f2c869","600 16.500px Jost,sans-serif");if(Me&&Wt(Ot("Moon","Mond"),Me,he+7,"#f8f1e0","500 16px Jost,sans-serif"),$t){let at=yt>$t.from-9e4&&yt<$t.to+9e4;if(fe.visible=Math.abs(yt-($t.from+$t.to)/2)<25*Hi&&!mc.has("nolabels"),fe.visible){let Pt=$t.path[$t.path.length>>1],le=Lt(Pt.az,Pt.alt);if(Os(le)){let Se=Fs(le);Se&&W(Ot(`Space station, ${qe($t.from)}`,`Raumstation, ${qe($t.from)}`),Se[0]+10,Se[1]-9,"#f2c869","600 16px Jost,sans-serif")}if(at){let Se=$t.path.reduce((De,cn)=>Math.abs(cn.t-yt)<Math.abs(De.t-yt)?cn:De),rn=Fs(Lt(Se.az,Se.alt));rn&&Os(Lt(Se.az,Se.alt))&&(A.fillStyle="#fff",A.beginPath(),A.arc(rn[0],rn[1],4.5,0,hr),A.fill())}}}else fe.visible=!1;if(ai){let at=[];for(let le of ai){let Se=le[1]-L.x,rn=le[2]-L.y,De=Math.hypot(Se,rn);if(De<.6||De>150)continue;let cn=Math.atan2(Se,rn)/bn,ui=Math.atan((le[3]-500*.87/6371*De*De-L.h-6)/1e3/De)/bn;if(ui<.3||ui<Zh(cn)-.22)continue;let zs=Lt(cn,ui);Os(zs)&&at.push([ui+le[3]/2200+Math.min(3,(le[5]||0)/350),le,zs,De])}at.sort((le,Se)=>Se[0]-le[0]);let Pt=0;for(let[,le,Se,rn]of at){if(Pt>(us()?7:15))break;let De=Fs(Se);if(!De||De[0]<Yr()-10||De[0]>Sn||De[1]>ft)continue;let cn=De[1]-20;W(le[0],De[0],cn,"#dfe6fa","500 14.500px Jost,sans-serif","center",.92)&&(A.fillStyle="rgba(223,230,250,.6)",A.fillRect(De[0]-.5,cn+6,1,11),Pt++)}}let Re=Jn(G.off.L,G.on.L,M);if(G.a.sun<-6){for(let[at,Pt,le,Se]of _S){let rn=pt(Li(le,Se));if(rn[1]<.06||!bt(rn)||!Os(rn))continue;let De=Fs(rn);De&&W(Ot(at,Pt),De[0]+9,De[1]+5,"#dfe6fa","400 14.500px Jost,sans-serif","left",.85*ct)}for(let at of Zn){if(at.r>(Ze.f<45?3:2))continue;let Pt=pt(at.v);if(Pt[1]<.1||!bt(Pt)||!Os(Pt))continue;let le=Fs(Pt);le&&W(at.n,le[0],le[1],"#8fa2e0","500 15px Jost,sans-serif","center",.8*ct)}}for(let at=0;at<8;at++){let Pt=Lt(at*45,-3.2);if(!Os(Pt))continue;let le=Fs(Pt);le&&le[1]<ft-8&&W(Ot(["N","NE","E","SE","S","SW","W","NW"],["N","NO","O","SO","S","SW","W","NW"])[at],le[0],le[1],"#f2c869",`600 ${at%2?15:19}px Jost,sans-serif`,"center",at%2?.7:1)}}let Pf=performance.now(),If=0;function Lf(v){requestAnimationFrame(Lf);let A=Ve((v-Pf)/1e3,0,.05);if(Pf=v,document.hidden||!L)return;if(Ds){let pt=Mt[ht],W=yt+A*(pt.b-pt.a)/26;W>=pt.b?(Pe(pt.b),$r()):Pe(W)}J<999&&(J=Yn?9999:J+A*(90+J*1.1),J>999&&(J=9999),Vt=Math.max(Vt,2)),mt.wave.value.z=J;let N=gt?0:1,z=H?0:1;if((M!==N||B!==z)&&(M=Yn||Math.abs(M-N)<.004?N:Jn(M,N,1-Math.exp(-A*1.7)),B=Yn||Math.abs(B-z)<.004?z:Jn(B,z,1-Math.exp(-A*2.2)),Bt(),Vt=Math.max(Vt,2)),Gt){let pt=Yn?1:1-Math.exp(-A*7);Ze.az=oa(an.az,Ze.az),Ze.az=Jn(Ze.az,an.az,pt),Ze.al=Jn(Ze.al,an.al,Yn?1:1-Math.exp(-A*3.4)),Ze.f=Nh(Ze.f,an.f,pt),pe.fov=Ze.f,pe.position.set(0,0,0);let W=Lt(Ze.az,Ze.al);pe.up.set(0,1,0),pe.lookAt(W[0],W[1],W[2]),pe.updateProjectionMatrix(),pe.updateMatrixWorld(),lt.iPV.value.copy(pe.matrixWorld).multiply(pe.projectionMatrixInverse),Yn||(mt.tt.value+=A,Vt=Math.max(Vt,1)),mt.twk.value=Yn?0:1,mt.gain.value=Ve(Nh(1.25,.92,(Ze.f-20)/70),.8,1.3)*(je<520?.82:1);let bt=[Ze.az,Ze.al,Ze.f,yt,Sn,je,M,B].map(ct=>ct.toFixed(2)).join();if(bt!==Ae&&(Ae=bt,Vt=Math.max(Vt,2),Pg(),Ge()),Vt<=0)return;Vt--,ye.clear(),ye.render(de,pe);return}let tt=Yn?1:1-Math.exp(-A*(yi?11:3)),ft=aa&&Ie.d<14?1-Math.exp(-A*3.2):tt;We.a=oa(Ie.a,We.a);for(let pt of["x","z","a","e"])We[pt]=Jn(We[pt],Ie[pt],ft);We.y=Jn(We.y||0,Ie.y||0,ft),We.d=Nh(We.d,Ie.d,ft),ie=Nh(.0014,.0028,Qo(30,330,We.d)),mt.hu.value=ie,mt.px.value=We.d*.0011,Hh(We),mt.eye.value.copy(xt.position),mt.iPV.value.copy(xt.matrixWorld).multiply(xt.projectionMatrixInverse);{let pt=mt.iPV.value}let Z=[We.x,We.z,We.d,We.a,We.e].map(pt=>pt.toFixed(3)).join()+Sn+je;Z!==Ae&&(Ae=Z,Vt=Math.max(Vt,3)),sa&&!Us.size&&(Jh(sa),sa=null),!(Vt<=0)&&(Vt--,Yn||(mt.tt.value+=A),(!Ds&&J>999||v-If>70)&&(Cg(),If=v),zt("all").hidden=fc||!((yi||ds.on)&&(Math.abs(Ie.d-fr)>fr*.05||Math.hypot(Ie.x-qi.x,Ie.z-qi.z)>fr*.05||Math.abs(Ie.a)>8)),ye.clear(),ye.render(ge,xt))}let ha=Object.fromEntries(location.hash.slice(1).split("&").map(v=>v.split("=")).map(([v,A])=>[v,A??!0])),[ua,Ec,Ig]=String(ha.at||"").split(","),Kh=$.find(v=>v.n==="Z\xFCrich"),Rc=ua&&isFinite(+ua)&&isFinite(+Ec)&&O(+ua,+Ec),Df=Rc?decodeURIComponent(Ig||""):"Z\xFCrich",Lg=Rc?$.find(v=>v.n===Df&&Math.hypot(v.x-ua,v.y-Ec)<.1):Kh;await Promise.race([At,new Promise(v=>setTimeout(v,2500))]),await li(Rc?+ua:Kh.x,Rc?+Ec:Kh.y,Df,{town:!!Lg,quiet:!0}),At.then(()=>{Mt[0]?.known||(Wi(!0),Vt=3)}),ha.dark&&On("dark"),ha.clear&&On("clear"),J=9999,ha.dark&&(M=0),await document.fonts.ready,new ResizeObserver(_c).observe(U),_c(),window.dbg={A:v=>{yi=!0,Object.assign(Ie,v),Object.assign(We,v),Vt=3},E:v=>{Object.assign(an,v),Object.assign(Ze,v),Vt=3},rise:Ns,down:Mc,flip:On,setTime:Pe,toNight:Mn,NT:()=>Mt,me:()=>L,cur:()=>G,land:vi,R:ye,get up(){return Gt},get cam(){return{...We}},U:lt,G:mt,FIT:()=>fr,sky:()=>V},ha.up&&(fc?await Ns():Ns()),requestAnimationFrame(Lf),requestAnimationFrame(()=>requestAnimationFrame(()=>{window.ready=window.loaded=!0}))}AS().catch(n=>{console.error(n),window.noMap?.()});
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
/**
    @preserve

    Astronomy library for JavaScript (browser and Node.js).
    https://github.com/cosinekitty/astronomy

    MIT License

    Copyright (c) 2019-2023 Don Cross <cosinekitty@gmail.com>

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all
    copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE.
*/
/**
 * @fileoverview Astronomy calculation library for browser scripting and Node.js.
 * @author Don Cross <cosinekitty@gmail.com>
 * @license MIT
 */
