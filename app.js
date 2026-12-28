(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var $h=0,cc=1,Kh=2;var Ur=1,jh=2,Hs=3,Gi=0,on=1,qe=2,wi=0,Ws=1,Fr=2,hc=3,uc=4,Qh=5;var hs=100,tu=101,eu=102,nu=103,iu=104,su=200,ru=201,ou=202,au=203,dc=204,fc=205,lu=206,cu=207,hu=208,uu=209,du=210,fu=211,pu=212,mu=213,gu=214,Uo=0,Fo=1,Oo=2,Ps=3,Bo=4,zo=5,ko=6,Go=7,pc=0,xu=1,vu=2,ai=0,mc=1,gc=2,xc=3,vc=4,_c=5,yc=6,Mc=7;var bc=300,Ti=301,Vi=302,us=303,Or=304,fn=1e3,Bn=1001,Vo=1002,De=1003,ga=1004;var Sc=1005;var de=1006,_u=1007;var Ye=1008;var Ln=1009,wc=1010,Tc=1011,Xs=1012,xa=1013,_n=1014,Ze=1015,Je=1016,va=1017,_a=1018,ds=1020,Ac=35902,Ec=35899,Rc=1021,Cc=1022,yn=1023,ii=1026,li=1027,Ic=1028,ya=1029,Hi=1030,Ma=1031;var ba=1033,Br=33776,zr=33777,kr=33778,Gr=33779,Sa=35840,wa=35841,Ta=35842,Aa=35843,Ea=36196,Ra=37492,Ca=37496,Ia=37488,Pa=37489,Vr=37490,La=37491,Da=37808,Na=37809,Ua=37810,Fa=37811,Oa=37812,Ba=37813,za=37814,ka=37815,Ga=37816,Va=37817,Ha=37818,Wa=37819,Xa=37820,qa=37821,Ya=36492,Za=36494,Ja=36495,$a=36283,Ka=36284,Hr=36285,ja=36286;var xr=2300,Ho=2301,Do=2302,nc=2303,ic=2400,sc=2401,rc=2402;var yu=3200;var Qa=0,Mu=1,an="",Le="srgb",ns="srgb-linear",vr="linear",ye="srgb";var No=7680;var bu=519,Su=512,wu=513,Tu=514,Pc=515,Au=516,Eu=517,Lc=518,Dc=519,Ru=35044;var Nc="300 es",zn=2e3,_r=2001;function Qd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var tf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(tf.Float16Array=Float16Array);function ef(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ls(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cu(){let i=Ls("canvas");return i.style.display="block",i}var Mh={},Ds=null;function Uc(...i){let t="THREE."+i.shift();Ds?Ds("log",t,...i):console.log(t,...i)}function Iu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=Iu(i);let t="THREE."+i.shift();if(Ds)Ds("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Gt(...i){i=Iu(i);let t="THREE."+i.shift();if(Ds)Ds("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function kn(...i){let t=i.join(" ");t in Mh||(Mh[t]=!0,zt(...i))}function Pu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Lu={[Uo]:Uo,[Oo]:ko,[Bo]:Bo,[Ps]:zo,[Fo]:Fo,[ko]:Oo,[Go]:Go,[zo]:Ps},si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bh=1234567,fr=Math.PI/180,Ns=180/Math.PI;function qs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function Fc(i,t){return(i%t+t)%t}function nf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function sf(i,t,e){return i!==t?(e-i)/(t-i):0}function pr(i,t,e){return(1-e)*i+e*t}function rf(i,t,e,n){return pr(i,t,1-Math.exp(-e*n))}function of(i,t=1){return t-Math.abs(Fc(i,t*2)-t)}function af(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function lf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function cf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function hf(i,t){return i+Math.random()*(t-i)}function uf(i){return i*(.5-Math.random())}function df(i){i!==void 0&&(bh=i);let t=bh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ff(i){return i*fr}function pf(i){return i*Ns}function mf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function gf(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Wr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function xf(i,t,e,n,s){let r=Math.cos,o=Math.sin,l=r(e/2),a=o(e/2),h=r((t+n)/2),c=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(l*c,a*u,a*d,l*h);break;case"YZY":i.set(a*d,l*c,a*u,l*h);break;case"ZXZ":i.set(a*u,a*d,l*c,l*h);break;case"XZX":i.set(l*c,a*p,a*f,l*h);break;case"YXY":i.set(a*f,l*c,a*p,l*h);break;case"ZYZ":i.set(a*p,a*f,l*c,l*h);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Oc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Du(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Nu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ze={DEG2RAD:fr,RAD2DEG:Ns,generateUUID:qs,clamp:Jt,euclideanModulo:Fc,mapLinear:nf,inverseLerp:sf,lerp:pr,damp:rf,pingpong:of,smoothstep:af,smootherstep:lf,randInt:cf,randFloat:hf,randFloatSpread:uf,seededRandom:df,degToRad:ff,radToDeg:pf,isPowerOfTwo:mf,ceilPowerOfTwo:gf,floorPowerOfTwo:Wr,setQuaternionFromProperEuler:xf,normalize:Nu,denormalize:Du},rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ri=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||a!==d||h!==f||c!==p){let m=a*d+h*f+c*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-l;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);g=Math.sin(g*y)/S,l=Math.sin(l*y)/S,a=a*g+d*l,h=h*g+f*l,c=c*g+p*l,u=u*g+x*l}else{a=a*g+d*l,h=h*g+f*l,c=c*g+p*l,u=u*g+x*l;let y=1/Math.sqrt(a*a+h*h+c*c+u*u);a*=y,h*=y,c*=y,u*=y}}t[e]=a,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],h=n[s+2],c=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=l*p+c*u+a*f-h*d,t[e+1]=a*p+c*d+h*u-l*f,t[e+2]=h*p+c*f+l*d-a*u,t[e+3]=c*p-l*u-a*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,h=l(n/2),c=l(s/2),u=l(r/2),d=a(n/2),f=a(s/2),p=a(r/2);switch(o){case"XYZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"YXZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"ZXY":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"ZYX":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"YZX":this._x=d*c*u+h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u-d*f*p;break;case"XZY":this._x=d*c*u-h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u+d*f*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],h=e[2],c=e[6],u=e[10],d=n+l+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-a)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(n>l&&n>u){let f=2*Math.sqrt(1+n-l-u);this._w=(c-a)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(l>u){let f=2*Math.sqrt(1+l-n-u);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(a+c)/f}else{let f=2*Math.sqrt(1+u-n-l);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(a+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,h=e._z,c=e._w;return this._x=n*c+o*l+s*h-r*a,this._y=s*c+o*a+r*l-n*h,this._z=r*c+o*h+n*a-s*l,this._w=o*c-n*l-s*a-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let h=Math.acos(l),c=Math.sin(h);a=Math.sin(a*h)/c,e=Math.sin(e*h)/c,this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,h=2*(o*s-l*n),c=2*(l*e-r*s),u=2*(r*n-o*e);return this.x=e+a*h+o*u-l*c,this.y=n+a*c+l*h-r*u,this.z=s+a*u+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ll.copy(this).projectOnVector(t),this.sub(Ll)}reflect(t){return this.sub(Ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ll=new O,Sh=new ri,Vt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,a,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,h)}set(t,e,n,s,r,o,l,a,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=l,c[3]=e,c[4]=r,c[5]=a,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],h=n[1],c=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],y=s[1],S=s[4],b=s[7],w=s[2],_=s[5],v=s[8];return r[0]=o*x+l*y+a*w,r[3]=o*m+l*S+a*_,r[6]=o*g+l*b+a*v,r[1]=h*x+c*y+u*w,r[4]=h*m+c*S+u*_,r[7]=h*g+c*b+u*v,r[2]=d*x+f*y+p*w,r[5]=d*m+f*S+p*_,r[8]=d*g+f*b+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],h=t[7],c=t[8];return e*o*c-e*l*h-n*r*c+n*l*a+s*r*h-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],h=t[7],c=t[8],u=c*o-l*h,d=l*a-c*r,f=h*r-o*a,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*h-c*n)*x,t[2]=(l*n-s*o)*x,t[3]=d*x,t[4]=(c*e-s*a)*x,t[5]=(s*r-l*e)*x,t[6]=f*x,t[7]=(n*a-h*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),h=Math.sin(r);return this.set(n*a,n*h,-n*(a*o+h*l)+o+t,-s*h,s*a,-s*(-h*o+a*l)+l+e,0,0,1),this}scale(t,e){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dl.makeScale(t,e)),this}rotate(t){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dl.makeRotation(-t)),this}translate(t,e){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dl=new Vt,wh=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vf(){let i={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ye&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===an?vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ns]:{primaries:t,whitePoint:n,transfer:vr,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),i}var oe=vf();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ms,Wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ms===void 0&&(ms=Ls("canvas")),ms.width=t.width,ms.height=t.height;let s=ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ls("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=yi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_f=0,Us=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Nl(s[o].image)):r.push(Nl(s[o]))}else r=Nl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var yf=0,Ul=new O,pn=class i extends si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Bn,s=Bn,r=de,o=Ye,l=yn,a=Ln,h=i.DEFAULT_ANISOTROPY,c=an){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=qs(),this.name="",this.source=new Us(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=a,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ul).x}get height(){return this.source.getSize(Ul).y}get depth(){return this.source.getSize(Ul).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fn:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case Vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fn:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case Vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=bc;pn.DEFAULT_ANISOTROPY=1;var be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,h=a[0],c=a[4],u=a[8],d=a[1],f=a[5],p=a[9],x=a[2],m=a[6],g=a[10];if(Math.abs(c-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,b=(f+1)/2,w=(g+1)/2,_=(c+d)/4,v=(u+x)/4,M=(p+m)/4;return S>b&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=_/n,r=v/n):b>w?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=_/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=M/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-c)*(d-c));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(d-c)/y,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xo=class extends si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:de,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:de,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=t,a.height=e,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Us(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends Xo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},yr=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mi=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var xe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,a,h,c,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,h,c,u,d,f,p,x,m)}set(t,e,n,s,r,o,l,a,h,c,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=a,g[2]=h,g[6]=c,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),o=1/gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*c,f=o*u,p=l*c,x=l*u;e[0]=a*c,e[4]=-a*u,e[8]=h,e[1]=f+p*h,e[5]=d-x*h,e[9]=-l*a,e[2]=x-d*h,e[6]=p+f*h,e[10]=o*a}else if(t.order==="YXZ"){let d=a*c,f=a*u,p=h*c,x=h*u;e[0]=d+x*l,e[4]=p*l-f,e[8]=o*h,e[1]=o*u,e[5]=o*c,e[9]=-l,e[2]=f*l-p,e[6]=x+d*l,e[10]=o*a}else if(t.order==="ZXY"){let d=a*c,f=a*u,p=h*c,x=h*u;e[0]=d-x*l,e[4]=-o*u,e[8]=p+f*l,e[1]=f+p*l,e[5]=o*c,e[9]=x-d*l,e[2]=-o*h,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let d=o*c,f=o*u,p=l*c,x=l*u;e[0]=a*c,e[4]=p*h-f,e[8]=d*h+x,e[1]=a*u,e[5]=x*h+d,e[9]=f*h-p,e[2]=-h,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let d=o*a,f=o*h,p=l*a,x=l*h;e[0]=a*c,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*c,e[9]=-l*c,e[2]=-h*c,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*a,f=o*h,p=l*a,x=l*h;e[0]=a*c,e[4]=-u,e[8]=h*c,e[1]=d*u+x,e[5]=o*c,e[9]=f*u-p,e[2]=p*u-f,e[6]=l*c,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mf,t,bf)}lookAt(t,e,n){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ii.crossVectors(n,Tn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ii.crossVectors(n,Tn)),Ii.normalize(),ao.crossVectors(Tn,Ii),s[0]=Ii.x,s[4]=ao.x,s[8]=Tn.x,s[1]=Ii.y,s[5]=ao.y,s[9]=Tn.y,s[2]=Ii.z,s[6]=ao.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],h=n[12],c=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],S=n[7],b=n[11],w=n[15],_=s[0],v=s[4],M=s[8],T=s[12],A=s[1],I=s[5],L=s[9],P=s[13],C=s[2],N=s[6],B=s[10],z=s[14],q=s[3],V=s[7],U=s[11],j=s[15];return r[0]=o*_+l*A+a*C+h*q,r[4]=o*v+l*I+a*N+h*V,r[8]=o*M+l*L+a*B+h*U,r[12]=o*T+l*P+a*z+h*j,r[1]=c*_+u*A+d*C+f*q,r[5]=c*v+u*I+d*N+f*V,r[9]=c*M+u*L+d*B+f*U,r[13]=c*T+u*P+d*z+f*j,r[2]=p*_+x*A+m*C+g*q,r[6]=p*v+x*I+m*N+g*V,r[10]=p*M+x*L+m*B+g*U,r[14]=p*T+x*P+m*z+g*j,r[3]=y*_+S*A+b*C+w*q,r[7]=y*v+S*I+b*N+w*V,r[11]=y*M+S*L+b*B+w*U,r[15]=y*T+S*P+b*z+w*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=a*f-h*d,S=l*f-h*u,b=l*d-a*u,w=o*f-h*c,_=o*d-a*c,v=o*u-l*c;return e*(x*y-m*S+g*b)-n*(p*y-m*w+g*_)+s*(p*S-x*w+g*v)-r*(p*b-x*_+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],h=t[6],c=t[10];return e*(o*c-l*h)-n*(r*c-l*a)+s*(r*h-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*l-n*o,S=e*a-s*o,b=e*h-r*o,w=n*a-s*l,_=n*h-r*l,v=s*h-r*a,M=c*x-u*p,T=c*m-d*p,A=c*g-f*p,I=u*m-d*x,L=u*g-f*x,P=d*g-f*m,C=y*P-S*L+b*I+w*A-_*T+v*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/C;return t[0]=(l*P-a*L+h*I)*N,t[1]=(s*L-n*P-r*I)*N,t[2]=(x*v-m*_+g*w)*N,t[3]=(d*_-u*v-f*w)*N,t[4]=(a*A-o*P-h*T)*N,t[5]=(e*P-s*A+r*T)*N,t[6]=(m*b-p*v-g*S)*N,t[7]=(c*v-d*b+f*S)*N,t[8]=(o*L-l*A+h*M)*N,t[9]=(n*A-e*L-r*M)*N,t[10]=(p*_-x*b+g*y)*N,t[11]=(u*b-c*_-f*y)*N,t[12]=(l*T-o*I-a*M)*N,t[13]=(e*I-n*T+s*M)*N,t[14]=(x*S-p*w-m*y)*N,t[15]=(c*w-u*S+d*y)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,h=r*o,c=r*l;return this.set(h*o+n,h*l-s*a,h*a+s*l,0,h*l+s*a,c*l+n,c*a-s*o,0,h*a-s*l,c*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,h=r+r,c=o+o,u=l+l,d=r*h,f=r*c,p=r*u,x=o*c,m=o*u,g=l*u,y=a*h,S=a*c,b=a*u,w=n.x,_=n.y,v=n.z;return s[0]=(1-(x+g))*w,s[1]=(f+b)*w,s[2]=(p-S)*w,s[3]=0,s[4]=(f-b)*_,s[5]=(1-(d+g))*_,s[6]=(m+y)*_,s[7]=0,s[8]=(p+S)*v,s[9]=(m-y)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=gs.set(s[0],s[1],s[2]).length(),l=gs.set(s[4],s[5],s[6]).length(),a=gs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zn.copy(this);let h=1/o,c=1/l,u=1/a;return Zn.elements[0]*=h,Zn.elements[1]*=h,Zn.elements[2]*=h,Zn.elements[4]*=c,Zn.elements[5]*=c,Zn.elements[6]*=c,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,e.setFromRotationMatrix(Zn),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,s,r,o,l=zn,a=!1){let h=this.elements,c=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,x;if(a)p=r/(o-r),x=o*r/(o-r);else if(l===zn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(l===_r)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=zn,a=!1){let h=this.elements,c=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,x;if(a)p=1/(o-r),x=o/(o-r);else if(l===zn)p=-2/(o-r),x=-(o+r)/(o-r);else if(l===_r)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},gs=new O,Zn=new xe,Mf=new O(0,0,0),bf=new O(1,1,1),Ii=new O,ao=new O,Tn=new O,Ah=new xe,Eh=new ri,bi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],h=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(a,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ah.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ah,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sf=0,Rh=new O,xs=new ri,fi=new xe,lo=new O,cr=new O,wf=new O,Tf=new ri,Ch=new O(1,0,0),Ih=new O(0,1,0),Ph=new O(0,0,1),Lh={type:"added"},Af={type:"removed"},vs={type:"childadded",child:null},Fl={type:"childremoved",child:null},Ol=!0,Bl=!0,oi=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new bi,n=new ri,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new Vt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Ol,this.matrixWorldAutoUpdate=Bl,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(Ch,t)}rotateY(t){return this.rotateOnAxis(Ih,t)}rotateZ(t){return this.rotateOnAxis(Ph,t)}translateOnAxis(t,e){return Rh.copy(t).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ch,t)}translateY(t){return this.translateOnAxis(Ih,t)}translateZ(t){return this.translateOnAxis(Ph,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lo.copy(t):lo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(cr,lo,this.up):fi.lookAt(lo,cr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(fi),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lh),vs.child=t,this.dispatchEvent(vs),vs.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Af),Fl.child=t,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lh),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,wf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Tf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let h=0,c=a.length;h<c;h++){let u=a[h];r(t.shapes,u)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,h=this.material.length;a<h;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(l){let a=[];for(let h in l){let c=l[h];delete c.metadata,a.push(c)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ol}static set DEFAULT_MATRIX_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ol=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bl=t}};oi.DEFAULT_UP=new O(0,1,0);var Rn=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ef={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(h,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,p=.005;h.inputState.pinching&&d>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Ef)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Ki={h:0,s:0,l:0};function zl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Fc(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=zl(o,r,t+1/3),this.g=zl(o,r,t),this.b=zl(o,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=Uu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return oe.workingToColorSpace(dn.copy(this),t),Math.round(Jt(dn.r*255,0,255))*65536+Math.round(Jt(dn.g*255,0,255))*256+Math.round(Jt(dn.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(dn.copy(this),e);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,h,c=(l+o)/2;if(l===o)a=0,h=0;else{let u=o-l;switch(h=c<=.5?u/(o+l):u/(2-o-l),o){case n:a=(s-r)/u+(s<r?6:0);break;case s:a=(r-n)/u+2;break;case r:a=(n-s)/u+4;break}a/=6}return t.h=a,t.s=h,t.l=c,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Le){oe.workingToColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,s=dn.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(Ki),Jn.s===0&&(Jn.h=Ki.h),Ki.s===0&&(Ki.h=Jn.h);let n=pr(Jn.h,Ki.h,e),s=pr(Jn.s,Ki.s,e),r=pr(Jn.l,Ki.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Nt;Nt.NAMES=Uu;var br=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$n=new O,pi=new O,kl=new O,mi=new O,_s=new O,ys=new O,Dh=new O,Gl=new O,Vl=new O,Hl=new O,Wl=new be,Xl=new be,ql=new be,Sr=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),pi.subVectors(n,e),kl.subVectors(t,e);let o=$n.dot($n),l=$n.dot(pi),a=$n.dot(kl),h=pi.dot(pi),c=pi.dot(kl),u=o*h-l*l;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(h*a-l*c)*d,p=(o*c-l*a)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,mi)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,mi.x),a.addScaledVector(o,mi.y),a.addScaledVector(l,mi.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return Wl.setScalar(0),Xl.setScalar(0),ql.setScalar(0),Wl.fromBufferAttribute(t,e),Xl.fromBufferAttribute(t,n),ql.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Wl,r.x),o.addScaledVector(Xl,r.y),o.addScaledVector(ql,r.z),o}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),pi.subVectors(t,e),$n.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),$n.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;_s.subVectors(s,n),ys.subVectors(r,n),Gl.subVectors(t,n);let a=_s.dot(Gl),h=ys.dot(Gl);if(a<=0&&h<=0)return e.copy(n);Vl.subVectors(t,s);let c=_s.dot(Vl),u=ys.dot(Vl);if(c>=0&&u<=c)return e.copy(s);let d=a*u-c*h;if(d<=0&&a>=0&&c<=0&&a-c>0)return o=a/(a-c),e.copy(n).addScaledVector(_s,o);Hl.subVectors(t,r);let f=_s.dot(Hl),p=ys.dot(Hl);if(p>=0&&f<=p)return e.copy(r);let x=f*h-a*p;if(x<=0&&h>=0&&p<=0)return l=h/(h-p),e.copy(n).addScaledVector(ys,l);let m=c*p-f*u;if(m<=0&&u-c>=0&&f-p>=0)return Dh.subVectors(r,s),l=(u-c)/(u-c+(f-p)),e.copy(s).addScaledVector(Dh,l);let g=1/(m+x+d);return o=x*g,l=d*g,e.copy(n).addScaledVector(_s,o).addScaledVector(ys,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ni=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),co.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(t.matrixWorld),this.union(co)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(hr),ho.subVectors(this.max,hr),Ms.subVectors(t.a,hr),bs.subVectors(t.b,hr),Ss.subVectors(t.c,hr),!Yl(Rf,Ms,bs,Ss,ho)))return!1;Pi.subVectors(bs,Ms),Li.subVectors(Ss,bs),ji.subVectors(Ms,Ss);let e=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-ji.z,ji.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,ji.z,0,-ji.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-ji.y,ji.x,0];return Yl(e,Ms,bs,Ss,ho)?(uo.crossVectors(Pi,Li),e=[uo.x,uo.y,uo.z],Yl(e,Ms,bs,Ss,ho)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gi=[new O,new O,new O,new O,new O,new O,new O,new O],Kn=new O,co=new Ni,Ms=new O,bs=new O,Ss=new O,Pi=new O,Li=new O,ji=new O,hr=new O,ho=new O,uo=new O,Qi=new O,Rf=[1,0,0,0,1,0,0,0,1];function Yl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qi.fromArray(i,r);let l=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),a=t.dot(Qi),h=e.dot(Qi),c=n.dot(Qi);if(Math.max(-Math.max(a,h,c),Math.min(a,h,c))>l)return!1}return!0}var Ve=new O,fo=new rt,Cf=0,Be=class extends si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ru,this.updateRanges=[],this.gpuType=Ze,this.version=0,this._normalizationScale=t!==void 0?Oc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fo.fromBufferAttribute(this,e),fo.applyMatrix3(t),this.setXY(e,fo.x,fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Du(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nu(t,this.array)}};var Os=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Bs=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ut=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},If=new Ni,ur=new O,Zl=new O,zs=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):If.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(Zl)),this.expandByPoint(ur.copy(t.center).sub(Zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pf=0,On=new xe,Jl=new oi,ws=new O,An=new Ni,dr=new Ni,ei=new O,po=new O,mo=new O,_e=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qd(t)?Bs:Os)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return Jl.lookAt(t),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(po.addVectors(this.boundingBox.min,An.min),mo.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(po),this.boundingBox.expandByPoint(mo)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];dr.setFromBufferAttribute(l),this.morphTargetsRelative?(po.addVectors(An.min,dr.min),mo.addVectors(An.max,dr.max),An.expandByPoint(po),An.expandByPoint(mo)):(An.expandByPoint(dr.min),An.expandByPoint(dr.max))}An.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ei.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ei));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let h=0,c=l.count;h<c;h++)ei.fromBufferAttribute(l,h),a&&(ws.fromBufferAttribute(t,h),ei.add(ws)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Be(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],h=new Uint8Array(n.count);for(let T=0;T<n.count;T++)l[T]=new O,a[T]=new O;let c=new O,u=new O,d=new O,f=new rt,p=new rt,x=new rt,m=new O,g=new O;function y(T,A,I){h[T]=h[A]=h[I]=1,c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,I),u.sub(c),d.sub(c),p.sub(f),x.sub(f);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(L),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(L),l[T].add(m),l[A].add(m),l[I].add(m),a[T].add(g),a[A].add(g),a[I].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let T=0,A=S.length;T<A;++T){let I=S[T],L=I.start,P=I.count;for(let C=L,N=Math.min(t.count,L+P);C<N;C+=3)y(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let b=new O,w=new O,_=new O,v=new O;function M(T){_.fromBufferAttribute(s,T),v.copy(_);let A=l[T];b.copy(A),b.sub(_.multiplyScalar(_.dot(A))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),w.crossVectors(v,A);let L=w.dot(a[T])<0?-1:1;o.setXYZW(T,b.x,b.y,b.z,L)}for(let T=0,A=n.count;T<A;++T)h[T]&&M(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,l=new O,a=new O,h=new O,c=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),l.fromBufferAttribute(n,p),a.fromBufferAttribute(n,x),h.fromBufferAttribute(n,m),l.add(c),a.add(c),h.add(c),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(l,a){let h=l.array,c=l.itemSize,u=l.normalized,d=new h.constructor(a.length*c),f=0,p=0;for(let x=0,m=a.length;x<m;x++){l.isInterleavedBufferAttribute?f=a[x]*l.data.stride+l.offset:f=a[x]*c;for(let g=0;g<c;g++)d[p++]=h[f++]}return new Be(d,c,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],h=t(a,n);e.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let a=[],h=r[l];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=t(d,n);a.push(f)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let h=o[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let h in a)a[h]!==void 0&&(t[h]=a[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let h=n[a];t.data.attributes[a]=h.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let h=this.morphAttributes[a],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(s[a]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $l=new O,Lf=new O,Df=new Vt,En=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$l.subVectors(n,e).cross(Lf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta($l),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Df.getNormalMatrix(t),s=this.coplanarPoint($l).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Nf=0,Ui=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=Ws,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dc,this.blendDst=fc,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new En().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xi=new O,Kl=new O,go=new O,xo=new O,qo=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Kl.copy(t).add(e).multiplyScalar(.5),go.copy(e).sub(t).normalize(),xo.copy(this.origin).sub(Kl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(go),l=xo.dot(this.direction),a=-xo.dot(go),h=xo.lengthSq(),c=Math.abs(1-o*o),u,d,f,p;if(c>0)if(u=o*a-l,d=o*l-a,p=r*c,u>=0)if(d>=-p)if(d<=p){let x=1/c;u*=x,d*=x,f=u*(u+o*d+2*l)+d*(o*u+d+2*a)+h}else d=r,u=Math.max(0,-(o*d+l)),f=-u*u+d*(d+2*a)+h;else d=-r,u=Math.max(0,-(o*d+l)),f=-u*u+d*(d+2*a)+h;else d<=-p?(u=Math.max(0,-(-o*r+l)),d=u>0?-r:Math.min(Math.max(-r,-a),r),f=-u*u+d*(d+2*a)+h):d<=p?(u=0,d=Math.min(Math.max(-r,-a),r),f=d*(d+2*a)+h):(u=Math.max(0,-(o*r+l)),d=u>0?r:Math.min(Math.max(-r,-a),r),f=-u*u+d*(d+2*a)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+l)),f=-u*u+d*(d+2*a)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Kl).addScaledVector(go,d),f}intersectSphere(t,e){if(t.radius<0)return null;xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,o=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,o=(t.min.y-d.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(t.min.z-d.z)*u,a=(t.max.z-d.z)*u):(l=(t.max.z-d.z)*u,a=(t.min.z-d.z)*u),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,a=l.x,h=l.y,c=l.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,S=n.z-o.z,b=Math.abs(a),w=Math.abs(h),_=Math.abs(c),v,M,T,A,I,L,P,C,N,B,z,q;if(b>=w&&b>=_?(T=a,L=u,N=p,q=g,a>=0?(v=h,M=c,A=d,I=f,P=x,C=m,B=y,z=S):(v=c,M=h,A=f,I=d,P=m,C=x,B=S,z=y)):w>=_?(T=h,L=d,N=x,q=y,h>=0?(v=c,M=a,A=f,I=u,P=m,C=p,B=S,z=g):(v=a,M=c,A=u,I=f,P=p,C=m,B=g,z=S)):(T=c,L=f,N=m,q=S,c>=0?(v=a,M=h,A=u,I=d,P=p,C=x,B=g,z=y):(v=h,M=a,A=d,I=u,P=x,C=p,B=y,z=g)),T===0)return null;let V=v/T,U=M/T,j=1/T,tt=A-V*L,bt=I-U*L,Z=P-V*N,lt=C-U*N,St=B-V*q,Rt=z-U*q,mt=St*lt-Rt*Z,qt=tt*Rt-bt*St,Mt=Z*bt-lt*tt;if(s){if(mt<0||qt<0||Mt<0)return null}else if((mt<0||qt<0||Mt<0)&&(mt>0||qt>0||Mt>0))return null;let at=mt+qt+Mt;if(at===0)return null;let It=j*(mt*L+qt*N+Mt*q);return(at>0?It<0:It>0)?null:this.at(It/at,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ks=class extends Ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nh=new xe,ts=new qo,vo=new zs,Uh=new O,_o=new O,yo=new O,Mo=new O,Fh=new O,Oh=new O,Bh=new O,bo=new rt,So=new rt,wo=new rt,jl=new be,To=new be,zh=new O,Ao=new O,me=class extends oi{constructor(t=new _e,e=new ks){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){To.setScalar(0);for(let h=0,c=o.length;h<c;h++){let u=a[h];u!==0&&(jl.fromBufferAttribute(o[h],e),l?To.addScaledVector(jl,u):To.addScaledVector(jl.sub(n),u))}n.add(To)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(vo.containsPoint(ts.origin)===!1&&(ts.intersectSphere(vo,Uh)===null||ts.origin.distanceToSquared(Uh)>(t.far-t.near)**2))&&(Nh.copy(r).invert(),ts.copy(t.ray).applyMatrix4(Nh),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,w=S;b<w;b+=3){let _=l.getX(b),v=l.getX(b+1),M=l.getX(b+2);s=Eo(this,g,t,n,h,c,u,_,v,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=l.getX(m),S=l.getX(m+1),b=l.getX(m+2);s=Eo(this,o,t,n,h,c,u,y,S,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,w=S;b<w;b+=3){let _=b,v=b+1,M=b+2;s=Eo(this,g,t,n,h,c,u,_,v,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=m,S=m+1,b=m+2;s=Eo(this,o,t,n,h,c,u,y,S,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Uf(i,t,e,n,s,r,o,l){let a;if(t.side===on?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===Gi,l),a===null)return null;Ao.copy(l),Ao.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Ao);return h<e.near||h>e.far?null:{distance:h,point:Ao.clone(),object:i}}function Eo(i,t,e,n,s,r,o,l,a,h){i.getVertexAttribute("position",l,_o),i.getVertexAttribute("position",a,yo),i.getVertexAttribute("position",h,Mo);let c=Uf(i,t,e,n,_o,yo,Mo,zh);if(c){let u=new O;Sr.getBarycoord(zh,_o,yo,Mo,u),s&&(i.getVertexAttribute("uv",l,bo),i.getVertexAttribute("uv",a,So),i.getVertexAttribute("uv",h,wo),c.uv=new rt().addScaledVector(bo,u.x).addScaledVector(So,u.y).addScaledVector(wo,u.z)),r&&(i.getVertexAttribute("uv1",l,bo),i.getVertexAttribute("uv1",a,So),i.getVertexAttribute("uv1",h,wo),c.uv1=new rt().addScaledVector(bo,u.x).addScaledVector(So,u.y).addScaledVector(wo,u.z)),o&&(i.getVertexAttribute("normal",l,Fh),i.getVertexAttribute("normal",a,Oh),i.getVertexAttribute("normal",h,Bh),c.normal=new O().addScaledVector(Fh,u.x).addScaledVector(Oh,u.y).addScaledVector(Bh,u.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:l,b:a,c:h,normal:new O,materialIndex:0};Sr.getNormal(_o,yo,Mo,d.normal),c.face=d,c.barycoord=u}return c}var Xe=class extends pn{constructor(t=null,e=1,n=1,s,r,o,l,a,h=De,c=De,u,d){super(null,o,l,a,h,c,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var es=new zs,Ff=new rt(.5,.5),Ro=new O,is=class{constructor(t=new En,e=new En,n=new En,s=new En,r=new En,o=new En){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],h=r[3],c=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],S=r[13],b=r[14],w=r[15];if(s[0].setComponents(h-o,f-c,g-p,w-y).normalize(),s[1].setComponents(h+o,f+c,g+p,w+y).normalize(),s[2].setComponents(h+l,f+u,g+x,w+S).normalize(),s[3].setComponents(h-l,f-u,g-x,w-S).normalize(),n)s[4].setComponents(a,d,m,b).normalize(),s[5].setComponents(h-a,f-d,g-m,w-b).normalize();else if(s[4].setComponents(h-a,f-d,g-m,w-b).normalize(),e===zn)s[5].setComponents(h+a,f+d,g+m,w+b).normalize();else if(e===_r)s[5].setComponents(a,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){es.center.set(0,0,0);let e=Ff.distanceTo(t.center);return es.radius=.7071067811865476+e,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ro.x=s.normal.x>0?t.max.x:t.min.x,Ro.y=s.normal.y>0?t.max.y:t.min.y,Ro.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kh=new xe,Yo=class i{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];kh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new is),n[s].setFromProjectionMatrix(kh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new is),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var wr=class extends pn{constructor(t=[],e=Ti,n,s,r,o,l,a,h,c){super(t,e,n,s,r,o,l,a,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cn=class extends pn{constructor(t,e,n,s,r,o,l,a,h){super(t,e,n,s,r,o,l,a,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var In=class extends pn{constructor(t,e,n=_n,s,r,o,l=De,a=De,h,c=ii,u=1){if(c!==ii&&c!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,l,a,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Us(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Tr=class extends In{constructor(t,e=_n,n=Ti,s,r,o=De,l=De,a,h=ii){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,n,s,r,o,l,a,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ar=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gn=class i extends _e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],h=[],c=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new Ut(h,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(u,2));function p(x,m,g,y,S,b,w,_,v,M,T){let A=b/v,I=w/M,L=b/2,P=w/2,C=_/2,N=v+1,B=M+1,z=0,q=0,V=new O;for(let U=0;U<B;U++){let j=U*I-P;for(let tt=0;tt<N;tt++){let bt=tt*A-L;V[x]=bt*y,V[m]=j*S,V[g]=C,h.push(V.x,V.y,V.z),V[x]=0,V[m]=0,V[g]=_>0?1:-1,c.push(V.x,V.y,V.z),u.push(tt/v),u.push(1-U/M),z+=1}}for(let U=0;U<M;U++)for(let j=0;j<v;j++){let tt=d+j+N*U,bt=d+j+N*(U+1),Z=d+(j+1)+N*(U+1),lt=d+(j+1)+N*U;a.push(tt,bt,lt),a.push(bt,Z,lt),q+=6}l.addGroup(f,q,T),f+=q,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Er=class i extends _e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],l=[],a=[],h=new O,c=new rt;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;h.x=t*Math.cos(f),h.y=t*Math.sin(f),o.push(h.x,h.y,h.z),l.push(0,0,1),c.x=(o[d]/t+1)/2,c.y=(o[d+1]/t+1)/2,a.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ss=class i extends _e{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],d=[],f=[],p=0,x=[],m=n/2,g=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(f,2));function y(){let b=new O,w=new O,_=0,v=(e-t)/n;for(let M=0;M<=r;M++){let T=[],A=M/r,I=A*(e-t)+t;for(let L=0;L<=s;L++){let P=L/s,C=P*a+l,N=Math.sin(C),B=Math.cos(C);w.x=I*N,w.y=-A*n+m,w.z=I*B,u.push(w.x,w.y,w.z),b.set(N,v,B).normalize(),d.push(b.x,b.y,b.z),f.push(P,1-A),T.push(p++)}x.push(T)}for(let M=0;M<s;M++)for(let T=0;T<r;T++){let A=x[T][M],I=x[T+1][M],L=x[T+1][M+1],P=x[T][M+1];(t>0||T!==0)&&(c.push(A,I,P),_+=3),(e>0||T!==r-1)&&(c.push(I,L,P),_+=3)}h.addGroup(g,_,0),g+=_}function S(b){let w=p,_=new rt,v=new O,M=0,T=b===!0?t:e,A=b===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),p++;let I=p;for(let L=0;L<=s;L++){let C=L/s*a+l,N=Math.cos(C),B=Math.sin(C);v.x=T*B,v.y=m*A,v.z=T*N,u.push(v.x,v.y,v.z),d.push(0,A,0),_.x=N*.5+.5,_.y=B*.5*A+.5,f.push(_.x,_.y),p++}for(let L=0;L<s;L++){let P=w+L,C=I+L;b===!0?c.push(C,C+1,P):c.push(C+1,C,P),M+=3}h.addGroup(g,M,b===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,a=r-1,h;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),h=n[s]-o,h<0)l=s+1;else if(h>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let c=n[s],d=n[s+1]-c,f=(o-c)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=e||(o.isVector2?new rt:new O);return a.copy(l).sub(o).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],o=[],l=new O,a=new xe;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new O)}r[0]=new O,o[0]=new O;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),d<=h&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),l.crossVectors(s[f-1],s[f]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(Jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(a.makeRotationAxis(l,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Jt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(a.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Rr=class extends Vn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,a=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=a-this.aX,f=h-this.aY;a=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return n.set(a,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zo=class extends Rr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Bc(){let i=0,t=0,e=0,n=0;function s(r,o,l,a){i=r,t=l,e=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,h){s(o,l,h*(l-r),h*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,h,c,u){let d=(o-r)/h-(l-r)/(h+c)+(l-o)/c,f=(l-o)/c-(a-o)/(c+u)+(a-l)/u;d*=c,f*=c,s(o,l,d,f)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}var Gh=new O,Vh=new O,Ql=new Bc,tc=new Bc,ec=new Bc,Fi=class extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let h,c;this.closed||l>0?h=s[(l-1)%r]:(Vh.subVectors(s[0],s[1]).add(s[0]),h=Vh);let u=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?c=s[(l+2)%r]:(Gh.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Gh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(c),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Ql.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,p,x,m),tc.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,p,x,m),ec.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,p,x,m)}else this.curveType==="catmullrom"&&(Ql.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),tc.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),ec.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return n.set(Ql.calc(a),tc.calc(a),ec.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Hh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,l=i*i,a=i*l;return(2*e-2*n+r+o)*a+(-3*e+3*n-2*r-o)*l+r*i+e}function Of(i,t){let e=1-i;return e*e*t}function Bf(i,t){return 2*(1-i)*i*t}function zf(i,t){return i*i*t}function mr(i,t,e,n){return Of(i,t)+Bf(i,e)+zf(i,n)}function kf(i,t){let e=1-i;return e*e*e*t}function Gf(i,t){let e=1-i;return 3*e*e*i*t}function Vf(i,t){return 3*(1-i)*i*i*t}function Hf(i,t){return i*i*i*t}function gr(i,t,e,n,s){return kf(i,t)+Gf(i,e)+Vf(i,n)+Hf(i,s)}var Jo=class extends Vn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(gr(t,s.x,r.x,o.x,l.x),gr(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$o=class extends Vn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(gr(t,s.x,r.x,o.x,l.x),gr(t,s.y,r.y,o.y,l.y),gr(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ko=class extends Vn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends Vn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends Vn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(mr(t,s.x,r.x,o.x),mr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rs=class extends Vn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(mr(t,s.x,r.x,o.x),mr(t,s.y,r.y,o.y),mr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Hh(l,a.x,h.x,c.x,u.x),Hh(l,a.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},Wf=Object.freeze({__proto__:null,ArcCurve:Zo,CatmullRomCurve3:Fi,CubicBezierCurve:Jo,CubicBezierCurve3:$o,EllipseCurve:Rr,LineCurve:Ko,LineCurve3:jo,QuadraticBezierCurve:Qo,QuadraticBezierCurve3:rs,SplineCurve:ta});var Cr=class i extends _e{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Jt(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],h=[],c=1/e,u=new O,d=new rt,f=new O,p=new O,x=new O,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),a.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),a.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),a.push(f.x,f.y,f.z),x.copy(p)}for(let y=0;y<=e;y++){let S=n+y*c*s,b=Math.sin(S),w=Math.cos(S);for(let _=0;_<=t.length-1;_++){u.x=t[_].x*b,u.y=t[_].y,u.z=t[_].x*w,o.push(u.x,u.y,u.z),d.x=y/e,d.y=_/(t.length-1),l.push(d.x,d.y);let v=a[3*_+0]*b,M=a[3*_+1],T=a[3*_+0]*w;h.push(v,M,T)}}for(let y=0;y<e;y++)for(let S=0;S<t.length-1;S++){let b=S+y*t.length,w=b,_=b+t.length,v=b+t.length+1,M=b+1;r.push(w,_,M),r.push(v,M,_)}this.setIndex(r),this.setAttribute("position",new Ut(o,3)),this.setAttribute("uv",new Ut(l,2)),this.setAttribute("normal",new Ut(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Si=class i extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),h=l+1,c=a+1,u=t/l,d=e/a,f=[],p=[],x=[],m=[];for(let g=0;g<c;g++){let y=g*d-o;for(let S=0;S<h;S++){let b=S*u-r;p.push(b,-y,0),x.push(0,0,1),m.push(S/l),m.push(1-g/a)}}for(let g=0;g<a;g++)for(let y=0;y<l;y++){let S=y+h*g,b=y+h*(g+1),w=y+1+h*(g+1),_=y+1+h*g;f.push(S,b,_),f.push(b,w,_)}this.setIndex(f),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ir=class i extends _e{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let l=[],a=[],h=[],c=[],u=t,d=(e-t)/s,f=new O,p=new rt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),a.push(f.x,f.y,f.z),h.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,c.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let y=g+m,S=y,b=y+n+1,w=y+n+2,_=y+1;l.push(S,b,_),l.push(b,w,_)}}this.setIndex(l),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var os=class i extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),h=0,c=[],u=new O,d=new O,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],S=g/n,b=o+S*l,w=t*Math.cos(b),_=Math.sqrt(t*t-w*w),v=0;g===0&&o===0?v=.5/e:g===n&&a===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let T=M/e,A=s+T*r;u.x=-_*Math.cos(A),u.y=w,u.z=_*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(T+v,1-S),y.push(h++)}c.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let S=c[g][y+1],b=c[g][y],w=c[g+1][y],_=c[g+1][y+1];(g!==0||o>0)&&f.push(S,b,_),(g!==n-1||a<Math.PI)&&f.push(b,w,_)}this.setIndex(f),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pr=class i extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],h=[],c=[],u=[],d=new O,f=new O,p=new O;for(let x=0;x<=n;x++){let m=o+x/n*l;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),h.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(f,d).normalize(),c.push(p.x,p.y,p.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,S=(s+1)*(x-1)+m,b=(s+1)*x+m;a.push(g,y,b),a.push(y,S,b)}this.setIndex(a),this.setAttribute("position",new Ut(h,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Gs=class i extends _e{constructor(t=new rs(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new O,a=new O,h=new rt,c=new O,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(f,2));function x(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),y(),g()}function m(S){c=t.getPointAt(S/e,c);let b=o.normals[S],w=o.binormals[S];for(let _=0;_<=s;_++){let v=_/s*Math.PI*2,M=Math.sin(v),T=-Math.cos(v);a.x=T*b.x+M*w.x,a.y=T*b.y+M*w.y,a.z=T*b.z+M*w.z,a.normalize(),d.push(a.x,a.y,a.z),l.x=c.x+n*a.x,l.y=c.y+n*a.y,l.z=c.z+n*a.z,u.push(l.x,l.y,l.z)}}function g(){for(let S=1;S<=e;S++)for(let b=1;b<=s;b++){let w=(s+1)*(S-1)+(b-1),_=(s+1)*S+(b-1),v=(s+1)*S+b,M=(s+1)*(S-1)+b;p.push(w,_,M),p.push(_,v,M)}}function y(){for(let S=0;S<=e;S++)for(let b=0;b<=s;b++)h.x=S/e,h.y=b/s,f.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Wf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Wh(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Wh(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=fs(i[e]);for(let s in n)t[s]=n[s]}return t}function Wh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var tl={clone:fs,merge:mn},qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends Ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qf,this.fragmentShader=Yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=Xf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ea=class extends tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fe=class extends Ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qa,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Lr=class extends Fe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var as=class extends Ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},na=class extends Ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ts(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Co(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Oi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ia=class extends Oi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ic,endingEnd:ic}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case sc:r=t,l=2*e-n;break;case rc:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case sc:o=t,a=2*n-e;break;case rc:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-l),this._weightNext=h/(a-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,h=a-l,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,S=(-1-f)*m+(1.5+f)*x+.5*p,b=f*m-f*x;for(let w=0;w!==l;++w)r[w]=g*o[c+w]+y*o[h+w]+S*o[a+w]+b*o[u+w];return r}},sa=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,h=a-l,c=(n-e)/(s-e),u=1-c;for(let d=0;d!==l;++d)r[d]=o[h+d]*u+o[a+d]*c;return r}},ra=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},oa=class extends Oi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,h=a-l,c=this.inTangents,u=this.outTangents;if(!c||!u){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==l;++m)r[m]=o[h+m]*x+o[a+m]*p;return r}let d=l*2,f=t-1;for(let p=0;p!==l;++p){let x=o[h+p],m=o[a+p],g=f*d+p*2,y=u[g],S=u[g+1],b=t*d+p*2,w=c[b],_=c[b+1],v=Jf(n,e,y,w,s);r[p]=Fu(v,x,S,_,m)}return r}};function Fu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Zf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Jf(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=Fu(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let a=Zf(r,t,e,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var Pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ts(e,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ts(t.times,Array),values:Ts(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Co(t.settings)&&(n.settings={inTangents:Ts(t.settings.inTangents,Array),outTangents:Ts(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new oa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case xr:e=this.InterpolantFactoryMethodDiscrete;break;case Ho:e=this.InterpolantFactoryMethodLinear;break;case Do:e=this.InterpolantFactoryMethodSmooth;break;case nc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return Do;case this.InterpolantFactoryMethodBezier:return nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Co(this.settings)&&(Xh(this.settings.inTangents,t),Xh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Co(this.settings)&&(qh(this.settings.inTangents,t),qh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){Gt("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){Gt("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&ef(s))for(let l=0,a=s.length;l!==a;++l){let h=s[l];if(isNaN(h)){Gt("KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Do,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,h=t[l],c=t[l+1];if(h!==c&&(l!==1||h!==t[0]))if(s)a=!0;else{let u=l*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let u=l*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,h=0;h!==n;++h)e[a+h]=e[l+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Co(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function qh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Ho;var Bi=class extends Pn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=xr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};aa.prototype.ValueTypeName="color";var la=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};la.prototype.ValueTypeName="number";var ca=class extends Oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),h=t*l;for(let c=h+l;h!==c;h+=4)ri.slerpFlat(r,0,o,h-l,o,h,a);return r}},Dr=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ca(this.times,this.values,this.getValueSize(),t)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Pn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=xr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};ha.prototype.ValueTypeName="vector";var Is={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Yh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Yh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Yh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ua=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){l++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,l),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),a?a(c):c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],p=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ou=new ua,ki=class{constructor(t){this.manager=t!==void 0?t:Ou,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var vi={},oc=class extends Error{constructor(t,e){super(t),this.response=e}},da=class extends ki{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Is.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(vi[t]!==void 0){vi[t].push({onLoad:e,onProgress:n,onError:s});return}vi[t]=[],vi[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,a=this.responseType;fetch(o).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&zt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let c=vi[t],u=h.body.getReader(),d=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(g){y();function y(){u.read().then(({done:S,value:b})=>{if(S)g.close();else{x+=b.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let _=0,v=c.length;_<v;_++){let M=c[_];M.onProgress&&M.onProgress(w)}g.enqueue(b),y()}},S=>{g.error(S)})}}});return new Response(m)}else throw new oc(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(a){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(c=>new DOMParser().parseFromString(c,l));case"json":return h.json();default:if(l==="")return h.text();{let u=/charset="?([^;"\s]*)"?/i.exec(l),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return h.arrayBuffer().then(p=>f.decode(p))}}}).then(h=>{Is.add(`file:${t}`,h);let c=vi[t];delete vi[t];for(let u=0,d=c.length;u<d;u++){let f=c[u];f.onLoad&&f.onLoad(h)}}).catch(h=>{let c=vi[t];if(c===void 0)throw this.manager.itemError(t),h;delete vi[t];for(let u=0,d=c.length;u<d;u++){let f=c[u];f.onError&&f.onError(h)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var As=new WeakMap,fa=class extends ki{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Is.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=As.get(o);u===void 0&&(u=[],As.set(o,u)),u.push({onLoad:e,onError:s})}return o}let l=Ls("img");function a(){c(),e&&e(this);let u=As.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}As.delete(this),r.manager.itemEnd(t)}function h(u){c(),s&&s(u),Is.remove(`image:${t}`);let d=As.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}As.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){l.removeEventListener("load",a,!1),l.removeEventListener("error",h,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Is.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var Nr=class extends ki{constructor(t){super(t)}load(t,e,n,s){let r=this,o=new Xe,l=new da(this.manager);return l.setPriority(this.priority),l.setCache(this.cache),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setPath(this.path),l.setWithCredentials(r.withCredentials),l.load(t,function(a){let h;try{h=r.parse(a)}catch(c){s!==void 0?s(c):Gt(c);return}r._applyTexData(o,h),e&&e(o,h)},n,s),o}createDataTexture(t){let e=new Xe;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:Bn,t.wrapT=e.wrapT!==void 0?e.wrapT:Bn,t.magFilter=e.magFilter!==void 0?e.magFilter:de,t.minFilter=e.minFilter!==void 0?e.minFilter:de,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=Ye),e.mipmapCount===1&&(t.minFilter=de),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},ls=class extends ki{constructor(t){super(t)}load(t,e,n,s){let r=new pn,o=new fa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Io=new O,Po=new ri,ni=new O,cs=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Io,Po,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Po,ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Io,Po,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Po,ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Di=new O,Zh=new rt,Jh=new rt,rn=class extends cs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ns*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,Zh,Jh),e.subVectors(Jh,Zh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/h,s*=o.width/a,n*=o.height/h}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var pa=class extends cs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,l-=c*this.view.offsetY,a=l-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Es=-90,Rs=1,Vs=class extends oi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Es,Rs,t,e);s.layers=this.layers,this.add(s);let r=new rn(Es,Rs,t,e);r.layers=this.layers,this.add(r);let o=new rn(Es,Rs,t,e);o.layers=this.layers,this.add(o);let l=new rn(Es,Rs,t,e);l.layers=this.layers,this.add(l);let a=new rn(Es,Rs,t,e);a.layers=this.layers,this.add(a);let h=new rn(Es,Rs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let h of e)this.remove(h);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ma=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var kc="\\[\\]\\.:\\/",$f=new RegExp("["+kc+"]","g"),Gc="[^"+kc+"]",Kf="[^"+kc.replace("\\.","")+"]",jf=/((?:WC+[\/:])*)/.source.replace("WC",Gc),Qf=/(WCOD+)?/.source.replace("WCOD",Kf),tp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gc),ep=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gc),np=new RegExp("^"+jf+Qf+tp+ep+"$"),ip=["material","materials","bones","map"],Lo=["__proto__","constructor","prototype"],ac=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($f,"")}static parseTrackName(t){let e=np.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ip.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Lo.includes(n)||Lo.includes(e.objectIndex)||Lo.includes(s)||Lo.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=ac;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q_=new Float32Array(1);var lc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var _i=sp();function sp(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let a=0;a<256;++a){let h=a-127;h<-27?(n[a]=0,n[a|256]=32768,s[a]=24,s[a|256]=24):h<-14?(n[a]=1024>>-h-14,n[a|256]=1024>>-h-14|32768,s[a]=-h-1,s[a|256]=-h-1):h<=15?(n[a]=h+15<<10,n[a|256]=h+15<<10|32768,s[a]=13,s[a|256]=13):h<128?(n[a]=31744,n[a|256]=64512,s[a]=24,s[a|256]=24):(n[a]=31744,n[a|256]=64512,s[a]=13,s[a|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let a=1;a<1024;++a){let h=a<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,r[a]=h|c}for(let a=1024;a<2048;++a)r[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(l[a]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:l}}function rp(i){Math.abs(i)>65504&&zt("DataUtils.toHalfFloat(): Value out of range."),i=Jt(i,-65504,65504),_i.floatView[0]=i;let t=_i.uint32View[0],e=t>>23&511;return _i.baseTable[e]+((t&8388607)>>_i.shiftTable[e])}function op(i){let t=i>>10;return _i.uint32View[0]=_i.mantissaTable[_i.offsetTable[t]+(i&1023)]+_i.exponentTable[t],_i.floatView[0]}var Hn=class{static toHalfFloat(t){return rp(t)}static fromHalfFloat(t){return op(t)}};function Vc(i,t,e,n){let s=ap(n);switch(e){case Rc:return i*t;case Ic:return i*t/s.components*s.byteLength;case ya:return i*t/s.components*s.byteLength;case Hi:return i*t*2/s.components*s.byteLength;case Ma:return i*t*2/s.components*s.byteLength;case Cc:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case ba:return i*t*4/s.components*s.byteLength;case Br:case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kr:case Gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wa:case Aa:return Math.max(i,16)*Math.max(t,8)/4;case Sa:case Ta:return Math.max(i,8)*Math.max(t,8)/2;case Ea:case Ra:case Ia:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Vr:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Na:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ya:case Za:case Ja:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $a:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Hr:case ja:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ap(i){switch(i){case Ln:case wc:return{byteLength:1,components:1};case Xs:case Tc:case Je:return{byteLength:2,components:1};case va:case _a:return{byteLength:2,components:4};case _n:case xa:case Ze:return{byteLength:4,components:1};case Ac:case Ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function r0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mp(i){let t=new WeakMap;function e(a,h){let c=a.array,u=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,h,c){let u=h.array,d=h.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];i.bufferSubData(c,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a,h){return a.start-h.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=t.get(a);h&&(i.deleteBuffer(h.buffer),t.delete(a))}function l(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,h));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,h),c.version=a.version}}return{get:r,remove:o,update:l}}var gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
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
#endif`,Sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wp=`#ifdef USE_BATCHING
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
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ip=`#ifdef USE_BUMPMAP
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zp=`#define PI 3.141592653589793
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
} // validated`,kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nm=`#ifdef USE_GRADIENTMAP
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
}`,im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,am=`#ifdef USE_ANISOTROPY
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
#endif`,lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dm=`PhysicalMaterial material;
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
#endif`,fm=`uniform sampler2D dfgLUT;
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
}`,pm=`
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tm=`#if defined( USE_POINTS_UV )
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
#endif`,Am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bm=`#ifdef USE_NORMALMAP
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
#endif`,zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tg=`float getShadowMask() {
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
}`,eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gg=`uniform sampler2D t2D;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform float backgroundBlurriness;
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`#include <common>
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
}`,bg=`#if DEPTH_PACKING == 3200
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
}`,Sg=`#define DISTANCE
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
}`,wg=`#define DISTANCE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`uniform float scale;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Pg=`#define LAMBERT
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
}`,Lg=`#define LAMBERT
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
}`,Dg=`#define MATCAP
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
}`,Ng=`#define MATCAP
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
}`,Ug=`#define NORMAL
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
}`,Fg=`#define NORMAL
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
}`,Og=`#define PHONG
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
}`,Bg=`#define PHONG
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
}`,zg=`#define STANDARD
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
}`,kg=`#define STANDARD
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
}`,Gg=`#define TOON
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
}`,Vg=`#define TOON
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
}`,Hg=`uniform float size;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,qg=`uniform vec3 color;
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
}`,Yg=`uniform float rotation;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:gp,alphahash_pars_fragment:xp,alphamap_fragment:vp,alphamap_pars_fragment:_p,alphatest_fragment:yp,alphatest_pars_fragment:Mp,aomap_fragment:bp,aomap_pars_fragment:Sp,batching_pars_vertex:wp,batching_vertex:Tp,begin_vertex:Ap,beginnormal_vertex:Ep,bsdfs:Rp,iridescence_fragment:Cp,bumpmap_pars_fragment:Ip,clipping_planes_fragment:Pp,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Np,color_fragment:Up,color_pars_fragment:Fp,color_pars_vertex:Op,color_vertex:Bp,common:zp,defaultnormal_vertex:kp,displacementmap_pars_vertex:Gp,displacementmap_vertex:Vp,emissivemap_fragment:Hp,emissivemap_pars_fragment:Wp,colorspace_fragment:Xp,colorspace_pars_fragment:qp,envmap_fragment:Yp,envmap_common_pars_fragment:Zp,envmap_pars_fragment:Jp,envmap_pars_vertex:$p,envmap_physical_pars_fragment:am,envmap_vertex:Kp,fog_vertex:jp,fog_pars_vertex:Qp,fog_fragment:tm,fog_pars_fragment:em,gradientmap_pars_fragment:nm,lightmap_pars_fragment:im,lights_lambert_fragment:sm,lights_lambert_pars_fragment:rm,lights_pars_begin:om,lights_toon_fragment:lm,lights_toon_pars_fragment:cm,lights_phong_fragment:hm,lights_phong_pars_fragment:um,lights_physical_fragment:dm,lights_physical_pars_fragment:fm,lights_fragment_begin:pm,lights_fragment_maps:mm,lights_fragment_end:gm,lightprobes_pars_fragment:xm,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:ym,logdepthbuf_vertex:Mm,map_fragment:bm,map_pars_fragment:Sm,map_particle_fragment:wm,map_particle_pars_fragment:Tm,metalnessmap_fragment:Am,metalnessmap_pars_fragment:Em,morphinstance_vertex:Rm,morphcolor_vertex:Cm,morphnormal_vertex:Im,morphtarget_pars_vertex:Pm,morphtarget_vertex:Lm,normal_fragment_begin:Dm,normal_fragment_maps:Nm,normal_pars_fragment:Um,normal_pars_vertex:Fm,normal_vertex:Om,normalmap_pars_fragment:Bm,clearcoat_normal_fragment_begin:zm,clearcoat_normal_fragment_maps:km,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Vm,opaque_fragment:Hm,packing:Wm,premultiplied_alpha_fragment:Xm,project_vertex:qm,dithering_fragment:Ym,dithering_pars_fragment:Zm,roughnessmap_fragment:Jm,roughnessmap_pars_fragment:$m,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:jm,shadowmap_vertex:Qm,shadowmask_pars_fragment:tg,skinbase_vertex:eg,skinning_pars_vertex:ng,skinning_vertex:ig,skinnormal_vertex:sg,specularmap_fragment:rg,specularmap_pars_fragment:og,tonemapping_fragment:ag,tonemapping_pars_fragment:lg,transmission_fragment:cg,transmission_pars_fragment:hg,uv_pars_fragment:ug,uv_pars_vertex:dg,uv_vertex:fg,worldpos_vertex:pg,background_vert:mg,background_frag:gg,backgroundCube_vert:xg,backgroundCube_frag:vg,cube_vert:_g,cube_frag:yg,depth_vert:Mg,depth_frag:bg,distance_vert:Sg,distance_frag:wg,equirect_vert:Tg,equirect_frag:Ag,linedashed_vert:Eg,linedashed_frag:Rg,meshbasic_vert:Cg,meshbasic_frag:Ig,meshlambert_vert:Pg,meshlambert_frag:Lg,meshmatcap_vert:Dg,meshmatcap_frag:Ng,meshnormal_vert:Ug,meshnormal_frag:Fg,meshphong_vert:Og,meshphong_frag:Bg,meshphysical_vert:zg,meshphysical_frag:kg,meshtoon_vert:Gg,meshtoon_frag:Vg,points_vert:Hg,points_frag:Wg,shadow_vert:Xg,shadow_frag:qg,sprite_vert:Yg,sprite_frag:Zg},Yr=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gn(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:wi});r.uniforms.tEquirect.value=e;let o=new me(s,r),l=e.minFilter;return e.minFilter===Ye&&(e.minFilter=de),new Vs(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},il=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Vs(1,10,null),this._boxMesh=new me(new Gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ti||t.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=zu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sl(i,t,e){return new Yr(i,{minFilter:Ye,generateMipmaps:t,type:Je,colorSpace:ns,depthBuffer:e})}function Zs(i,t,e){return new tn({name:i,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:e,side:on,blending:wi,depthTest:!1,depthWrite:!1})}function Bu(i){return Zs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zu(i){return Zs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jg=256,ku=256,$g=512,Xc=class{constructor(t){this._cubeMapGenerator=new il(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Wr(6/r),16),Jg),l=Math.min(2*o,ku),a=2/l,h=2/o,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-a*a/6,0)),.25*h);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=sl(o,!1,!1),n.texture.minFilter=de);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Kg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(c*c),d.level.value=Math.log2(u.width/l),d.sourceSize.value=l,d.radius.value=o>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ti||t.mapping===Vi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Wr(s),ku),$g);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Kg(){return Zs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},hi={basic:{uniforms:mn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:mn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:mn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:mn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:mn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:mn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:mn([_t.points,_t.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:mn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:mn([_t.common,_t.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:mn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:mn([_t.sprite,_t.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:mn([_t.common,_t.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:mn([_t.lights,_t.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};hi.physical={uniforms:mn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var el={r:0,b:0,g:0},jg=new xe,o0=new Vt;o0.set(-1,0,0,0,1,0,0,0,1);function Qg(i,t,e,n,s,r){let o=new Nt(0),l=s===!0?0:1,a,h,c=null,u=0,d=null,f=new WeakMap,p=null;function x(w){let _=w.isScene===!0?w.background:null;if(_&&_.isTexture){let v=_.mapping;(v===Ti||v===Vi||v===us||v===Or)&&w.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(w):_=t.get(_)}return _}function m(w){let _=w.background,v=f.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(w,v));let M=w.backgroundBlurriness;if(v.texture!==_||v.version!==_.pmremVersion||v.blurriness!==M){let T=_.image;if(!(T&&(_.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;p===null&&(p=new Xc(i)),v.renderTarget=p.fromTexture(_,M,v.renderTarget),v.texture!==_&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),_.addEventListener("dispose",v.onTextureDispose),v.texture=_),v.version=_.pmremVersion,v.blurriness=M}return v.renderTarget.texture}function g(w){let _=!1,v=x(w);v===null?S(o,l):v&&v.isColor&&(S(v,1),_=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,_){let v=x(_);v&&v.isCubeTexture?(h===void 0&&(h=new me(new Gn(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:fs(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jg.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(o0),h.material.toneMapped=oe.getTransfer(v.colorSpace)!==ye,(c!==v||u!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,c=v,u=v.version,d=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(a===void 0&&(a=new me(new Si(2,2),new tn({name:"BackgroundMaterial",uniforms:fs(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=v,a.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,a.material.toneMapped=oe.getTransfer(v.colorSpace)!==ye,v.matrixAutoUpdate===!0&&v.updateMatrix(),a.material.uniforms.uvTransform.value.copy(v.matrix),(c!==v||u!==v.version||d!==i.toneMapping)&&(a.material.needsUpdate=!0,c=v,u=v.version,d=i.toneMapping),a.layers.enableAll(),w.unshift(a,a.geometry,a.material,0,0,null))}function S(w,_){w.getRGB(el,zc(i)),e.buffers.color.setClear(el.r,el.g,el.b,_,r)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,_=1){o.set(w),l=_,S(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,S(o,l)},render:g,addToRenderList:y,dispose:b}}function t1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function l(I,L,P,C,N){let B=!1,z=u(I,C,P,L);r!==z&&(r=z,h(r.object)),B=f(I,C,P,N),B&&p(I,C,P,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,b(I,L,P,C),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function a(){return i.createVertexArray()}function h(I){return i.bindVertexArray(I)}function c(I){return i.deleteVertexArray(I)}function u(I,L,P,C){let N=C.wireframe===!0,B=n[L.id];B===void 0&&(B={},n[L.id]=B);let z=I.isInstancedMesh===!0?I.id:0,q=B[z];q===void 0&&(q={},B[z]=q);let V=q[P.id];V===void 0&&(V={},q[P.id]=V);let U=V[N];return U===void 0&&(U=d(a()),V[N]=U),U}function d(I){let L=[],P=[],C=[];for(let N=0;N<e;N++)L[N]=0,P[N]=0,C[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:C,object:I,attributes:{},index:null}}function f(I,L,P,C){let N=r.attributes,B=L.attributes,z=0,q=P.getAttributes();for(let V in q)if(q[V].location>=0){let j=N[V],tt=B[V];if(tt===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor)),j===void 0||j.attribute!==tt||tt&&j.data!==tt.data)return!0;z++}return r.attributesNum!==z||r.index!==C}function p(I,L,P,C){let N={},B=L.attributes,z=0,q=P.getAttributes();for(let V in q)if(q[V].location>=0){let j=B[V];j===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(j=I.instanceColor));let tt={};tt.attribute=j,j&&j.data&&(tt.data=j.data),N[V]=tt,z++}r.attributes=N,r.attributesNum=z,r.index=C}function x(){let I=r.newAttributes;for(let L=0,P=I.length;L<P;L++)I[L]=0}function m(I){g(I,0)}function g(I,L){let P=r.newAttributes,C=r.enabledAttributes,N=r.attributeDivisors;P[I]=1,C[I]===0&&(i.enableVertexAttribArray(I),C[I]=1),N[I]!==L&&(i.vertexAttribDivisor(I,L),N[I]=L)}function y(){let I=r.newAttributes,L=r.enabledAttributes;for(let P=0,C=L.length;P<C;P++)L[P]!==I[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function S(I,L,P,C,N,B,z){z===!0?i.vertexAttribIPointer(I,L,P,N,B):i.vertexAttribPointer(I,L,P,C,N,B)}function b(I,L,P,C){x();let N=C.attributes,B=P.getAttributes(),z=L.defaultAttributeValues;for(let q in B){let V=B[q];if(V.location>=0){let U=N[q];if(U===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(U=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(U=I.instanceColor)),U!==void 0){let j=U.normalized,tt=U.itemSize,bt=t.get(U);if(bt===void 0)continue;let Z=bt.buffer,lt=bt.type,St=bt.bytesPerElement,Rt=lt===i.INT||lt===i.UNSIGNED_INT||U.gpuType===xa;if(U.isInterleavedBufferAttribute){let mt=U.data,qt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Mt=U.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let at=0;at<V.locationSize;at++)g(V.location+at,mt.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let at=0;at<V.locationSize;at++)m(V.location+at);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let at=0;at<V.locationSize;at++)S(V.location+at,tt/V.locationSize,lt,j,qt*St,(Mt+tt/V.locationSize*at)*St,Rt)}else{if(U.isInstancedBufferAttribute){for(let mt=0;mt<V.locationSize;mt++)g(V.location+mt,U.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let mt=0;mt<V.locationSize;mt++)m(V.location+mt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let mt=0;mt<V.locationSize;mt++)S(V.location+mt,tt/V.locationSize,lt,j,tt*St,tt/V.locationSize*mt*St,Rt)}}else if(z!==void 0){let j=z[q];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(V.location,j);break;case 3:i.vertexAttrib3fv(V.location,j);break;case 4:i.vertexAttrib4fv(V.location,j);break;default:i.vertexAttrib1fv(V.location,j)}}}}y()}function w(){T();for(let I in n){let L=n[I];for(let P in L){let C=L[P];for(let N in C){let B=C[N];for(let z in B)c(B[z].object),delete B[z];delete C[N]}}delete n[I]}}function _(I){if(n[I.id]===void 0)return;let L=n[I.id];for(let P in L){let C=L[P];for(let N in C){let B=C[N];for(let z in B)c(B[z].object),delete B[z];delete C[N]}}delete n[I.id]}function v(I){for(let L in n){let P=n[L];for(let C in P){let N=P[C];if(N[I.id]===void 0)continue;let B=N[I.id];for(let z in B)c(B[z].object),delete B[z];delete N[I.id]}}}function M(I){for(let L in n){let P=n[L],C=I.isInstancedMesh===!0?I.id:0,N=P[C];if(N!==void 0){for(let B in N){let z=N[B];for(let q in z)c(z[q].object),delete z[q];delete N[B]}delete P[C],Object.keys(P).length===0&&delete n[L]}}}function T(){A(),o=!0,r!==s&&(r=s,h(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:T,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:_,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function e1(i,t,e){let n;function s(a){n=a}function r(a,h){i.drawArrays(n,a,h),e.update(h,n,1)}function o(a,h,c){c!==0&&(i.drawArraysInstanced(n,a,h,c),e.update(h,n,c))}function l(a,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=h[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function n1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==yn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let M=v===Je&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ln&&v!==Ze&&!M&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=a(h);c!==h&&(zt("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:b,maxSamples:w,samples:_}}function i1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new En,l=new Vt,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?c(null):h();else{let y=r?0:n,S=y*4,b=g.clippingState||null;a.value=b,b=c(p,d,S,f);for(let w=0;w!==S;++w)b[w]=e[w];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function h(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=a.value,p!==!0||m===null){let g=f+x*4,y=d.matrixWorldInverse;l.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,b=f;S!==x;++S,b+=4)o.copy(u[S]).applyMatrix4(y,l),o.normal.toArray(m,b),m[b+3]=o.constant}a.value=m,a.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Gu=256,s1=3,r1=20,a0=256,l0=16,o1=3,a1=new O,l1=new Nt,Wi=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new il(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=a1}=r,a=this._renderer;this._setSize(o);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=a.autoClear,d=a.autoClearColor,f=a.autoClearDepth,p=a.autoClearStencil,x=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,x===null&&(t.background=a.getClearColor(l1));let m=new Vs(n,s,c);return m.position.copy(l),m.update(a,t),a.autoClear=u,a.autoClearColor=d,a.autoClearDepth=f,a.autoClearStencil=p,t.background=x,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Gu,Wr(t))}_fromTexture(t,e){t.mapping===Ti||t.mapping===Vi?this._setSize(t.image.length===0?Gu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=sl(t,!1,!1),n=Math.log2(t)-s1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=c1(),this._integrationMaterial=h1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/l0);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-o1)r.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(a0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=u1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function c1(){return Zs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${a0}u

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
	`)}function h1(){return Zs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:l0}},`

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
	`)}function u1(){return Zs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r1}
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
	`)}function d1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===us||f===Or)if(t.has(d)){let p=t.get(d).texture;return l(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Yr(p.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",h),l(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===us||f===Or,x=f===Ti||f===Vi;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Wi(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||x&&y&&a(y)?(n===null&&(n=new Wi(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",c),m.texture):null}}}return d}function l(d,f){return f===us?d.mapping=Ti:f===Or&&(d.mapping=Vi),d}function a(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function f1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&kn("WebGLRenderer: "+n+" extension not supported."),s}}}function p1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function l(p){a(p.target)}function a(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function c(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,S=m.count>=65535?Bs:Os,b=new S(Math.ceil(y/3)*6,1),w=b.array;if(x!==null){let v=x.array;g=x.version;for(let M=0,T=0;M<y;M+=3){let A=v[M+0],I=v[M+1],L=v[M+2];w[T++]=A,w[T++]=I,w[T++]=I,w[T++]=L,w[T++]=L,w[T++]=A}}else{g=m.version;for(let v=0,M=0;v<y;v+=3){let T=v+0,A=v+1,I=v+2;w[M++]=T,w[M++]=A,w[M++]=A,w[M++]=I,w[M++]=I,w[M++]=T}}b.version=g;let _=r.get(p);_&&t.remove(_),r.set(p,b)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&a(x)}}return{get:h,update:c,getWireframeAttribute:d,dispose:f}}function m1(i,t,e){let n;function s(u){n=u}let r,o;function l(u){r=u.type,o=u.bytesPerElement}function a(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function h(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function c(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=h,this.renderMultiDraw=c}function g1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Gt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function x1(i,t,e){let n=new WeakMap,s=new be;function r(o,l,a){let h=o.morphTargetInfluences,c=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=c!==void 0?c.length:0,d=n.get(l);if(d===void 0||d.count!==u){let T=function(){v.dispose(),n.delete(l),l.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let b=l.attributes.position.count*S,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let _=new Float32Array(b*w*4*u),v=new yr(_,b,w,u);v.type=Ze,v.needsUpdate=!0;let M=S*4;for(let A=0;A<u;A++){let I=m[A],L=g[A],P=y[A],C=b*w*4*A;for(let N=0;N<I.count;N++){let B=N*M;f===!0&&(s.fromBufferAttribute(I,N),_[C+B+0]=s.x,_[C+B+1]=s.y,_[C+B+2]=s.z,_[C+B+3]=0),p===!0&&(s.fromBufferAttribute(L,N),_[C+B+4]=s.x,_[C+B+5]=s.y,_[C+B+6]=s.z,_[C+B+7]=0),x===!0&&(s.fromBufferAttribute(P,N),_[C+B+8]=s.x,_[C+B+9]=s.y,_[C+B+10]=s.z,_[C+B+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new rt(b,w)},n.set(l,d),l.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<h.length;x++)f+=h[x];let p=l.morphTargetsRelative?1:1-f;a.getUniforms().setValue(i,"morphTargetBaseInfluence",p),a.getUniforms().setValue(i,"morphTargetInfluences",h)}a.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function v1(i,t,e,n,s){let r=new WeakMap;function o(h){let c=s.render.frame,u=h.geometry,d=t.get(h,u);if(r.get(d)!==c&&(t.update(d),r.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),r.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function l(){r=new WeakMap}function a(h){let c=h.target;c.removeEventListener("dispose",a),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:l}}var _1={[mc]:"LINEAR_TONE_MAPPING",[gc]:"REINHARD_TONE_MAPPING",[xc]:"CINEON_TONE_MAPPING",[vc]:"ACES_FILMIC_TONE_MAPPING",[yc]:"AGX_TONE_MAPPING",[Mc]:"NEUTRAL_TONE_MAPPING",[_c]:"CUSTOM_TONE_MAPPING"};function y1(i,t,e,n,s,r){let o=new We(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,h=null,c=new _e;c.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let u=new ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new me(c,u),f=new pa(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,S=[],b=!1,w=performance.now();this.setSize=function(_,v){o.setSize(_,v),l!==null&&l.setSize(_,v),a!==null&&a.setSize(_,v);for(let M=0;M<S.length;M++){let T=S[M];T.setSize&&T.setSize(_,v)}},this.setEffects=function(_){S=_,b=S.length>0&&S[0].isRenderPass===!0;let v=o.width,M=o.height;S.length>0&&l===null&&(l=new We(v,M,{type:Je,depthBuffer:!1,stencilBuffer:!1}),a=new We(v,M,{type:Je,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&S.some(A=>A.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&h===null&&(h=new In(v,M),r===!0&&(h.format=li,h.type=ds)),o.dispose(),o.depthTexture=T?h:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let A=0;A<S.length;A++){let I=S[A];I.setSize&&I.setSize(v,M),T&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(h)}},this.begin=function(_,v){if(m||_.toneMapping===ai&&S.length===0)return!1;if(y=v,v!==null){let M=v.width,T=v.height;(o.width!==M||o.height!==T)&&this.setSize(M,T)}return b===!1&&_.setRenderTarget(o),g=_.toneMapping,_.toneMapping=ai,!0},this.hasRenderPass=function(){return b},this.end=function(_){_.toneMapping=g,m=!0;let v=performance.now(),M=(v-w)/1e3;w=v;let T=o,A=l;for(let I=0;I<S.length;I++){let L=S[I];L.enabled!==!1&&(L.render(_,A,T,M),L.needsSwap!==!1&&(T=A,A=A===l?a:l))}if(p!==_.outputColorSpace||x!==_.toneMapping){p=_.outputColorSpace,x=_.toneMapping,u.defines={},oe.getTransfer(p)===ye&&(u.defines.SRGB_TRANSFER="");let I=_1[x];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,_.setRenderTarget(y),_.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),h!==null&&h.dispose(),c.dispose(),u.dispose()}}var c0=new pn,h0=new In(1,1),u0=new Tr(1),d0=new yr,f0=new Mi,p0=new wr,Vu=[],Hu=[],Wu=new Float32Array(16),Xu=new Float32Array(9),qu=new Float32Array(4);function Js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vu[s];if(r===void 0&&(r=new Float32Array(s),Vu[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ol(i,t){let e=Hu[t];e===void 0&&(e=new Int32Array(t),Hu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function M1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function T1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,n))return;qu.set(n),i.uniformMatrix2fv(this.addr,!1,qu),Ke(e,n)}}function A1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,n))return;Xu.set(n),i.uniformMatrix3fv(this.addr,!1,Xu),Ke(e,n)}}function E1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,n))return;Wu.set(n),i.uniformMatrix4fv(this.addr,!1,Wu),Ke(e,n)}}function R1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function L1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function al(i){return i.version===0&&(i.compareFunction=Dc,i.needsUpdate=!0),i}function F1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=al(h0):r=c0,e.setTexture2D(t||r,s)}function O1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||f0,s)}function B1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=al(u0):r=p0,e.setTextureCube(t||r,s)}function z1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||d0,s)}function k1(i){switch(i){case 5126:return M1;case 35664:return b1;case 35665:return S1;case 35666:return w1;case 35674:return T1;case 35675:return A1;case 35676:return E1;case 5124:case 35670:return R1;case 35667:case 35671:return C1;case 35668:case 35672:return I1;case 35669:case 35673:return P1;case 5125:return L1;case 36294:return D1;case 36295:return N1;case 36296:return U1;case 35678:case 36198:case 36298:case 36306:case 35682:return F1;case 35679:case 36299:case 36307:return O1;case 35680:case 36300:case 36308:case 36293:return B1;case 36289:case 36303:case 36311:case 36292:return z1}}function G1(i,t){i.uniform1fv(this.addr,t)}function V1(i,t){let e=Js(t,this.size,2);i.uniform2fv(this.addr,e)}function H1(i,t){let e=Js(t,this.size,3);i.uniform3fv(this.addr,e)}function W1(i,t){let e=Js(t,this.size,4);i.uniform4fv(this.addr,e)}function X1(i,t){let e=Js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function q1(i,t){let e=Js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Y1(i,t){let e=Js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Z1(i,t){i.uniform1iv(this.addr,t)}function J1(i,t){i.uniform2iv(this.addr,t)}function $1(i,t){i.uniform3iv(this.addr,t)}function K1(i,t){i.uniform4iv(this.addr,t)}function j1(i,t){i.uniform1uiv(this.addr,t)}function Q1(i,t){i.uniform2uiv(this.addr,t)}function tx(i,t){i.uniform3uiv(this.addr,t)}function ex(i,t){i.uniform4uiv(this.addr,t)}function nx(i,t,e){let n=this.cache,s=t.length,r=ol(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=al(h0):o=c0;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function ix(i,t,e){let n=this.cache,s=t.length,r=ol(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||f0,r[o])}function sx(i,t,e){let n=this.cache,s=t.length,r=ol(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=al(u0):o=p0;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function rx(i,t,e){let n=this.cache,s=t.length,r=ol(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||d0,r[o])}function ox(i){switch(i){case 5126:return G1;case 35664:return V1;case 35665:return H1;case 35666:return W1;case 35674:return X1;case 35675:return q1;case 35676:return Y1;case 5124:case 35670:return Z1;case 35667:case 35671:return J1;case 35668:case 35672:return $1;case 35669:case 35673:return K1;case 5125:return j1;case 36294:return Q1;case 36295:return tx;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}var qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=k1(e.type)}},Yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ox(e.type)}},Zc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Hc=/(\w+)(\])?(\[|\.)?/g;function Yu(i,t){i.seq.push(t),i.map[t.id]=t}function ax(i,t,e){let n=i.name,s=n.length;for(Hc.lastIndex=0;;){let r=Hc.exec(n),o=Hc.lastIndex,l=r[1],a=r[2]==="]",h=r[3];if(a&&(l=l|0),h===void 0||h==="["&&o+2===s){Yu(e,h===void 0?new qc(l,i,t):new Yc(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new Zc(l),Yu(e,u)),e=u}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);ax(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Zu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var lx=37297,cx=0;function hx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var Ju=new Vt;function ux(i){oe._getMatrix(Ju,oe.workingColorSpace,i);let t=`mat3( ${Ju.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case vr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $u(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+hx(i.getShaderSource(t),l)}else return r}function dx(i,t){let e=ux(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fx={[mc]:"Linear",[gc]:"Reinhard",[xc]:"Cineon",[vc]:"ACESFilmic",[yc]:"AgX",[Mc]:"Neutral",[_c]:"Custom"};function px(i,t){let e=fx[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nl=new O;function mx(){oe.getLuminanceCoefficients(nl);let i=nl.x.toFixed(4),t=nl.y.toFixed(4),e=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function xx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function qr(i){return i!==""}function Ku(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ju(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jc(i){return i.replace(_x,yx)}function yx(i,t){let e=$t[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jc(e)}var Mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qu(i){return i.replace(Mx,bx)}function bx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function t0(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Sx={[Ur]:"SHADOWMAP_TYPE_PCF",[Hs]:"SHADOWMAP_TYPE_VSM"};function wx(i){return Sx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tx={[Vi]:"ENVMAP_MODE_REFRACTION"};function Ax(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ex={[pc]:"ENVMAP_BLENDING_MULTIPLY",[xu]:"ENVMAP_BLENDING_MIX",[vu]:"ENVMAP_BLENDING_ADD"};function Rx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ex[i.combine]||"ENVMAP_BLENDING_NONE"}function Cx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=wx(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Ax(e),u=Rx(e),d=gx(e),f=xx(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(qr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(qr).join(`
`),m.length>0&&(m+=`
`)):(x=[t0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),m=[t0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?$t.tonemapping_pars_fragment:"",e.toneMapping!==ai?px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,dx("linearToOutputTexel",e.outputColorSpace),mx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qr).join(`
`)),o=Jc(o),o=Ku(o,e),o=ju(o,e),l=Jc(l),l=Ku(l,e),l=ju(l,e),o=Qu(o),l=Qu(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,S=g+m+l,b=Zu(s,s.VERTEX_SHADER,y),w=Zu(s,s.FRAGMENT_SHADER,S);s.attachShader(p,b),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function _(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(b)||"",P=s.getShaderInfoLog(w)||"",C=I.trim(),N=L.trim(),B=P.trim(),z=!0,q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,w);else{let V=$u(s,b,"vertex"),U=$u(s,w,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+V+`
`+U)}else C!==""?zt("WebGLProgram: Program Info Log:",C):(N===""||B==="")&&(q=!1);q&&(A.diagnostics={runnable:z,programLog:C,vertexShader:{log:N,prefix:x},fragmentShader:{log:B,prefix:m}})}s.deleteShader(b),s.deleteShader(w),v=new Ys(s,p),M=vx(s,p)}let v;this.getUniforms=function(){return v===void 0&&_(this),v};let M;this.getAttributes=function(){return M===void 0&&_(this),M};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(p,lx)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=w,this}var Ix=0,$c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kc(t),e.set(t,n)),n}},Kc=class{constructor(t){this.id=Ix++,this.code=t,this.usedTimes=0}};function Px(i){return i===Hi||i===Vr||i===Hr}function Lx(i,t,e,n,s,r){let o=new Mr,l=new $c,a=new Set,h=[],c=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return a.add(v),v===0?"uv":`uv${v}`}function p(v,M,T,A,I,L){let P=A.fog,C=I.geometry,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=t.get(v.envMap||N,B),q=d[v.type],V=n.precision;v.precision!==null&&(V=n.getMaxPrecision(v.precision),V!==v.precision&&zt("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));let U=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,j=U!==void 0?U.length:0,tt=0;C.morphAttributes.position!==void 0&&(tt=1),C.morphAttributes.normal!==void 0&&(tt=2),C.morphAttributes.color!==void 0&&(tt=3);let bt,Z,lt,St;if(q){let xt=hi[q];bt=xt.vertexShader,Z=xt.fragmentShader}else{bt=v.vertexShader,Z=v.fragmentShader;let xt=l.getVertexShaderStage(v),ee=l.getFragmentShaderStage(v);l.update(v,xt,ee),lt=xt.id,St=ee.id}let Rt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),qt=I.isInstancedMesh===!0,Mt=I.isBatchedMesh===!0,at=!!v.map,It=!!v.matcap,Qt=!!z,Lt=Qt&&z.isPMREMTexture===!0,Yt=!!v.aoMap,Zt=!!v.lightMap,he=!!v.bumpMap&&v.wireframe===!1,ue=!!v.normalMap,Se=!!v.displacementMap,fe=!!v.emissiveMap,we=!!v.metalnessMap,je=!!v.roughnessMap,ke=v.anisotropy>0,G=v.clearcoat>0,Te=v.diffuseRoughness>0,le=v.dispersion>0,ge=v.retroreflectivity>0,st=v.iridescence>0,Ce=v.sheen>0,Ft=v.transmission>0,kt=ke&&!!v.anisotropyMap,D=G&&!!v.clearcoatMap,E=G&&!!v.clearcoatNormalMap,H=G&&!!v.clearcoatRoughnessMap,et=Te&&!!v.diffuseRoughnessMap,Q=st&&!!v.iridescenceMap,ct=st&&!!v.iridescenceThicknessMap,ut=Ce&&!!v.sheenColorMap,$=Ce&&!!v.sheenRoughnessMap,K=!!v.specularMap,ht=!!v.specularColorMap,Tt=!!v.specularIntensityMap,F=Ft&&!!v.transmissionMap,J=Ft&&!!v.thicknessMap,nt=!!v.gradientMap,ot=!!v.alphaMap,pt=v.alphaTest>0,gt=!!v.alphaHash,Ht=!!v.extensions,it=ai;v.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(it=i.toneMapping);let te=Lt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Dt={shaderID:q,shaderType:v.type,shaderName:v.name,vertexShader:bt,fragmentShader:Z,defines:v.defines,customVertexShaderID:lt,customFragmentShaderID:St,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:Mt,batchingColor:Mt&&I._colorsTexture!==null,instancing:qt,instancingColor:qt&&I.instanceColor!==null,instancingMorph:qt&&I.morphTexture!==null,outputColorSpace:Rt===null?i.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:at,matcap:It,envMap:Qt,envMapMode:Qt&&z.mapping,envMapPMREM:Lt,envMapMaxLod:Lt?te.length-1:null,envMapSize:Lt?te[0].width:null,aoMap:Yt,lightMap:Zt,bumpMap:he,normalMap:ue,displacementMap:Se,emissiveMap:fe,normalMapObjectSpace:ue&&v.normalMapType===Mu,normalMapTangentSpace:ue&&v.normalMapType===Qa,packedNormalMap:ue&&v.normalMapType===Qa&&Px(v.normalMap.format),metalnessMap:we,roughnessMap:je,anisotropy:ke,anisotropyMap:kt,clearcoat:G,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:Te,diffuseRoughnessMap:et,dispersion:le,retroreflection:ge,iridescence:st,iridescenceMap:Q,iridescenceThicknessMap:ct,sheen:Ce,sheenColorMap:ut,sheenRoughnessMap:$,specularMap:K,specularColorMap:ht,specularIntensityMap:Tt,transmission:Ft,transmissionMap:F,thicknessMap:J,gradientMap:nt,opaque:v.transparent===!1&&v.blending===Ws&&v.alphaToCoverage===!1,alphaMap:ot,alphaTest:pt,alphaHash:gt,combine:v.combine,mapUv:at&&f(v.map.channel),aoMapUv:Yt&&f(v.aoMap.channel),lightMapUv:Zt&&f(v.lightMap.channel),bumpMapUv:he&&f(v.bumpMap.channel),normalMapUv:ue&&f(v.normalMap.channel),displacementMapUv:Se&&f(v.displacementMap.channel),emissiveMapUv:fe&&f(v.emissiveMap.channel),metalnessMapUv:we&&f(v.metalnessMap.channel),roughnessMapUv:je&&f(v.roughnessMap.channel),anisotropyMapUv:kt&&f(v.anisotropyMap.channel),clearcoatMapUv:D&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(v.sheenRoughnessMap.channel),specularMapUv:K&&f(v.specularMap.channel),specularColorMapUv:ht&&f(v.specularColorMap.channel),specularIntensityMapUv:Tt&&f(v.specularIntensityMap.channel),transmissionMapUv:F&&f(v.transmissionMap.channel),thicknessMapUv:J&&f(v.thicknessMap.channel),alphaMapUv:ot&&f(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ue||ke),vertexNormals:!!C.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!C.attributes.uv&&(at||ot),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||C.attributes.normal===void 0&&ue===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:tt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:at&&v.map.isVideoTexture===!0&&oe.getTransfer(v.map.colorSpace)===ye,decodeVideoTextureEmissive:fe&&v.emissiveMap.isVideoTexture===!0&&oe.getTransfer(v.emissiveMap.colorSpace)===ye,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===qe,flipSided:v.side===on,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ht&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&v.extensions.multiDraw===!0||Mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Dt.vertexUv1s=a.has(1),Dt.vertexUv2s=a.has(2),Dt.vertexUv3s=a.has(3),a.clear(),Dt}function x(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)M.push(T),M.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(m(M,v),g(M,v)),M.push(v.customProgramCacheKey),M.join()}function m(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function g(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let M=d[v.type],T;if(M){let A=hi[M];T=tl.clone(A.uniforms)}else T=v.uniforms;return T}function S(v,M){let T=c.get(M);return T!==void 0?++T.usedTimes:(T=new Cx(i,M,v,s),h.push(T),c.set(M,T)),T}function b(v){if(--v.usedTimes===0){let M=h.indexOf(v);h[M]=h[h.length-1],h.pop(),c.delete(v.cacheKey),v.destroy()}}function w(v){l.remove(v)}function _(){l.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:S,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:_}}function Dx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Nx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function e0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function n0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function l(d,f,p,x,m,g){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=o(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=m,y.group=g),t++,y}function a(d,f,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let S=l(d,f,p,x,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function h(d,f,p,x,m,g){let y=l(d,f,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function c(d,f){e.length>1&&e.sort(d||Nx),n.length>1&&n.sort(f||e0),s.length>1&&s.sort(f||e0)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:u,sort:c}}function Ux(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new n0,i.set(n,[o])):s>=r.length?(o=new n0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Fx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Nt};break;case"SpotLight":e={position:new O,direction:new O,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Ox(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Bx=0;function zx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kx(i){let t=new Fx,e=Ox(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new xe,o=new xe;function l(h){let c=0,u=0,d=0,f=0,p=0,x=0,m=0,g=0,y=0,S=0,b=0,w=0,_=0,v=0,M=0,T=0;h.sort(zx);for(let I=0,L=h.length;I<L;I++){let P=h[I],C=P.color,N=P.intensity,B=P.distance,z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Hi?z=P.shadow.map.texture:z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=C.r*N,u+=C.g*N,d+=C.b*N;else if(P.isSunLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,U=e.get(P);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=U,n.sunShadowMap[p]=z;let j=V.getViewportCount();for(let tt=0;tt<j;tt++)n.sunShadowMatrix[x+tt]=V.getMatrix(tt),n.sunShadowCascade[x+tt]=V._cascadeData[tt];x+=j,p++}n.sun[f]=q,f++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,U=e.get(P);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,n.directionalShadow[m]=U,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=P.shadow.matrix,w++}n.directional[m]=q,m++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(C).multiplyScalar(N),q.distance=B,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[y]=q;let V=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,V.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[y]=V.matrix,P.castShadow){let U=e.get(P);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,n.spotShadow[y]=U,n.spotShadowMap[y]=z,v++}y++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(C).multiplyScalar(N),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=q,S++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let V=P.shadow,U=e.get(P);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,U.shadowCameraNear=V.camera.near,U.shadowCameraFar=V.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=P.shadow.matrix,_++}n.point[g]=q,g++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(N),q.groundColor.copy(P.groundColor).multiplyScalar(N),n.hemi[b]=q,b++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==S||A.hemiLength!==b||A.numSunShadows!==p||A.numDirectionalShadows!==w||A.numPointShadows!==_||A.numSpotShadows!==v||A.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=S,n.point.length=g,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=y,A.rectAreaLength=S,A.hemiLength=b,A.numSunShadows=p,A.numDirectionalShadows=w,A.numPointShadows=_,A.numSpotShadows=v,A.numSpotMaps=M,n.version=Bx++)}function a(h,c){let u=0,d=0,f=0,p=0,x=0,m=0,g=c.matrixWorldInverse;for(let y=0,S=h.length;y<S;y++){let b=h[y];if(b.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(b.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:l,setupView:a,state:n}}function i0(i){let t=new kx(i),e=[],n=[],s=[];function r(u){c.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function l(u){n.push(u)}function a(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:a,setupLightsView:h,pushLight:o,pushShadow:l}}function Gx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new i0(i),t.set(s,[l])):r>=o.length?(l=new i0(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hx=`uniform sampler2D shadow_pass;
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
}`,Wx=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Xx=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],s0=new xe,Xr=new O,Wc=new O;function qx(i,t,e){let n=new is,s=new rt,r=new rt,o=new be,l=new as,a=new na,h={},c=e.maxTextureSize,u={[Gi]:on,[on]:Gi,[qe]:qe},d=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Vx,fragmentShader:Hx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new _e;p.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new me(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ur;let g=this.type;this.render=function(_,v,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===jh&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ur);let T=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(wi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=g!==this.type;P&&v.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(N=>N.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,N=_.length;C<N;C++){let B=_[C],z=B.shadow;if(z===void 0){zt("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let q=z.getFrameExtents();s.multiply(q),r.copy(z.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/q.x),s.x=r.x*q.x,z.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/q.y),s.y=r.y*q.y,z.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=V,z.map===null||P===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Hs){if(B.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new We(s.x,s.y,{format:Hi,type:Je,minFilter:de,magFilter:de,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new In(s.x,s.y,Ze),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=ii,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=De,z.map.depthTexture.magFilter=De}else B.isPointLight?(z.map=new Yr(s.x),z.map.depthTexture=new Tr(s.x,_n)):(z.map=new We(s.x,s.y),z.map.depthTexture=new In(s.x,s.y,_n)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=ii,this.type===Ur?(z.map.depthTexture.compareFunction=V?Lc:Pc,z.map.depthTexture.minFilter=de,z.map.depthTexture.magFilter=de):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=De,z.map.depthTexture.magFilter=De);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let U=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,M);let j=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let tt=0;tt<U;tt++){let bt=z.getCamera(tt);if(B.isPointLight){let Z=z.camera,lt=z.matrix,St=B.distance||Z.far;St!==Z.far&&(Z.far=St,Z.updateProjectionMatrix()),Xr.setFromMatrixPosition(B.matrixWorld),Z.position.copy(Xr),Wc.copy(Z.position),Wc.add(Wx[tt]),Z.up.copy(Xx[tt]),Z.lookAt(Wc),Z.updateMatrixWorld(),lt.makeTranslation(-Xr.x,-Xr.y,-Xr.z),s0.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(s0,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,tt),i.clear();else{tt===0&&(i.setRenderTarget(z.map),i.clear());let Z=z.getViewport(tt);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),L.viewport(o)}n=z.getFrustum(tt),b(v,M,bt,B,j,this.type)}z.isPointLightShadow!==!0&&this.type===Hs&&y(z,M),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(T,A,I)};function y(_,v){let M=t.update(x);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null?_.mapPass=new We(s.x,s.y,{format:Hi,type:Je}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),d.uniforms.shadow_pass.value=_.map.depthTexture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(v,null,M,d,x,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(v,null,M,f,x,null)}function S(_,v,M,T){let A=null,I=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(I!==void 0)A=I;else if(A=M.isPointLight===!0?a:l,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let L=A.uuid,P=v.uuid,C=h[L];C===void 0&&(C={},h[L]=C);let N=C[P];N===void 0&&(N=A.clone(),C[P]=N,v.addEventListener("dispose",w)),A=N}if(A.visible=v.visible,A.wireframe=v.wireframe,T===Hs?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:u[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=i.properties.get(A);L.light=M}return A}function b(_,v,M,T,A,I){if(_.visible===!1)return;if(_.layers.test(A)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&I===Hs)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,_.matrixWorld);let C=t.update(_),N=_.material;if(Array.isArray(N)){let B=C.groups;for(let z=0,q=B.length;z<q;z++){let V=B[z],U=N[V.materialIndex];if(U&&U.visible){let j=S(_,U,T,I);_.onBeforeShadow(i,_,v,M,C,j,V),i.renderBufferDirect(M,null,C,j,_,V),_.onAfterShadow(i,_,v,M,C,j,V)}}}else if(N.visible){let B=S(_,N,T,I);_.onBeforeShadow(i,_,v,M,C,B,null),i.renderBufferDirect(M,null,C,B,_,null),_.onAfterShadow(i,_,v,M,C,B,null)}}let P=_.children;for(let C=0,N=P.length;C<N;C++)b(P[C],v,M,T,A,I)}function w(_){_.target.removeEventListener("dispose",w);for(let M in h){let T=h[M],A=_.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}function Yx(i,t){function e(){let F=!1,J=new be,nt=null,ot=new be(0,0,0,0);return{setMask:function(pt){nt!==pt&&!F&&(i.colorMask(pt,pt,pt,pt),nt=pt)},setLocked:function(pt){F=pt},setClear:function(pt,gt,Ht,it,te){te===!0&&(pt*=it,gt*=it,Ht*=it),J.set(pt,gt,Ht,it),ot.equals(J)===!1&&(i.clearColor(pt,gt,Ht,it),ot.copy(J))},reset:function(){F=!1,nt=null,ot.set(-1,0,0,0)}}}function n(){let F=!1,J=!1,nt=null,ot=null,pt=null;return{setReversed:function(gt){if(J!==gt){let Ht=t.get("EXT_clip_control");gt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),J=gt;let it=pt;pt=null,this.setClear(it)}},getReversed:function(){return J},setTest:function(gt){gt?mt(i.DEPTH_TEST):qt(i.DEPTH_TEST)},setMask:function(gt){nt!==gt&&!F&&(i.depthMask(gt),nt=gt)},setFunc:function(gt){if(J&&(gt=Lu[gt]),ot!==gt){switch(gt){case Uo:i.depthFunc(i.NEVER);break;case Fo:i.depthFunc(i.ALWAYS);break;case Oo:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case Bo:i.depthFunc(i.EQUAL);break;case zo:i.depthFunc(i.GEQUAL);break;case ko:i.depthFunc(i.GREATER);break;case Go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=gt}},setLocked:function(gt){F=gt},setClear:function(gt){pt!==gt&&(pt=gt,J&&(gt=1-gt),i.clearDepth(gt))},reset:function(){F=!1,nt=null,ot=null,pt=null,J=!1}}}function s(){let F=!1,J=null,nt=null,ot=null,pt=null,gt=null,Ht=null,it=null,te=null;return{setTest:function(Dt){F||(Dt?mt(i.STENCIL_TEST):qt(i.STENCIL_TEST))},setMask:function(Dt){J!==Dt&&!F&&(i.stencilMask(Dt),J=Dt)},setFunc:function(Dt,xt,ee){(nt!==Dt||ot!==xt||pt!==ee)&&(i.stencilFunc(Dt,xt,ee),nt=Dt,ot=xt,pt=ee)},setOp:function(Dt,xt,ee){(gt!==Dt||Ht!==xt||it!==ee)&&(i.stencilOp(Dt,xt,ee),gt=Dt,Ht=xt,it=ee)},setLocked:function(Dt){F=Dt},setClear:function(Dt){te!==Dt&&(i.clearStencil(Dt),te=Dt)},reset:function(){F=!1,J=null,nt=null,ot=null,pt=null,gt=null,Ht=null,it=null,te=null}}}let r=new e,o=new n,l=new s,a={},h=new WeakMap,c={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,S=null,b=null,w=null,_=null,v=null,M=new Nt(0,0,0),T=0,A=!1,I=null,L=null,P=null,C=null,N=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,q=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=q>=2);let U=null,j={},tt=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),Z=new be().fromArray(tt),lt=new be().fromArray(bt);function St(F,J,nt,ot){let pt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(F,gt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<nt;Ht++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(J+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return gt}let Rt={};Rt[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),Rt[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Rt[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),mt(i.DEPTH_TEST),o.setFunc(Ps),ue(!1),Se(cc),mt(i.CULL_FACE),Zt(wi);function mt(F){c[F]!==!0&&(i.enable(F),c[F]=!0)}function qt(F){c[F]!==!1&&(i.disable(F),c[F]=!1)}function Mt(F,J){return F===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===J&&d[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),d[i.DRAW_FRAMEBUFFER]=J,d[i.READ_FRAMEBUFFER]=J,!0):d[F]===J?!1:(i.bindFramebuffer(F,J),d[F]=J,!0)}function at(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),d[F]||null}function It(F,J){let nt=p,ot=!1;if(F){nt=f.get(J),nt===void 0&&(nt=[],f.set(J,nt));let pt=F.textures;if(nt.length!==pt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Ht=pt.length;gt<Ht;gt++)nt[gt]=i.COLOR_ATTACHMENT0+gt;nt.length=pt.length,ot=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,ot=!0);ot&&i.drawBuffers(nt)}function Qt(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let Lt={[hs]:i.FUNC_ADD,[tu]:i.FUNC_SUBTRACT,[eu]:i.FUNC_REVERSE_SUBTRACT};Lt[nu]=i.MIN,Lt[iu]=i.MAX;let Yt={[su]:i.ZERO,[ru]:i.ONE,[ou]:i.SRC_COLOR,[dc]:i.SRC_ALPHA,[du]:i.SRC_ALPHA_SATURATE,[hu]:i.DST_COLOR,[lu]:i.DST_ALPHA,[au]:i.ONE_MINUS_SRC_COLOR,[fc]:i.ONE_MINUS_SRC_ALPHA,[uu]:i.ONE_MINUS_DST_COLOR,[cu]:i.ONE_MINUS_DST_ALPHA,[fu]:i.CONSTANT_COLOR,[pu]:i.ONE_MINUS_CONSTANT_COLOR,[mu]:i.CONSTANT_ALPHA,[gu]:i.ONE_MINUS_CONSTANT_ALPHA};function Zt(F,J,nt,ot,pt,gt,Ht,it,te,Dt){if(F===wi){m===!0&&(qt(i.BLEND),m=!1);return}if(m===!1&&(mt(i.BLEND),m=!0),F!==Qh){if(F!==g||Dt!==A){if((y!==hs||w!==hs)&&(i.blendEquation(i.FUNC_ADD),y=hs,w=hs),Dt)switch(F){case Ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFunc(i.ONE,i.ONE);break;case hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",F);break}else switch(F){case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hc:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uc:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",F);break}S=null,b=null,_=null,v=null,M.set(0,0,0),T=0,g=F,A=Dt}return}pt=pt||J,gt=gt||nt,Ht=Ht||ot,(J!==y||pt!==w)&&(i.blendEquationSeparate(Lt[J],Lt[pt]),y=J,w=pt),(nt!==S||ot!==b||gt!==_||Ht!==v)&&(i.blendFuncSeparate(Yt[nt],Yt[ot],Yt[gt],Yt[Ht]),S=nt,b=ot,_=gt,v=Ht),(it.equals(M)===!1||te!==T)&&(i.blendColor(it.r,it.g,it.b,te),M.copy(it),T=te),g=F,A=!1}function he(F,J){F.side===qe?qt(i.CULL_FACE):mt(i.CULL_FACE);let nt=F.side===on;J&&(nt=!nt),ue(nt),F.blending===Ws&&F.transparent===!1?Zt(wi):Zt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let ot=F.stencilWrite;l.setTest(ot),ot&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),we(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(F){I!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),I=F)}function Se(F){F!==$h?(mt(i.CULL_FACE),F!==L&&(F===cc?i.cullFace(i.BACK):F===Kh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qt(i.CULL_FACE),L=F}function fe(F){F!==P&&(z&&i.lineWidth(F),P=F)}function we(F,J,nt){F?(mt(i.POLYGON_OFFSET_FILL),(C!==J||N!==nt)&&(C=J,N=nt,o.getReversed()&&(J=-J,nt=-nt),i.polygonOffset(J,nt))):qt(i.POLYGON_OFFSET_FILL)}function je(F){F?mt(i.SCISSOR_TEST):qt(i.SCISSOR_TEST)}function ke(F){F===void 0&&(F=i.TEXTURE0+B-1),U!==F&&(i.activeTexture(F),U=F)}function G(F,J,nt){nt===void 0&&(U===null?nt=i.TEXTURE0+B-1:nt=U);let ot=j[nt];ot===void 0&&(ot={type:void 0,texture:void 0},j[nt]=ot),(ot.type!==F||ot.texture!==J)&&(U!==nt&&(i.activeTexture(nt),U=nt),i.bindTexture(F,J||Rt[F]),ot.type=F,ot.texture=J)}function Te(){let F=j[U];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function st(){try{i.texSubImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function Ce(){try{i.texSubImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function Ft(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function D(){try{i.texStorage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function E(){try{i.texStorage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function H(){try{i.texImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function et(){try{i.texImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function Q(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function ct(F,J){u[F]!==J&&(i.pixelStorei(F,J),u[F]=J)}function ut(F){Z.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Z.copy(F))}function $(F){lt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),lt.copy(F))}function K(F,J){let nt=h.get(J);nt===void 0&&(nt=new WeakMap,h.set(J,nt));let ot=nt.get(F);ot===void 0&&(ot=i.getUniformBlockIndex(J,F.name),i.uniformBlockBinding(J,ot,ot),nt.set(F,ot))}function ht(F,J,nt){let pt=h.get(J).get(F);a[pt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,nt),a[pt]=nt)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},u={},U=null,j={},d={},a={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,S=null,b=null,w=null,_=null,v=null,M=new Nt(0,0,0),T=0,A=!1,I=null,L=null,P=null,C=null,N=null,Z.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:mt,disable:qt,bindFramebuffer:Mt,getBoundFramebuffer:at,drawBuffers:It,useProgram:Qt,setBlending:Zt,setMaterial:he,setFlipSided:ue,setCullFace:Se,setLineWidth:fe,setPolygonOffset:we,setScissorTest:je,activeTexture:ke,bindTexture:G,unbindTexture:Te,compressedTexImage2D:le,compressedTexImage3D:ge,texImage2D:H,texImage3D:et,pixelStorei:ct,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:ht,texStorage2D:D,texStorage3D:E,texSubImage2D:st,texSubImage3D:Ce,compressedTexSubImage2D:Ft,compressedTexSubImage3D:kt,scissor:ut,viewport:$,reset:Tt}}function Zx(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new rt,c=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(D=>p.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,E){return m?new OffscreenCanvas(D,E):Ls("canvas")}function y(D,E,H){let et=1,Q=kt(D);if((Q.width>H||Q.height>H)&&(et=H/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ct=Math.floor(et*Q.width),ut=Math.floor(et*Q.height);d===void 0&&(d=g(ct,ut));let $=E?g(ct,ut):d;return $.width=ct,$.height=ut,$.getContext("2d").drawImage(D,0,0,ct,ut),zt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ct+"x"+ut+")."),$}else return"data"in D&&zt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),D;return D}function S(D){return D.type===Ze&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function b(D){i.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(D,E,H,et,Q,ct=!1){if(D!==null){if(i[D]!==void 0)return i[D];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ut;et&&(ut=t.get("EXT_texture_norm16"),ut||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=E;if(E===i.RED&&(H===i.FLOAT&&($=i.R32F),H===i.HALF_FLOAT&&($=i.R16F),H===i.UNSIGNED_BYTE&&($=i.R8),H===i.UNSIGNED_SHORT&&ut&&($=ut.R16_EXT),H===i.SHORT&&ut&&($=ut.R16_SNORM_EXT)),E===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.R8UI),H===i.UNSIGNED_SHORT&&($=i.R16UI),H===i.UNSIGNED_INT&&($=i.R32UI),H===i.BYTE&&($=i.R8I),H===i.SHORT&&($=i.R16I),H===i.INT&&($=i.R32I)),E===i.RG&&(H===i.FLOAT&&($=i.RG32F),H===i.HALF_FLOAT&&($=i.RG16F),H===i.UNSIGNED_BYTE&&($=i.RG8),H===i.UNSIGNED_SHORT&&ut&&($=ut.RG16_EXT),H===i.SHORT&&ut&&($=ut.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RG8UI),H===i.UNSIGNED_SHORT&&($=i.RG16UI),H===i.UNSIGNED_INT&&($=i.RG32UI),H===i.BYTE&&($=i.RG8I),H===i.SHORT&&($=i.RG16I),H===i.INT&&($=i.RG32I)),E===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGB8UI),H===i.UNSIGNED_SHORT&&($=i.RGB16UI),H===i.UNSIGNED_INT&&($=i.RGB32UI),H===i.BYTE&&($=i.RGB8I),H===i.SHORT&&($=i.RGB16I),H===i.INT&&($=i.RGB32I)),E===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGBA8UI),H===i.UNSIGNED_SHORT&&($=i.RGBA16UI),H===i.UNSIGNED_INT&&($=i.RGBA32UI),H===i.BYTE&&($=i.RGBA8I),H===i.SHORT&&($=i.RGBA16I),H===i.INT&&($=i.RGBA32I)),E===i.RGB&&(H===i.UNSIGNED_SHORT&&ut&&($=ut.RGB16_EXT),H===i.SHORT&&ut&&($=ut.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),E===i.RGBA){let K=ct?vr:oe.getTransfer(Q);H===i.FLOAT&&($=i.RGBA32F),H===i.HALF_FLOAT&&($=i.RGBA16F),H===i.UNSIGNED_BYTE&&($=K===ye?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ut&&($=ut.RGBA16_EXT),H===i.SHORT&&ut&&($=ut.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(D,E){let H;return D?E===null||E===_n||E===ds?H=i.DEPTH24_STENCIL8:E===Ze?H=i.DEPTH32F_STENCIL8:E===Xs&&(H=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===_n||E===ds?H=i.DEPTH_COMPONENT24:E===Ze?H=i.DEPTH_COMPONENT32F:E===Xs&&(H=i.DEPTH_COMPONENT16),H}function M(D,E){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==De&&D.minFilter!==de?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function T(D){let E=new WeakRef(D);n.get(D).__ref=E,p.add(E),x.register(D,E,E)}function A(D){let E=n.get(D).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function I(D){P(D.target)}function L(D){C(D.target)}function P(D){D.removeEventListener("dispose",I),A(D),B(D),D.isVideoTexture&&c.delete(D),D.isHTMLTexture&&u.delete(D)}function C(D){D.removeEventListener("dispose",L),A(D),q(D)}function N(){for(let D of p){let E=D.deref();E!==void 0&&(E.isRenderTarget===!0?C(E):P(E))}p.clear(),u.clear()}function B(D){let E=n.get(D);if(E.__webglInit===void 0)return;let H=D.source,et=f.get(H);if(et){let Q=et[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&z(D),Object.keys(et).length===0&&f.delete(H)}n.remove(D)}function z(D){let E=n.get(D);i.deleteTexture(E.__webglTexture);let H=D.source,et=f.get(H);delete et[E.__cacheKey],o.memory.textures--}function q(D){let E=n.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();let H=D.depthTexture;if(H&&H.renderTarget===D&&P(H),D.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let ct=0;ct<E.__webglFramebuffer[Q].length;ct++)i.deleteFramebuffer(E.__webglFramebuffer[Q][ct]);else i.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)i.deleteFramebuffer(E.__webglFramebuffer[Q]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let et=D.textures;for(let Q=0,ct=et.length;Q<ct;Q++){let ut=n.get(et[Q]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(et[Q])}n.remove(D)}let V=0;function U(){V=0}function j(){return V}function tt(D){V=D}function bt(){let D=V;return D>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,D}function Z(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function lt(D,E){let H=n.get(D);if(D.isVideoTexture&&Ce(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&H.__version!==D.version){let et=D.image;if(et===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(H,D,E);return}}else D.isExternalTexture&&(H.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+E)}function St(D,E){let H=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){Zt(H,D,E);return}else D.isExternalTexture&&(H.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+E)}function Rt(D,E){let H=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){Zt(H,D,E);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+E)}function mt(D,E){let H=n.get(D);if(D.version>0&&H.__version!==D.version){he(H,D,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+E)}let qt={[fn]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[Vo]:i.MIRRORED_REPEAT},Mt={[De]:i.NEAREST,[ga]:i.NEAREST_MIPMAP_NEAREST,[Sc]:i.NEAREST_MIPMAP_LINEAR,[de]:i.LINEAR,[_u]:i.LINEAR_MIPMAP_NEAREST,[Ye]:i.LINEAR_MIPMAP_LINEAR},at={[Su]:i.NEVER,[Dc]:i.ALWAYS,[wu]:i.LESS,[Pc]:i.LEQUAL,[Tu]:i.EQUAL,[Lc]:i.GEQUAL,[Au]:i.GREATER,[Eu]:i.NOTEQUAL};function It(D,E){let H=E.magFilter,et=E.minFilter;if(E.type===Ze&&E.format!==ii&&E.format!==li&&t.has("OES_texture_float_linear")===!1&&((H!==De||et!==De&&et!==ga)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=De,et=et!==De&&et!==de&&E.mipmaps.length>0?ga:De),i.texParameteri(D,i.TEXTURE_WRAP_S,qt[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,qt[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,qt[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Mt[H]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Mt[et]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,at[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===De||E.minFilter!==Sc&&E.minFilter!==Ye||E.type===Ze&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Qt(D,E){let H=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",I),T(E));let et=E.source,Q=f.get(et);Q===void 0&&(Q={},f.set(et,Q));let ct=Z(E);if(ct!==D.__cacheKey){Q[ct]===void 0&&(Q[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[ct].usedTimes++;let ut=Q[D.__cacheKey];ut!==void 0&&(Q[D.__cacheKey].usedTimes--,ut.usedTimes===0&&z(E)),D.__cacheKey=ct,D.__webglTexture=Q[ct].texture}return H}function Lt(D,E,H){return Math.floor(Math.floor(D/H)/E)}function Yt(D,E,H,et){let ct=D.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,H,et,E.data);else{ct.sort((Tt,F)=>Tt.start-F.start);let ut=0;for(let Tt=1;Tt<ct.length;Tt++){let F=ct[ut],J=ct[Tt],nt=F.start+F.count,ot=Lt(J.start,E.width,4),pt=Lt(F.start,E.width,4);J.start<=nt+1&&ot===pt&&Lt(J.start+J.count-1,E.width,4)===ot?F.count=Math.max(F.count,J.start+J.count-F.start):(++ut,ct[ut]=J)}ct.length=ut+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Tt=0,F=ct.length;Tt<F;Tt++){let J=ct[Tt],nt=Math.floor(J.start/4),ot=Math.ceil(J.count/4),pt=nt%E.width,gt=Math.floor(nt/E.width),Ht=ot,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(i.TEXTURE_2D,0,pt,gt,Ht,it,H,et,E.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function Zt(D,E,H){let et=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(et=i.TEXTURE_3D);let Q=Qt(D,E),ct=E.source;e.bindTexture(et,D.__webglTexture,i.TEXTURE0+H);let ut=n.get(ct);if(ct.version!==ut.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let it=oe.getPrimaries(oe.workingColorSpace),te=E.colorSpace===an?null:oe.getPrimaries(E.colorSpace),Dt=E.colorSpace===an||it===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let K=y(E.image,!1,s.maxTextureSize);K=Ft(E,K);let ht=r.convert(E.format,E.colorSpace),Tt=r.convert(E.type),F=_(E.internalFormat,ht,Tt,E.normalized,E.colorSpace,E.isVideoTexture);It(et,E);let J,nt=E.mipmaps,ot=E.isVideoTexture!==!0,pt=ut.__version===void 0||Q===!0,gt=ct.dataReady,Ht=M(E,K);if(E.isDepthTexture)F=v(E.format===li,E.type),pt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,F,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,F,K.width,K.height,0,ht,Tt,null));else if(E.isDataTexture)if(nt.length>0){ot&&pt&&e.texStorage2D(i.TEXTURE_2D,Ht,F,nt[0].width,nt[0].height);for(let it=0,te=nt.length;it<te;it++)J=nt[it],ot?gt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,J.width,J.height,ht,Tt,J.data):e.texImage2D(i.TEXTURE_2D,it,F,J.width,J.height,0,ht,Tt,J.data);E.generateMipmaps=!1}else ot?(pt&&e.texStorage2D(i.TEXTURE_2D,Ht,F,K.width,K.height),gt&&Yt(E,K,ht,Tt)):e.texImage2D(i.TEXTURE_2D,0,F,K.width,K.height,0,ht,Tt,K.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ot&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,F,nt[0].width,nt[0].height,K.depth);for(let it=0,te=nt.length;it<te;it++)if(J=nt[it],E.format!==yn)if(ht!==null)if(ot){if(gt)if(E.layerUpdates.size>0){let Dt=Vc(J.width,J.height,E.format,E.type);for(let xt of E.layerUpdates){let ee=J.data.subarray(xt*Dt/J.data.BYTES_PER_ELEMENT,(xt+1)*Dt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,xt,J.width,J.height,1,ht,ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,J.width,J.height,K.depth,ht,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,F,J.width,J.height,K.depth,0,J.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,J.width,J.height,K.depth,ht,Tt,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,F,J.width,J.height,K.depth,0,ht,Tt,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ot&&pt&&e.texStorage2D(i.TEXTURE_2D,Ht,F,nt[0].width,nt[0].height);for(let it=0,te=nt.length;it<te;it++)J=nt[it],E.format!==yn?ht!==null?ot?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,J.width,J.height,ht,J.data):e.compressedTexImage2D(i.TEXTURE_2D,it,F,J.width,J.height,0,J.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?gt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,J.width,J.height,ht,Tt,J.data):e.texImage2D(i.TEXTURE_2D,it,F,J.width,J.height,0,ht,Tt,J.data)}else if(E.isDataArrayTexture)if(ot){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,F,K.width,K.height,K.depth),gt)if(E.layerUpdates.size>0){let it=Vc(K.width,K.height,E.format,E.type);for(let te of E.layerUpdates){let Dt=K.data.subarray(te*it/K.data.BYTES_PER_ELEMENT,(te+1)*it/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,K.width,K.height,1,ht,Tt,Dt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ht,Tt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,K.width,K.height,K.depth,0,ht,Tt,K.data);else if(E.isData3DTexture)ot?(pt&&e.texStorage3D(i.TEXTURE_3D,Ht,F,K.width,K.height,K.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ht,Tt,K.data)):e.texImage3D(i.TEXTURE_3D,0,F,K.width,K.height,K.depth,0,ht,Tt,K.data);else if(E.isFramebufferTexture){if(pt)if(ot)e.texStorage2D(i.TEXTURE_2D,Ht,F,K.width,K.height);else{let it=K.width,te=K.height;for(let Dt=0;Dt<Ht;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,F,it,te,0,ht,Tt,null),it>>=1,te>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==it){it.appendChild(K),u.add(E),it.onpaint=ee=>{let Ge=ee.changedElements;for(let qn of u)Ge.includes(qn.image)&&(qn.needsUpdate=!0)},it.requestPaint();return}let te;try{te=it.getElementImageDefaultSize(K)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;it.requestPaint();return}let Dt=Math.ceil(te.width),xt=Math.ceil(te.height);if(Dt===0||xt===0)return;(pt||D.__width!==Dt||D.__height!==xt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Dt,xt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Dt,D.__height=xt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Dt,height:xt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(ot&&pt){let it=kt(nt[0]);e.texStorage2D(i.TEXTURE_2D,Ht,F,it.width,it.height)}for(let it=0,te=nt.length;it<te;it++)J=nt[it],ot?gt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ht,Tt,J):e.texImage2D(i.TEXTURE_2D,it,F,ht,Tt,J);E.generateMipmaps=!1}else if(ot){if(pt){let it=kt(K);e.texStorage2D(i.TEXTURE_2D,Ht,F,it.width,it.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Tt,K)}else e.texImage2D(i.TEXTURE_2D,0,F,ht,Tt,K);S(E)&&E.mipmapsAutoUpdate===!0&&b(et),ut.__version=ct.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function he(D,E,H){if(E.image.length!==6)return;let et=Qt(D,E),Q=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+H);let ct=n.get(Q);if(Q.version!==ct.__version||et===!0){e.activeTexture(i.TEXTURE0+H);let ut=oe.getPrimaries(oe.workingColorSpace),$=E.colorSpace===an?null:oe.getPrimaries(E.colorSpace),K=E.colorSpace===an||ut===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ht=E.isCompressedTexture||E.image[0].isCompressedTexture,Tt=E.image[0]&&E.image[0].isDataTexture,F=[];for(let xt=0;xt<6;xt++)!ht&&!Tt?F[xt]=y(E.image[xt],!0,s.maxCubemapSize):F[xt]=Tt?E.image[xt].image:E.image[xt],F[xt]=Ft(E,F[xt]);let J=F[0],nt=r.convert(E.format,E.colorSpace),ot=r.convert(E.type),pt=_(E.internalFormat,nt,ot,E.normalized,E.colorSpace),gt=E.isVideoTexture!==!0,Ht=ct.__version===void 0||et===!0,it=Q.dataReady,te=M(E,J);It(i.TEXTURE_CUBE_MAP,E);let Dt;if(E.isDepthTexture){if(pt=v(E.format===li,E.type),Ht)if(gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,J.width,J.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pt,J.width,J.height,0,nt,ot,null)}else if(ht){gt&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,te,pt,J.width,J.height);for(let xt=0;xt<6;xt++){Dt=F[xt].mipmaps;for(let ee=0;ee<Dt.length;ee++){let Ge=Dt[ee];E.format!==yn?nt!==null?gt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee,0,0,Ge.width,Ge.height,nt,Ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee,pt,Ge.width,Ge.height,0,Ge.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee,0,0,Ge.width,Ge.height,nt,ot,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee,pt,Ge.width,Ge.height,0,nt,ot,Ge.data)}}}else{if(Dt=E.mipmaps,gt&&Ht){Dt.length>0&&te++;let xt=kt(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,te,pt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Tt){gt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,F[xt].width,F[xt].height,nt,ot,F[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pt,F[xt].width,F[xt].height,0,nt,ot,F[xt].data);for(let ee=0;ee<Dt.length;ee++){let qn=Dt[ee].image[xt].image;gt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee+1,0,0,qn.width,qn.height,nt,ot,qn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee+1,pt,qn.width,qn.height,0,nt,ot,qn.data)}}else{gt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,nt,ot,F[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pt,nt,ot,F[xt]);for(let ee=0;ee<Dt.length;ee++){let Ge=Dt[ee];gt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee+1,0,0,nt,ot,Ge.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee+1,pt,nt,ot,Ge.image[xt])}}}S(E)&&E.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ct.__version=Q.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function ue(D,E,H,et,Q,ct){let ut=r.convert(H.format,H.colorSpace),$=r.convert(H.type),K=_(H.internalFormat,ut,$,H.normalized,H.colorSpace),ht=n.get(E),Tt=n.get(H);if(Tt.__renderTarget=E,!ht.__hasExternalTextures){let F=Math.max(1,E.width>>ct),J=Math.max(1,E.height>>ct);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ct,K,F,J,E.depth,0,ut,$,null):e.texImage2D(Q,ct,K,F,J,0,ut,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),st(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Q,Tt.__webglTexture,0,ge(E)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,Q,Tt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(D,E,H){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){let et=E.depthTexture,Q=et&&et.isDepthTexture?et.type:null,ct=v(E.stencilBuffer,Q),ut=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;st(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(E),ct,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(E),ct,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ct,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,D)}else{let et=E.textures;for(let Q=0;Q<et.length;Q++){let ct=et[Q],ut=r.convert(ct.format,ct.colorSpace),$=r.convert(ct.type),K=_(ct.internalFormat,ut,$,ct.normalized,ct.colorSpace);st(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(E),K,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(E),K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(D,E,H){let et=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(E.depthTexture);Q.__renderTarget=E;let ct=et?E.depthTexture.image[0]:E.depthTexture.image;(!Q.__webglTexture||ct.width!==E.width||ct.height!==E.height)&&(ct.width=E.width,ct.height=E.height,E.depthTexture.needsUpdate=!0),et?mt(E.depthTexture,0):lt(E.depthTexture,0);let ut=Q.__webglTexture,$=ge(E),K=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ht=E.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===ii)st(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,K,ut,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ht,K,ut,0);else if(E.depthTexture.format===li)st(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,K,ut,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ht,K,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function we(D){let E=n.get(D),H=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let et=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),et){let Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=et}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let et=0;et<6;et++)fe(E.__webglFramebuffer[et],D,et);else D.texture.mipmaps.length>0?fe(E.__webglFramebuffer[0],D,0):fe(E.__webglFramebuffer,D,0);else if(H){E.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[et]),E.__webglDepthbuffer[et]===void 0)E.__webglDepthbuffer[et]=i.createRenderbuffer(),Se(E.__webglDepthbuffer[et],D,!1);else{let Q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ct)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Se(E.__webglDepthbuffer,D,!1);else{let Q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function je(D,E,H){let et=n.get(D);E!==void 0&&ue(et.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&we(D)}function ke(D){let E=D.texture,H=n.get(D),et=n.get(E);D.addEventListener("dispose",L),T(D);let Q=D.textures,ct=D.isWebGLCubeRenderTarget===!0,ut=Q.length>1;if(ut||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=E.version,o.memory.textures++),ct){H.__webglFramebuffer=[];for(let $=0;$<6;$++)if(E.mipmaps.length>0){H.__webglFramebuffer[$]=[];for(let K=0;K<E.mipmaps.length;K++)H.__webglFramebuffer[$][K]=i.createFramebuffer()}else H.__webglFramebuffer[$]=i.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let $=0;$<E.mipmaps.length;$++)H.__webglFramebuffer[$]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ut)for(let $=0,K=Q.length;$<K;$++){let ht=n.get(Q[$]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&st(D)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){let K=Q[$];H.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[$]);let ht=r.convert(K.format,K.colorSpace),Tt=r.convert(K.type),F=_(K.internalFormat,ht,Tt,K.normalized,K.colorSpace,D.isXRRenderTarget===!0),J=ge(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,F,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,H.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(H.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),It(i.TEXTURE_CUBE_MAP,E);for(let $=0;$<6;$++)if(E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)ue(H.__webglFramebuffer[$][K],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else ue(H.__webglFramebuffer[$],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);S(E)?b(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let $=0,K=Q.length;$<K;$++){let ht=Q[$],Tt=n.get(ht),F=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(F=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Tt.__webglTexture),It(F,ht),ue(H.__webglFramebuffer,D,ht,i.COLOR_ATTACHMENT0+$,F,0),S(ht)&&b(F)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&($=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,et.__webglTexture),It($,E),E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)ue(H.__webglFramebuffer[K],D,E,i.COLOR_ATTACHMENT0,$,K);else ue(H.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,$,0);S(E)?b($):E.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&we(D)}function G(D){let E=D.textures;for(let H=0,et=E.length;H<et;H++){let Q=E[H];if(S(Q)&&Q.mipmapsAutoUpdate===!0){let ct=w(D),ut=n.get(Q).__webglTexture;e.bindTexture(ct,ut),b(ct),e.unbindTexture()}}}let Te=[];function le(D){if(D.samples>0){if(st(D)===!1){let E=D.textures,H=D.width,et=D.height,Q=i.COLOR_BUFFER_BIT,ct=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(D),$=E.length>1;if($)for(let ht=0;ht<E.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ht=0;ht<E.length;ht++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);let Tt=n.get(E[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,H,et,0,0,H,et,Q,i.NEAREST),a===!0&&(Te.length=0,Te.push(i.COLOR_ATTACHMENT0+ht),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Te.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ht=0;ht<E.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);let Tt=n.get(E[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&a){let E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ge(D){return Math.min(s.maxSamples,D.samples)}function st(D){let E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ce(D){let E=o.render.frame;c.get(D)!==E&&(c.set(D,E),D.update())}function Ft(D,E){let H=D.colorSpace,et=D.format,Q=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||H!==ns&&H!==an&&(oe.getTransfer(H)===ye?(et!==yn||Q!==Ln)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",H)),E}function kt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=bt,this.resetTextureUnits=U,this.getTextureUnits=j,this.setTextureUnits=tt,this.setTexture2D=lt,this.setTexture2DArray=St,this.setTexture3D=Rt,this.setTextureCube=mt,this.rebindTextures=je,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=st,this.dispose=N}function Jx(i,t){function e(n,s=an){let r,o=oe.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_a)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ac)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wc)return i.BYTE;if(n===Tc)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===xa)return i.INT;if(n===_n)return i.UNSIGNED_INT;if(n===Ze)return i.FLOAT;if(n===Je)return i.HALF_FLOAT;if(n===Rc)return i.ALPHA;if(n===Cc)return i.RGB;if(n===yn)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===Ic)return i.RED;if(n===ya)return i.RED_INTEGER;if(n===Hi)return i.RG;if(n===Ma)return i.RG_INTEGER;if(n===ba)return i.RGBA_INTEGER;if(n===Br||n===zr||n===kr||n===Gr)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sa||n===wa||n===Ta||n===Aa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ea||n===Ra||n===Ca||n===Ia||n===Pa||n===Vr||n===La)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ea||n===Ra)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ca)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ia)return r.COMPRESSED_R11_EAC;if(n===Pa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vr)return r.COMPRESSED_RG11_EAC;if(n===La)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Ga||n===Va||n===Ha||n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Da)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Na)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ua)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ba)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===za)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ka)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ga)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Va)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ha)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===Za||n===Ja)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ya)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$a||n===Ka||n===Hr||n===ja)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var $x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kx=`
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

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ar(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new tn({vertexShader:$x,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new Si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qc=class extends si{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,h=null,c=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new jc,g={},y=e.getContextAttributes(),S=null,b=null,w=[],_=[],v=new rt,M=null,T=null,A=new rn;A.viewport=new be;let I=new rn;I.viewport=new be;let L=[A,I],P=new ma,C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let lt=w[Z];return lt===void 0&&(lt=new Fs,w[Z]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Z){let lt=w[Z];return lt===void 0&&(lt=new Fs,w[Z]=lt),lt.getGripSpace()},this.getHand=function(Z){let lt=w[Z];return lt===void 0&&(lt=new Fs,w[Z]=lt),lt.getHandSpace()};function B(Z){let lt=_.indexOf(Z.inputSource);if(lt===-1)return;let St=w[lt];St!==void 0&&(St.update(Z.inputSource,Z.frame,h||o),St.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",q);for(let Z=0;Z<w.length;Z++){let lt=_[Z];lt!==null&&(_[Z]=null,w[Z].disconnect(lt))}C=null,N=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(S),f=null,d=null,u=null,s=null,b=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),T!==null){let Z=T.camera;Z.fov=T.fov,Z.zoom=T.zoom,Z.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){l=Z,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Rt=null,mt=null;y.depth&&(mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=y.stencil?li:ii,Rt=y.stencil?ds:_n);let qt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(qt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new We(d.textureWidth,d.textureHeight,{format:yn,type:Ln,depthTexture:new In(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new We(f.framebufferWidth,f.framebufferHeight,{format:yn,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(a),h=null,o=await s.requestReferenceSpace(l),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(Z){for(let lt=0;lt<Z.removed.length;lt++){let St=Z.removed[lt],Rt=_.indexOf(St);Rt>=0&&(_[Rt]=null,w[Rt].disconnect(St))}for(let lt=0;lt<Z.added.length;lt++){let St=Z.added[lt],Rt=_.indexOf(St);if(Rt===-1){for(let qt=0;qt<w.length;qt++)if(qt>=_.length){_.push(St),Rt=qt;break}else if(_[qt]===null){_[qt]=St,Rt=qt;break}if(Rt===-1)break}let mt=w[Rt];mt&&mt.connect(St)}}function V(Z,lt){lt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(lt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let lt=Z.near,St=Z.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),P.near=I.near=A.near=lt,P.far=I.far=A.far=St,(C!==P.near||N!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),C=P.near,N=P.far),P.layers.mask=Z.layers.mask|6,A.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let Rt=Z.parent,mt=P.cameras;V(P,Rt);for(let qt=0;qt<mt.length;qt++)V(mt[qt],Rt);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),T===null&&Z.isPerspectiveCamera&&(T={camera:Z,fov:Z.fov,zoom:Z.zoom}),U(Z,P,Rt)};function U(Z,lt,St){St===null?Z.matrix.copy(lt.matrixWorld):(Z.matrix.copy(St.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(lt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(lt.projectionMatrix),Z.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ns*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return a},this.setFoveation=function(Z){a=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Z){return g[Z]};let j=null;function tt(Z,lt){if(c=lt.getViewerPose(h||o),p=lt,c!==null){let St=c.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Rt=!1;St.length!==P.cameras.length&&(P.cameras.length=0,Rt=!0);for(let at=0;at<St.length;at++){let It=St[at],Qt=null;if(f!==null)Qt=f.getViewport(It);else{let Yt=u.getViewSubImage(d,It);Qt=Yt.viewport,at===0&&(t.setRenderTargetTextures(b,Yt.colorTexture,Yt.depthStencilTexture),t.setRenderTarget(b))}let Lt=L[at];Lt===void 0&&(Lt=new rn,Lt.layers.enable(at),Lt.viewport=new be,L[at]=Lt),Lt.matrix.fromArray(It.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(It.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),at===0&&(P.matrix.copy(Lt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Rt===!0&&P.cameras.push(Lt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let at=u.getDepthInformation(St[0]);at&&at.isValid&&at.texture&&m.init(at,s.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let at=0;at<St.length;at++){let It=St[at].camera;if(It){let Qt=g[It];Qt||(Qt=new Ar,g[It]=Qt);let Lt=u.getCameraImage(It);Qt.sourceTexture=Lt}}}}for(let St=0;St<w.length;St++){let Rt=_[St],mt=w[St];Rt!==null&&mt!==void 0&&mt.update(Rt,lt,h||o)}j&&j(Z,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),p=null}let bt=new r0;bt.setAnimationLoop(tt),this.setAnimationLoop=function(Z){j=Z},this.dispose=function(){}}},jx=new xe,m0=new Vt;m0.set(-1,0,0,0,1,0,0,0,1);function Qx(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,zc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,S,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),c(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?a(m,g,y,S):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===on&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===on&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),S=y.envMap,b=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(jx.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(m0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function a(m,g,y,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===on&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tv(i,t,e,n){let s={},r={};function o(y,S){let b=S.program;n.uniformBlockBinding(y,b,s[y.id])}function l(y,S){let b=s[y.id];b===void 0&&(p(y),b=a(y),s[y.id]=b,y.addEventListener("dispose",m));let w=S.program;n.updateUBOMapping(y,w);let _=t.render.frame;r[y.id]!==_&&(h(y),r[y.id]=_)}function a(y){let S=i.createBuffer(),b=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function h(y){let S=s[y.id],b=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let _=0,v=b.length;_<v;_++){let M=b[_];if(Array.isArray(M))for(let T=0,A=M.length;T<A;T++)c(M[T],_,T,w);else c(M,_,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(y,S,b,w){if(d(y,S,b,w)===!0){let _=y.__offset,v=y.value;if(Array.isArray(v)){let M=0;for(let T=0;T<v.length;T++){let A=v[T],I=x(A,!0);u(A,y.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,y.__data)}}function u(y,S,b){typeof y=="number"||typeof y=="boolean"?S[b]=y:y.isMatrix3?(S[b]=y.elements[0],S[b+1]=y.elements[1],S[b+2]=y.elements[2],S[b+3]=0,S[b+4]=y.elements[3],S[b+5]=y.elements[4],S[b+6]=y.elements[5],S[b+7]=0,S[b+8]=y.elements[6],S[b+9]=y.elements[7],S[b+10]=y.elements[8],S[b+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-b),b):y.toArray(S,b)}function d(y,S,b,w){let _=y.value,v=S+"_"+b;if(Array.isArray(_)){w[v]===void 0&&(w[v]=[]);let M=w[v],T=!1;for(let A=0;A<_.length;A++)f(_[A],M,A)===!0&&(T=!0);return T}return f(_,w,v)}function f(y,S,b){if(S[b]===void 0)return typeof y=="number"||typeof y=="boolean"?S[b]=y:ArrayBuffer.isView(y)?S[b]=y.slice():S[b]=y.clone(),!0;{let w=S[b];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return S[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let S=y.uniforms,b=0,w=16;for(let v=0,M=S.length;v<M;v++){let T=Array.isArray(S[v])?S[v]:[S[v]];for(let A=0,I=T.length;A<I;A++){let L=T[A],P=Array.isArray(L.value)?L.value:[L.value],C=Array.isArray(S[v])||Array.isArray(L.value),N=b;for(let z=0,q=P.length;z<q;z++){let V=P[z],U=x(V,C),j=b%w,tt=j%U.boundary,bt=j+tt;b+=tt,bt!==0&&w-bt<U.storage&&(b+=w-bt),z===0&&(N=b),b+=U.storage}let B=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new B((b-N)/Float32Array.BYTES_PER_ELEMENT),L.__offset=N}}let _=b%w;return _>0&&(b+=w-_),y.__size=b,y.__cache={},this}function x(y,S){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let S=y.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:l,dispose:g}}var ev=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function nv(){return ci===null&&(ci=new Xe(ev,16,16,Hi,Je),ci.name="DFG_LUT",ci.minFilter=de,ci.magFilter=de,ci.wrapS=Bn,ci.wrapT=Bn,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var rl=class{constructor(t={}){let{canvas:e=Cu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ln}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([ba,Ma,ya]),g=new Set([Ln,_n,Xs,ds,va,_a]),y=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,_=null,v=[],M=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,L=null,P=null,C=null,N=null;this._outputColorSpace=Le;let B=0,z=0,q=null,V=-1,U=null,j=new be,tt=new be,bt=null,Z=new Nt(0),lt=0,St=e.width,Rt=e.height,mt=1,qt=null,Mt=null,at=new be(0,0,St,Rt),It=new be(0,0,St,Rt),Qt=!1,Lt=new is,Yt=new Yo,Zt=!1,he=!1,ue=new xe,Se=new O,fe=new be,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function ke(){return q===null?mt:1}let G=n;function Te(R,k){return e.getContext(R,k)}let le,ge,st,Ce,Ft,kt,D,E,H,et,Q,ct,ut,$,K,ht,Tt,F,J,nt,ot,pt,gt;try{let R={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),G===null){let k="webgl2";if(G=Te(k,R),G===null)throw Te(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(R){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Gt("WebGLRenderer: "+R.message),R}function Ht(){le=new f1(G),le.init(),ot=new Jx(G,le),ge=new n1(G,le,t,ot),st=new Yx(G,le),ge.reversedDepthBuffer&&d&&st.buffers.depth.setReversed(!0),P=G.createFramebuffer(),C=G.createFramebuffer(),N=G.createFramebuffer(),Ce=new g1(G),Ft=new Dx,kt=new Zx(G,le,st,Ft,ge,ot,Ce),D=new d1(A),E=new mp(G),pt=new t1(G,E),H=new p1(G,E,Ce,pt),et=new v1(G,H,E,pt,Ce),F=new x1(G,ge,kt),K=new i1(Ft),Q=new Lx(A,D,le,ge,pt,K),ct=new Qx(A,Ft),ut=new Ux,$=new Gx(le),Tt=new Qg(A,D,st,et,p,a),ht=new qx(A,et,ge),gt=new tv(G,Ce,ge,st),J=new e1(G,le,Ce),nt=new m1(G,le,Ce),Ce.programs=Q.programs,A.capabilities=ge,A.extensions=le,A.properties=Ft,A.renderLists=ut,A.shadowMap=ht,A.state=st,A.info=Ce}x!==Ln&&(T=new y1(x,e.width,e.height,l,s,r));let it=new Qc(A,G);this.xr=it,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=le.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=le.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(R){R===void 0||R===mt||(mt=R,this.setSize(St,Rt,!1))},this.getSize=function(R){return R.set(St,Rt)},this.setSize=function(R,k,Y=!0){if(it.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=R,Rt=k,e.width=Math.floor(R*mt),e.height=Math.floor(k*mt),Y===!0&&(e.style.width=R+"px",e.style.height=k+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(St*mt,Rt*mt).floor()},this.setDrawingBufferSize=function(R,k,Y){St=R,Rt=k,mt=Y,e.width=Math.floor(R*Y),e.height=Math.floor(k*Y),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,R,k)},this.setEffects=function(R){if(x===Ln){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let k=0;k<R.length;k++)if(R[k].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(j)},this.getViewport=function(R){return R.copy(at)},this.setViewport=function(R,k,Y,W){R.isVector4?at.set(R.x,R.y,R.z,R.w):at.set(R,k,Y,W),st.viewport(j.copy(at).multiplyScalar(ke()).round())},this.getScissor=function(R){return R.copy(It)},this.setScissor=function(R,k,Y,W){R.isVector4?It.set(R.x,R.y,R.z,R.w):It.set(R,k,Y,W),st.scissor(tt.copy(It).multiplyScalar(ke()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(R){st.setScissorTest(Qt=R)},this.setOpaqueSort=function(R){qt=R},this.setTransparentSort=function(R){Mt=R},this.getClearColor=function(R){return R.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,Y=!0){let W=0;if(R){let X=!1;if(q!==null){let dt=q.texture.format;X=m.has(dt)}if(X){let dt=q.texture.type,At=g.has(dt),ft=Tt.getClearColor(),yt=Tt.getClearAlpha(),Bt=ft.r,Wt=ft.g,re=ft.b;At?(y[0]=Bt,y[1]=Wt,y[2]=re,y[3]=yt,G.clearBufferuiv(G.COLOR,0,y)):(S[0]=Bt,S[1]=Wt,S[2]=re,S[3]=yt,G.clearBufferiv(G.COLOR,0,S))}else W|=G.COLOR_BUFFER_BIT}k&&(W|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&G.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),T!==null&&T.dispose(),Tt.dispose(),ut.dispose(),$.dispose(),kt.dispose(),Ft.dispose(),D.dispose(),et.dispose(),H.dispose(),pt.dispose(),gt.dispose(),Q.dispose(),it.dispose(),it.removeEventListener("sessionstart",uh),it.removeEventListener("sessionend",dh),Zi.stop()};function te(R){R.preventDefault(),Uc("WebGLRenderer: Context Lost."),I=!0}function Dt(){Uc("WebGLRenderer: Context Restored."),I=!1;let R=Ce.autoReset,k=ht.enabled,Y=ht.autoUpdate,W=ht.needsUpdate,X=ht.type;Ht(),Ce.autoReset=R,ht.enabled=k,ht.autoUpdate=Y,ht.needsUpdate=W,ht.type=X}function xt(R){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ee(R){let k=R.target;k.removeEventListener("dispose",ee),Ge(k)}function Ge(R){qn(R),Ft.remove(R)}function qn(R){let k=Ft.get(R).programs;k!==void 0&&(k.forEach(function(Y){Q.releaseProgram(Y)}),(R.isShaderMaterial||R.isNodeMaterial)&&Q.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,Y,W,X,dt){k===null&&(k=we);let At=X.isMesh&&X.matrixWorld.determinantAffine()<0,ft=$d(R,k,Y,W,X);st.setMaterial(W,At);let yt=Y.index,Bt=1;if(W.wireframe===!0){if(yt=H.getWireframeAttribute(Y),yt===void 0)return;Bt=2}let Wt=Y.drawRange,re=Y.attributes.position,Pt=Wt.start*Bt,se=(Wt.start+Wt.count)*Bt;dt!==null&&(Pt=Math.max(Pt,dt.start*Bt),se=Math.min(se,(dt.start+dt.count)*Bt)),yt!==null?(Pt=Math.max(Pt,0),se=Math.min(se,yt.count)):re!=null&&(Pt=Math.max(Pt,0),se=Math.min(se,re.count));let Oe=se-Pt;if(Oe<0||Oe===1/0)return;pt.setup(X,W,ft,Y,yt);let Re,Ae=J;if(yt!==null&&(Re=E.get(yt),Ae=nt,Ae.setIndex(Re)),X.isMesh)W.wireframe===!0?(st.setLineWidth(W.wireframeLinewidth*ke()),Ae.setMode(G.LINES)):Ae.setMode(G.TRIANGLES);else if(X.isLine){let cn=W.linewidth;cn===void 0&&(cn=1),st.setLineWidth(cn*ke()),X.isLineSegments?Ae.setMode(G.LINES):X.isLineLoop?Ae.setMode(G.LINE_LOOP):Ae.setMode(G.LINE_STRIP)}else X.isPoints?Ae.setMode(G.POINTS):X.isSprite&&Ae.setMode(G.TRIANGLES);if(X.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Ae.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let cn=X._multiDrawStarts,Et=X._multiDrawCounts,vn=X._multiDrawCount,ve=yt?E.get(yt).bytesPerElement:1,Ji=Ft.get(W).currentProgram.getUniforms();for(let hn=0;hn<vn;hn++)Ji.setValue(G,"_gl_DrawID",hn),Ae.render(cn[hn]/ve,Et[hn])}else if(X.isInstancedMesh)Ae.renderInstances(Pt,Oe,X.count);else if(Y.isInstancedBufferGeometry){let cn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Et=Math.min(Y.instanceCount,cn);Ae.renderInstances(Pt,Oe,Et)}else Ae.render(Pt,Oe)};function hh(R,k,Y,W){L!==null&&R.isNodeMaterial&&L.setObject(W,R),Zt===!0&&K.setState(R,Y,!1),R.transparent===!0&&R.side===qe&&R.forceSinglePass===!1?(R.side=on,R.needsUpdate=!0,lr(R,k,W),R.side=Gi,R.needsUpdate=!0,lr(R,k,W),R.side=qe):lr(R,k,W)}this.compile=function(R,k,Y=null){Y===null&&(Y=R),L!==null&&L.renderStart(R,k,Y),_=$.get(Y),_.init(k),M.push(_),Y.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),R!==Y&&R.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),_.setupLights(),L!==null&&L.updateLights(_.state.lightsArray),he=this.localClippingEnabled,Zt=K.init(this.clippingPlanes,he),Zt===!0&&K.setGlobalState(this.clippingPlanes,k),L!==null&&ht.render(_.state.shadowsArray,Y,k);let W=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let dt=X.material;if(dt)if(Array.isArray(dt))for(let At=0;At<dt.length;At++){let ft=dt[At];hh(ft,Y,k,X),W.add(ft)}else hh(dt,Y,k,X),W.add(dt)}),_=M.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(R,k,Y=null){let W=this.compile(R,k,Y);return new Promise(X=>{function dt(){if(W.forEach(function(At){let yt=Ft.get(At).currentProgram;(yt===void 0||yt.isReady())&&W.delete(At)}),W.size===0){X(R);return}setTimeout(dt,10)}le.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Il=null;function Zd(R){Il&&Il(R)}function uh(){Zi.stop()}function dh(){Zi.start()}let Zi=new r0;Zi.setAnimationLoop(Zd),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(R){Il=R,it.setAnimationLoop(R),R===null?Zi.stop():Zi.start()},it.addEventListener("sessionstart",uh),it.addEventListener("sessionend",dh),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(R,k);let Y=it.enabled===!0&&it.isPresenting===!0,W=T!==null&&(q===null||Y)&&T.begin(A,q);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(k),k=it.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,k,q),_=$.get(R,M.length),_.init(k),_.state.textureUnits=kt.getTextureUnits(),M.push(_),ue.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Yt.setFromArrayCamera(k):Lt.setFromProjectionMatrix(ue,zn,k.reversedDepth),he=this.localClippingEnabled,Zt=K.init(this.clippingPlanes,he),w=ut.get(R,v.length),w.init(),v.push(w),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let At=A.xr.getDepthSensingMesh();At!==null&&Pl(At,k,-1/0,A.sortObjects)}Pl(R,k,0,A.sortObjects),w.finish(),L!==null&&L.updateLights(_.state.lightsArray),A.sortObjects===!0&&w.sort(qt,Mt),je=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,je&&Tt.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),Zt===!0&&K.beginShadows();let X=_.state.shadowsArray;if(ht.render(X,R,k),Zt===!0&&K.endShadows(),(W&&T.hasRenderPass())===!1){let At=w.opaque,ft=w.transmissive;if(_.setupLights(),k.isArrayCamera){let yt=k.cameras;if(ft.length>0)for(let Bt=0,Wt=yt.length;Bt<Wt;Bt++){let re=yt[Bt];ph(At,ft,R,re)}je&&Tt.render(R);for(let Bt=0,Wt=yt.length;Bt<Wt;Bt++){let re=yt[Bt];fh(w,R,re,re.viewport)}}else ft.length>0&&ph(At,ft,R,k),je&&Tt.render(R),fh(w,R,k)}q!==null&&z===0&&(kt.updateMultisampleRenderTarget(q),kt.updateRenderTargetMipmap(q)),W&&T.end(A),R.isScene===!0&&R.onAfterRender(A,R,k),pt.resetDefaultState(),V=-1,U=null,M.pop(),M.length>0?(_=M[M.length-1],kt.setTextureUnits(_.state.textureUnits),Zt===!0&&K.setGlobalState(A.clippingPlanes,_.state.camera)):_=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,L!==null&&L.renderEnd()};function Pl(R,k,Y,W){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)_.pushLight(R),R.castShadow&&_.pushShadow(R);else if(R.isSprite){let At=k.isArrayCamera?Yt:Lt;if(!R.frustumCulled||R.intersectsFrustum(At)){W&&fe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ue);let ft=et.update(R),yt=R.material;yt.visible&&w.push(R,ft,yt,Y,fe.z,null,k)}}else if(R.isMesh||R.isLine||R.isPoints){let At=k.isArrayCamera?Yt:Lt;if(!R.frustumCulled||R.intersectsFrustum(At)){let ft=et.update(R),yt=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),fe.copy(R.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),fe.copy(ft.boundingSphere.center)),fe.applyMatrix4(R.matrixWorld).applyMatrix4(ue)),Array.isArray(yt)){let Bt=ft.groups;for(let Wt=0,re=Bt.length;Wt<re;Wt++){let Pt=Bt[Wt],se=yt[Pt.materialIndex];se&&se.visible&&w.push(R,ft,se,Y,fe.z,Pt,k)}}else yt.visible&&w.push(R,ft,yt,Y,fe.z,null,k)}}}let dt=R.children;for(let At=0,ft=dt.length;At<ft;At++)Pl(dt[At],k,Y,W)}function fh(R,k,Y,W){let{opaque:X,transmissive:dt,transparent:At}=R;_.setupLightsView(Y),Zt===!0&&K.setGlobalState(A.clippingPlanes,Y),W&&st.viewport(j.copy(W)),X.length>0&&ro(X,k,Y),dt.length>0&&ro(dt,k,Y),At.length>0&&ro(At,k,Y),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function ph(R,k,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[W.id]===void 0){let Pt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[W.id]=new We(1,1,{generateMipmaps:!0,type:Pt?Je:Ln,minFilter:Ye,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let dt=_.state.transmissionRenderTarget[W.id],At=W.viewport||j;dt.setSize(At.z*A.transmissionResolutionScale,At.w*A.transmissionResolutionScale);let ft=A.getRenderTarget(),yt=A.getActiveCubeFace(),Bt=A.getActiveMipmapLevel();A.setRenderTarget(dt),A.getClearColor(Z),lt=A.getClearAlpha(),lt<1&&A.setClearColor(16777215,.5),A.clear(),je&&Tt.render(Y);let Wt=A.toneMapping;A.toneMapping=ai;let re=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),_.setupLightsView(W),Zt===!0&&K.setGlobalState(A.clippingPlanes,W),ro(R,Y,W),kt.updateMultisampleRenderTarget(dt),kt.updateRenderTargetMipmap(dt),le.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let se=0,Oe=k.length;se<Oe;se++){let Re=k[se],{object:Ae,geometry:cn,material:Et,group:vn}=Re;if(Et.side===qe&&Ae.layers.test(W.layers)){let ve=Et.side;Et.side=on,Et.needsUpdate=!0,mh(Ae,Y,W,cn,Et,vn),Et.side=ve,Et.needsUpdate=!0,Pt=!0}}Pt===!0&&(kt.updateMultisampleRenderTarget(dt),kt.updateRenderTargetMipmap(dt))}A.setRenderTarget(ft,yt,Bt),A.setClearColor(Z,lt),re!==void 0&&(W.viewport=re),A.toneMapping=Wt}function ro(R,k,Y){let W=k.isScene===!0?k.overrideMaterial:null;for(let X=0,dt=R.length;X<dt;X++){let At=R[X],{object:ft,geometry:yt,group:Bt}=At,Wt=At.material;Wt.allowOverride===!0&&W!==null&&(Wt=W),ft.layers.test(Y.layers)&&mh(ft,k,Y,yt,Wt,Bt)}}function mh(R,k,Y,W,X,dt){L!==null&&X.isNodeMaterial&&L.setObject(R,X),R.onBeforeRender(A,k,Y,W,X,dt),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(A,k,Y,W,R,dt),X.transparent===!0&&X.side===qe&&X.forceSinglePass===!1?(X.side=on,X.needsUpdate=!0,A.renderBufferDirect(Y,k,W,X,R,dt),X.side=Gi,X.needsUpdate=!0,A.renderBufferDirect(Y,k,W,X,R,dt),X.side=qe):A.renderBufferDirect(Y,k,W,X,R,dt),R.onAfterRender(A,k,Y,W,X,dt)}function gh(R){let k=0;for(let Y of R)Y.texture!==null&&k++;return k}function lr(R,k,Y){k.isScene!==!0&&(k=we);let W=Ft.get(R),X=_.state.lights,dt=_.state.shadowsArray,At=X.state.version,ft=Q.getParameters(R,X.state,dt,k,Y,_.state.lightProbeGridArray),yt=Q.getProgramCacheKey(ft),Bt=W.programs;W.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?k.environment:null,W.fog=k.fog;let Wt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;W.envMap=D.get(R.envMap||W.environment,Wt),W.envMapRotation=W.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,Bt===void 0&&(R.addEventListener("dispose",ee),Bt=new Map,W.programs=Bt,W.programVariants=new Map);let re=Bt.get(yt);if(re!==void 0){if(W.currentProgram===re&&W.lightsStateVersion===At)return vh(R,ft),re}else ft.uniforms=Q.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,Y,ft),R.onBeforeCompile(ft,A),re=Q.acquireProgram(ft,yt),Bt.set(yt,re),W.uniforms=ft.uniforms;let Pt=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Pt.clippingPlanes=K.uniform),vh(R,ft),W.needsLights=jd(R),W.lightsStateVersion=At,W.needsLights&&(Pt.ambientLightColor.value=X.state.ambient,Pt.sunLights.value=X.state.sun,Pt.sunLightShadows.value=X.state.sunShadow,Pt.directionalLights.value=X.state.directional,Pt.directionalLightShadows.value=X.state.directionalShadow,Pt.spotLights.value=X.state.spot,Pt.spotLightShadows.value=X.state.spotShadow,Pt.rectAreaLights.value=X.state.rectArea,Pt.ltc_1.value=X.state.rectAreaLTC1,Pt.ltc_2.value=X.state.rectAreaLTC2,Pt.pointLights.value=X.state.point,Pt.pointLightShadows.value=X.state.pointShadow,Pt.hemisphereLights.value=X.state.hemi,Pt.sunShadowMatrix.value=X.state.sunShadowMatrix,Pt.sunShadowCascade.value=X.state.sunShadowCascade,Pt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Pt.spotLightMatrix.value=X.state.spotLightMatrix,Pt.spotLightMap.value=X.state.spotLightMap,Pt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=gh(_.state.lightProbeGridArray),W.currentProgram=re,W.uniformsList=null,re}function Jd(R,k,Y,W,X){let dt=Ft.get(R),At=dt.currentProgram.id+","+W+","+X,ft=dt.programVariants.get(At);return ft===void 0?(ft=lr(R,k,Y),dt.programVariants.set(At,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=W,dt.toneMapping=X),ft}function xh(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=Ys.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function vh(R,k){let Y=Ft.get(R);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function $d(R,k,Y,W,X){k.isScene!==!0&&(k=we),kt.resetTextureUnits();let dt=k.fog,At=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?k.environment:null,ft=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:oe.workingColorSpace,yt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Bt=D.get(W.envMap||At,yt),Wt=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,re=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Pt=!!Y.morphAttributes.position,se=!!Y.morphAttributes.normal,Oe=!!Y.morphAttributes.color,Re=ai;W.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Re=A.toneMapping);let Ae=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,cn=Ae!==void 0?Ae.length:0,Et=Ft.get(W),vn=_.state.lights;if(Zt===!0&&(he===!0||R!==U)){let Ie=R===U&&W.id===V;K.setState(W,R,Ie)}let ve=!1,Ji=!1;W.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==vn.state.version||X.isBatchedMesh&&Et.batching===!1||!X.isBatchedMesh&&Et.batching===!0||X.isBatchedMesh&&Et.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Et.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Et.instancing===!1||!X.isInstancedMesh&&Et.instancing===!0||X.isSkinnedMesh&&Et.skinning===!1||!X.isSkinnedMesh&&Et.skinning===!0||X.isInstancedMesh&&Et.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Et.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Et.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Et.instancingMorph===!1&&X.morphTexture!==null||Et.envMap!==Bt||W.fog===!0&&Et.fog!==dt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==K.numPlanes||Et.numIntersection!==K.numIntersection)||Et.vertexAlphas!==Wt||Et.vertexTangents!==re||Et.morphTargets!==Pt||Et.morphNormals!==se||Et.morphColors!==Oe||Et.morphTargetsCount!==cn||Et.numLightProbeGrids!==gh(_.state.lightProbeGridArray)?ve=!0:(Et.outputColorSpace!==ft||Et.toneMapping!==Re)&&(Ji=!0):(ve=!0,Et.__version=W.version);let hn=Et.currentProgram;(ve===!0||Ji===!0)&&(hn=Ji===!0?Jd(W,k,X,ft,Re):lr(W,k,X),L&&W.isNodeMaterial&&L.onUpdateProgram(W,hn,Et));let oo=!1,Ci=!1,$i=!1,pe=hn.getUniforms(),Qe=Et.uniforms;if(st.useProgram(hn.program)&&(oo=!0,Ci=!0,$i=!0),W.id!==V&&(V=W.id,Ci=!0),oo||U!==R){st.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),pe.setValue(G,"projectionMatrix",R.projectionMatrix),pe.setValue(G,"viewMatrix",R.matrixWorldInverse);let He=pe.map.cameraPosition;He!==void 0&&He.setValue(G,Se.setFromMatrixPosition(R.matrixWorld)),ge.logarithmicDepthBuffer&&pe.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&pe.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),U!==R&&(U=R,Ci=!0,$i=!0)}if(Et.needsLights&&(vn.state.sunShadowMap.length>0&&pe.setValue(G,"sunShadowMap",vn.state.sunShadowMap,kt),vn.state.directionalShadowMap.length>0&&pe.setValue(G,"directionalShadowMap",vn.state.directionalShadowMap,kt),vn.state.spotShadowMap.length>0&&pe.setValue(G,"spotShadowMap",vn.state.spotShadowMap,kt),vn.state.pointShadowMap.length>0&&pe.setValue(G,"pointShadowMap",vn.state.pointShadowMap,kt)),X.isSkinnedMesh){pe.setOptional(G,X,"bindMatrix"),pe.setOptional(G,X,"bindMatrixInverse");let Ie=X.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),pe.setValue(G,"boneTexture",Ie.boneTexture,kt))}X.isBatchedMesh&&(pe.setOptional(G,X,"batchingTexture"),pe.setValue(G,"batchingTexture",X._matricesTexture,kt),pe.setOptional(G,X,"batchingIdTexture"),pe.setValue(G,"batchingIdTexture",X._indirectTexture,kt),pe.setOptional(G,X,"batchingColorTexture"),X._colorsTexture!==null&&pe.setValue(G,"batchingColorTexture",X._colorsTexture,kt));let Yn=Y.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&F.update(X,Y,hn),(Ci||Et.receiveShadow!==X.receiveShadow)&&(Et.receiveShadow=X.receiveShadow,pe.setValue(G,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&k.environment!==null&&(Qe.envMapIntensity.value=k.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=nv()),Ci){if(pe.setValue(G,"toneMappingExposure",A.toneMappingExposure),Et.needsLights&&Kd(Qe,$i),dt&&W.fog===!0&&ct.refreshFogUniforms(Qe,dt),ct.refreshMaterialUniforms(Qe,W,mt,Rt,_.state.transmissionRenderTarget[R.id]),Et.needsLights&&Et.numLightProbeGrids>0){let Ie=b,He=0;for(let ti of _.state.lightProbeGridArray)ti.texture!==null&&(Ie.textures[He]=ti.texture,Ie.min[He]=ti.boundingBox.min,Ie.max[He]=ti.boundingBox.max,Ie.resolution[He]=ti.resolution,Ie.intensity[He]=ti.intensity,He++);for(let ti in Ie)Ie[ti].length=He;Qe.probesSH.value=Ie.textures,Qe.probesMin.value=Ie.min,Qe.probesMax.value=Ie.max,Qe.probesResolution.value=Ie.resolution,Qe.probesIntensity.value=Ie.intensity}Ys.upload(G,xh(Et),Qe,kt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ys.upload(G,xh(Et),Qe,kt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&pe.setValue(G,"center",X.center),pe.setValue(G,"modelViewMatrix",X.modelViewMatrix),pe.setValue(G,"normalMatrix",X.normalMatrix),pe.setValue(G,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Ie=W.uniformsGroups;for(let He=0,ti=Ie.length;He<ti;He++){let yh=Ie[He];gt.update(yh,hn),gt.bind(yh,hn)}}return hn}function Kd(R,k){R.ambientLightColor.needsUpdate=k,R.sunLights.needsUpdate=k,R.sunLightShadows.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function jd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(R,k,Y){let W=Ft.get(R);W.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ft.get(R.texture).__webglTexture=k,Ft.get(R.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){let Y=Ft.get(R);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,Y=0){q=R,B=k,z=Y;let W=null,X=!1,dt=!1;if(R){let ft=Ft.get(R);if(ft.__useDefaultFramebuffer!==void 0){st.bindFramebuffer(G.FRAMEBUFFER,ft.__webglFramebuffer),j.copy(R.viewport),tt.copy(R.scissor),bt=R.scissorTest,st.viewport(j),st.scissor(tt),st.setScissorTest(bt),V=-1;return}else if(ft.__webglFramebuffer===void 0)kt.setupRenderTarget(R);else if(ft.__hasExternalTextures)kt.rebindTextures(R,Ft.get(R.texture).__webglTexture,Ft.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Wt=R.depthTexture;if(ft.__boundDepthTexture!==Wt){if(Wt!==null&&Ft.has(Wt)&&(R.width!==Wt.image.width||R.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(R)}}let yt=R.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(dt=!0);let Bt=Ft.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Bt[k])?W=Bt[k][Y]:W=Bt[k],X=!0):R.samples>0&&kt.useMultisampledRTT(R)===!1?W=Ft.get(R).__webglMultisampledFramebuffer:Array.isArray(Bt)?W=Bt[Y]:W=Bt,j.copy(R.viewport),tt.copy(R.scissor),bt=R.scissorTest}else j.copy(at).multiplyScalar(mt).round(),tt.copy(It).multiplyScalar(mt).round(),bt=Qt;if(Y!==0&&(W=P),st.bindFramebuffer(G.FRAMEBUFFER,W)&&st.drawBuffers(R,W),st.viewport(j),st.scissor(tt),st.setScissorTest(bt),X){let ft=Ft.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+k,ft.__webglTexture,Y)}else if(dt){let ft=k;for(let yt=0;yt<R.textures.length;yt++){let Bt=Ft.get(R.textures[yt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+yt,Bt.__webglTexture,Y,ft)}}else if(R!==null&&Y!==0){let ft=Ft.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ft.__webglTexture,Y)}V=-1};function _h(R){let k=Ft.get(R);return(k.__readFormat!==R.format||k.__readType!==R.type)&&(k.__readFormat=R.format,k.__readType=R.type,k.__formatReadable=ge.textureFormatReadable(R.format),k.__typeReadable=ge.textureTypeReadable(R.type)),k}this.readRenderTargetPixels=function(R,k,Y,W,X,dt,At,ft=0){if(!(R&&R.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Ft.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&At!==void 0&&(yt=yt[At]),Array.isArray(yt)&&(yt=yt[0]),yt){let Bt=st.getBoundFramebuffer(G.READ_FRAMEBUFFER);st.bindFramebuffer(G.READ_FRAMEBUFFER,yt);try{let Wt=R.textures[ft],re=Wt.format,Pt=Wt.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ft);let se=_h(Wt);if(se.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-W&&Y>=0&&Y<=R.height-X&&G.readPixels(k,Y,W,X,ot.convert(re),ot.convert(Pt),dt)}finally{st.bindFramebuffer(G.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(R,k,Y,W,X,dt,At,ft=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Ft.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&At!==void 0&&(yt=yt[At]),Array.isArray(yt)&&(yt=yt[0]),yt)if(k>=0&&k<=R.width-W&&Y>=0&&Y<=R.height-X){let Bt=st.getBoundFramebuffer(G.READ_FRAMEBUFFER);st.bindFramebuffer(G.READ_FRAMEBUFFER,yt);let Wt=R.textures[ft],re=Wt.format,Pt=Wt.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ft);let se=_h(Wt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Oe),G.bufferData(G.PIXEL_PACK_BUFFER,dt.byteLength,G.STREAM_READ),G.readPixels(k,Y,W,X,ot.convert(re),ot.convert(Pt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),st.bindFramebuffer(G.READ_FRAMEBUFFER,Bt);let Re=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Pu(G,Re,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Oe),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,dt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Oe),G.deleteSync(Re),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(R.image.width*W),dt=Math.floor(R.image.height*W),At=k!==null?k.x:0,ft=k!==null?k.y:0;kt.setTexture2D(R,0),st.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,Y,0,0,At,ft,X,dt),st.unbindTexture()},this.copyTextureToTexture=function(R,k,Y=null,W=null,X=0,dt=0){let At,ft,yt,Bt,Wt,re,Pt,se,Oe,Re=R.isCompressedTexture?R.mipmaps[dt]:R.image;if(Y!==null)At=Y.max.x-Y.min.x,ft=Y.max.y-Y.min.y,yt=Y.isBox3?Y.max.z-Y.min.z:1,Bt=Y.min.x,Wt=Y.min.y,re=Y.isBox3?Y.min.z:0;else{let pe=Math.pow(2,-X);At=Math.floor(R.width*pe),ft=Math.floor(R.height*pe),R.isDataArrayTexture?yt=Re.depth:R.isData3DTexture?yt=Math.floor(Re.depth*pe):yt=1,Bt=0,Wt=0,re=0}W!==null?(Pt=W.x,se=W.y,Oe=W.z):(Pt=0,se=0,Oe=0);let Ae=ot.convert(k.format),cn=ot.convert(k.type),Et;k.isData3DTexture?(kt.setTexture3D(k,0),Et=G.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(kt.setTexture2DArray(k,0),Et=G.TEXTURE_2D_ARRAY):(kt.setTexture2D(k,0),Et=G.TEXTURE_2D),st.activeTexture(G.TEXTURE0),st.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,k.flipY),st.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),st.pixelStorei(G.UNPACK_ALIGNMENT,k.unpackAlignment);let vn=st.getParameter(G.UNPACK_ROW_LENGTH),ve=st.getParameter(G.UNPACK_IMAGE_HEIGHT),Ji=st.getParameter(G.UNPACK_SKIP_PIXELS),hn=st.getParameter(G.UNPACK_SKIP_ROWS),oo=st.getParameter(G.UNPACK_SKIP_IMAGES);st.pixelStorei(G.UNPACK_ROW_LENGTH,Re.width),st.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Re.height),st.pixelStorei(G.UNPACK_SKIP_PIXELS,Bt),st.pixelStorei(G.UNPACK_SKIP_ROWS,Wt),st.pixelStorei(G.UNPACK_SKIP_IMAGES,re);let Ci=R.isDataArrayTexture||R.isData3DTexture,$i=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){let pe=Ft.get(R),Qe=Ft.get(k),Yn=Ft.get(pe.__renderTarget),Ie=Ft.get(Qe.__renderTarget);st.bindFramebuffer(G.READ_FRAMEBUFFER,Yn.__webglFramebuffer),st.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let He=0;He<yt;He++)Ci&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ft.get(R).__webglTexture,X,re+He),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ft.get(k).__webglTexture,dt,Oe+He)),G.blitFramebuffer(Bt,Wt,Bt+At,Wt+ft,Pt,se,Pt+At,se+ft,G.DEPTH_BUFFER_BIT,G.NEAREST);st.bindFramebuffer(G.READ_FRAMEBUFFER,null),st.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||Ft.has(R)){let pe=Ft.get(R),Qe=Ft.get(k);st.bindFramebuffer(G.READ_FRAMEBUFFER,C),st.bindFramebuffer(G.DRAW_FRAMEBUFFER,N);for(let Yn=0;Yn<yt;Yn++)Ci?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,pe.__webglTexture,X,re+Yn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,pe.__webglTexture,X),$i?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Qe.__webglTexture,dt,Oe+Yn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Qe.__webglTexture,dt),X!==0?G.blitFramebuffer(Bt,Wt,Bt+At,Wt+ft,Pt,se,Pt+At,se+ft,G.COLOR_BUFFER_BIT,G.NEAREST):$i?G.copyTexSubImage3D(Et,dt,Pt,se,Oe+Yn,Bt,Wt,At,ft):G.copyTexSubImage2D(Et,dt,Pt,se,Bt,Wt,At,ft);st.bindFramebuffer(G.READ_FRAMEBUFFER,null),st.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else $i?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(Et,dt,Pt,se,Oe,At,ft,yt,Ae,cn,Re.data):k.isCompressedArrayTexture?G.compressedTexSubImage3D(Et,dt,Pt,se,Oe,Re.width,Re.height,yt,Ae,Re.data):G.texSubImage3D(Et,dt,Pt,se,Oe,At,ft,yt,Ae,cn,Re):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,dt,Pt,se,At,ft,Ae,cn,Re.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,dt,Pt,se,Re.width,Re.height,Ae,Re.data):G.texSubImage2D(G.TEXTURE_2D,dt,Pt,se,At,ft,Ae,cn,Re);st.pixelStorei(G.UNPACK_ROW_LENGTH,vn),st.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ve),st.pixelStorei(G.UNPACK_SKIP_PIXELS,Ji),st.pixelStorei(G.UNPACK_SKIP_ROWS,hn),st.pixelStorei(G.UNPACK_SKIP_IMAGES,oo),dt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&G.generateMipmap(Et),st.unbindTexture()},this.initRenderTarget=function(R){Ft.get(R).__webglFramebuffer===void 0&&kt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?kt.setTextureCube(R,0):R.isData3DTexture?kt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?kt.setTexture2DArray(R,0):kt.setTexture2D(R,0),st.unbindTexture()},this.resetState=function(){B=0,z=0,q=null,st.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};function Ai(i){let t=i|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}function en(i){return 1.77*(1+Math.tanh((i-24)/11))-4.18*(1+Math.tanh((i-54)/7))-2.92*(1+Math.tanh((-i-14)/6))+.11*Math.sin(i*.195)}var ll=i=>-Math.atan((en(i+.05)-en(i-.05))*10),g0=(i,t=0,e=0)=>new O(en(i)+t,e,-i),x0=[[-17,-1,1],[-10,1,0],[-4,-1,0],[4.5,1,1],[12.4,-1,1],[20.4,1,0],[25.9,-1,1],[34,1,1],[41.9,-1,0],[47.5,1,1],[55,-1,1],[63,1,0],[-23.14,1,0],[70.73,-1,0]].map(([i,t,e])=>({s:i,side:t,lamp:!!e})),iv={0:[-.143,.2372,.05,.042],1:[-.057,.101,.167,.439],5:[-.102,.0858,.379,0],6:[-.065,.0639,.511,.008],7:[.029,-.0275,.54,0],8:[.163,-.3179,.445,.861],9:[.149,-.1223,.123,.174],15:[.004,.004,.147,0],16:[.06,.0537,.096,.027],20:[-.09,-.1779,.033,.059],21:[.09,.1724,.033,0]};function $s(i,t){let{s:e,w:n,side:s,fit:r=[0,0,0,0]}=t,[o,l,a,h]=r,c=i.pos(e,s*h);return c.z-=o,{origin:c,angle:i.yaw(e)+l,offset:o,shellWidth:n-1.433-a,serviceX:-((n-a)*.5-1.03)}}var v0=[];for(let i of[-1,1]){let t=Ai(i<0?942:15),e=i===-1?-21:-22.65;for(let n=0;n<11;n++){let s=7.72+t()*1.54,r=e+s/2,o=(t()>.5?1:-1)*(s*.5-1.35-t()*.88);x0.some(c=>c.side===i&&Math.abs(c.s-r-o)<1.34)&&(o=-o);let l=2.5+.245*t(),a=3.92+1.41*t(),h=iv[n+(i>0?11:0)];v0.push({index:n,side:i,s:r,w:s,gate:o,wall:l,front:a,fit:h}),e+=s}}function _0(i){function t(e,n=0,s=0){let r=new Rn;return r.position.copy(g0(e,n,s)),r.rotation.y=ll(e),i.add(r),r}return{scene:i,plots:v0,poles:x0,lane:en,yaw:ll,pos:g0,rng:Ai,group:t}}var cl=class extends Nr{constructor(t){super(t),this.type=Je}parse(t){let o=function(M,T){switch(M){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(T||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(T||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(T||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(T||""))}},u=function(M,T,A){T=T||1024;let L=M.pos,P=-1,C=0,N="",B=String.fromCharCode.apply(null,new Uint16Array(M.subarray(L,L+128)));for(;0>(P=B.indexOf(`
`))&&C<T&&L<M.byteLength;)N+=B,C+=B.length,L+=128,B=String.fromCharCode.apply(null,new Uint16Array(M.subarray(L,L+128)));return-1<P?(A!==!1&&(M.pos+=C+P+1),N+B.slice(0,P)):!1},d=function(M){let T=/^#\?(\S+)/,A=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*FORMAT=(\S+)\s*$/,P=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,C={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},N,B;for((M.pos>=M.byteLength||!(N=u(M)))&&o(1,"no header found"),(B=N.match(T))||o(3,"bad initial token"),C.valid|=1,C.programtype=B[1],C.string+=N+`
`;N=u(M),N!==!1;){if(C.string+=N+`
`,N.charAt(0)==="#"){C.comments+=N+`
`;continue}if((B=N.match(A))&&(C.gamma=parseFloat(B[1])),(B=N.match(I))&&(C.exposure=parseFloat(B[1])),(B=N.match(L))&&(C.valid|=2,C.format=B[1]),(B=N.match(P))&&(C.valid|=4,C.height=parseInt(B[1],10),C.width=parseInt(B[2],10)),C.valid&2&&C.valid&4)break}return C.valid&2||o(3,"missing format specifier"),C.valid&4||o(3,"missing image size specifier"),C},f=function(M,T,A){let I=T;if(I<8||I>32767||M[0]!==2||M[1]!==2||M[2]&128)return new Uint8Array(M);I!==(M[2]<<8|M[3])&&o(3,"wrong scanline width");let L=new Uint8Array(4*T*A);L.length||o(4,"unable to allocate buffer space");let P=0,C=0,N=4*I,B=new Uint8Array(4),z=new Uint8Array(N),q=A;for(;q>0&&C<M.byteLength;){C+4>M.byteLength&&o(1),B[0]=M[C++],B[1]=M[C++],B[2]=M[C++],B[3]=M[C++],(B[0]!=2||B[1]!=2||(B[2]<<8|B[3])!=I)&&o(3,"bad rgbe scanline format");let V=0,U;for(;V<N&&C<M.byteLength;){U=M[C++];let tt=U>128;if(tt&&(U-=128),(U===0||V+U>N)&&o(3,"bad scanline data"),tt){let bt=M[C++];for(let Z=0;Z<U;Z++)z[V++]=bt}else z.set(M.subarray(C,C+U),V),V+=U,C+=U}let j=I;for(let tt=0;tt<j;tt++){let bt=0;L[P]=z[tt+bt],bt+=I,L[P+1]=z[tt+bt],bt+=I,L[P+2]=z[tt+bt],bt+=I,L[P+3]=z[tt+bt],P+=4}q--}return L},p=function(M,T,A,I){let L=M[T+3],P=Math.pow(2,L-128)/255;A[I+0]=M[T+0]*P,A[I+1]=M[T+1]*P,A[I+2]=M[T+2]*P,A[I+3]=1},x=function(M,T,A,I){let L=M[T+3],P=Math.pow(2,L-128)/255;A[I+0]=Hn.toHalfFloat(Math.min(M[T+0]*P,65504)),A[I+1]=Hn.toHalfFloat(Math.min(M[T+1]*P,65504)),A[I+2]=Hn.toHalfFloat(Math.min(M[T+2]*P,65504)),A[I+3]=Hn.toHalfFloat(1)},m=new Uint8Array(t);m.pos=0;let g=d(m),y=g.width,S=g.height,b=f(m.subarray(m.pos),y,S),w,_,v;switch(this.type){case Ze:v=b.length/4;let M=new Float32Array(v*4);for(let A=0;A<v;A++)p(b,A*4,M,A*4);w=M,_=Ze;break;case Je:v=b.length/4;let T=new Uint16Array(v*4);for(let A=0;A<v;A++)x(b,A*4,T,A*4);w=T,_=Je;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:y,height:S,data:w,header:g.string,gamma:g.gamma,exposure:g.exposure,type:_,colorSpace:ns,minFilter:de,magFilter:de,generateMipmaps:!1,flipY:!0}}setDataType(t){return this.type=t,this}};var Zr=i=>globalThis.AME_ASSETS?.[i]||"./"+i;async function y0(){let i=new ls,t=new Map,e=["asphalt","patch","plaster","wood","metal","bark","concrete"],n=[...e,...e.map(s=>s+"-n"),"asphalt-arh"];return await Promise.all(n.map(async s=>{let r=await i.loadAsync(Zr("surface/"+s+".webp")).catch(()=>{throw Error("Could not read the "+s+" material. Please open a complete copy of Ameagari.html.")});r.name=s,r.wrapS=r.wrapT=fn,r.colorSpace=e.includes(s)?Le:an,r.anisotropy=s.includes("asphalt")?12:6,t.set(s,r)})),{tex:s=>t.get(s),normal:s=>t.get(s+"-n")}}function M0(){return new cl().loadAsync(Zr("dusk.hdr"))}var hl=new me(new _e);hl.geometry.setAttribute("position",new Ut([-1,-1,0,3,-1,0,-1,3,0],3));hl.frustumCulled=!1;var sv=new cs;function wn(i=1,t=1,e={}){return new We(i,t,{type:Je,depthBuffer:!1,...e})}function Dn(i,t={},e={}){let n=new tn({defines:e,depthTest:!1,depthWrite:!1,blending:wi,uniforms:Object.fromEntries(Object.entries(t).map(([r,o])=>[r,{value:o}])),vertexShader:`varying vec2 vUv;
    void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`varying vec2 vUv;
`+i});function s(r,o=null){r.setRenderTarget(o),hl.material=n,r.render(hl,sv)}return s.u=n.uniforms,s.mat=n,s}var rv=`
uniform sampler2D hdr;
uniform highp sampler3D field;
const float PI = 3.141592654;
const vec3 sun = vec3(-.26,.092,-.961);
vec3 nv(vec3 p) { return textureLod(field,p*(1./96.),0.).xyz; }
float N(vec3 p) {return nv(p).r;}
float hash(vec2 p) { return fract(52.982 * fract(dot(p,vec2(.06711056,.00583715)))); }
float unite(float x,float y,float k){
  float h=max(k-abs(x-y),0.)/k;
  return min(x,y)-h*h*k*.25;
}
float bulge(vec3 q, vec3 c,float r){return length(q-c)-r;}
float masses(vec3 p) {
  // Overlapping cells grow at different rates. Distant feeder bank is flatter.
  vec3 q=p;
  q.x+=.12*q.y;
  float d=bulge(q,vec3(.11,.23,-1.13),.245);
  d=unite(d,bulge(q,vec3(.061,.395,-1.118),.172),.062);
  d=unite(d,bulge(q,vec3(.023,.538,-1.126),.124),.028);
  d=unite(d,bulge(q,vec3(-.039,.475,-1.107),.096),.045);
  d=unite(d,bulge(q,vec3(.16,.446,-1.08),.091),.024);
  d=unite(d,bulge(q,vec3(.229,.335,-1.064),.109),.041);
  d=unite(d,bulge(q,vec3(.033,.312,-.969),.082),.029);
  d=unite(d,bulge(q,vec3(-.092,.218,-1.107),.146),.034);
  d=unite(d,bulge(q,vec3(.375,.174,-1.214),.167),.043);
  d=unite(d,bulge(q,vec3(-.61,.251,-1.22),.135),.043);
  d=unite(d,bulge(q,vec3(-.49,.18,-1.16),.147),.035);
  return max(d,.104-q.y);
}
float density(vec3 p, bool fine) {
  vec3 f=nv(p*17.)-.5;
  p+=.046*f+.018*(nv(41.*p)-.5);
  float d=masses(p);
  if(d>.094)return 0.;
  float n=.108*(N(p*13.4)-.57)+.063*(N(p*34.8)-.57)+.028*(N(p*75.3)-.58);
  if(fine)n+=.015*(N(p*166.)-.57)+.007*(N(p*355.)-.53)+.0035*(N(p*805.)-.48);
  return smoothstep(.001,.036,-d+n)*(.67+.48*f.y);
}
vec3 sky(vec3 d) {
  float h=clamp(d.y,0.,1.);
  float a=atan(d.x,-d.z);
  vec2 texcoord=vec2(fract(.630+a/(2.*PI)),asin(h)/PI+.5);
  vec3 photo=texture2D(hdr,texcoord).rgb;
  float glow=pow(max(0.,dot(d,sun)),6.);
  vec3 high=vec3(.009,.054,.21);
  vec3 mid=vec3(.10,.143,.378);
  vec3 low=mix(vec3(.39,.24,.355),vec3(2.54,.41,.122),glow);
  vec3 grad=mix(low,mid,smoothstep(.04,.375,h));
  grad=mix(grad,high,smoothstep(.215,.78,h));
  float energy=dot(photo,vec3(.28,.61,.11));
  float ref=1.0+.45*exp(-h*4.);
  vec3 detail=clamp((photo+energy*.22)/(ref*1.35),vec3(.14),vec3(3.));
  vec3 col=grad*mix(vec3(1.),detail,.78);
  col+=photo*vec3(.044,.032,.036)*(.28+.74*glow);
  col+=vec3(.61,.182,.056)*pow(max(0.,dot(d,sun)),43.);
  // Broken, high-altitude cirrus catch residual amber light.
  vec3 p=d/(h+.14);
  p.y+=.12*p.x;
  vec3 t=vec3(p.x*.9,p.y*5.,p.z*2.7);
  float f=.52*N(t*4.2)+.25*N(t*9.3)+.135*N(t*19.)+.07*N(t*37.);
  col=mix(col,col*.76+mix(vec3(.105,.066,.18),vec3(.69,.172,.11),glow)*.78,
      smoothstep(.525,.693,f)*smoothstep(.0,.11,h)*.79);
  if(d.y<0.) col=mix(col,vec3(.02,.031,.061),smoothstep(.0,.125,-d.y));
  return col;
}
void main() {
  float a=(vUv.x-.5)*2.*PI;
  float lat=(vUv.y-.5)*PI;
  vec3 rd=vec3(cos(a)*cos(lat),sin(lat),sin(a)*cos(lat));
  vec3 base=sky(rd);
  if(rd.z>-.63 || rd.y<.03 || rd.y>.69) {gl_FragColor=vec4(base*.73,1.);return;}
  float vz=1./max(.1,-rd.z);
  float t=.777*vz;
  float end=1.46*vz;
  float stepLen=.0053;
  t+=hash(gl_FragCoord.xy)*stepLen;
  float tr=1.;
  vec3 result=vec3(0.);
  vec3 toSun=normalize(vec3(-.88,.21,-.57));
  for (int i=0;i<175;i++){
    vec3 p=rd*t;
    float dr=masses(p);
    if(dr>.11){ t+=max(.014,(dr-.071)*.92); if(t>end)break; continue; }
    float rho=density(p,true);
    if(rho>.004) {
      float tau=0.;
      float ds=.009;
      float st=.004;
      for(int j=0;j<7;j++){
        st+=ds;
        tau+=density(p+toSun*st,false)*ds;
        ds*=1.71;
      }
      float direct=exp(-27.*tau);
      float scatter=exp(-9.4*tau);
      float top=smoothstep(.11,.68,p.y);
      vec3 ambient=mix(vec3(.128,.065,.132),vec3(.063,.077,.20),top);
      ambient*=.71+.34*smoothstep(-.05,.05,dr)+.4*top;
      vec3 radiance=ambient+mix(vec3(1.26,.158,.036),vec3(1.92,.426,.125),top)*direct
         +vec3(.51,.095,.10)*scatter;
      radiance+=vec3(.54,.252,.088)*pow(direct,3.)*top;
      float alpha=1.-exp(-rho*stepLen*170.);
      result+=tr*alpha*radiance;
      tr*=1.-alpha;
      if(tr<.004)break;
    }
    t+=stepLen;
    if(t>end)break;
  }
  float haze=.046+.36*exp(-max(.0,rd.y-.07)*11.);
  gl_FragColor=vec4(mix(result+tr*base,base,haze)*.73,1.);
}
`;function b0(i,t,e,n=!1){let r=new Uint8Array(3538944),o=Ai(73192);for(let x=0;x<r.length;x++)r[x]=o()*256;let l=new Mi(r,96,96,96);l.minFilter=l.magFilter=de,l.wrapS=l.wrapT=l.wrapR=fn,l.needsUpdate=!0;let a=n?2048:4096;e.wrapS=fn;let h=wn(a,a/2,{wrapS:fn,minFilter:de}),c=Dn(rv,{hdr:e,field:l});c(i,h),i.setRenderTarget(null),c.mat.dispose(),l.dispose(),e.dispose();let u=h.texture;u.name="Wakaba dusk",u.mapping=us;let d=new Wi(i),f=d.fromEquirectangular(u);d.dispose(),t.environment=f.texture,t.environmentIntensity=.52;let p=new me(new os(1,48,32),new tn({side:on,depthWrite:!1,depthTest:!0,uniforms:{uDusk:{value:u}},vertexShader:`varying vec3 dir;
      void main(){dir=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`,fragmentShader:`varying vec3 dir;uniform sampler2D uDusk;
      void main(){vec3 v=normalize(dir);vec2 uv=vec2(atan(v.z,v.x)*.159154943+.5,asin(clamp(v.y,-1.,1.))*.318309886+.5);
        gl_FragColor=vec4(texture2D(uDusk,uv).rgb,1.);
      }`}));return p.name="Nyudo \u2022 summer sky",p.frustumCulled=!1,p.renderOrder=900,p.userData.excludeGI=!0,t.add(p),{dome:p,env:u,pano:h,filtered:f}}var Kt=(i=0,t=0,e=0)=>new O(i,t,e),Me=(i,t=1)=>new Nt(i).multiplyScalar(t),Ei=Kt(0,1,0),ln=Math.PI*2,Nn=(i,t,e)=>i.clone().lerp(t,e),Xt=(i,t,e=1)=>i.clone().addScaledVector(t,e),gn=(i,t=1,e=0)=>Kt(Math.cos(i)*t,e,Math.sin(i)*t),ov=[1.29,1.49,1.28,1.74,1.24,1.49,1.28,1.74,1.28,1.42,1.28,1.48,1.28,1.74,1.24,1.48,1.29,1.48,1.24,1.74,1.29,1.48],S0=i=>new Fi(i,!1,"catmullrom",.57),ul=(i,t)=>S0(i).getPoint(t),Ks=class{constructor(){this.xyz=[],this.uv=[],this.rgb=[],this.indices=[],this.seams=[]}setPlot(t,e){this.lane=t.lane,this.plot=e;let{origin:n,offset:s,angle:r}=$s(t,e);this.originX=n.x,this.offset=s,this.cos=Math.cos(r),this.sin=Math.sin(r),this.wallHeight=ov[e.index+(e.side>0?11:0)],this.posts=t.poles.filter(o=>o.side===e.side&&Math.abs(o.s-e.s)<e.w*.5+1.3),this.inside=!0}guide(t){let e=t.clone(),{side:n,wall:s,s:r,gate:o}=this.plot,l=e.x*n,a=1-ze.smoothstep(Math.abs(-e.z-o),1.01,1.43),h=this.wallHeight+(2.12-this.wallHeight)*a,c=s+.17-Math.max(0,e.y-h-.11)*1.12;l<c+.47&&(l=c+.47*Math.exp((l-c-.47)/.47));for(let u of this.posts){let d=2.52-Math.max(0,Math.abs(r-e.z-u.s)-.38)*1.37;l<d+.33&&(l=d+.33*Math.exp((l-d-.33)/.33))}return e.x=l*n,e}vertex(t,e,n,s,r=1){this.uv.push(e,n),this.rgb.push(s.r*r,s.g*r,s.b*r);let{side:o,wall:l,s:a,front:h}=this.plot,c=this.lane(a-t.z),u=t.x*o;if(this.inside){t.y<this.wallHeight+.08&&(u=Math.max(u,l+.128));for(let d of this.posts)Math.abs(a-t.z-d.s)<.26&&Math.abs(u-2.22)<.29&&(u=2.22+Math.sign(u-2.22)*.29);if(t.y>1.91){let d=.94*ze.smoothstep(t.y,1.91,2.38),f=(h-d+o*(t.z+this.offset)*this.sin)/this.cos-o*(c-this.originX);u>f-.17&&(u=f-.17*Math.exp((f-.17-u)/.17))}}else this.inside===!1&&(u=Math.min(l-.107,u));return this.xyz.push(c+o*u,t.y,t.z-a),this.xyz.length/3-1}strip(t,e,n){for(let s=t;s<t+n;s++)this.indices.push(s,s+1,s+e,s+1,s+1+e,s+e)}bake(t,e,n){if(!this.indices.length)return;let s=new _e;s.setAttribute("position",new Ut(this.xyz,3)),s.setAttribute("uv",new Ut(this.uv,2)),s.setAttribute("color",new Ut(this.rgb,3)),s.setIndex(this.indices),s.computeVertexNormals();let r=s.getAttribute("normal"),o=Kt(),l=Kt();for(let h=0;h<this.seams.length;h+=2){let c=this.seams[h],u=this.seams[h+1];o.fromBufferAttribute(r,c).add(l.fromBufferAttribute(r,u)).normalize(),r.setXYZ(c,o.x,o.y,o.z),r.setXYZ(u,o.x,o.y,o.z)}s.computeBoundingSphere();let a=new me(s,e);a.name=n,a.userData.batched=!0,a.receiveShadow=!0,a.castShadow=!0,t.add(a)}shoot(t,e,n,s,r=!1){if(r&&t.length>=3){let u=S0(t),d=[],f=[],p=t.length-1,x=n>8?5:n>5?3:2;for(let m=0;m<p*x;m++){let g=Math.floor(m/x),y=m/x-g,S=u.getPoint(m/(p*x)),b=e[g]+(e[g+1]-e[g])*y,w=Math.sin(Math.PI*y)*b;S.x+=w*.074*Math.cos(m*.59),S.z+=w*.085*Math.sin(m*.72);let _=1+Math.exp(-m*.89)*.26;d.push(S),f.push(b*_*(1+.061*Math.sin(1.09*m)+.045*Math.sin(m*3.2)))}d.push(t.at(-1)),f.push(e.at(-1)),t=d,e=f}this.inside&&(t=t.map(u=>this.guide(u)));let o=t.length,l=Kt(),a=Kt(),h=Kt(),c=0;for(let u=0;u<o;u++){l.subVectors(t[Math.min(o-1,u+1)],t[Math.max(0,u-1)]).normalize(),u===0&&h.copy(Math.abs(l.x)>.87?Kt(0,0,1):Kt(1,0,0)),h.addScaledVector(l,-h.dot(l)).normalize(),a.crossVectors(l,h);let d=this.xyz.length/3;u>0&&(c+=t[u].distanceTo(t[u-1]));for(let f=0;f<=n;f++){let p=f*ln/n,x=r?Math.sin(4*p+u*.15)*.086+Math.sin(7*p-u*.27)*.053:0,m=e[u]*(1+x),g=Xt(t[u],h,m*Math.cos(p)).addScaledVector(a,m*Math.sin(p));this.vertex(g,f/n*Math.max(.13,ln*e[0]),c,s,(.82+.18*u/(o-1))*(1+x*1.65))}this.seams.push(d,d+n),u>0&&this.strip(d-n-1,n+1,n)}}pot(t,e,n,s,r,o,l,a){let h=l()*6,c=[];for(let u=0;u<a;u++)c.push(l()**5);for(let u=0;u<r.length;u++){let[d,f,p,x=o]=r[u],m=this.xyz.length/3;for(let g=0;g<=a;g++){let y=g/a*ln,S=M=>s>1?Math.sign(M)*Math.abs(M)**.27:M,b=S(Math.abs(Math.cos(y))<1e-6?0:Math.cos(y)),w=S(Math.abs(Math.sin(y))<1e-6?0:Math.sin(y)),_=t.clone().add(Kt(b*d*e,f*n,-w*d*e*s)),v=1-c[g%a]*(.35-.13*f)+.025*Math.cos(3*y+h);this.vertex(_,h+g/a*s,.03+f*.94,x,p*v)}this.seams.push(m,m+a),u&&this.strip(m-a-1,a+1,a)}}spray(t,e,n,s,r,o=0,l=0,a=0,h=1,c=0){this.inside&&(e=this.guide(e));let u=n.clone().normalize(),d=Kt(-u.z,0,u.x);d.lengthSq()<1e-6&&d.set(1,0,0),d.normalize().applyAxisAngle(u,o);let f=Kt().crossVectors(d,u),p=c?h>=5?4:2:1,x=t%4,m=3-Math.floor(t/4);for(let g=0;g<=h;g++){let y=g/h,S=Xt(e,n,y);S.y+=l*Math.sin(Math.PI*y)-a*y*y;let b=this.xyz.length/3;for(let w=0;w<=p;w++){let _=w/p,v=Xt(S,d,(_-.5)*s),M=Math.abs(2*_-1);if(v.addScaledVector(f,c*(M*.32+M*M*.68)*Math.sin(Math.PI*y)),this.inside){let T=this.wallHeight+.084;if(e.y>T&&e.y<T+.59)v.y<T+.052&&(v.y=T+.052*Math.exp((v.y-T-.052)/.052));else if(e.y<=T){let A=this.plot.wall+.131,I=v.x*this.plot.side;I<A+.16&&(v.x=this.plot.side*(A+.16*Math.exp((I-A-.16)/.16)))}}this.vertex(v,(x+_)/4,(m+y)/4,r,(.7+.3*y)*(_===.5?.92:1))}g&&this.strip(b-p-1,p+1,p)}}floret(t,e,n,s,r,o){let l=Kt(-n.z,0,n.x);l.lengthSq()<1e-6&&l.set(1,0,0),l.normalize().applyAxisAngle(n,o);let a=Kt().crossVectors(n,l),h=this.xyz.length/3;for(let c=0;c<2;c++)for(let u=0;u<2;u++){let d=Xt(e,l,(u*2-1)*s).addScaledVector(a,(c*2-1)*s);this.vertex(d,(t%4+u)/4,(3-Math.floor(t/4)+c)/4,r,.9+.1*c)}this.strip(h,2,1)}trumpet(t,e,n,s,r){let l=Kt(-e.z,0,e.x).normalize().applyAxisAngle(e,r),a=Kt().crossVectors(e,l),h=this.vertex(t,.625,.875,s,.64);for(let c=0;c<10;c++){let u=c*ln/10,d=Xt(t,e,n*(.83+.08*Math.cos(5*u))),f=Math.cos(u),p=Math.sin(u);d.addScaledVector(l,f*n).addScaledVector(a,p*n),this.vertex(d,.625+.125*f,.875+.125*p,s,1),this.indices.push(h,h+c+1,h+(c+1)%10+1)}}};var w0=new Map([[2,[2.72,1.269,6,.76,!1]],[3,[.96,1.735,3,1.03,!0]],[5,[-2.37,1.485,7,.82,!1]],[8,[-.69,1.269,3,.54,!1]],[13,[.71,1.735,4,.93,!1]],[15,[.37,1.469,3,.84,!0]],[17,[1.32,1.469,5,.57,!1]],[19,[-1.81,1.735,6,.98,!1]]]),av=new Map([[1,[[-1.3,1],[1.94,3]]],[2,[[.47,3]]],[3,[[.83,2]]],[4,[[2.16,4],[.23,1]]],[5,[[-2.53,3]]],[7,[[.04,3]]],[13,[[1.49,2]]],[14,[[-1.36,4],[-.61,1]]],[16,[[-.7,2]]],[17,[[1.58,2],[2.01,1]]],[18,[[.82,3]]],[19,[[.55,3]]]]),th=[4745539,6784599,6849606,5601352,9544806],lv=[10071796,12101359,14929112,14805242];function cv(i,t,e,n,s,r){let{p:o,wood:l,sprays:a,crock:h,R:c,rand:u,pick:d}=i,f=(_,v,M)=>Kt((o.wall-_)*o.side,v,-M),p=Me(5925944),x=d(lv),m=f(-.24,.006,t),g=f(-.19,e*.62,t+c(-.12,.12)),y=f(-.137,e+.036,t),S=f(.123,e+.03,t),b=[];l.inside=null,h.inside=null,a.inside=!1,l.shoot([m,g,y,S],[.013,.009,.007,.005],5,p);function w(_,v,M,T){let A=c(.051,.126)*M,I=A*c(.25,.68),L=Kt(-o.side*I,-A*c(.32,.93),v*A*c(.42,1.08)),P=L.clone().normalize(),C=Kt(-P.z,0,P.x).normalize(),N=Kt().crossVectors(C,P),B=Kt(-o.side,.17,c(-.21,.21)),z=Math.atan2(P.dot(N.clone().cross(B)),N.dot(B))+c(-.52,.52),q=Me(d(th),M*c(.78,1.22));if(a.spray(6,_,L,A*c(.72,1.2),q,z,A*.084,A*.23,2,A*.119),T){let V=Kt(-o.side,c(-.65,.32),c(-.58,.58)).normalize(),U=Xt(_,V,c(.061,.098));h.shoot([_,U],[.003,.0024],4,p),a.trumpet(U,V,c(.028,.041),Me(x,c(.86,1.04)),u()*ln)}}for(let _=0;_<n;_++){let v=_/(n-1)-.5,M=n>4?1.17:.84,T=t+M*v+c(-.106,.108),A=f(.116,e+.018,T),I=f(c(.117,.152),e-.037,T),L=f(.05,e+c(.009,.051),t+(T-t)*.46);h.shoot([S,L,A,I],[.0042,.0038,.0031,.003],4,p);let P=c(.27,.96)*(1-Math.abs(v)*.5)*s,C=Math.max(3,Math.floor(P/.045)),N=c(-.27,.23),B=c(0,ln),z=[I],q=[.0031],V=1;for(let U=1;U<=C;U++){let j=U/C,tt=T+N*j+Math.sin(B+j*5.4)*.059+c(-.028,.028),bt=f(c(.114,.162),e-.039-P*j,tt),Z=1-j*.58;z.push(bt),q.push(.0031*Z);let lt=r&&u()<(U===2?.28:.076);if(w(bt,V,.72+Z*.31,lt),u()<.4&&w(bt,-V,.73+Z*.18,!1),V*=-1,U%5===3&&C-U>2){let St=f(.116,bt.y-c(.022,.106),tt+.071*V),Rt=f(.124,St.y-c(.056,.118),tt+.129*V);h.shoot([bt,St,Rt],[.0023,.0017,.0011],3,p),w(St,V,.92,!1),w(Rt,-V,.73,!1)}}h.shoot(z,q,4,p),b.push(A,L,Nn(A,L,.46))}a.inside=null;for(let _ of b){let v=c(2,7);for(let M=0;M<v;M++){let T=Kt(-o.side*c(.041,.122),c(.018,.138),c(-.138,.138));a.spray(6,_,T,c(.058,.136),Me(d(th),c(.84,1.23)),c(-.98,1.3),.019,.025,2,.017)}}}function hv(i,t,e){let{p:n,R:s,pick:r,rand:o,crock:l,sprays:a}=i,h=r([8889951,6980936,9544273,6455116]),c=o()>.51,u=s(.67,1.14);a.inside=!1,l.inside=!1;for(let d=0;d<e;d++){let f=t+.115*(d-e*.5)+s(-.04,.04);if(l.planterSpans.some(([y,S])=>Math.abs(f-y)<S+.052))continue;let p=Kt((n.wall-s(.125,.176))*n.side,.003,-f),x=s(.67,1.17)*u,m=Math.floor(s(6,13));for(let y=0;y<m;y++){let S=s(-1.59,1.58),b=s(.12,.29)*x,w=s(.27,1.31)*b,_=Kt(-n.side*Math.cos(S)*b,w,-Math.sin(S)*b),v=s(.26,.64)*b;a.spray(14,p,_,b*s(.29,.49),Me(h,s(.72,1.17)),s(-.68,.78),v,Math.min(b*s(.07,.38),w*.88),5,.016*x)}if(!c&&o()<.73)continue;let g=Math.floor(s(2,7));for(let y=0;y<g;y++){let S=s(-1.49,1.49),b=s(.07,.23)*x,w=Xt(p,Kt(-n.side*Math.cos(S)*b,b*s(1.37,1.97),Math.sin(S)*b*.97)),_=Xt(Nn(p,w,.55),Ei,s(.001,.043));l.shoot([p,_,w],[.00175,.0015,.0011],3,Me(8230734));for(let T=0;T<2;T++){let A=T===1?1:-1,I=Kt(-n.side*s(.023,.055),s(.012,.076),A*s(.023,.078));a.spray(9,T===0?_:Nn(p,_,.47),I,.029,Me(r(th)),s(-1,1),.012,.013,2)}let v=Kt(-n.side*s(.09,.71),1,s(-.61,.62)).normalize(),M=c?16767843:16775383;a.floret(13,w,v,s(.009,.021),Me(M),o()*ln)}}}function T0(i){let t=i.p.index+(i.p.side>0?11:0);w0.has(t)&&(i.inventory.ivy++,cv(i,...w0.get(t)));for(let[e,n]of av.get(t)||[])hv(i,e,n)}function A0(i){let t=document.createElement("canvas"),e=512;t.width=t.height=e;let n=t.getContext("2d"),s=n.createImageData(e,e),r=s.data,o=Float32Array.from({length:256*256},i),l=(u,d,f)=>u*(1-f)+d*f,a=(u,d)=>o[(u&255)+256*(d&255)];function h(u,d){let f=Math.floor(u),p=Math.floor(d),x=u-f,m=d-p;return x=x*x*(3-2*x),m=m*m*(3-2*m),l(l(a(f,p),a(f+1,p),x),l(a(f,p+1),a(f+1,p+1),x),m)}for(let u=0;u<e;u++){let d=u/e;for(let f=0;f<e;f++){let p=f/e,x=(f+e*u)*4,m=i(),g=h(p*16,d*5),y=h(p*64,d*33),S=h(p*128,d*5),b=(1-g)*Math.max(0,S-.5)*95,w=m<.018?63:0,_=Math.max(0,h(p*32,d*18)-.45)*Math.max(0,d-.38)*79,v=220+m*21-b+y*23-w+_,M=Math.max(0,d-.53)*h(p*64,d*43)*g*94;r[x]=v-M,r[x+1]=v-M*.46,r[x+2]=v-5-M,r[x+3]=255}}n.putImageData(s,0,0);let c=new Cn(t);return c.colorSpace=Le,c.wrapS=c.wrapT=fn,c.name="Thrown slip \xB7 mineral stains and drip marks",c}var uv=["","sfl","Hflrsf","lbrah","rSfhla","la","ffHl","sbr","hl","s",""],dv=["","rbl","fslHba","slihF","hlFfa","b","lfrb","ashFl","rhl","f",""],fv=new Set(["-1:2","1:4","-1:6"]),pv=[12152402,13469794,9855303,8475457,9593930,11893592],mv=[4085080,6455169,13945520,5793145,4218444,7828322,11180937,12038301],js=[7705939,9218669,7573847,6460254,8758881,7442521],E0=[10008051,10787300,8627917,12562143,13818089,12624342];function dl(i,t,e,n,s){let{R:r,rand:o,pick:l,sprays:a,far:h}=i,c=l(js),u=n===10,d=n===14,f=e*(u?3.2:d?2.64:1.99),p=r(0,ln);for(let x=0;x<s;x++){let m=p+x*2.39996+r(-.26,.26),g=x/s,y=(.25+.81*g)*f*r(.69,1.1),S=r(.68,1.14)*e*(1.91-1.42*g),b=Xt(t,gn(m,e*r(.11,.51))),w=Me(o()>.36?c:l(js),r(.81,1.19)*(.66+.42*g)),_=r(.68,1.13)*e*(u?.3:d?.78:.87),v=r(.23,.48)*f*(1.17-.8*g),M=r(.15,.43)*f*(1-g);a.spray(n,b,gn(m,S,y),_,w,r(-.88,.88),v,M,h?4:8,_*.134)}}function gv(i,t,e,n){let{R:s,rand:r,pick:o,crock:l,sprays:a,far:h}=i,c=n?4:11,u=o(n?E0:[16764484,14378071,16116682,16093801,15581270]),d=s(0,ln);for(let f=0;f<c;f++){let p=d+f*2.4,x=(f===0?.12:s(.66,1.47))*e,m=e*(f===0?2.89:s(1.37,2.77)),g=Xt(t,gn(p,e*.19)),y=Xt(t,gn(p,x,m)),S=Nn(g,y,.54);S.y+=e*.34,l.shoot([g,S,y],[.005,.004,.0023],4,Me(6846791));for(let v=0;v<4;v++){let M=p+v*2.84,T=Nn(v>1?S:g,v>1?y:S,.19+.42*(v%2));if(n){let A=gn(M,s(.48,.97)*e,e*s(-.32,.37));a.spray(11,T,A,e*.61,Me(o(js),s(.72,1.13)),s(-.46,.46),.28*e,.16*e,3,.08*e)}else a.spray(5,T,gn(M,e*.78,e*.39),e*.82,Me(o(js)),s(-1,1))}let b=n&&r()<.21?o(E0):u;if(!n){a.floret(13,y,gn(p,s(.06,.68),1).normalize(),e*s(.135,.227),Me(u,s(.88,1.1)),p);continue}let w=h?16:43,_=s(.41,.59)*e;for(let v=0;v<w;v++){let M=1-1.41*v/w,T=2.39996*v+p,A=gn(T,Math.sqrt(1-M*M),M),I=Xt(y,A,_*s(.89,1.04)),L=_*s(.275,.366)*(h?1.55:1),P=Me(b,s(.79,1.12)*(.79+M*.27));a.floret(12,I,A,L,P,r()*ln)}}}function R0(i,t,e,n,s=!1){let{wood:r,sprays:o,R:l,rand:a,pick:h,far:c}=i,u=c?6:s?13:8,d=s?[6983250,6783317,5795652]:[...js,9613157],f=Me(s?10324850:10065765);for(let p=0;p<u;p++){let x=p*2.4+l(-.34,.34),m=p/u,g=Xt(t,gn(x,e*l(.21,.5))),y=e*(.25+1.26*m)*l(.69,1.14),S=Xt(t,gn(x,y,n*l(.79,1.18)*(1-.36*m))),b=Xt(Nn(g,S,.56),gn(x+1.32,e*.19));r.shoot([g,b,S],[e*.067,e*.041,.003],5,f);for(let w=0;w<(s?4:3);w++){let _=x+l(-.4,.4)+w*2.4,v=Nn(b,S,w===0?1:l(.12,.81)),M=Xt(v,gn(_,e*l(.33,.87),e*l(.11,.47)));r.shoot([v,M],[.006,.002],4,f);let T=c?4:s?8:6;for(let A=0;A<T;A++){let I=_+2.42*A,L=l(.76,1.51)*e,P=A===0?l(.15,.39):l(.62,1.04),C=gn(I,L*P,L*(A===0?1:l(-.49,1))),N=Me(h(d),l(.73,1.21)*(.74+.24*(M.y-t.y)/n));o.spray(a()>.54?7:4,M,C,L,N,l(-1.32,1.32),.14*L,.12*L,c?1:2)}}}}function xv(i,t,e,n){let{crock:s,p:r,R:o}=i,l=Me(vv(o)),a=Kt(-r.side*.68,0,Math.sign(r.gate)*.74),h=Xt(t,Ei,n*.65),c=Xt(h,a,e*1.94).addScaledVector(Ei,.58*n),u=Xt(h,a,e*.78),d=c.clone().sub(u).normalize();s.pot(t,e,n,1,[[.84,0,.63],[.91,.07,1],[.89,.77,1],[.92,.8,.82],[.68,.97,.94],[.64,1,.97],[.58,.99,.6],[.51,.7,.27],[.001,.7,.2]],l,i.rand,18),s.shoot([u,c],[.028,.013],9,l),s.shoot([c,Xt(c,d,.031),Xt(c,d,.038),Xt(c,d,.039)],[.016,.043,.043,1e-4],12,Me(11711650));let f=[];for(let p=0;p<=12;p++){let x=p/12*Math.PI,m=Xt(t,Ei,n*(.78+.78*Math.sin(x)));f.push(Xt(m,a,e*.83*Math.cos(x)))}s.shoot(f,f.map(()=>.013),7,l)}function vv(i){return i(0,1)<.5?4552565:7374952}function _v(i,t,e,n,s){let{R:r,pick:o,rand:l,p:a,crock:h,far:c}=i,u=Kt(a.side*(a.wall-.126-e-r(.012,.067)),-.003,-t),d=e*r(1.33,1.94);if(s==="a"){i.inventory.wateringCans++,xv(i,u,e,d*.79);return}i.inventory.planters++,n>1&&i.inventory.troughs++;let f=l()>.42,p=l()>.53,x=Me(o(p?mv:pv),r(.84,1.1)),m=Me(3879974),g=f?.63:.8,y=[[g,0,.43],[g,.053,.68],[g+.034,.065,.69],[g+.048,.094,.78],[f?.89:.96,.64,1],[.92,.817,.91],[.91,.835,.66],[1,.862,.81],[1,.989,1.07],[.966,1,1.14],[.89,1,1.02],[.863,.966,.66],[.848,.837,.44],[.831,.831,.7,m],[.43,.843,.85,m],[1e-4,.849,.57,m]];if(p&&n===1){let w=Me(13223341);y.splice(5,0,[.933,.675,.96,w],[.939,.727,1.03,w],[.939,.73,.96])}let S=n>1?24:c?12:18;if(h.pot(u,e,d,n,y,x,l,S),!c){let w=i.ctx.rng(Math.round((a.s+t)*2071)),_=[8942940,5325616,6576460,5398592,3751981,12627342],v=Math.floor(8*n);for(let M=0;M<v;M++){let T=w()*ln,A=(.22+w()*.49)*e,I=Xt(u,gn(T,A,d*.818));I.z=u.z+(I.z-u.z)*n;let L=.003+w()*.009,P=Xt(I,Ei,d*.026+L*.56),C=Me(_[Math.floor(w()*_.length)]);h.shoot([I,P,Xt(P,Ei,L*.49)],[L*1.35,L,L*.02],4,C)}}let b=n>1?3:1;for(let w=0;w<b;w++){let _=Xt(u,Ei,d*.827);b===3&&(_.z+=(w-1)*e*1.29);let v=b===3?e*.69:e;switch(s.toLowerCase()){case"s":R0(i,_,v*.85,v*r(2.94,4.47));break;case"f":case"h":gv(i,_,v,s.toLowerCase()==="h");break;case"l":dl(i,_,v,10,c?13:24);break;case"b":dl(i,_,v,9,c?8:17);break;case"i":dl(i,_,v,14,c?9:17);break;default:dl(i,_,v,8,c?8:15)}}}function C0(i){let{p:t,rand:e,pick:n,R:s,ctx:r,far:o,sprays:l,crock:a,wood:h}=i,c=y=>{a.inside=h.inside=l.inside=y};c(!1);let u=(t.side<0?uv:dv)[t.index],d=Math.sign(t.gate),f=[];a.planterSpans=f;let p=t.w*.5-.16,x=fv.has(`${t.side}:${t.index}`),m=(y,S)=>{if(Math.abs(y)+S>p||Math.abs(y-t.gate)<1.17+S||x&&Math.abs(y+1.75*d)<1.22+S||f.some(([w,_])=>Math.abs(w-y)<_+S+.026))return!1;let b=t.s+y;return!r.poles.some(w=>w.side===t.side&&Math.abs(b-w.s)<.43+S)};for(let y of u){let b=y!==y.toLowerCase()?s(2.16,2.57):1,w=y==="a"?.119:s(.111,.175),_=b*w,v=1.2+_+s(.012,.17);for(let M=0;M<110;M++){let T=t.gate-d*(v+M*.057);if(m(T,_)){f.push([T,_]),_v(i,T,w,b,y);break}}}if(c(!0),(t.index*3+t.side+2)%5<3||t.index===2||t.index===5){let y=1+t.index%3,S=t.gate-d*(1.7+s(.08,.51));for(let b=0;b<y;b++){let w=S-d*b*s(.64,.99),_=Kt(t.side*(t.wall+.48),.012,-w);R0(i,_,s(.23,.41),s(1.41,2.24),!0)}}c(!1);let g=o?4:Math.floor(s(7,17));for(let y=0;y<g;y++){let S=s(-p,p);if(Math.abs(S-t.gate)<.92)continue;let b=e()<.39,w=b?s(.037,.135):s(.064,.207),_=s(2,7);for(let v=0;v<_;v++){let M=s(0,ln),T=b?Kt(t.side*(2.165+s(0,.034)),.001,-S+s(-.123,.123)):Kt(t.side*(t.wall-.139-s(0,.038)),.001,-S+s(-.16,.16));for(let I of l.posts){let L=t.s-T.z-I.s;Math.abs(L)<.31&&(T.z-=Math.sign(L||1)*(.31-Math.abs(L)))}let A=Me(n(js),s(.62,1.14));l.spray(e()>.16?15:5,T,gn(M,w*.35,w*s(.69,1.05)),w,A,s(-.7,.7))}}}function I0(i){let e=document.createElement("canvas");e.width=e.height=512*4;let n=e.getContext("2d"),s=(S,b)=>S+i()*(b-S),r=(S,b=0)=>{let w=Math.round(S);return`rgb(${w+b},${w},${w-b})`},o=Math.PI*2,l=(S,b,w,_,v,M)=>{n.beginPath(),n.moveTo(S,b),n.lineTo(w,_),n.lineWidth=v,n.strokeStyle=M,n.stroke()};function a(S,b,w,_,v,M){n.beginPath(),n.ellipse(S,b,w,_,v,0,o),n.fillStyle=M,n.fill()}function h(S,b,w,_,v,M,T=0){n.save(),n.translate(S,b),n.rotate(w);let A=v*s(-.3,.3),I=n.createLinearGradient(-v,0,v,-.18*_);I.addColorStop(0,r(M*.72,T)),I.addColorStop(.42,r(M*1.04,T)),I.addColorStop(.54,r(M*.82,T)),I.addColorStop(.82,r(M,T)),I.addColorStop(1,r(M*.85,T)),n.fillStyle=I,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-v*.86,-_*.13,-v*1.36,-_*.54,A,-_),n.bezierCurveTo(v*1.23,-_*.69,v*1.03,-_*.2,0,0),n.fill(),l(0,0,A*.74,-_*.82,Math.max(.7,v*.05),r(M*1.14,T)),n.restore()}function c(S,b,w,_,v){n.save(),n.translate(S,b),n.rotate(w),l(0,0,0,-_*.46,_*.12,"#7b6a57");for(let M=0;M<53;M++){let T=M%2?1:-1,A=M/53,I=-_*A*.55,L=T*s(.08,1.56)*(1.3-.85*A),P=_*s(.48,1),C=Math.sin(L)*P,N=I-Math.cos(L)*P,B=s(100,193)*v+A*40;n.strokeStyle=r(B,s(-10,8)|0),n.lineWidth=s(.019,.046)*_,n.beginPath(),n.moveTo(0,I),n.quadraticCurveTo(C*s(.25,.55),I-(I-N)*.68,N*.012+C,N),n.stroke()}n.restore()}function u(S){if(S===3){c(240,468,-.55,145,.88),c(263,470,.58,161,.83),c(256,469,-.06,222,1),l(257,506,255,444,14,"#89775c");return}let b=[-33,19][S];for(let w=0;w<8;w++){let _=w/8,v=505-285*_,M=w%2?1:-1,T=256+b*_,A=T+M*s(90,145)*(1-_*.37),I=v-s(68,122);l(T,v,256+b*(_+.125),v-36,15-10*_,"#7e7562"),l(T,v,A,I,8-5*_,"#88765a"),c(A,I,M*s(.12,.79),s(50,74),.81+.12*_);let L=T+(A-T)*.39,P=v+(I-v)*.39;c(L,P,M*s(-.19,.47),s(45,76),s(.81,1)),w<4&&c(L,P,M*s(.76,1.14),s(49,83),.82)}c(256+b,229,s(-.35,.35),110,1.13)}function d(S){let b=S===5,w=S===7,_=s(-40,40),v=w?5:8,M=T=>[256+_*T+19*Math.sin(Math.PI*T),505-375*T];for(let T=0;T<v;T++){let A=T/v,[I,L]=M(A),[P,C]=M((T+1)/v);l(I,L,P,C,8-5*A,"#94826c");let N=T%2?-1:1,B=s(86,144)*(1-.5*A),z=I+N*B,q=L-s(40,100);l(I,L,z,q,3.8-1.6*A,"#9b8b68");let V=b?8:w?4:6;for(let U=0;U<V;U++){let j=(U+1)/V,tt=I+(z-I)*j,bt=L+(q-L)*j,Z=N*(U%2?s(.96,2.1):s(-.48,.65)),lt=(b?s(36,71):w?s(60,112):s(45,91))*(1-.18*A);h(tt,bt,U===V-1?N*.63:Z,lt,lt*(b?s(.11,.22):s(.16,.38)),s(135,226)+A*19,s(-14,9)|0)}}for(let T=0;T<5;T++){let[A,I]=M(1-T*.061);h(A,I,T%2?.22*T:-.32*T,s(68,104),s(15,29),s(168,237),6)}}function f(S){let b=S===8,w=S===9,_=S===10,v=[],M=[],T=105;for(let I of[-1,1]){let L=[];for(let P=0;P<=T;P++){let C=P/T,N=Math.sin(Math.PI*(b?C**.66:w?C**1.25:C**.91)),B=S===11?P%3*.035:Math.sin(P*.25)*.017,z=231*Math.max(0,N)**(_?.39:.69)*(1+B);L.push([256+I*z,507-501*C]),P>10&&P<T-1&&P%10===0&&M.push([P,I,z])}v.push(...I<0?L:L.reverse())}let A=n.createLinearGradient(18,0,487,0);for(let[I,L]of[[0,155],[.06,210],[.23,166],[.43,223],[.49,198],[.5,245],[.51,133],[.75,189],[.97,181],[1,236]])A.addColorStop(I,r(L));n.beginPath();for(let[I,L]of v)n.lineTo(I,L);n.closePath(),n.fillStyle=A,n.fill(),n.save(),n.clip();for(let[I,L,P]of M){let C=507-I*501/T;n.strokeStyle="rgba(243,239,201,.45)",n.lineWidth=2.7,n.beginPath(),n.moveTo(256,_?507:C+111),n.quadraticCurveTo(256+L*P*.51,C+19,256+L*P,C-16),n.stroke()}l(256,507,256,22,4,"#e7e6bd");for(let I=0;I<850;I++){let L=s(0,512),P=s(0,512);a(L,P,s(.7,3),s(.5,2),0,"rgba(70,62,32,.16)")}for(let I=0;I<25;I++){let L=s(0,512),P=s(0,512),C=s(2,7);a(L,P,C,C*1.3,.11,"rgba(31,43,30,.38)"),a(L+C*.31,P+C*.48,C*.68,C*.55,.2,"rgba(255,255,239,.68)")}if(b){n.lineWidth=35,n.strokeStyle="rgba(255,250,176,.76)",n.beginPath();for(let[I,L]of v)n.lineTo(I,L);n.stroke()}n.restore()}function p(S){let b=S===12?4:11;for(let w=0;w<b;w++){let _=w*o/b+s(-.08,.08);n.save(),n.translate(256,256),n.rotate(_);let v=s(176,233),M=b===4?s(82,109):s(28,47),T=n.createLinearGradient(0,0,0,-v);T.addColorStop(0,r(130)),T.addColorStop(.24,r(194)),T.addColorStop(.68,r(s(206,252))),T.addColorStop(1,r(s(177,235))),a(0,-v*.53,M,v*.52,.06,T);for(let A=-4;A<=4;A++)l(0,-11,A*M*.2,-v*(.92-Math.abs(A)*.08),2.3,"rgba(255,255,255,.21)");n.restore()}a(256,256,37,35,0,S===12?"#fff7b2":"#c97912");for(let w=0;w<30;w++)a(256+s(-24,24),256+s(-24,24),5,7,0,r(s(151,251),37))}function x(){for(let S=0;S<22;S++){let b=256+24*Math.sin(S*.22),w=502-S*19.5;if(l(b,w,256+24*Math.sin((S+1)*.22),w-19.5,6-S*.185,r(184)),!(S<2))for(let _ of[-1,1]){let v=Math.sin((S+4)*Math.PI/26)**.7*s(162,213),M=_*s(1.05,1.31);h(b,w+_*3,M,v,s(9,17),s(137,231));for(let T=1;T<v/19;T++){let A=b+Math.sin(M)*T*17,I=w-Math.cos(M)*T*17+_*3;l(A,I,A+_*11,I-12,5,r(s(138,208)))}}}h(233,95,-.13,83,16,207)}function m(){l(256,505,247,382,12,r(154,18)),n.beginPath(),n.moveTo(251,391),n.bezierCurveTo(194,392,191,468,49,454),n.bezierCurveTo(110,398,96,329,128,302),n.bezierCurveTo(95,289,54,213,12,143),n.bezierCurveTo(89,170,134,148,174,197),n.bezierCurveTo(199,131,238,93,260,8),n.bezierCurveTo(277,105,327,111,343,213),n.bezierCurveTo(400,167,441,198,499,164),n.bezierCurveTo(444,242,461,266,371,315),n.bezierCurveTo(419,356,412,402,471,463),n.bezierCurveTo(347,471,297,389,251,391);let S=n.createLinearGradient(94,408,387,34);for(let[b,w]of[[0,154],[.28,205],[.44,169],[.72,218],[1,192]])S.addColorStop(b,r(w));n.fillStyle=S,n.fill(),n.save(),n.clip();for(let[b,w]of[[58,447],[18,151],[258,19],[489,177],[458,458]]){l(248,388,b,w,6,"#dfe0c8");for(let _=2;_<=9;_++){let v=_/10,M=248+(b-248)*v,T=388+(w-388)*v,A=_%2?1:-1;l(M,T,M+(b-248)*.17+A*.23*(388-w),T+(w-388)*.17+A*.23*(b-248),2.7,"#c7c7ac")}}for(let b=0;b<850;b++)a(s(0,512),s(0,512),s(.8,2.4),s(.8,3),0,"rgba(42,40,18,.18)");n.restore()}function g(){let S=n.createRadialGradient(256,256,8,256,256,236);for(let[b,w]of[[0,106],[.22,255],[.38,227],[.56,173],[.82,232],[1,189]])S.addColorStop(b,r(w));n.fillStyle=S,n.beginPath();for(let b=0;b<240;b++){let w=b/240*o,_=219+15*Math.cos(5*w)+s(-2,2);n.lineTo(256+_*Math.cos(w),256+_*Math.sin(w))}n.closePath(),n.fill();for(let b=0;b<5;b++){let w=b*o/5;for(let _=0;_<14;_++){let v=w+s(-.12,.12),M=s(167,218)*(1-Math.abs(v-w)*2.5);l(256,256,256+Math.cos(v)*M,256+Math.sin(v)*M,6,"rgba(255,255,255,.32)")}}a(256,256,17,17,0,"#e1d49a")}function y(){for(let S=0;S<48;S++){let b=S%2?1:-1,w=s(109,460),_=s(39,225)*b,v=256+s(-40,42);n.fillStyle=r(s(108,235),s(-18,10)|0),n.beginPath(),n.moveTo(v,506),n.quadraticCurveTo(v+_*.32,506-w,256+_,506-w*s(.64,1)),n.quadraticCurveTo(v+_*.32+b*13,506-w,v+b*14,506),n.fill()}}n.lineCap="round";for(let S=0;S<16;S++)n.save(),n.translate(S%4*512,Math.floor(S/4)*512),n.beginPath(),n.rect(4,4,504,504),n.clip(),S===2?g():S===6?m():S<4?u(S):S<8?d(S):S<12?f(S):S<14?p(S):S===14?x():y(),n.restore();return yv(n,e.width)}function yv(i,t){let e=i.getImageData(0,0,t,t),n=new Uint8Array(e.data.buffer),s=4*t,r=new Uint8Array(s);for(let c=0;c<t/2;c++){let u=c*s,d=(t-c-1)*s;r.set(n.subarray(u,u+s)),n.copyWithin(u,d,d+s),n.set(r,d)}let o=new Float32Array(t*t);for(let c=0;c<n.length;c+=4)o[c/4]=(n[c+1]-95)*n[c+3]/255,n[c+3]===0&&(n[c]=173,n[c+1]=178,n[c+2]=168);let l=new Uint8Array(t*t);for(let c=0;c<t;c+=2)for(let u=0;u<t;u+=2){let d=c*t+u,f=c*t+u*2,p=u===0?0:1,x=c===0?0:t,m=(o[d-p]-o[d+1])*.007,g=(o[d-x]-o[d+t])*.007,y=127/Math.sqrt(1+m*m+g*g);l[f]=128+m*y,l[f+1]=128+g*y,l[f+2]=128+y,l[f+3]=255}let a=new Xe(n,t,t),h=new Xe(l,t/2,t/2);for(let c of[a,h])c.generateMipmaps=!0,c.minFilter=Ye,c.magFilter=de,c.needsUpdate=!0;return a.colorSpace=Le,a.anisotropy=4,a.name="Ameagari \xB7 hand-grown sprays",h.name="Ameagari \xB7 leaf veins",{map:a,normalMap:h}}var Mv=[["elm",2.1,6.8,1.9],["laurel",.36,3.8,1.53],["pine",2.13,5.91,1.79],["holly",-.36,3.57,1.07],["elm",.86,7.17,2.4],null,["pine",-.7,5.48,1.57],["laurel",-2.28,3.28,1.03],["elm",-.93,6.87,2.19],null,["pine",.46,6.6,2.05]],bv=[null,["pine",-1.42,5.42,1.64],["holly",.47,3.23,1.05],["elm",-.07,6.71,2.09],["pine",.71,4.52,1.63],null,["laurel",-.31,6,1.91],["elm",1.64,6.86,2.01],null,["pine",1.28,5.4,1.78],["laurel",.62,7.12,2.01]];function P0(i){let{p:t,wood:e,sprays:n,crock:s,R:r,rand:o,pick:l,far:a}=i,h=(t.side<0?Mv:bv)[t.index];if(!h)return;let[c,u,d,f]=h,p=i.inventory.trees;p[c]=(p[c]??0)+1;let x=c==="pine",m=d<4,g=Math.sign(t.gate-u),y=Kt(-t.side,0,0),S=t.front-t.wall,b=Kt(t.side*(t.wall+Math.min(.6,(S-.4)*.52)),0,-u),w=[],_=[],v=x?.136:m?.056:.112,M=r(0,ln),T=r(.58,.93),A=r(-.44,.44),I=Me(x?10258817:10394757),L=(Mt,at,It)=>Kt(-t.side*Math.cos(Mt)*at,It,-Math.sin(Mt)*at),P={pine:[7572320,8558682,5798232,7504720,9478763],elm:[8231253,10530403,7638093,8956516,10920025],holly:[6981712,8692573,6455118,8823390,6125145],laurel:[5795655,6521163,7507022,6851424,6388065]}[c];function C(Mt){return Mt.x=t.side*Math.max(m?1.97:1.37,Math.min(t.front-.77,Mt.x*t.side)),t.index===3&&t.side>0&&(Mt.z=Math.min(Mt.z,1)),t.index===3&&t.side<0&&(Mt.z=Math.max(Mt.z,-1.56)),t.index===6&&t.side>0&&(Mt.z=Math.max(Mt.z,-1.85)),Mt}let N=x?14:11;for(let Mt=0;Mt<=N;Mt++){let at=Mt/N,It=Math.min(at*4,1),Qt=at*T+It*(Math.sin(M+at*(x?10:7.8))*(x?.16:.11)+r(-.058,.058)),Lt=A*at+It*(Math.sin(M+at*(x?13:8))*(x?.23:.13)+r(-.067,.067));w.push(Xt(b,y,Qt).add(Kt(0,Mt===0?-.086:d*at,Lt))),_.push(v*((1-at)**.88+.046)*(Mt===0?1.31:1)*r(.94,1.09))}e.shoot(w,_,a?7:12,I,!0);function B(Mt,at,It,Qt,Lt=5){let Yt=Nn(Mt,at,r(.43,.58)),Zt=Mt.distanceTo(at);return Yt.x+=r(-.149,.119)*Zt,Yt.y+=r(-.15,.112)*Zt,Yt.z+=r(-.134,.129)*Zt,e.shoot([Mt,Yt,at],[It,It*.54,Qt],Lt,I,Lt>=5&&!a),Yt}function z(Mt,at,It,Qt,Lt){let Yt=r(.83,1.14)*Qt,Zt=x?a?3:4:a?3:r(2.42,5.37)|0;for(let he=0;he<Zt;he++){let ue=he===0?at:at+he*2.39996+r(-.47,.47),Se=he===0,fe=Yt*(x?r(.22,.38):r(.28,.59))*(a?1.35:1),we=Se?r(.12,.42):r(.55,1.07),je=Se?r(.64,1.07):x?r(.18,.86):r(-.67,.88),ke=L(ue,fe*we,je*fe),G=Me(l(P),It*r(.79,1.16)*(Se?1.14:.94)),Te=x?Lt&&he===0?3:o()*2|0:c==="elm"?o()>.41?5:4:o()>.44?4:7,le=fe*r(.68,1.21),ge=r(-1.3,1.3),st=a||x||he%2===0?0:fe*.139;n.spray(Te,Mt,ke,le,G,ge,fe*(x?.08:.13),fe*r(.057,.29),a?1:2,st)}}function q(Mt,at,It,Qt){let Lt=a?4:r(4.5,8.5)|0,Yt=r(-.5,.5)+at;for(let Zt=0;Zt<Lt;Zt++){let he=Yt+ln*Zt/Lt+r(-.35,.35),ue=It*(Zt===0?.18:r(.58,1.11)),Se=C(Xt(Mt,L(he,ue,r(.07,.18))));Zt===0&&(Se.y+=It*.17);let fe=B(Mt,Se,.009,.0023,4);if(z(Se,he,Qt,r(.67,1.23),!0),!a&&Zt%2===1){let we=C(Xt(fe,L(he+r(1,2),It*.49,.105)));B(fe,we,.005,.0015,3),z(we,he+1.4,Qt*.93,.81,!1)}}}function V(Mt,at,It,Qt){let Lt=a?3:r(3.2,6.1)|0;for(let Yt=0;Yt<Lt;Yt++){let Zt=at+r(-.34,.34)+(Yt-(Lt-1)*.5)*.84,he=It*r(.42,1.51),ue=C(Xt(Mt,L(Zt,he,he*r(-.61,1.28)))),Se=B(Mt,ue,.011,.0022,4);if(z(ue,Zt,Qt,r(.73,1.24),!0),!a&&Yt%2===0){let fe=Zt+(Yt===0?-1.26:1.26),we=C(Xt(Se,L(fe,he*.73,he*r(-.82,.64))));B(Se,we,.0059,.0019,3),z(we,fe,Qt*.83,r(.68,1.06),!1)}}}let U=x?q:V,j=a?7:m?8:x?11:13,bt=(m?Math.max(1.31,e.wallHeight+.24):x?2.54:2.08)/d;for(let Mt=0;Mt<j;Mt++){let at=bt+(.947-bt)*(Mt+.37*o())/j,It=ul(w,at),Qt=(1-at+.2)/(1-bt+.2),Lt=f*Qt**.41*r(.74,1.27),Yt=r(-.35,.35)+[.74,-1.04,1.62,-.13,-1.92][Mt%5]*g,Zt=r(-.52,.52),he=Lt*(x?r(-.17,.23):r(.29,.97)),ue=C(Xt(It,L(Yt+Zt,Lt*.36,he*.46+(x?r(-.13,.16):r(.05,.24))))),Se=C(Xt(It,L(Yt+Zt*.14,Lt*.73,he*.72+r(-.15,.13)))),fe=C(Xt(It,L(Yt-Zt*.22,Lt,he+(x?.124:.17)))),we=v*(1-at)**.54*r(.31,.52),je=[It,ue,Se,fe];e.shoot(je,[we,we*.63,we*.32,.005],a?5:7,I,!0);let ke=(.56+at*.57)*r(.9,1.08);U(fe,Yt,r(.22,.53),ke);let G=a?1:x?2:r(2,5)|0;for(let Te=0;Te<G;Te++){let le=Te%2?-1:1,ge=Te===0?ue:Te===1?Se:ul(je,Te===2?.46:.23),st=Yt+le*r(.48,1.62),Ce=r(.49,.81)*Math.min(Lt*.81,1.12),Ft=C(Xt(ge,L(st,Ce,x?r(-.05,.26):r(.12,.8)))),kt=B(ge,Ft,we*r(.41,.59),.0044,5);if(U(Ft,st,r(.15,.43),ke*.91),!a&&o()>.12){let D=st+r(1.13,2.1)*le,E=C(Xt(kt,L(D,r(.11,.37),r(-.23,.26))));B(kt,E,.006,.0017,4),z(E,D,ke*.87,r(.5,.85),!0)}}if(!a&&Mt%2===0){let Te=C(Xt(Se,L(Yt-1.57,r(.14,.37),r(-.28,-.04)))),le=B(Se,Te,.008,.0013,4);B(le,Xt(Te,L(Yt,.11,.08)),.003,.001,3)}if(!a&&Mt%3!==0){let Te=ul(je,r(.13,.41)),le=Yt+r(-1.9,1.9),ge=C(Xt(Te,L(le,r(.28,.51),r(-.12,.34)))),st=B(Te,ge,we*.51,.0034,5);z(ge,le,ke*.78,r(.67,1),!0);for(let Ce=0;Ce<3;Ce++){let Ft=le+r(-2.51,2.51),kt=C(Xt(st,L(Ft,r(.12,.33),r(-.21,.17))));B(st,kt,.005,.0015,3),Ce>0&&z(kt,Ft,ke*.8,.63,!1)}}}if(U(w.at(-1),-.26,.48,1.22),!x)return;let Z=Math.floor(Math.min(.64,2.6/d)*N),lt=w[Z],St=Math.max(2.42,lt.y),Rt=[lt],mt=Math.abs(lt.z+t.gate)+.4,qt=Kt(t.side*(t.wall-.12),St+.25,-t.gate-g*.4);for(let Mt=1;Mt<=7;Mt++){let at=Mt/7,It=Nn(lt,qt,at);It.x+=t.side*(r(-.11,.12)-.23*Math.sin(at*Math.PI)),It.y=St+Math.sin(at*7.4)*.153+at*.17+r(-.058,.062),Rt.push(It)}e.shoot(Rt,[.073,.063,.053,.041,.038,.03,.021,.011],8,I,!0);for(let Mt=2;Mt<Rt.length;Mt++){let at=g*(Mt%2===0?.78:2.09),It=C(Xt(Rt[Mt],L(at,r(.13,.41),r(.06,.17))));B(Rt[Mt],It,.025,.009),q(It,at,.285,.87)}if(mt>2.42){let Mt=Rt[4],at=Kt(t.side*(t.wall+.18),.01,-t.gate+g*1.22),It=Nn(at,Mt,1.045);s.shoot([at,It],[.031,.027],7,Me(12032617));let Qt=It.clone().sub(at).normalize();for(let Lt=-1;Lt<=2;Lt++){let Yt=Xt(Mt,Qt,-.091+Lt*.014);s.shoot([Yt,Xt(Yt,Qt,.012)],[.034,.034],8,Me(5194295))}}}function Sv(i){let t={wood:new Fe({name:"Bark \xB7 rain darkened",vertexColors:!0,map:i.tex("bark"),normalMap:i.normal("bark"),normalScale:new rt(.84,.84),roughness:.84}),crock:new Fe({name:"Ceramic \xB7 oxidised garden ware",vertexColors:!0,map:A0(i.rng(7512)),normalMap:i.normal("plaster"),normalScale:new rt(.14,.14),roughness:.48}),sprays:new Fe({name:"Foliage \xB7 leaf and needle clusters",vertexColors:!0,...I0(i.rng(4787)),normalScale:new rt(.47,.47),alphaTest:.26,side:qe,roughness:.47})};return t.sprays.userData.foliage=!0,t}function L0(i,t=Sv(i)){let e={trees:{},planters:0,troughs:0,wateringCans:0,ivy:0},n=new Map;for(let s of i.plots){let r=Math.floor((s.s+21)/17);n.has(r)||n.set(r,{wood:new Ks,crock:new Ks,sprays:new Ks});let o=n.get(r);for(let l of Object.values(o))l.setPlot(i,s);for(let[l,a]of[[P0,473],[C0,5201],[T0,29851]]){let h=i.rng(a+s.index*137+s.side*57);l({...o,p:s,ctx:i,inventory:e,rand:h,pick:d=>d[Math.floor(h()*d.length)],R:(d,f)=>d+(f-d)*h(),far:s.s<-13||s.s>53})}}for(let[s,r]of n)for(let[o,l]of Object.entries(r))l.bake(i.scene,t[o],`Garden ${s} \xB7 ${o}`);return e}var D0=new Map;function U0(i){if(typeof i!="number")return i;let t=D0.get(i);return t||(t=new Nt(i),D0.set(i,t)),t}var wt=(i,t)=>U0(i).clone().multiplyScalar(t),nn=(i,t=8,e=t,n=.024)=>[(i%t+n)/t,1-(Math.floor(i/t)+1-n)/e,(i%t+1-n)/t,1-(Math.floor(i/t)+n)/e],fl=class{constructor(t,e){this.scene=t,this.materials=e,this.sets=new Map}add(t,e,n,s,r=1,o=!1){let l=this.sets.get(t);l||(l={pos:[],colors:[],uv:[],index:[]},this.sets.set(t,l));let a=l.pos.length/3,h=U0(e),[c,u,d,f]=s;for(let p=0;p<n.length;p++){let x=n[p];l.pos.push(x[0],x[1],x[2]);let m=typeof r=="number"?r:r[p];l.colors.push(h.r*m,h.g*m,h.b*m);let g=o?(p+1)%4:p;l.uv.push(g===1||g===2?d:c,g<2?u:f)}l.index.push(a,a+1,a+2),n.length===4&&l.index.push(a,a+2,a+3)}flush(t){for(let[e,n]of this.sets){let s=new _e;s.setAttribute("position",new Ut(n.pos,3)),s.setAttribute("color",new Ut(n.colors,3)),s.setAttribute("uv",new Ut(n.uv,2)),s.setIndex(n.index),s.computeVertexNormals(),s.computeBoundingBox(),s.computeBoundingSphere();let r=new me(s,this.materials[e]);r.name=`Homes ${t} \xB7 ${e}`,r.userData.batched=!0,r.castShadow=r.receiveShadow=!0,this.scene.add(r)}this.sets.clear()}},Qs=[0,0,1,1],N0=Math.PI*2,eh=new Map;function wv(i){return eh.has(i)||eh.set(i,Array.from({length:i},(t,e)=>[Math.cos(e*N0/i),Math.sin(e*N0/i)])),eh.get(i)}var pl=class{constructor(t,e,n){Object.assign(this,e),this.ctx=t,this.batch=n,this.key=this.index+(this.side>0?11:0),this.r=t.rng(190805+this.key*977),this.boundary=!1,Object.assign(this,$s(t,e)),this.cs=Math.cos(this.angle),this.sn=Math.sin(this.angle),this.gateX=-this.side*this.gate,this.outer=this.front-this.wall,this.uvShift=this.r()*4}world([t,e,n]){let{side:s,s:r,front:o,cs:l,sn:a,origin:h}=this;if(this.boundary){let c=r-s*t;return[this.ctx.lane(c)+s*(o-n),e,-c]}return[h.x+s*((o-n)*l+t*a),e,h.z+s*(t*l-(o-n)*a)]}light(t,e,n,s,r,o,l={}){this.ctx.light(new O(...this.world([t,e,n])),s,r,o,l)}outward(t=0){return new O(-this.side*this.cs,-t,this.side*this.sn).normalize()}quad(t,e,n,s,r,o,l=Qs,a=1,h=!1){this.batch.add(t,e,[this.world(n),this.world(s),this.world(r),this.world(o)],l,a,h)}tri(t,e,n,s,r,o=Qs,l=1){this.batch.add(t,e,[this.world(n),this.world(s),this.world(r)],o,l)}face(t,e,n,s,r,o,l,a=Qs,h=1){let c=n-o/2,u=n+o/2,d=s-l/2,f=s+l/2;this.quad(t,e,[c,d,r],[u,d,r],[u,f,r],[c,f,r],a,h)}wallUV(t,e,n,s,r,o=3.8){let l=this.uvShift+(t-n*.5)/o;return[l,.008+.984*(e-s*.5)/r,l+n/o,.008+.984*(e+s*.5)/r]}box(t,e,n,s,r,o,l,a,h={}){let c=n-o/2,u=n+o/2,d=s-l/2,f=s+l/2,p=r+a/2,x=r-a/2,m=[c,d,p],g=[u,d,p],y=[u,f,p],S=[c,f,p],b=[c,d,x],w=[u,d,x],_=[u,f,x],v=[c,f,x],M=t==="plaster"||t==="concrete",T=n*.44+s*.076+this.uvShift,A=M?.31+.1*Math.sin(n*11+s*3+r*2):s*.53+r*.15,I=t==="wood"&&o>l*1.6,L=t==="lamp"?Qs:h.uv||(I?[A,T,A+l*.72,T+o*.46]:[T,A,T+o*.55,M?Math.min(.824,A+l*.48):A+l*.48]),P=t==="lamp"?Qs:M?[T,L[1],T+a*.39,L[3]]:[T,A,T+a*.55,A+l*.48],C=t==="lamp"?Qs:[T,A,T+o*.55,M?Math.min(.545,A+a*.31):A+a*.48],N=h.low??.93,B=h.high??1,z=[N,N,B,B];this.quad(t,e,m,g,y,S,L,z,I),this.quad(t,e,g,w,_,y,P,z),this.quad(t,e,b,m,S,v,P,z),h.noTop||this.quad(t,e,S,y,_,v,C,B),h.noBottom||this.quad(t,e,b,w,g,m,C,N*.87),h.noBack||this.quad(t,e,w,b,v,_,L,z,I)}strut(t,e,n,s,r,o,l,a,h){let c=r-n,u=o-s,d=Math.hypot(c,u);if(d<1e-4)return;let f=-u/d*a*.5,p=c/d*a*.5,x=l+h/2,m=l-h/2,g=[n-f,s-p,x],y=[r-f,o-p,x],S=[r+f,o+p,x],b=[n+f,s+p,x],w=[n-f,s-p,m],_=[r-f,o-p,m],v=[r+f,o+p,m],M=[n+f,s+p,m],T=[this.uvShift,.2,this.uvShift+a*.59,.2+d*.4];this.quad(t,e,g,y,S,b,T,1,!0),this.quad(t,e,y,_,v,S,T),this.quad(t,e,w,g,b,M,T),this.quad(t,e,b,S,v,M,T,1,!0),this.quad(t,e,w,_,y,g,T,.74,!0),this.quad(t,e,_,w,M,v,T,.88,!0)}rod(t,e,n,s,r,o=8,l=!0){let a=new O(s[0]-n[0],s[1]-n[1],s[2]-n[2]),h=a.length();if(h<1e-4)return;a.normalize();let c=Math.abs(a.y)>.9?new O(1,0,0):new O(0,1,0),u=new O().crossVectors(a,c).normalize().multiplyScalar(r),d=new O().crossVectors(a,u),f=[],p=[];for(let[x,m]of wv(o)){let g=x*u.x+m*d.x,y=x*u.y+m*d.y,S=x*u.z+m*d.z;f.push([n[0]+g,n[1]+y,n[2]+S]),p.push([s[0]+g,s[1]+y,s[2]+S])}for(let x=0;x<o;x++){let m=(x+1)%o;this.quad(t,e,f[x],f[m],p[m],p[x],[x/o,0,(x+1)/o,h*.52]),l&&x>0&&m>0&&(this.tri(t,e,p[0],p[x],p[m]),this.tri(t,e,f[0],f[m],f[x]))}}tube(t,e,n,s,r=8){for(let o=1;o<n.length;o++)if(this.rod(t,e,n[o-1],n[o],s,r,!1),o<n.length-1){let l=new O(...n[o-1]),a=new O(...n[o]),c=new O(...n[o+1]).sub(l).normalize().multiplyScalar(s*.96);this.rod(t,e,a.clone().sub(c).toArray(),a.add(c).toArray(),s*1.115,r)}}};function er(i,t,e,n=!1){if(typeof document>"u")return null;let s=document.createElement("canvas");s.width=i,s.height=t;let r=s.getContext("2d",{willReadFrequently:!0});e(r,i,t);let o=new Cn(s);return o.colorSpace=Le,o.anisotropy=4,n&&(o.wrapS=o.wrapT=fn),o}var Jr=i=>Math.min(1,Math.max(0,i));function F0(i,t,e,n,s){if(s!=="concrete"){i.drawImage(t,e,0,n,n);return}let r=[[0,100],[130,359],[394,611],[646,853],[892,1024]],o=[[0,214],[282,721],[762,1024]],l=r.reduce((c,[u,d])=>c+d-u,0),a=o.reduce((c,[u,d])=>c+d-u,0),h=0;for(let[c,u]of o){let d=u-c,f=0;for(let[p,x]of r){let m=x-p,g=t.width/1024,y=t.height/1024,S=Math.round(h/a*n),b=Math.round(f/l*n);i.drawImage(t,c*g,p*y,d*g,m*y,e+S,b,Math.round((h+d)/a*n)-S,Math.round((f+m)/l*n)-b),f+=m}h+=d}}function Tv(i,t,e){let n=i==="concrete";return er(2048,1024,(s,r,o)=>{s.fillStyle="#b7b7b7",s.fillRect(0,0,r,o);let l=t?.image;if(l?.width)for(let f=0;f<r;f+=o)F0(s,l,f,o,i);let a=s.getImageData(0,0,r,o),h=a.data,c=Float32Array.from({length:65536},e);function u(f,p){let x=f|0,m=p|0,g=f-x,y=p-m,S=x&255,b=x+1&255,w=(m&255)<<8,_=(m+1&255)<<8;return(c[S+w]*(1-g)+c[b+w]*g)*(1-y)+(c[S+_]*(1-g)+c[b+_]*g)*y}let d=Float32Array.from({length:r},(f,p)=>Jr(u(p*.011,5)*.97+u(p*.067,69)*.75+u(p*.3,41)*.53-1.19));for(let f=0;f<o;f++){let p=f/o,x=Math.exp(-4.3*p);for(let m=0;m<r;m++){let g=(f*r+m)*4,y=u(m*.007,f*.008)*.6+u(m*.022,f*.025)*.31+u(m*.1,f*.09)*.15,S=u(m*.43,f*.43),b=y+S*.15,w=d[m+Math.round(y*5)&r-1],_=(.047+.52*w+.22*y+u(m*.063,3)*.153)*(n?1:.78),v=w*Jr((_-p)*4.3)*(.34+y*.934)*(1-p*.71),M=n?Jr((p+b*.31-1.026)*9.6):0,T=Jr((b-.4)*2.65),A=(S-.5)*(n?.113:.067),I=1-v*(n?.344:.185)-p**7*(n?.3:.079)-x*.12-Jr(.55-y)*(n?.42:.35)-M*.13+A,L=M*T;h[g]*=I-L*.16,h[g+1]*=I-L*.046,h[g+2]*=I-L*.4}}if(s.putImageData(a,0,0),!!n){for(let f=0;f<12700;f++){let p=e()*r,x=e()*o,m=.39+e()**4*2.7;s.fillStyle="rgba(50,41,33,.31)",s.fillRect(p,x,m,m*.74),m>1.3&&(s.fillStyle="rgba(231,223,210,.43)",s.fillRect(p+.41,x+m*.73,m,.72))}for(let f=0;f<9;f++){let p=e()*r,x=o*(.08+e()*.82);s.beginPath(),s.moveTo(p,x);let m=e()>.5?1:-1,g=8+Math.floor(e()*27);for(let y=0;y<g;y++)p+=(e()-.48)*13+m*2.7,x+=(e()-.19)*10,s.lineTo(p,x);s.strokeStyle="rgba(25,21,15,.36)",s.lineWidth=.55+e()*.87,s.stroke()}}},!0)}function Av(i,t,e,n,s){if(i.save(),i.filter="blur(3px)",i.fillStyle=i.strokeStyle="rgba(25,19,17,.64)",[0,2,4,7,9,13].includes(t)){let r=t%4===0?-1:1;i.save(),r<0&&(i.translate(n,0),i.scale(-1,1)),i.beginPath(),i.moveTo(0,0),i.lineTo(n*.265,0),i.bezierCurveTo(n*.234,s*.16,n*.13,s*.59,n*.074,s*.712),i.lineTo(n*.148,s+5),i.lineTo(-5,s+5),i.closePath(),i.fillStyle="rgba(55,31,20,.43)",i.fill(),i.restore()}if(t===2||t===4||t===7){let r=(t===4?.65:.327)*n;i.fillStyle="#594030",i.fillRect(r-1,-3,3,39),i.beginPath(),i.ellipse(r,43,9,14,0,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(r-43,65),i.quadraticCurveTo(r-23,34,r,34),i.quadraticCurveTo(r+23,34,r+43,65),i.closePath(),i.fill();let o=i.createRadialGradient(r,73,3,r,73,69);o.addColorStop(0,"rgba(255,244,198,.88)"),o.addColorStop(1,"rgba(250,198,105,0)"),i.fillStyle=o,i.fillRect(r-73,63,146,96)}if([0,3,4,8].includes(t)){let r=n*(t===0?.218:.795),o=s*.95;i.fillStyle="rgba(37,23,17,.78)",i.fillRect(0,o,n,s),i.beginPath(),i.moveTo(r-21,o),i.lineTo(r-29,o-45),i.lineTo(r+29,o-45),i.lineTo(r+21,o),i.fill(),i.fillRect(r-33,o-49,66,8),i.strokeStyle="rgba(28,19,14,.62)";for(let l=0;l<7;l++){let h=(e()-.5)*158,c=-43-e()*85,u=o-44;i.beginPath(),i.moveTo(r,u),i.quadraticCurveTo(r+h*.38,u+c*.852,r+h,u+c),i.lineWidth=2+e()*1.7,i.stroke();for(let d=0;d<8;d++){let f=.24+e()*.76,p=r+h*f,x=u+c*f*(1.71-.71*f),m=d%2?1:-1;i.beginPath(),i.ellipse(p+m*7,x-6,5+e()*4,7+e()*15,m*.91,0,Math.PI*2),i.fill()}}}if(t===2){i.save(),i.filter="blur(3.4px)",i.fillStyle="rgba(49,32,23,.57)",i.strokeStyle="rgba(34,23,17,.54)";let r=n*.704;i.fillRect(r-25,s*.81,48,54),i.fillRect(r-30,s*.795,58,8);for(let[o,l]of[[-64,-56],[49,-113],[-31,-94],[23,-67],[88,-62]]){let a=s*.8;i.lineWidth=3.3,i.beginPath(),i.moveTo(r,a),i.quadraticCurveTo(r+o*.29,a+l*.84,r+o,a+l),i.stroke();for(let h=0;h<8;h++){let c=.19+.107*h,u=h%2?1:-1,d=r+o*(c*c+.58*c*(1-c)),f=a+l*(c*c+1.68*c*(1-c));i.beginPath(),i.ellipse(d+u*8,f-5,4+h*.29,11+5*Math.sin(h),u*.99,0,Math.PI*2),i.fill()}}i.restore()}if(t===3||t===6||t===11){i.filter="blur(5px)",i.fillStyle="rgba(37,22,14,.54)",i.fillRect(0,s*.12,n*.223,s*.92);for(let r=0;r<3;r++){i.fillRect(n*.217,s*(.279+r*.213),n*.238,8);for(let o=0;o<7;o++){let l=12+e()*29;i.fillRect(n*.225+o*15,s*(.279+r*.213)-l,12,l)}}}i.restore()}function Ev(i){return er(2048,1024,(t,e,n)=>{let s=[["#ffe2a2","#f4ac61","#8b5136"],["#ffda9d","#d8965a","#704733"],["#ffdaad","#d88c55","#773927"],["#ffecc5","#efcc99","#815f4c"],["#e3cfad","#bf8d63","#805744"],["#fab776","#ea9450","#572c19"],["#f5dab5","#cfb794","#777367"],["#efd7b3","#9e7246","#584430"]],r=e/4,o=n/4;for(let a=0;a<16;a++){t.save(),t.translate(r*(a%4),Math.floor(a/4)*o),t.beginPath(),t.rect(0,0,r,o),t.clip();let h=s[a]||[["#304459","#17232e","#10151c"],["#28323f","#1d252a","#0d141b"],["#283a47","#151f27","#121921"],["#363038","#1d2529","#0d141b"]][a%4],c=t.createRadialGradient(r*(.22+i()*.55),o*.15,0,r*.5,o*.1,r*.68);if(c.addColorStop(0,h[0]),c.addColorStop(.52,h[1]),c.addColorStop(1,h[2]),t.fillStyle=c,t.fillRect(0,0,r,o),Av(t,a,i,r,o),[0,1,3,7,10,11,14].includes(a)){for(let d=0;d<r;d++){let f=d*.225+Math.sin(d*.038)*1.8,p=(.5+.5*Math.cos(f))**2.5;t.fillStyle=`rgba(36,24,21,${p*.35+.025*i()})`,t.beginPath(),t.moveTo(d,0),t.lineTo(d+1.5,0);let x=(d/r-.5)*8+Math.sin(d*.009)*4;t.lineTo(d+1.5+x,o),t.lineTo(d+x,o),t.fill()}t.fillStyle="rgba(48,22,12,.21)",t.fillRect(0,o*.83,r,2),t.fillRect(0,o*.89,r,1)}if([3,5,9,13].includes(a))for(let d=0;d<o;d+=8)t.fillStyle="rgba(26,22,17,.32)",t.fillRect(0,d,r,2),t.fillStyle="rgba(255,244,190,.05)",t.fillRect(0,d+2,r,1);if(a===1||a===2||a===5||a===12){t.filter="blur(6px)",t.fillStyle="rgba(42,25,19,.69)";let d=(a===5?.63:.8)*o;t.fillRect(-10,d,r*.6,o-d+8);for(let f=0;f<8;f++){let p=(.06+i()*.19)*o;t.fillRect((.04+i()*.29)*r,d-p,8+i()*28,p)}t.beginPath(),t.moveTo(r*.41,d),t.lineTo(r*.395,d-34),t.lineTo(r*.48,d-34),t.lineTo(r*.465,d),t.fill();for(let f=0;f<13;f++){t.beginPath();let p=(i()-.5)*2.37;t.ellipse(r*.435+Math.sin(p)*28,d-32-Math.cos(p)*26,5,23+i()*11,p,0,Math.PI*2),t.fill()}t.filter="none"}let u=t.createLinearGradient(0,0,0,o);u.addColorStop(0,"rgba(24,16,15,.53)"),u.addColorStop(.14,"rgba(24,16,15,0)"),u.addColorStop(.73,"rgba(24,16,15,0)"),u.addColorStop(1,"rgba(12,9,8,.53)"),t.fillStyle=u,t.fillRect(0,0,r,o),t.restore()}let l=t.getImageData(0,0,e,n);for(let a=0;a<l.data.length;a+=4){let h=(i()-.5)*7;for(let c=0;c<3;c++)l.data[a+c]+=h}t.putImageData(l,0,0)})}var Rv=["\u77F3\u5DDD","\u7530\u4E2D","\u677E\u672C","\u5742\u4E95","\u5C0F\u6797","\u6C60\u7530","\u91CE\u53E3","\u6E21\u8FBA","\u68EE","\u5C71\u53E3","\u6E05\u6C34","\u9752\u6728","\u4F50\u85E4","\u658E\u85E4","\u9AD8\u6A4B","\u6728\u6751","\u5CA1\u672C","\u6797","\u5409\u7530","\u5DDD\u53E3","\u4E2D\u6751","\u4E09\u6D66"],tr='"Yu Gothic","Hiragino Kaku Gothic ProN","MS Gothic",sans-serif';function Cv(i){return er(2048,2048,(t,e,n)=>{for(let r=0;r<64;r++){if(t.save(),t.translate(r%8*256,Math.floor(r/8)*256),t.beginPath(),t.rect(0,0,256,256),t.clip(),t.textBaseline="middle",t.textAlign="center",r<22){let o=r%3!==1;t.fillStyle=o?"#e1d9be":"#383836",t.fillRect(0,0,256,256),t.fillStyle=o?"#1e1c19":"#dbdacd",t.font='600 98px "Yu Mincho","MS Mincho",serif';let l=Rv[r];l.length===1?t.fillText(l,128,132):(t.fillText(l[0],128,79),t.fillText(l[1],128,182))}else if(r<44){let o=r-22;t.fillStyle=["#155468","#1a5063","#106059","#25556d"][o%4],t.fillRect(0,0,256,256),t.fillStyle=t.strokeStyle="#e7e9db",t.lineWidth=3.5,t.strokeRect(12,12,232,232),t.font=`bold 37px ${tr}`,t.fillText("\u82E5\u8449\u4E8C\u4E01\u76EE",128,60,208),t.font="700 91px Arial,sans-serif",t.fillText(`${o%11+4}\u2212${o<11?5:6}`,128,157,196),t.font="400 14px Arial,sans-serif",t.fillText("W A K A B A   2",128,221)}else if(r===44){t.fillStyle="#bcbcba",t.fillRect(0,0,256,256),t.fillStyle="#222526",t.fillRect(20,8,216,122);for(let o=0;o<3;o++)t.fillStyle=["#646666","#0b0d0e","#344352"][o],t.beginPath(),t.arc(128,68,[47,41,21][o],0,Math.PI*2),t.fill();t.fillStyle="#bcdfdf",t.beginPath(),t.arc(116,56,5,0,Math.PI*2),t.fill();for(let o=144;o<181;o+=7)for(let l=38;l<222;l+=7)t.fillStyle="#222",t.fillRect(l,o,4,3);t.fillStyle="#484846",t.fillRect(55,195,146,50),t.fillStyle="#e5e3d8",t.font=`400 28px ${tr}`,t.fillText("\u547C\u51FA",128,221)}else if(r===45)t.fillStyle="#f0eddd",t.fillRect(0,0,256,256),t.fillStyle="#184956",t.font=`bold 154px ${tr}`,t.fillText("\u72AC",128,138);else if(r===46)t.fillStyle="#8c2520",t.fillRect(0,0,256,256),t.fillStyle="#f6d8b8",t.font=`600 160px ${tr}`,t.fillText("\u3012",128,131);else if(r===47){t.fillStyle="#c9c4aa",t.fillRect(0,0,256,256),t.fillStyle="#3b3e40",t.fillRect(12,18,231,51),t.fillStyle="#d5ccaa",t.font=`bold 38px ${tr}`,t.fillText("\u5BA4\u5916\u6A5F",127,46);for(let o=82;o<226;o+=10)t.fillStyle="#5e5e5e",t.fillRect(15,o,100+i()*125,3)}else if(r===48||r===49){t.fillStyle=r===48?"#c4c0af":"#a9aca5",t.fillRect(0,0,256,256);let o=t.createRadialGradient(122,127,4,128,128,122);o.addColorStop(0,"#2d3232"),o.addColorStop(.96,"#141718"),o.addColorStop(1,"#646362"),t.fillStyle=o,t.beginPath(),t.arc(128,128,119,0,Math.PI*2),t.fill(),t.translate(128,128),t.fillStyle="#404747";for(let l=0;l<3;l++)t.beginPath(),t.moveTo(15,8),t.bezierCurveTo(120,-8,122,103,34,98),t.quadraticCurveTo(35,59,-8,19),t.fill(),t.rotate(Math.PI*2/3);t.fillStyle="#626559",t.beginPath(),t.arc(0,0,30,0,Math.PI*2),t.fill(),t.strokeStyle=r===48?"#c5c6b7":"#9a9c95",t.lineWidth=1.6;for(let l=9;l<120;l+=6)t.beginPath(),t.arc(0,0,l,0,Math.PI*2),t.stroke();t.lineWidth=2.2;for(let l=0;l<16;l++)t.rotate(Math.PI/8),t.beginPath(),t.moveTo(12,0),t.lineTo(120,0),t.stroke()}else if(r===51||r===52)t.fillStyle=r===51?"#c5c2ae":"#3e5b55",t.fillRect(0,0,256,256),t.fillStyle=r===51?"#595954":"#e9dfc6",t.font=`bold 124px ${tr}`,t.fillText(r===51?"\u90F5\u4FBF":"POST",128,128,221);else{t.fillStyle="#aaa9a1",t.fillRect(0,0,256,256),t.fillStyle="#45423d";for(let o=12;o<255;o+=13)t.fillRect(0,o,256,6)}t.restore()}let s=t.getImageData(0,0,e,n);for(let r=0;r<s.data.length;r+=4){let o=(i()-.56)*18;s.data[r]+=o,s.data[r+1]+=o,s.data[r+2]+=o}t.putImageData(s,0,0)})}function Iv(i){return er(512,512,(t,e,n)=>{for(let r=0;r<4;r++)for(let o=0;o<4;o++){let l=Math.floor(212+i()*36),a=t.createLinearGradient(0,o*128,0,(o+1)*128);a.addColorStop(0,"#68666a"),a.addColorStop(.062,"#9b999e"),a.addColorStop(.225,`rgb(${l},${l},${l})`),a.addColorStop(.967,`rgb(${l},${l},${l})`),a.addColorStop(1,"#f2eeee"),t.fillStyle=a,t.fillRect(r*128,o*128,128,128)}let s=t.getImageData(0,0,e,n);for(let r=0;r<s.data.length;r+=4){let o=(i()-.56)*16;s.data[r]+=o,s.data[r+1]+=o,s.data[r+2]+=o}t.putImageData(s,0,0)},!0)}function Pv(i){return er(128,128,(t,e,n)=>{let s=t.createRadialGradient(e*.49,n*.46,0,e*.5,n*.5,e*.66);s.addColorStop(0,"#fff6dc"),s.addColorStop(.55,"#eed2a9"),s.addColorStop(.77,"#cea877"),s.addColorStop(1,"#94673f"),t.fillStyle=s,t.fillRect(0,0,e,n);for(let r=0;r<1900;r++)t.fillStyle=i()>.5?"rgba(234,197,122,.14)":"rgba(119,87,51,.12)",t.fillRect(i()*e,i()*n,.75,1.3)})}function O0(i){let t=i.rng(4726),e={};function n(o,l,a,h={}){e[o]=new Fe({name:`house-${o}`,vertexColors:!0,roughness:l,metalness:a,...h})}for(let o of["concrete","plaster","wood"]){let l=i.tex(o),a=o==="wood"?l:Tv(o,l,t)||l,h=i.normal(o),c=h;o==="plaster"&&h?.isTexture&&(c=h.clone()),o==="concrete"&&h?.image?.width&&(c=er(1024,1024,(d,f)=>F0(d,h.image,0,f,o),!0)||h,c!==h&&(c.colorSpace=an)),c&&c!==h&&(c.repeat.set(2,1),c.needsUpdate=!0);let u=o==="wood"?.38:o==="plaster"?.57:.81;n(o,o==="wood"?.72:.87,0,{map:a,normalMap:c,normalScale:new rt(u,u)})}n("ceramic",.29,.17,{map:Iv(t)}),n("enamel",.53,.18,{map:Cv(t)}),n("paint",.58,.075),n("metal",.34,.53);let s=Ev(t);n("glass",.193,.17,{map:s,emissiveMap:s,emissive:16777215,emissiveIntensity:.97,envMapIntensity:.65});let r=Pv(t);return n("lamp",.48,.08,{map:r,emissiveMap:r,emissive:16761993,emissiveIntensity:5.7}),e}var nh=[[0,.039],[.068,.064],[.154,.068],[.24,.037],[.38,.014],[.58,.005],[.79,.011],[.912,.025],[1,.039]],B0=3422269;function ih(i,t){let{q:e,halfU:n,run:s,pitch:r,tile:o,timber:l,gutter:a,hip:h=!1,full:c=!0,metal:u=!1,rafter:d=.57}=t,f=Math.max(2,Math.round(n*2/.265)),p=n*2/f,x=.235/Math.sqrt(1+r*r),m=_=>h?Math.min(s,Math.max(0,n-Math.abs(_))):s,g=(_,v,M=0)=>e(_,v*r+M,v),y=(_,v)=>g(_,v,-.105),S=Math.max(0,n-s),b=m(0);if(h&&S===0)i.tri("wood",l,y(n,0),y(-n,0),y(0,b),[0,0,2,2],.54);else{let _=h?S:n;i.quad("wood",l,y(n,0),y(-n,0),y(-_,b),y(_,b),[0,0,4,2],.54)}i.quad("wood",l,y(-n,0),y(n,0),g(n,0),g(-n,0),[0,0,.14,n],.79,!0);for(let _ of[-1,1]){let v=y(_*n,0),M=g(_*n,0),T=h?_*S:_*n,A=g(T,b),I=y(T,b),L=_===1?[v,I,A,M]:[v,M,A,I];i.quad("wood",l,...L,[.1,.1,.19,1.8],.77)}let w=Math.floor(2*n/.427);for(let _=0;_<=w;_++){let v=-n+.085+(n*2-.17)*_/w,M=Math.min(m(v),d+.12);if(M<.102)continue;let T=.041,A=g(v-T,.03,-.192),I=g(v+T,.03,-.192),L=g(v+T,.03,-.094),P=g(v-T,.03,-.094),C=g(v-T,M,-.192),N=g(v+T,M,-.192),B=g(v+T,M,-.094),z=g(v-T,M,-.094);i.quad("wood",l,A,I,L,P,[.25,.35,.32,.418]),i.quad("wood",l,I,N,B,L,[.1,.5,.18,1.15],.79,!0),i.quad("wood",l,C,A,P,z,[.1,.5,.18,1.15],.72,!0),i.quad("wood",l,A,C,N,I,[.13,.14,.23,.7],.65)}if(u){i.quad("metal",o,g(-n,0),g(n,0),g(n,s),g(-n,s));for(let _=0;_<=f;_+=2){let v=-n+p*_;i.rod("metal",o,g(v,0,.008),g(v,s,.008),.013,5)}}else for(let _=0;_<f;_++){let v=wt(o,.93+i.r()*.12),M=-n+_*p;for(let T=0;T<nh.length-1;T++){let[A,I]=nh[T],[L,P]=nh[T+1],C=M+A*p,N=M+L*p,B=m(C),z=m(N),q=(_+A)/4,V=(_+L)/4,U=g(C,-.033,I+.012),j=g(N,-.033,P+.012);if(i.quad("ceramic",v,g(C,-.033,-.027),g(N,-.033,-.027),j,U,[q,.075,V,.147],.79),c&&Math.min(B,z)>x+.023){let tt=g(C,x,I),bt=g(N,x,P),Z=g(C,x,I+.019),lt=g(N,x,P+.019);i.quad("ceramic",v,U,j,bt,tt,[q,.006,V,.245]),i.quad("ceramic",v,tt,bt,lt,Z,[q,.251,V,.27],.69),i.quad("ceramic",v,Z,lt,g(N,z,P),g(C,B,I),[q,.256,V,Math.max(B,z)/x*.25])}else i.quad("ceramic",v,U,j,g(N,z,P),g(C,B,I),[q,.006,V,Math.max(B,z)/x*.25])}if(c){let T=M+p*.12;i.rod("ceramic",o,e(T,.019,.016),e(T,.019,-.051),.043,8),i.rod("ceramic",wt(o,.82),e(T,.019,-.051),e(T,.019,-.057),.029,8,!1)}}if(!h)for(let _ of[-1,1]){let v=_*n,M=g(v,0,-.013),T=g(v,s,-.013);if(i.rod("ceramic",o,M,T,.057,7),i.rod("ceramic",o,g(v,-.073,.043),g(v,s,.043),.047,8),!c)continue;let A=Math.floor(s/x);for(let I=0;I<A;I++){let L=I*x;i.rod("ceramic",o,g(v,L-.032,.043),g(v,L+.004,.043),.052,7,!1)}}if(a){i.rod("paint",a,e(-n,-.079,-.069),e(n,-.079,-.069),.055,10),i.rod("metal",wt(a,1.18),e(-n,-.042,-.109),e(n,-.042,-.109),.009,6);for(let _=0;_<=w;_+=2){let v=-n+.085+(n*2-.17)*_/w;i.rod("metal",B0,e(v-.016,-.079,-.069),e(v+.016,-.079,-.069),.059,8,!1),i.rod("metal",B0,e(v,-.105,-.077),e(v,-.119,.081),.011,5,!1)}}}function Lv(i,t,e,n,s,r,o,l,a){let h=e*.5,c=h*r,u=(g,y,S)=>t(g,s+y,n+S),d=u(-h,0,0),f=u(h,0,0),p=u(0,c,0);i.tri("plaster",o,d,f,p,[.11,.16,2.4,.91],.78),i.rod("wood",l,u(-h,.011,.026),u(h,.011,.026),.089,4);for(let g=-2;g<=2;g++){let y=g*.273*h;i.rod("wood",l,u(y,.03,.021),u(y,c-Math.abs(y)*r,.021),g===0?.084:.053,4)}for(let g of[-1,1])i.rod("wood",l,u(g*h,0,.046),u(0,c,.046),.085,4);if(!a||c<.89)return;let x=.43,m=c*.521;i.quad("paint",2959655,u(-x,m-.176,.089),u(x,m-.176,.089),u(x,m+.176,.089),u(-x,m+.176,.089));for(let g=0;g<7;g++){let y=m-.15+.05*g;i.rod("wood",l,u(-x,y,.117),u(x,y,.117),.021,5)}}function z0(i,t){let{width:e,depth:n,base:s,pitch:r,tile:o,timber:l,gutter:a,wall:h,mode:c,projection:u}=t,d=c==="hip",f=c==="front"||d&&n*.5+u>e*.5+.376,p=(f?n:e)*.5+(f?u:.376),x=(f?e:n)*.5+(f?.377:u),m=-n/2,g=(b,w,_)=>f?[-_,w,m+b]:[b,w,m+_];if(!d)for(let b of[-1,1]){let w=(A,I,L)=>g(b*L,I,-b*A),_=f?u:.376,v=(f?n:e)*.5;Lv(i,w,f?e:n,v,s+(f?.377:u)*r-.104,r,h,l,f&&b===1);let M=s+x*r,T=(A,I)=>w(A,I,v+_-.042);i.rod("wood",l,T(-x,s-.067),T(0,M-.067),.109,4),i.rod("wood",l,T(x,s-.067),T(0,M-.067),.109,4)}for(let b of[-1,1])if(ih(i,{q:(_,v,M)=>g(b*_,s+v,b*(x-M)),halfU:p,run:x,pitch:r,tile:o,timber:l,gutter:a,hip:d,full:b>0||f,rafter:u}),d){ih(i,{q:(v,M,T)=>g(b*(p-T),s+M,-b*v),halfU:x,run:p,pitch:r,tile:o,timber:l,gutter:a,hip:d,full:f&&b>0});for(let v of[-1,1]){let M=p-x;i.rod("ceramic",o,g(b*p,s+.073,v*x),g(b*M,s+x*r+.073,0),.097,9)}}let y=d?p-x:p+.053,S=s+x*r;for(let b=0;b<3;b++){let w=S+.046+b*.052;i.rod("ceramic",b===2?o:wt(o,.76),g(-y,w,0),g(y,w,0),b===2?.093:.128,b===2?10:4)}for(let b of[-1,1]){let w=(_,v,M=0)=>g(b*(y+_),S+v,M);i.rod("ceramic",o,w(-.048,.116),w(.033,.116),.147,9),i.rod("ceramic",wt(o,.71),w(.034,.12),w(.059,.12),.101,10),i.rod("ceramic",o,w(.059,.12),w(.073,.12),.057,8);for(let _ of[-1,1])i.rod("ceramic",o,w(-.031,.057,_*.143),w(.018,.057,_*.143),.074,8)}}function k0(i,t,e,n,s,r,o,l,a,h=!1){ih(i,{q:(u,d,f)=>[t+u,n+d,s-f],halfU:e*.5,run:s+.02,pitch:r,tile:o,timber:l,gutter:a,metal:h,rafter:s,full:!h});for(let u of[-1,1]){let d=t+u*(e*.5-.122);i.rod("wood",l,[d,n-.401,.028],[d,n-.112,s-.165],.047,4)}}var Dv=3684149,Nv=8946811,G0=[12697525,13946300,11119009,12630962,14275524],V0=[8935234,9790533,7624266,6705992,10910035],Uv=["slat","solid","sukashi","timber","iron","slat","solid","timber","sukashi","iron","solid","solid","sukashi","timber","iron","sukashi","slat","solid","iron","timber","slat","solid"],W0=[1,2,3,5,7,9,12,14,16,17,19,21];function Fv(i,t,e,n,s,r,o,l){let a=.0045+i.r()*.002,h=s+.0065+i.r()*.003,c=e-r/2,u=e+r/2,d=n-o/2,f=n+o/2,p=[c+a,d+a,h],x=[u-a,d+a,h],m=[u-a,f-a,h],g=[c+a,f-a,h],y=i.wallUV(e,n,r,o,l),S=wt(t,.87+.19*i.r());i.quad("concrete",S,p,x,m,g,y,[.87,.94,1,.97]),i.quad("concrete",S,[c,d,s],[u,d,s],x,p,y,.74),i.quad("concrete",S,g,m,[u,f,s],[c,f,s],y,1.02),i.quad("concrete",S,[c,d,s],p,g,[c,f,s],y,.85),i.quad("concrete",S,x,[u,d,s],[u,f,s],m,y,.82)}function Ov(i,t,e,n,s,r){for(let c of[-1,1])i.box("concrete",t,e,n+c*.087,s,r,.019,.125),i.box("concrete",t,e+c*(r/2-.019*.5),n,s,.019,.157,.125);let l=r*.5-.019,a=s+.045,h=s-.046;for(let c=0;c<3;c++){let x=function(m,g,y){let S=m/7*Math.PI;return[u+Math.cos(S)*(p-g*.019*.76),d+Math.sin(S)*(f-g*.019*.75),y]},u=e+(c===0?-1:c===1?1:0)*l*.5,d=n+(c===2?-.023:-.079),f=c===2?.089:.073,p=c===2?l*.57:l*.5;for(let m=0;m<7;m++){let g=x(m,0,a),y=x(m+1,0,a),S=x(m+1,1,a),b=x(m,1,a),w=x(m,0,h),_=x(m+1,0,h),v=x(m+1,1,h),M=x(m,1,h),T=[.3+m*.01,.59,.31+m*.01,.602];i.quad("concrete",t,g,y,S,b,T,.88),i.quad("concrete",t,y,g,w,_,T,.94),i.quad("concrete",t,b,S,v,M,T,.57)}}}function H0(i,t,e,n,s,r,o){let l=(t+e)*.5,a=e-t,h=i.outer;if(a<.05)return;let c=s==="sukashi"&&a>.33,u=s==="timber"||s==="slat",d=u?.4:s==="iron"?.62:n-(c?.2:0),f=Math.max(1,Math.round(d/.2));i.box("concrete",Nv,l,d*.5-.005,h,a,d+.01,.144,{uv:i.wallUV(l,d*.5,a,d,n),noBottom:!0,low:.56});for(let m=0;m<f;m++){let g=d/f,y=g*(m+.5),S=i.key%3===0;for(let b=t-(!S&&m%2?.2:0);b<e;b+=.4){let w=Math.max(b,t),_=Math.min(b+.4,e);_-w>.036&&Fv(i,r,(w+_)/2,y,h+.0717,_-w-.007,g-.008,d)}}if(c){let m=Math.max(1,Math.round(a/.4));for(let g=0;g<m;g++){let y=a/m;y>.49?i.box("concrete",r,t+(g+.5)*y,d+.1,h,y-.004,.195,.134):Ov(i,r,t+(g+.5)*y,d+.1,h,y-.004)}}let p=c?n:d,x=Math.ceil(a/.8);for(let m=0;m<x;m++){let g=a/x;i.box("concrete",wt(r,.8+.15*i.r()),t+(m+.5)*g,p+.035,h,g-.004,.069,.183,{low:.65})}if(u){let m=n-p-.079,g=p+.077+m*.5,y=Math.ceil(a/1.76);for(let S=0;S<=y;S++)i.box("wood",o,t+.039+(a-.078)*S/y,g,h-.027,.078,m+.08,.087);for(let S of[-1,1])i.box("wood",wt(o,.76),l,g+S*m*.38,h-.017,a,.072,.062);if(s==="timber"){let S=Math.ceil(a/.143),b=a/S;for(let w=0;w<S;w++){let _=wt(o,.67+i.r()*.6),v=t+(w+.5)*b,M=h+.042+i.r()*.009;i.box("wood",_,v,g,M,b-.005,m-.002,.044,{low:.49+i.r()*.28,high:.81+i.r()*.17}),w%2===0&&i.box("wood",wt(_,.72),v-b*.5,g,h+.075,.023,m,.018,{noBack:!0,low:.55});for(let T of[-1,1]){let A=g+T*m*.38+(i.r()-.5)*.021;i.face("metal",5851712,v,A,M+.024,.008,.008)}}}else{let S=Math.ceil(m/.127),b=m/S;for(let w=0;w<S;w++)i.box("wood",wt(o,(.67+.34*i.r())*(.62+.42*w/S)),l,p+.077+(w+.5)*b,h+.043,a-.01,b-.012,.048,{low:.73})}i.box("wood",o,l,n+.038,h,a,.071,.188),i.box("metal",Dv,l,n+.079,h,a+.003,.013,.21)}if(s==="iron"){let m=d+.145,g=n+.049,y=i.key%2===0?5327683:7830907;for(let w of[m,g])i.box("metal",y,l,w,h,a,.043,.06);let S=Math.max(1,Math.ceil(a/1.48));for(let w=0;w<=S;w++)i.box("metal",y,t+.027+(a-.054)*w/S,(d+g)*.5,h,.051,g-d+.041,.055);let b=Math.max(2,Math.round(a/.103));for(let w=1;w<b;w++)i.box("metal",wt(y,.85),t+w*a/b,(m+g)/2,h,.019,g-m,.023)}}function Bv(i,t,e,n){let s=n?1.13:1.04;i.box("paint",3619384,t,s,e+.025,.112,.166,.05),i.face("enamel",16777215,t,s,e+.052,.102,.154,nn(44)),i.box("metal",9935765,t,s+.088,e+.05,.124,.012,.075),i.rod("metal",4540743,[t,s+.035,e+.052],[t,s+.035,e+.056],.019,10),i.rod("metal",1316896,[t,s+.035,e+.056],[t,s+.035,e+.058],.014,10),i.rod("metal",9279894,[t-.004,s+.04,e+.058],[t-.004,s+.04,e+.06],.0035,6)}function X0(i,t,e,n,s){let r=s?.823:.79,o=n?10237480:i.key===14?3756622:i.key%2?11184028:5329741;if([2,4,8,11,15,20].includes(i.key)){i.box("metal",3486512,t,r,e+.008,.239,.123,.018),i.box("metal",i.key===2?9798506:12105650,t,r,e+.02,.223,.098,.019),i.box("paint",2631464,t,r-.009,e+.035,.194,.032,.016),i.box("metal",12039337,t,r+.008,e+.045,.207,.026,.015),i.box("metal",7829609,t,r+.042,e+.037,.243,.012,.055);return}let l=s?.337:i.key===14?.28:.25,a=n?.284:i.key===14?.259:.21,h=n?.121:.089;i.box("paint",o,t,r,e+h/2,l,a,h,{low:.78}),i.box("metal",wt(o,.93),t,r+a/2+.011,e+h*.52,l+.017,.023,h+.027),i.box("paint",2237216,t,r+a*.23,e+h+.002,l*.79,.025,.006),i.box("metal",wt(o,1.35),t,r+a*.29,e+h+.008,l*.86,.019,.018),i.box("metal",7632238,t,r-a*.26,e+h+.006,l*.5,.035,.01),i.face("enamel",16777215,t,r-a*.26,e+h+.013,l*.45,.026,nn(51)),n&&i.face("enamel",16777215,t,r-.007,e+h+.004,.079,.063,nn(46)),i.key===14&&(i.box("metal",6780787,t,r+a*.54,e+h*.6,l+.034,.013,h+.051),i.box("paint",7438456,t,r+.011,e+h+.006,.104,.029,.012),i.face("enamel",16777215,t,r+.011,e+h+.013,.099,.026,nn(52))),i.rod("metal",12827817,[t+l*.37,r-a*.22,e+h],[t+l*.37,r-a*.22,e+h+.012],.012,8)}function zv(i,t,e,n,s){let r=W0.includes(i.key),o=r?"lamp":"paint",l=s?4077616:4802881,a=n+(s?.198:.134),h=s?.205:.253,c=s?.255:.141,u=s?.189:.166;i.box("metal",l,t,n+.029,e,h+.016,.065,u+.02),i.box(o,15985875,t,a,e,h-.009,c,u-.009);for(let d of[-1,1])i.box("metal",l,t+d*(h*.5-.007),a,e+u*.5-.006,.015,c+.019,.015),i.box("metal",l,t+d*(h*.5-.007),a,e-u*.5+.006,.015,c+.019,.015);if(i.box("metal",l,t,a+c*.5+.013,e,h+.037,.026,u+.034),s){i.box("metal",l,t,a+c*.5+.037,e,h+.006,.024,u+.002),i.box("metal",l,t,a+c*.5+.052,e,h*.63,.014,u*.63);for(let d of[-1,1]){i.box("metal",l,t,a+d*c*.276,e+u*.5,.205,.013,.011);for(let f of[-1,1])i.box("metal",l,t+f*h*.5,a+d*c*.276,e,.011,.013,u)}}r&&i.light(t,a,e+u*.5+.078,16759669,s?7.3:5.7,3.8,{type:"porch",glow:.075})}function kv(i,t,e,n,s,r,o,l){let a=o?"wood":"concrete";if(i.box(a,l,t,n*.5,e,s,n,.268,{uv:i.wallUV(t,n*.5,s,n,n,2.1),low:.69}),!o)for(let u=.202;u<n-.062;u+=.2)i.box("concrete",wt(l,.64),t,u,e,s+.002,.005,.27);if(i.box("concrete",wt(o?12037793:l,.75),t,.084,e,s+.028,.168,.298),i.box(a,wt(l,.78),t,n+.018,e,s+.056,.042,.326),i.box(a,l,t,n+.048,e,s+.039,.02,.312),!r)return;let h=e+.137,c=n-.185;i.box("metal",5459529,t,c,h+.005,.109,.232,.021),i.face("enamel",16777215,t,c,h+.018,.102,.225,nn(i.key)),Bv(i,t,h,n>1.61),(!o||i.key%2===0)&&X0(i,t,h,[1,6,9,13,17].includes(i.key),!1),(i.key%3===1||W0.includes(i.key))&&zv(i,t,e,n+.059,o||[2,5,11].includes(i.key))}function Gv(i,t,e,n,s){let r=s?1.29:1.1,o=(n-.036)/2,l=s?"wood":"metal",a=s?7689280:5526608;for(let h of[-1,1]){let c=t+h*o/2;for(let d of[-1,1])i.box(l,a,c+d*(o/2-.022),r*.5+.068,e,.042,r,.055),i.box(l,a,c,r*.5+.068+d*(r*.5-.059),e,o-.061,.08,.052),i.rod("metal",4802111,[t+h*(o+.006),r*.5+.05+d*.351,e],[t+h*(o+.006),r*.5+.157+d*.351,e],.024);let u=s?11:7;for(let d=0;d<u;d++)i.box(l,wt(a,.88+i.r()*.21),c-o*.5+.04+(o-.08)*(d+.5)/u,r*.5+.067,e,(o-.08)/u*(s?.73:.29),r-.137,.034);s||(i.box(l,a,c,r-.202,e,o,.032,.036),i.box(l,a,c,.285,e,o,.032,.036))}i.box("metal",10065804,t+.05,.872,e+.032,.076,.157,.036),i.rod("metal",13287854,[t+.05,.902,e+.058],[t+.218,.902,e+.058],.015)}function Vv(i,t,e,n){let s=t-n*.5+.027,r=7,o=.063;for(let l=0;l<=r;l++){let a=s+o*l;i.box("metal",7828587,a,.574,e,.023,1.01,.07),l<r&&(i.strut("metal",9933960,a,.14,a+o,.96,e+.04,.018,.019),i.strut("metal",9933960,a,.96,a+o,.14,e+.067,.018,.019))}i.rod("paint",3354928,[s+o*r,.065,e-.027],[s+o*r,.065,e+.027],.055,10)}function q0(i){i.boundary=!0;let{w:t,key:e,gateX:n,outer:s}=i,r=Uv[e],o=(r==="iron"?[1.16,1.34]:r==="sukashi"?[1.2,1.4]:r==="timber"?[1.51,1.65]:[1.2,1.4])[e%2],l=G0[(e*3+1)%G0.length],a=V0[(e+2)%V0.length],h=e%3===1?1.56:1.416,c=h*.5,u=r==="timber",d=u?.219:.293,f=n<0?1:-1;H0(i,-t*.5,n-c-d,o,r,l,a),H0(i,n+c+d,t*.5,o,r,l,a);let p=Math.max(o+.083,1.464)+i.r()*.108;for(let x of[-1,1]){let m=x===f;kv(i,n+x*(c+d*.5),s,p-(m?0:.087),d,m,u,u?a:l)}if([2,4,8,12,13,16,19,20].includes(e)&&Gv(i,n,s-.008,h,u),[1,5,14,17].includes(e)&&Vv(i,n,s-.009,h),e%3!==0||e===3){let x=n+f*(c+d+.196),m=r==="iron"?.48:Math.min(1.11,o-.314),g=u||r==="slat"?.105:.088;i.box("paint",4213581,x,m,s+g,.168,.174,.009),i.face("enamel",16777215,x,m,s+g+.006,.166,.173,nn(22+e)),e%4===2&&i.face("enamel",16777215,x+.149,m-.049,s+g+.007,.074,.074,nn(45)),u&&e%2===1&&X0(i,x+f*.196,s+.102,!0,!0)}i.box("concrete",wt(l,.73),-t*.5+.044,o*.435,s*.5-.31,.089,o*.87,s+.734),i.boundary=!1}var $r=3158324,ml=8224891,Hv=11775394;function Y0(i,t,e,n,s,r){let o=(a,h,c)=>{let u=2*Math.PI*c/14,d=c%2?.76:1;return[t+s*h+Math.cos(u)*a*d,h,e+Math.sin(u)*a*d]};i.rod("metal",ml,[t,.04,e],[t+s*r,r,e],.007,6);for(let a=0;a<14;a++){let h=o(.003,.149,a),c=o(.003,.149,a+1),u=o(.043,r-.146,a),d=o(.043,r-.146,a+1),f=o(.031,r-.234,a),p=o(.031,r-.234,a+1),x=wt(n,a%2===0?.68:1.04);i.quad("paint",x,h,f,p,c),i.quad("paint",x,f,u,d,p),i.tri("paint",wt(n,.47),u,[t+s*r,r-.153,e],d)}i.rod("paint",wt(n,.65),[t+s*(r-.251),r-.251,e],[t+s*(r-.229),r-.229,e],.033,9,!1);let l=t+s*r;i.tube("paint",Hv,[[l,r-.098,e],[l,r,e],[l+.013,r+.025,e],[l+.044,r+.032,e],[l+.069,r+.011,e],[l+.068,r-.018,e]],.009,6)}function Wv(i,t,e){i.box("metal",$r,t,.031,e,.241,.052,.223);for(let n of[-1,1]){for(let s of[-1,1])i.box("metal",ml,t+n*.112,.231,e+s*.096,.013,.412,.013);for(let s of[.123,.416])i.box("metal",$r,t+n*.112,s,e,.015,.022,.205),i.box("metal",$r,t,s,e+n*.096,.237,.022,.015)}Y0(i,t-.046,e+.023,i.key%2===0?10439481:3492200,-.079,.871),Y0(i,t+.032,e-.034,5857641,.074,.782)}function J0(i,t,e){let n=Math.sign(t),s=t-n*(e*.5+.376);if([2,3,7,9,13,14,16,19,21].includes(i.key)&&Wv(i,s,.296),[1,4,8,11,15,18].includes(i.key)){i.box("paint",i.key%2?4672837:6967361,t,.248,.399,.66,.017,.302);for(let r=0;r<14;r++)i.box("paint",4669754,t-.29+r*.044,.258,.399,.015,.006,.287)}if([3,5,8,12,15,17,20].includes(i.key)){let r=t+n*(e*.5+.162);i.rod("wood",9725769,[r,.141,.233],[r+n*.124,1.249,.137],.014,7);for(let o=0;o<21;o++){let l=(o-10)*.009;i.rod("wood",wt(13475685,.74+i.r()*.4),[r+l,.013,.251],[r+l*.215,.246,.217],.008,5,!1)}i.rod("paint",5071955,[r,.184,.224],[r,.221,.218],.039,7)}}function Z0(i,t,e,n,s){let r=(o,l,a)=>[t+a*Math.cos(o*Math.PI/6),e+l,n+a*Math.sin(o*Math.PI/6)];for(let o=0;o<12;o++){let l=r(o,0,.115),a=r(o+1,0,.115),h=r(o+1,.228,.143),c=r(o,.228,.143);i.quad("paint",s,l,c,h,a,[0,0,1,1],[.64,1,.97,.72]),i.quad("paint",wt(s,.45),a,h,c,l),i.rod("paint",wt(s,.85),c,h,.009,5,!1)}i.rod("paint",wt(s,.45),[t,e+.01,n],[t,e+.025,n],.114,12);for(let o=0;o<8;o++){let l=o*Math.PI/8,a=(o+1)*Math.PI/8;i.rod("metal",ml,[t+Math.cos(l)*.139,e+.19+Math.sin(l)*.121,n+.031*Math.sin(l)],[t+Math.cos(a)*.139,e+.19+Math.sin(a)*.121,n+.031*Math.sin(a)],.004,4,!1)}}function $0(i,t,e,n,s){let r=t-n*.5+.447,o=t+n*.5-.307,l=s*.496;if(i.key%2===0){i.box("paint",7765368,r,e+.21,l,.687,.419,.377),i.box("paint",5529181,r,e+.437,l,.721,.052,.413);for(let h of[-1,1])i.box("metal",ml,r+h*.216,e+.393,l+.205,.059,.074,.026),i.box("paint",9936537,r+h*.305,e+.212,l+.196,.032,.388,.013);Z0(i,r+.546,e,l,5272185)}else Z0(i,r,e,l,10199968);for(let h=0;h<2;h++){let c=o-h*.497;i.box("paint",h===0?10783088:12370090,c,e+.114,l,.439,.222,.229),i.box("paint",9337186,c,e+.223,l,.46,.025,.253),i.box("paint",4340016,c,e+.241,l,.43,.015,.216);for(let u=0;u<8;u++){let d=c+(i.r()-.5)*.367,f=e+.362+i.r()*.33,p=l+(i.r()-.5)*.15;i.rod("paint",5464117,[d,e+.247,p],[d,f,p],.006,4,!1);for(let x=0;x<7;x++){let m=i.r()>.5?1:-1,g=f-i.r()*.14,y=[d+m*(.043+i.r()*.052),g+.063,p+i.r()*.037],S=[d,g,p],b=[d+m*.034,g+.019,p-.023],w=[d+m*.036,g+.039,p+.023],_=wt(h===0?6650185:4413500,.54+.73*i.r());i.quad("paint",_,S,b,y,w),i.quad("paint",wt(_,.67),w,y,b,S)}}}let a=t-n*.241;for(let h=0;h<6;h++){let c=a+h*.048+(h>2?.124:0),u=[12236200,6130063,8756893,12627352][(i.key+h)%4];i.box("paint",u,c,e+1.806,s-.036,.019,.073,.043),i.box("paint",u,c-.016,e+1.834,s-.036,.015,.029,.035)}}function K0(i,t,e,n){i.rod("metal",$r,[t,e,n],[t,e-.118,n],.0025,4,!1);for(let r=0;r<10;r++){let o=(f,p,x)=>[t+x*Math.cos(f*Math.PI/5),e+p,n+x*Math.sin(f*Math.PI/5)],l=o(r,-.12,.014),a=o(r+1,-.12,.014),h=o(r,-.15,.039),c=o(r+1,-.15,.039),u=o(r,-.201,.044),d=o(r+1,-.201,.044);i.quad("metal",4809307,h,l,a,c),i.quad("metal",4809307,u,h,c,d)}i.rod("metal",$r,[t,e-.195,n],[t,e-.284,n],.0025,4,!1),i.quad("paint",13348238,[t+.008,e-.414,n+.016],[t+.049,e-.414,n+.021],[t+.02,e-.284,n+.004],[t-.021,e-.284,n]),i.face("paint",6444107,t+.007,e-.307,n+.008,.017,.006)}var j0=2368806,Xv=4538937;function gl(i,t){let{x:e,y:n,width:s,height:r,frame:o,cell:l,lattice:a=!1,door:h=!1,depth:c=0,sections:u=2,shade:d=!1,barred:f=!1,shutter:p=0}=t,m=a||h?"wood":"metal",g=n-r/2,y=n+r/2,S=e-s/2,b=s-.078,w=r-.074;if(i.box("paint",j0,e,n,c+.035,s+.052,r+.053,.088,{noBack:!0}),i.face("glass",16777215,e,n,c+.081,b,w,nn(l,4,4,.015)),l<8){let _=[16760179,16759928,16763785,16767915,16763015,16755300,16770750,16760963][l],v=[2.6,2.1,2.4,2.5,1.9,2.2,2.1,1.4][l];i.light(e,n,c+.294,_,Math.min(10,s*r*v)*(a?.8:1)*(1-p),5.2,{type:"window",direction:i.outward(.172),angle:1.465})}for(let _ of[-1,1]){let v=e+_*(s/2-.021),M=n+_*(r/2-.021);i.box(m,o,v,n,c+.081,.062,r+.025,.111),i.box(m,o,e,M,c+.086,s-.084,.063,.109),i.box(m,wt(o,1.12),v+_*.044,n,c+.027,.033,r+.084,.068),i.box(m,wt(o,.85),e,M+_*.04,c+.044,s+.094,.034,.099)}for(let _=1;_<u;_++){let v=e+b*(_/u-.5);i.box(m,o,v,n,c+.107,.044,w,.05),i.box(m,wt(o,.78),v-.024,n,c+.117,.019,w,.038)}if(a||h){let _=h?i.key%3===0?8:5:3,v=h?i.key%2===0?2:4:Math.max(3,Math.floor(r/.301));for(let M=0;M<u;M++){let T=e-b*.5+M*b/u;for(let A=1;A<_;A++)i.box(m,wt(o,h?.9:.76),T+b/u*A/_,n,c+.102,h?.023:.015,w,.031,{noBack:!0,noTop:!0,noBottom:!0})}for(let M=1;M<v;M++)i.box(m,o,e,n+w*(M/v-.5),c+.108,b,h?.029:.019,.035,{noBack:!0});if(h){i.box(m,wt(o,.93),e,g+.186,c+.126,s-.094,.286,.031);for(let T=1;T<u;T++)i.box(m,o,e+b*(T/u-.5),g+.181,c+.145,.05,.289,.027);let M=u===1?e+s*.31:e+.068;i.rod("metal",10390896,[M,n-.164,c+.199],[M,n+.098,c+.199],.016,8);for(let T of[n-.157,n+.091])i.rod("metal",8548692,[M,T,c+.105],[M,T,c+.199],.015,7,!1)}}else(r>1.31||i.key%3===1)&&i.box(m,o,e,g+r*.39,c+.106,s-.085,.037,.036),i.box("metal",wt(o,1.1),e,g-.034,c+.078,s+.206,.043,.19),i.box("metal",wt(o,.64),e,g-.053,c+.167,s+.202,.016,.018);if(d){let _=p*r;if(i.box("metal",o,e,y+.091,c+.126,s+.138,.146,.168),i.box("paint",j0,e,y+.024,c+.124,s+.109,.012,.141),_>.04){i.box("paint",wt(o,1.46),e,y-_*.5,c+.152,s-.017,_,.036);for(let v=0;v<_-.02;v+=.059)i.box("metal",wt(o,.79),e,y-v,c+.173,s-.023,.01,.009,{noBack:!0})}}if(f){let _=Math.max(3,Math.ceil(s/.126));for(let v=0;v<=_;v++)i.box("metal",o,S+s*v/_,n,c+.208,.017,r+.085,.02,{noBack:!0});for(let v of[-1,1]){i.box("metal",o,e,n+v*r*.364,c+.203,s+.128,.027,.039);for(let M of[-1,1])i.box("metal",o,e+M*(s+.08)/2,n+v*r*.364,c+.109,.026,.032,.202)}}}function Q0(i,t,e,n,s){for(let o of[e,e+.462]){i.box("metal",s,t,o,.329,n,.031,.034);for(let l of[-1,1])i.box("metal",s,t+l*n/2,o,.167,.029,.031,.339)}let r=Math.ceil(n/.103);for(let o=0;o<=r;o++)i.box("metal",s,t+n*(o/r-.5),e+.231,.326,.015,.47,.02)}function qv(i,t,e,n,s,r){for(let l of[-1,1]){let a=t+l*(n*.5-.19);i.box("metal",r,a,e+.879,s-.085,.042,1.816,.04),i.rod("metal",r,[a,e+1.745,s-.443],[a,e+1.745,s+.326],.022,7),i.rod("metal",r,[a,e+1.462,s-.087],[a,e+1.745,s+.251],.015,6,!1);for(let h=0;h<3;h++){let c=s+.237-.273*h;i.rod("paint",6711138,[a-.023,e+1.77,c],[a+.023,e+1.77,c],.035)}}let o=s-.036;i.rod("metal",13487037,[t-n/2-.115,e+1.79,o],[t+n/2+.116,e+1.79,o],.017,8);for(let l of[-1,1])i.rod("paint",5342603,[t+l*(n/2+.096),e+1.79,o],[t+l*(n/2+.123),e+1.79,o],.022,7);for(let l=0;l<i.key%3+2;l++){let a=t+n*.23+l*.096,h=e+1.712,c=l===0?6589351:11515309;i.tube("paint",c,[[a-.026,h+.086,o-.012],[a,h+.091,o+.021],[a,h,o+.021],[a+.189,h-.089,o+.026],[a-.175,h-.089,o+.015],[a,h,o+.021]],.005,4)}}function td(i,t,e,n,s,r,o=!1){i.box("paint",wt(r,.71),t,e-.061,s*.5,n+.08,.122,s+.02),i.box("metal",r,t,e-.102,s,n+.135,.14,.088),i.box("metal",wt(r,.7),t,e-.167,s+.05,n+.12,.025,.02);let l=wt(r,1.04),a=Math.max(2,Math.ceil(n/1.125));for(let c=0;c<=a;c++){let u=t+n*(c/a-.5);i.box("metal",l,u,e+.463,s,.05,1.022,.052),i.box("metal",wt(r,.78),u,e-.127,s*.5,.062,.105,s),i.rod("metal",wt(r,.82),[u,e-.478,.042],[u,e-.149,s-.143],.038,5)}for(let c of[e+.09,e+.913,e+.98]){i.box("metal",r,t,c,s,n+.084,.038,.06);for(let u of[-1,1])i.box("metal",r,t+u*n*.5,c,s*.5,.044,.038,s+.018)}let h=Math.ceil(n/.112);for(let c=1;c<h;c++)i.box("metal",l,t+n*(c/h-.5),e+.494,s,.019,.829,.021,{noBack:!0});if(o){i.box("paint",7960433,t,e+.456,s-.039,n,.716,.03);for(let c=0;c<=a;c++)i.box("metal",r,t+n*(c/a-.5),e+.456,s-.011,.035,.715,.036)}for(let c of[-1,1])for(let u=.135;u<s-.068;u+=.112)i.box("metal",r,t+c*n*.5,e+.5,u,.02,.843,.019);qv(i,t,e,n,s,r),$0(i,t,e,n,s)}function Kr(i,t,e,n,s){let r=e-s*.5,o=e+s*.5,l=Math.max(15,Math.round(s/.012));for(let u=0;u<l;u++)i.box("wood",wt(14988927,.63+i.r()*.53),t,r+s*u/l,.215+i.r()*.003,n,.01,.009,{noBack:!0,noBottom:!0,noTop:!0});let a=s<.52?.071:.057,h=Math.ceil(n/.179);for(let u=0;u<h;u++){let d=t+n*((u+.5)/h-.5);for(let f of[-1,1])i.box("wood",7493693,d+f*.006,e,.224,.005,s,.007,{noBack:!0});(u===0||u===h-1)&&(i.rod("wood",6968637,[d-.008,r,.222],[d+.008,r,.222],a+.004,10,!1),i.rod("metal",4472116,[d,o,.218],[d,o+.036,.055],.007,6,!1))}i.rod("wood",10979167,[t-n*.5,o,.218],[t+n*.5,o,.218],.019,7),i.rod("wood",12755573,[t-n*.5,r,.222],[t+n*.5,r,.222],a,12);for(let u of[-1,1]){let d=t+u*(n*.5+.002);i.rod("wood",7624247,[d,r,.222],[d+u*.004,r,.222],a*.47,9)}let c=t+n*.42;i.rod("wood",8942942,[c,r+.029,.218],[c+.024,r-.162,.242],.003,4),i.rod("wood",7361859,[c+.024,r-.162,.242],[c+.024,r-.201,.242],.009,6)}function ed(i,t,e,n,s,r){let o=s?"lamp":"paint",l=r?3749425:7893866,a=r?.144:.132,h=r?.305:.228;i.box("metal",Xv,t,e,n+.042,a+.031,h+.063,.075),i.box(o,16116687,t,e,n+.123,a,h,.111);for(let c of[-1,1])i.box("metal",l,t,e+c*(h*.5+.009),n+.117,a+.025,.021,.162),i.box("metal",l,t+c*a*.48,e,n+.176,.011,h,.011),r&&i.box("metal",l,t,e+c*h*.257,n+.182,a,.013,.012);s&&i.light(t,e,n+.291,16760697,r?10:7.8,4.27,{type:"porch",glow:.071})}var xl=3290680,nd=11972513,ui=6710373;function vl(i){return[3,6,8,13,15,16,19].includes(i.key)}function Yv(i,t,e,n){let s=[12829369,12631466,11842990][i.key%3],r=.793,o=.571,l=.302,a=.224;for(let p of[-1,1]){let x=t+p*.245;n?(i.box("metal",ui,x,e-o*.5-.029,a,.057,.061,.377),i.box("metal",ui,x,e-.104,.049,.063,o+.364,.078),i.rod("metal",ui,[x,e-.522,.048],[x,e-.328,a+.136],.023,5),i.rod("metal",9474441,[x,e-.516,.084],[x,e-.516,.108],.018,6)):(i.box("concrete",12039593,x,.049,a,.109,.094,.344),i.box("paint",xl,x,.105,a,.081,.027,.293))}i.box("paint",s,t,e,a,r,o,l,{low:.76}),i.box("paint",wt(s,.93),t,e+o/2+.011,a,r+.023,.025,l+.02);let h=a+l/2,c=t-.09;i.face("enamel",16777215,c,e,h+.004,.533,.533,nn(48+i.key%2)),i.box("paint",wt(s,.9),t+.286,e,h+.003,.188,o-.014,.016),i.box("paint",wt(s,.49),t+.184,e,h+.013,.006,o-.031,.006),i.face("enamel",15723491,t+.273,e-.047,h+.015,.131,.157,nn(47)),i.box("paint",3625835,t+.275,e+.194,h+.015,.118,.032,.004);for(let p of[-1,1]){for(let m of[-1,1])i.rod("metal",8223346,[t+p*.369,e+m*.238,h+.008],[t+p*.369,e+m*.238,h+.017],.009,6);let x=p*.177;i.rod("metal",s,[c-.17,e+x,h+.013],[c+.17,e+x,h+.013],.006,6),i.rod("metal",s,[c+x,e-.17,h+.013],[c+x,e+.17,h+.013],.006,6);for(let m=1;m<=6;m++){let g=.024*m,y=Math.sqrt(.243**2-g**2);i.rod("paint",s,[c+g*p,e-y,h+.012],[c+g*p,e+y,h+.012],.0024,4,!1)}}i.rod("metal",s,[c,e,h+.007],[c,e,h+.016],.039,12);for(let p=0;p<20;p++)i.box("paint",wt(s,.47),t-r*.5-.002,e-.215+p*.021,a,.006,.008,.201);i.box("paint",wt(s,.92),t+r*.5+.029,e-.141,a-.039,.062,.196,.135);let u=Math.sign(t),d=t+u*.643,f=t+u*.712;i.tube("paint",nd,[[t+.426,e-.142,a-.057],[t+.496,e-.142,a-.057],[t+.543,e-.177,.099],[t+.543,e-.239,.072],[d,e-.252,.072],[d,e+.427,.072],[d,e+.447,.025]],.027,7),i.rod("paint",8947839,[d,e+.447,.015],[d,e+.447,.064],.056),i.tube("paint",wt(nd,.73),[[t+.422,e-.198,a-.037],[t+.482,e-.198,a-.037],[t+.486,e-.288,.117],[f,e-.297,.117],[f,.067,.117],[f,.041,.271]],.013,6);for(let p=.37;p<e-.27;p+=.73)i.box("metal",ui,f,p,.074,.034,.022,.126)}function Zv(i,t,e){let n=i.key%3===0?8881528:11448232;i.box("paint",5724501,t,e,.048,.282,.444,.087),i.box("paint",n,t,e,.122,.266,.429,.106),i.box("paint",wt(n,1.04),t,e+.226,.114,.308,.036,.189),i.box("paint",xl,t,e+.049,.184,.174,.149,.024),i.rod("metal",7566965,[t,e+.045,.187],[t,e+.045,.21],.078,12),i.rod("paint",14210761,[t,e+.045,.21],[t,e+.045,.218],.063,12),i.box("paint",3553337,t,e+.047,.222,.087,.034,.012);for(let s=0;s<5;s++)i.box("paint",13092274,t-.033+s*.016,e+.05,.229,.009,.014,.003);i.face("enamel",16777215,t,e-.114,.178,.117,.059,nn(47));for(let s of[-1,1])i.rod("paint",n,[t+s*.082,e-.311,.093],[t+s*.082,e-.202,.093],.025),i.tube("paint",n,[[t+s*.082,e-.305,.093],[t+s*.082,e-.377,.093],[t+s*.082,e-.413,.018]],.016,6)}function Jv(i,t){let{width:e,base:n,mode:s,projection:r,gutter:o,lower:l}=t,a=i.key%3===2?-1:1,h=a*(e*.5-.146),c=a*(e*.5+.446),u=n-.083,d=s==="front",f=d?[c,u,.171]:[h,u,r+.064],p=d?[h,u-.411,.171]:[h,u-.427,.127],x=p[2],m=[f,[f[0],u-.131,f[2]],p,[h,.144,x],[h,.071,x+.088],[h,.056,x+.264]];i.tube("paint",o,m,.039,9),i.rod("paint",o,f,[f[0],u-.107,f[2]],.071,10),i.rod("paint",wt(o,.59),[h,.056,x+.265],[h,.056,x+.273],.033,8);for(let g=.413;g<n-.376;g+=1.275)i.rod("metal",ui,[h,g-.021,x],[h,g+.021,x],.045,9,!1),i.box("metal",ui,h,g,x*.5-.012,.028,.027,x-.01);if(l){let g=l.x+a*(l.w*.5-.174),y=l.y-.086,S=l.projection+.072;if(Math.abs(h-g)<1.9)i.tube("paint",o,[[g,y,S],[g,y-.091,S],[g,y-.301,x],[h,y-.367,x]],.031,8);else{let b=g+a*.184;i.tube("paint",o,[[g,y,S],[g,y-.132,S],[b,y-.391,.134],[b,.212,.134],[b,.056,.247]],.032,8)}i.rod("paint",o,[g,y,S],[g,y-.058,S],.05)}}function $v(i,t){let e=i.serviceX,n=4.65;i.box("metal",ui,e,n,.044,.072,.118,.089),i.rod("metal",xl,[e,n,.013],[e,n,.152],.022),i.rod("paint",10725020,[e,n-.04,.111],[e,n+.034,.111],.038);let s=-t/2+.255,r=i.key%2?1.77:1.518,o=i.doorX<0?t*.5-.489:s+.13;i.tube("paint",xl,[[e,n,.111],[e+.042,n-.083,.139],[e+.032,n-.195,.121],[s,n-.31,.098],[s,2.707,.098],[o,2.707,.098],[o,r+.224,.098]],.014,6);for(let l=2.327;l<4.319;l+=.858)i.box("metal",ui,s,l,.077,.032,.017,.106);Zv(i,o,r)}function id(i,t){if(Jv(i,t),$v(i,t.width),i.key%5!==0||vl(i)){let e=i.doorX>0?-t.width*.5+1.059:t.width*.5-1.171,n=vl(i);Yv(i,e,n?t.entry==="long"?3.243:3.119:.404,n)}}function sd(i,t,e,n){let s=t*.266,r=-e*.497,o=n+2.403;i.rod("metal",ui,[s,n-.052,r],[s,o+.078,r],.023,7),i.rod("metal",11053737,[s-.134,o,r-.793],[s+.134,o,r+.793],.018,6);for(let l=0;l<11;l++){let a=s+(l-5)*.026,h=r+(l-5)*.151,c=.325-l*.013;i.rod("metal",11317420,[a-c,o,h+.052],[a+c,o,h-.052],.009,5,!1)}for(let l of[-1,1])i.rod("metal",ui,[s,n+.605,r+l*1.046],[s,o-.608,r],.011,5,!1)}var rd=[[5.59,"side","sugi","tile","rail","0101"],[5.95,"hip","render","steel","balcony","1010"],[5.51,"side","beam","long","rail","1110"],[5.86,"front","sugi","long","none","1101"],[6.24,"hip","render","steel","balcony","0101"],[5.68,"front","timber","tile","rail","1000"],[5.49,"side","beam","long","none","0110"],[6.09,"side","render","steel","balcony","1011"],[5.81,"hip","sugi","tile","rail","0100"],[5.53,"front","beam","tile","none","1101"],[5.71,"side","timber","long","rail","0110"],[6.07,"hip","render","steel","balcony","1010"],[5.48,"side","beam","long","none","0101"],[5.75,"front","timber","tile","rail","1100"],[6.14,"side","render","steel","balcony","1011"],[5.51,"hip","sugi","long","rail","0100"],[5.73,"side","beam","tile","none","1110"],[5.97,"front","sugi","tile","balcony","1001"],[5.36,"side","timber","long","rail","0110"],[5.82,"hip","render","steel","none","1001"],[5.47,"front","beam","long","rail","0110"],[6.13,"side","render","tile","balcony","1101"]],od=[14274488,12632506,15785928,13877928,14867402,13881543,11975090],ad=[8872781,7819838,7885890,7754042,6441533,9333070],ld=[5988969,6910071,5463141,6382184,5792625,6972768,5329492],cd=[6249557,8882308,5460822,6446677,4802119],hd=12368046;function Kv(i,t,e,n,s){for(let r of[-1,1]){let o=r*(t*.5+.013);for(let l=0;l<2;l++){let a=-(.185+l*.281)*e,h=n+1.385,c=l===0?1.27:.785,u=l===0?1.076:.682,d=h-u/2,f=h+u/2,p=l===0&&i.key%4===0?4:8+Math.floor(i.r()*8);i.quad("glass",16777215,[o,d,a+r*c*.5],[o,d,a-r*c*.5],[o,f,a-r*c*.5],[o,f,a+r*c*.5],nn(p,4,4,.02));let x=o+r*.012;for(let m of[-1,1])i.box("metal",s,x,h+m*u*.5,a,.089,.059,c+.093),i.box("metal",s,x,h,a+m*c/2,.081,u,.053);i.box("metal",s,x,h,a,.072,u,.035),i.box("metal",s,o+r*.088,f+.095,a,.247,.057,c+.214)}}}function jv(i,t){let{width:e,depth:n,floor:s,base:r,wall:o,timber:l,finish:a,frame:h}=t,c=r+t.pitch*(t.mode==="front"?.377:t.projection)-.078,u=.325;if(i.box("concrete",hd,0,.165,-n/2,e+.044,.34,n+.06,{uv:i.wallUV(0,.165,e,.34,.34),low:.49,noBottom:!0}),i.box("plaster",o,0,(u+c)*.5,-n/2,e,c-u,n,{uv:i.wallUV(0,(u+c)*.5,e,c-u,c,5.1),low:.69,high:.89,noBottom:!0}),i.box("metal",wt(h,.82),0,.349,.034,e+.09,.047,.096),i.box("wood",l,0,s-.052,.021,e+.053,.108,.073),a==="sugi"||a==="beam"||a==="timber"){let p=a==="timber"?c:a==="beam"?1.127:s-.12;if(a==="sugi"){let x=Math.ceil((p-.364)/.158);for(let m=0;m<x;m++){let g=(p-.364)/x,y=wt(l,.79+i.r()*.3);i.box("wood",y,0,.364+g*(m+.5),.016,e-.045,g-.003,.039+m%2*.005,{low:.76,high:.96,noBack:!0})}}else{let x=Math.ceil(e/.168),m=e/x;for(let g=0;g<x;g++){let y=(g+.5)*m-e*.5,S=wt(l,.66+i.r()*.61);i.box("wood",S,y,(.364+p)/2,.019,m-.005,p-.364,.042,{low:.59,high:.87,noBack:!0})}}i.box("wood",wt(l,.79),0,p,.04,e,.041,.067)}if(a==="beam"){for(let f of[2.229,s+.117,s+2.085,c-.084])i.box("wood",l,0,f,.021,e+.008,.103,.08);for(let f=1;f<6;f++)i.box("wood",l,e*(f/6-.5),s+(c-s)/2,.018,.097,c-s,.083)}for(let f of[-1,1]){let p=f*(e/2-.039);a!=="render"&&(i.box("wood",l,p,(c+.34)/2,.004,.119,c-.34,.128),i.box("wood",l,p,s-.047,-n*.5,.135,.112,n+.072)),i.box("paint",h,p,c-.085,-n*.5,.14,.164,n+.071);for(let x=0;x<2;x++){let m=p-f*(.529+x*1.871);i.box("concrete",7697776,m,.147,.036,.348,.142,.054),i.face("enamel",8750973,m,.147,.066,.328,.113,nn(50))}}Kv(i,e,n,s,h)}function Qv(i,t,e,n){let s=e+.381,r=.581;i.box("concrete",hd,t,.112,r*.5,s,.224,r,{low:.68}),i.box("concrete",wt(n,.87),t,.067,r+.114,s+.116,.134,.247,{low:.68});for(let[x,m,g,y]of[[r*.5,.224,r,s],[r+.116,.134,.248,s+.116]]){let S=Math.ceil(y/.308),b=y/S;for(let w=0;w<S;w++)i.box("concrete",wt(n,.86+.22*i.r()),t-y*.5+b*(w+.5),m+.008,x,b-.004,.016,g+.011,{noBottom:!0})}let o=1.089,l=i.outer+.12,a=[-1,1].map(x=>i.world([t+x*o*.5,.036,.795]));i.boundary=!0;let h=[-1,1].map(x=>i.world([i.gateX+x*o*.5,.014,l]));i.boundary=!1;let c=Math.max(2,Math.round((l-.811)/.299)),u=(x,m)=>{let g=a[0],y=a[1],S=h[0],b=h[1];return[0,1,2].map(w=>(g[w]+(y[w]-g[w])*x)*(1-m)+(S[w]+(b[w]-S[w])*x)*m)},d=[.261,.318,.538,.48],f=[h[0],h[1],a[1],a[0]];i.batch.add("concrete",wt(n,.37),f,d);for(let x=0;x<4;x++){let m=f[x],g=f[(x+1)%4];i.batch.add("concrete",wt(n,.69),[[m[0],-.008,m[2]],[g[0],-.008,g[2]],g,m],d)}let p=(x,m)=>{let g=u(x,m);return g[1]+=.004,g};for(let x=0;x<c;x++)for(let m=0;m<4;m++){let g=m/4+.002,y=x/c+.003,S=(m+1)/4-.002,b=(x+1)/c-.003;i.batch.add("concrete",wt(n,.82+i.r()*.26),[p(g,b),p(S,b),p(S,y),p(g,y)],[.17+g*.36,.303+y*.193,.17+S*.36,.303+b*.193])}}function t_(i,t){let{width:e,timber:n,finish:s,entry:r,lit:o,frame:l}=t,a=s!=="render",h=a?1.633:1.168,c=Math.sign(i.gateX),u=c*Math.min(Math.abs(i.gateX),e*.5-h*.5-.439);i.doorX=u;let d=a?n:l;Qv(i,u,h,a?11905684:11249825),J0(i,u,h),gl(i,{x:u,y:1.216,width:h,height:1.95,door:!0,lattice:a,sections:a?2:1,depth:.019,frame:d,cell:o[0]==="1"?i.key%2?5:3:9});for(let x of[-1,1])i.box(a?"wood":"paint",d,u+x*(h*.5+.073),1.227,.061,.116,2.067,.168);i.box(a?"wood":"paint",d,u,2.244,.065,h+.269,.129,.19);let f=u-c*(h*.5+.24);if(ed(i,f,1.971,.033,o[0]==="1"||i.key%4===0,a),i.key%3===0&&(i.box("paint",5263694,f,1.388,.084,.109,.163,.077),i.face("enamel",16777215,f,1.388,.129,.102,.154,nn(44))),r==="long")t.lower={x:0,w:e+.274,y:2.543,projection:.851+i.r()*.184};else{let x=h+.81,m=c*Math.min(Math.abs(u),e*.5-x*.5+.037);t.lower={x:m,w:x,y:2.505,projection:a?1.002:.822}}let p=t.lower;k0(i,p.x,p.w,p.y,p.projection,r==="steel"?.156:.313,r==="steel"?l:t.tile,n,t.gutter,r==="steel"),[2,3,7,12,15,17,20].includes(i.key)&&K0(i,u-c*(h*.5-.132),p.y-.111,p.projection-.091)}function e_(i,t){let{width:e,timber:n,lit:s,finish:r,entry:o,frame:l}=t,a=r==="beam"||r==="timber",h=Math.sign(i.doorX),c=r==="beam",u=c?2.945:r==="render"?2.19:2.634,d=-h*(e*.5-u*.5-.666),f=c?1.694:1.241,p=c?.467:.916,x=s[1]==="1"?[1,0,2,3,7,5][i.key%6]:[8,10,12,14][i.key%4];if(gl(i,{x:d,y:p+f/2,width:u,height:f,frame:a?n:l,cell:x,lattice:a,sections:u>2.56?4:2,barred:!a&&i.key%3!==0,shade:!a&&i.key%3===0,shutter:s[1]==="1"?.084:.459}),o!=="long"){let m=i.key%3===0?6648684:l;i.box("metal",m,d,2.398,.252,u+.312,.072,.571),i.box("paint",wt(m,.73),d,2.367,.524,u+.318,.089,.052);for(let g of[-1,1]){let y=d+g*u*.49;i.rod("metal",l,[y,2.275,.114],[y,2.376,.457],.021,5)}}[3,5,12,18].includes(i.key)&&Kr(i,d+u*.256,1.752,u*.446,.908),[2,15,17].includes(i.key)&&Kr(i,d-u*.18,2.117,u*.539,.293)}function n_(i,t){let{width:e,finish:n,rail:s,lit:r,frame:o,timber:l,floor:a}=t,h=n==="beam",c=s==="balcony",u=e*.5,d=(i.r()-.5)*.454;for(let f=0;f<2;f++){let p=f===0?-1:1,x=f===i.key%2,m=x?Math.min(2.627,e*.5-.831):Math.min(1.727,e*.5-1.153),g=p*e*.235+d,y=vl(i)&&p===-Math.sign(i.doorX),S=y?.96:c&&x?1.877:x?1.386:1.108,b=a+2.075-S*.5,w=r[f+2]==="1",_=w?[1,2,3,4,0,7][(i.key+f)%6]:[9,11,13,14,15][(i.key+f)%5],v=h?l:o,M=!(h||n==="timber")&&(!x||i.key%2===0);if(gl(i,{x:g,y:b,width:m,height:S,frame:v,cell:_,lattice:h,sections:m>2.4?4:2,shade:M,shutter:w?.04:i.key%3===0?.801:.191}),!y&&(s==="rail"||s==="none"&&x&&i.key%2===0)&&Q0(i,g,b-S/2-.047,m+.155,v),M&&x&&g+m/2+.24<u-.3&&i.box("metal",v,g+m*.5+.165,b,.077,.198,S+.087,.136),!c&&[2,8,16].includes(i.key)&&!x&&Kr(i,g,b+S*.131,m*.945,S*.758),x&&[3,7,10,14,18].includes(i.key)){let T=i.key===14?.498:.306;Kr(i,g-p*m*.238,b+S*.5-T*.5+.046,m*.469,T)}}if(c){let f=i.key%3===0?.787:.654,p=e*(i.key%2?.791:.724),x=(i.key%2===0?-1:1)*.269;td(i,x,a+.118,p,f,o,i.key%4===1)}}function _l(i,t=O0(i)){let e=new fl(i.scene,t);for(let n of i.plots){let s=new pl(i,n,e),[r,o,l,a,h,c]=rd[s.key%rd.length],u={width:s.shellWidth,depth:6.754+s.r()*1.923,base:r,mode:o,finish:l,entry:a,rail:h,lit:c,floor:2.737+(r-5.36)*.292,projection:.574+s.r()*.191,pitch:.336+s.r()*.123,wall:od[s.key%od.length],timber:ad[(s.key+2)%ad.length],frame:cd[s.key%cd.length],tile:ld[(s.key*3+1)%ld.length],gutter:[5657680,6641996,5856094,8420722,4736580][s.key%5]};jv(s,u),z0(s,u),t_(s,u),e_(s,u),n_(s,u),id(s,u),[1,3,7,14,16,19].includes(s.key)&&sd(s,u.width,u.depth,u.base),q0(s),(s.index%3===2||s.index===10)&&e.flush((s.side<0?"W ":"E ")+s.index)}return e.flush("outer"),t}var jr=new O;function Wn(i,t,e,n,s,r){let o=2*Math.PI*s/4,l=Math.max(r-2*s,0),a=Math.PI/4;jr.copy(t),jr[n]=0,jr.normalize();let h=.5*o/(o+l),c=1-jr.angleTo(i)/a;return Math.sign(jr[e])===1?c*h:l/(o+l)+h+h*(1-c)}var yl=class i extends Gn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let a=new O,h=new O,c=new O(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,x=new O,m=.5/o;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(a.fromArray(u,g),h.copy(a),h.x-=Math.sign(h.x)*m,h.y-=Math.sign(h.y)*m,h.z-=Math.sign(h.z)*m,h.normalize(),u[g+0]=c.x*Math.sign(a.x)+h.x*r,u[g+1]=c.y*Math.sign(a.y)+h.y*r,u[g+2]=c.z*Math.sign(a.z)+h.z*r,d[g+0]=h.x,d[g+1]=h.y,d[g+2]=h.z,Math.floor(g/p)){case 0:x.set(1,0,0),f[y+0]=Wn(x,h,"z","y",r,n),f[y+1]=1-Wn(x,h,"y","z",r,e);break;case 1:x.set(-1,0,0),f[y+0]=1-Wn(x,h,"z","y",r,n),f[y+1]=1-Wn(x,h,"y","z",r,e);break;case 2:x.set(0,1,0),f[y+0]=1-Wn(x,h,"x","z",r,t),f[y+1]=Wn(x,h,"z","x",r,n);break;case 3:x.set(0,-1,0),f[y+0]=1-Wn(x,h,"x","z",r,t),f[y+1]=1-Wn(x,h,"z","x",r,n);break;case 4:x.set(0,0,1),f[y+0]=1-Wn(x,h,"x","y",r,t),f[y+1]=1-Wn(x,h,"y","x",r,e);break;case 5:x.set(0,0,-1),f[y+0]=Wn(x,h,"x","y",r,t),f[y+1]=1-Wn(x,h,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Ee=(i=0,t=0,e=0)=>new O(i,t,e),ir=i=>i.isVector3?i:Ee(...i),Ot=Math.PI,jt=(i,t=.68,e=0,n={})=>new Fe({color:i,roughness:t,metalness:e,...n}),nr=(i,t)=>jt(3156507,.28,.04,{emissive:i,emissiveIntensity:t});function Qr(i,t,e){let n=new Uint8Array(i*t*4);for(let r=0;r<t;r++)for(let o=0;o<i;o++){let l=(o+.5)/i,a=(r+.5)/t,h=4*(r*i+o),c=Math.round(255*ze.clamp(e(l,a),0,1));n[h]=n[h+1]=n[h+2]=c,n[h+3]=255}let s=new Xe(n,i,t);return s.magFilter=de,s.minFilter=Ye,s.generateMipmaps=!0,s.needsUpdate=!0,s}function ce(i,t=0,e=0,n=0){let s=new Rn;return i.add(s),s.position.set(t,e,n),s}function Xn(i,t,e,n=0,s=0,r=0){let o=new me(t,e);return o.position.set(n,s,r),i.add(o),o}var i_=new Gn,s_=Ee(0,1,0),ud=new Map,sh=new Map;function vt(i,t,e,n,s,r,o,l,a=0,h=1){if(a){let u=Math.min(a,.475*Math.min(r,o,l));return Xn(i,new yl(r,o,l,h,u),t,e,n,s)}let c=Xn(i,i_,t,e,n,s);return c.scale.set(r,o,l),c}function ne(i,t,e,n,s,r,o,l=10,a=r,h=!1){let c=[l,a/r,h].join("/"),u=ud.get(c);u||(u=new ss(a/r,1,1,l,1,h),ud.set(c,u));let d=Xn(i,u,t,e,n,s);return d.scale.set(r,o,r),d}function Ct(i,t,e,n,s,r=7,o=!1){e=ir(e),n=ir(n);let l=n.clone().sub(e),a=e.clone().lerp(n,.5),h=ne(i,t,a.x,a.y,a.z,s,Math.max(1e-5,l.length()),r,s,o);return h.quaternion.setFromUnitVectors(s_,l.normalize()),h}function Ue(i,t,e,n,s,r,o,l,a=14,h=8){let c=`${a}/${h}`;sh.has(c)||sh.set(c,new os(1,a,h));let u=Xn(i,sh.get(c),t,e,n,s);return u.scale.set(r,o,l),u}function sn(i,t,e,n,s,r,o,l=24,a=6,h=2*Ot){return Xn(i,new Pr(r,o,a,l,h),t,e,n,s)}function Xi(i,t,e,n,s,r,o=24){return Xn(i,new Cr(r.map(([l,a])=>new rt(l,a)),o),t,e,n,s)}function ie(i,t,e,n,s=12,r=6,o=!1){let l=new Fi(e.map(ir),o);return Xn(i,new Gs(l,s,n,r,o),t)}function Un(i,t,e,n,s,r,o=0,l=15){e=ir(e),n=ir(n);let a=e.clone().lerp(n,.5).add(Ee(o*2,-r*2,0)),h=new rs(e,a,n);return Xn(i,new Gs(h,l,s,5,!1),t),c=>h.getPoint(c)}function Fn(i,t,e,n,s,r=!1){let o=[],l=[],a=[];for(let c=0;c<=n;c++)for(let u=0;u<=e;u++){let d=u/e,f=c/n,p=ir(s(d,f));if(o.push(p.x,p.y,p.z),l.push(d,f),u===e||c===n)continue;let x=c*(e+1)+u,m=x+e+1;r?a.push(x,m,x+1,x+1,m,m+1):a.push(x,x+1,m,x+1,m+1,m)}let h=new _e;return h.setIndex(a),h.setAttribute("position",new Ut(o,3)),h.setAttribute("uv",new Ut(l,2)),h.computeVertexNormals(),Xn(i,h,t)}function dd(i){let t=nr(16761976,4.27);return t.emissiveMap=Qr(256,64,(e,n)=>(.244+.731*Math.exp(-((n-.386)**2)*13))*(.9+.1*Math.cos(88*Ot*e))),{black:jt(1579547,.56,.18),seam:jt(1053721,.83),rubber:jt(2302759,.86),wire:jt(2368546,.53,.18),enamel:jt(3426120,.43,.42),iron:jt(5592403,.48,.54),zinc:jt(8948099,.52,.54),steel:jt(10921373,.32,.7),chrome:jt(12567745,.19,.84),bronze:jt(8611915,.47,.44),rust:jt(7817264,.77,.21),orange:jt(14046754,.46,.18),cream:jt(14998986,.39,.17),porcelain:jt(12831681,.31,.05),oxide:jt(10657168,.67,.23,{map:i.tex("metal"),normalMap:i.normal("metal"),normalScale:new rt(.29,.29)}),lamp:nr(16756565,8.5),lampGlass:t,lampLip:nr(16425816,1.25)}}function fd(i,t){let e=i.rng(70915),n=document.createElement("canvas");n.width=2048,n.height=1024;let s=n.getContext("2d"),r={},o="#e9e5d8",l="#1c2727",a="#114576",h="#aa2822";function c(_,v,M,T,A){s.fillStyle=A,s.fillRect(_,v,M,T)}function u(_,v,M,T){s.beginPath(),s.arc(_,v,M,0,2*Ot),s.fillStyle=T,s.fill()}function d(_,v,M,T,A,I=700,L=500){s.fillStyle=A,s.font=`${I} ${T}px "Yu Gothic","Meiryo","Noto Sans CJK JP",sans-serif`,s.textBaseline="middle",s.textAlign="center",s.fillText(_,v,M,L)}function f(_,v,M,T,A,I){[..._].forEach((L,P)=>{d(L,v,M+P*A,T,I)})}function p(_,v,M,T,A,I,L,P=.9){r[_]=[v+2,M+2,T-4,A-4],s.save(),s.translate(v,M),s.beginPath(),s.rect(0,0,T,A),s.clip(),c(0,0,T,A,I),L(T,A);for(let C=0;C<T*A*.018*P;C++){let N=e()<.035;s.globalAlpha=(.025+e()*.19)*P,c(e()*T,e()*A,.4+e()*2.9,N?e()*33:e()*1.7,e()<.55?"#3b2111":"#fbfaeb")}for(let C=0;C<(T+A)*.08*P;C++)s.globalAlpha=e()*.6*P,c(e()<.5?e()*4:T-e()*5,e()*A,e()*7,e()*23,"#604633");s.restore()}let x=(_,v)=>{u(_,v+1,4,"#653d28"),u(_,v,3,"#9b9e8d"),u(_-1,v-1,1,"#eee8c2")};p("clinic",0,0,166,784,o,(_,v)=>{c(6,6,_-12,v-12,a),c(8,108,_-16,434,o),d("\u773C \u79D1",83,58,50,o),f("\u82E5\u8449\u533B\u9662",83,163,85,107,l),c(8,542,_-16,112,h),d("\u2191",83,592,92,o),c(8,654,_-16,48,o),d("\u3053\u306E\u5148",83,679,34,l),d("\u4E8C\u4E01\u76EE",83,741,35,o),x(83,99),x(83,766)}),p("safety",176,0,168,746,"#ece3ad",(_,v)=>{c(0,0,_,88,"#13705c"),d("\u901A\u5B66\u8DEF",84,46,43,o),f("\u3068\u3073\u3060\u3057",84,140,68,77,l),f("\u6CE8\u610F",84,481,87,102,h),c(0,660,_,86,"#13705c"),d("\u753A\u5185\u4F1A",84,700,34,o),x(84,17),x(84,v-14)}),p("mirror",354,0,156,490,o,(_,v)=>{c(0,0,_,8,h),c(0,v-8,_,8,h),d("\u25B2",78,78,94,h),f("\u6CE8\u610F",78,212,105,143,l),x(78,18),x(78,v-18)}),p("address",520,0,170,550,"#0e555d",(_,v)=>{s.strokeStyle=o,s.lineWidth=3,s.strokeRect(7,7,_-14,v-14),f("\u82E5\u8449\u4E8C\u4E01\u76EE",85,61,64,71,o),c(15,401,_-30,2,o),d("17",85,460,89,o),x(85,17),x(85,v-17)}),p("tag",0,794,298,211,"#e1e3d6",_=>{c(12,13,_-24,48,"#2a393e"),d("\u82E5\u8449\u652F  12",149,35,34,o),d("204  8",149,109,66,l),c(14,150,_-28,3,l),d("N  65-42",149,180,28,l),x(15,105),x(_-15,105)});for(let _=0;_<12;_++)p(`tag${_}`,_<6?604:1170,563+_%6*68,88,60,"#dbddd4",()=>{c(4,4,80,14,"#273b3e"),d(`\u82E5\u8449\u652F ${9+_}`,44,11,11,o),d(`20${_%7} ${_+4}`,44,31,20,l),d(`N  65-${39+_}`,44,49,10,l),u(5,30,1.3,"#635342"),u(83,30,1.3,"#635342")},.45);p("hydrant",369,559,227,227,"#ac2218",()=>{u(113.5,113.5,113,o),u(113.5,113.5,108,"#b0211a"),d("FIRE HYDRANT",113,66,19,o,700,174),d("\u6D88\u706B\u6813",113,127,61,o,750,186),x(113,28),x(113,199)},.53),p("phone",307,801,270,192,"#445056",_=>{d("\u96FB  \u8A71",135,34,35,o),c(23,61,_-46,2,o),d("4-23",135,112,62,o),d("WAKABA",135,165,21,o),x(14,95),x(_-14,95)}),p("bike",711,0,448,158,o,_=>{d("\u81EA\u8EE2\u8ECA\u3092\u9664\u304F",_/2,80,62,l,600,388),x(17,79),x(_-17,79)},.48),p("plate",712,168,541,269,"#e9b632",(_,v)=>{s.strokeStyle="#c1890e",s.lineWidth=5,s.strokeRect(7,7,_-14,v-14),d("\u591A \u6469  5 8 0",_*.5,55,47,l),d("\u306A",58,163,57,l),d("27-36",304,166,141,l,600,414),x(71,46),x(_-71,46)},.29),p("zone",712,450,448,486,"#edecdc",(_,v)=>{c(0,0,_,72,"#196558"),d("\u751F\u6D3B\u9053\u8DEF",_/2,38,48,o),d("\u6700\u5F90\u884C",_/2,164,92,h),d("\u3053\u3069\u3082",_/2,266,72,l),d("\u98DB\u51FA\u3057\u6CE8\u610F",_/2,351,64,l),c(0,v-66,_,66,"#196558"),d("\u82E5\u8449\u753A\u5185\u4F1A",_/2,v-32,32,o),x(15,14),x(_-15,14),x(15,v-14),x(_-15,v-14)}),p("sleeve",1270,0,768,982,"#242828",(_,v)=>{for(let M=0;M<8;M++){let T=M*96;c(T,5,3,v,"#17171b"),c(T+4,0,2,v,"#444a46");for(let A of[42,212,797])c(T+12,A,70,111,"#ce9e2e"),c(T+15,A+4,64,102,"#e8ae29"),c(T+16,A+5,59,3,"#e8c952");for(let A=0;A<14;A++)c(T+12+A*5,360,3,392,"#333439")}for(let M=0;M<100;M++)s.globalAlpha=e()*.14,c(e()*_,e()*350,1+e()*12,e()*470,"#301a09");s.globalAlpha=1},1.25);let m=new Cn(n);m.colorSpace=Le,m.anisotropy=8;let g=jt(16777215,.53,.07,{map:m});function y(_,v,M,T,A=0,I=0){let[L,P,C,N]=r[v],B=Fn(_,g,I?24:1,1,(q,V)=>{let U=(q-.5)*I;return I?[A*Math.sin(U),T*(V-.5),A*Math.cos(U)]:[M*(q-.5),T*(V-.5),A]}),z=B.geometry.attributes.uv;for(let q=0;q<z.count;q++)z.setXY(q,(L+C*z.getX(q))/n.width,1-(P+N*(1-z.getY(q)))/n.height);return z.needsUpdate=!0,B}function S(_,v,M,T){return vt(_,t.zinc,0,0,0,M+.008,T+.008,.016,.004),y(_,v,M,T,.0086)}function b(_,v,M,T,A,I,L){let P=ce(_,0,I,0);if(P.rotation.y=v,y(P,M,T,A,L,T/L),M!=="sleeve")for(let C of[-1,1])ne(P,t.iron,0,C*(A*.46),0,L-.003,.016,24,L-.003,!0)}function w(_,v,M){let[T,A,I,L]=r[v],P=Fn(_,g,42,1,(B,z)=>{let q=B*Ot*2,V=M*(1-.999*z);return[V*Math.cos(q),V*Math.sin(q),.011]}),{uv:C,position:N}=P.geometry.attributes;for(let B=0;B<C.count;B++)C.setXY(B,(T+.5*I*(1+N.getX(B)/M))/n.width,1-(A+.5*L*(1-N.getY(B)/M))/n.height);return P}return{put:y,panel:S,onPole:b,round:w}}var or=[-1.18,1.18],xn=[-1,1],Mn=(i,t,e)=>i+(t-i)*e,Sl=.19,to=.324,di=1.521,r_=.895,Qn=i=>r_-.049*Math.max(0,(i-.76)/.893)**1.28,o_=i=>.724-.146*(i-.52)**2,jn=(i,t)=>o_(t)+.007*Math.exp(-32*(Math.abs(i)-1.18)**2)+.006*Math.exp(-230*(t-.669)**2)-.005*Math.exp(-54*(t-.393)**2),a_=i=>Sl+.421*Math.sqrt(Math.max(0,1-i*i)),Ml=(i,t)=>Qn(i)+.017*(1-t*t);function l_(i,t,e){let n=e.trim;for(let s of or)for(let r of xn){let o=ce(i,r*.639,.277,s);o.rotation.z=-r*Ot*.5,Xi(o,t.rubber,0,0,0,[[.166,-.077],[.219,-.08],[.252,-.073],[.273,-.062],[.277,-.051],[.277,.051],[.273,.062],[.251,.073],[.223,.081],[.177,.079],[.166,.077],[.166,-.077]],36);for(let l of[-.035,0,.035])ne(o,t.seam,0,l,0,.2773,.005,36,.2773,!0);for(let[l,a]of[[.183,.003],[.237,.0023],[.247,.0016]])sn(o,t.black,0,.077-(l>.235?.003:0),0,l,a,30,4).rotation.x=.5*Ot;Xi(o,n,0,0,0,[[.001,.074],[.064,.074],[.108,.066],[.136,.055],[.16,.061],[.171,.075],[.179,.075],[.179,.056]].reverse(),32),sn(o,t.chrome,0,.077,0,.173,.006,34).rotation.x=.5*Ot,ne(o,t.black,0,.072,0,.073,.018,22),ne(o,n,0,.079,0,.062,.015,22,.057),ne(o,t.iron,0,.09,0,.034,.007,18,.031);for(let l=0;l<12;l++){let a=ce(o);a.rotation.y=2*Ot*l/12,Ue(a,t.seam,0,.062,.128,.021,.005,.024,10,5),l%3===0&&ne(a,t.chrome,0,.091,.048,.009,.013,6)}Ct(o,t.black,[.018,.06,.153],[.018,.086,.153],.005,6)}}function c_(i,t,e){let n=e.body,s=(a,h,c)=>ze.smoothstep(a,h,c);function r([a,h,c]){let u=Qn(c),d=Math.max(0,Math.min(1,(h-u+.102)/.102)),f=s(Math.abs(a),.58,707/1e3)*s(Math.abs(c),1.31,1.51),p=s(Math.abs(c),1.572,1.656);return[a-Math.sign(a)*.013*d*d*f,h-.011*d*(f*.61+p*.74),c-Math.sign(c)*.021*d*d*p]}function o(a,h,c,u){Fn(i,n,a,h,(d,f)=>r(c(d,f)),u)}let l=a=>1-(1-a)**1.54;vt(i,t.seam,0,.373,0,1.113,.405,3.126,.065,2),vt(i,t.black,0,.321,0,1.347,.231,1.613,.03);for(let a of xn){for(let u of or){let d=function(f,p=0){let x=-Math.cos(f*Ot),m=u+to*x,g=a_(x)+p;return[a*(jn(m,g)+.002),g,m]};o(28,12,(f,p)=>{let[,x,m]=d(f),g=Mn(x,Qn(m),l(p));return[a*jn(m,g),g,m]},a>0),Fn(i,t.seam,28,1,(f,p)=>{let[x,m,g]=d(f);return[Mn(x,a*.505,p),m,g]},a<0),ie(i,t.black,Array.from({length:25},(f,p)=>d(p/24)),.012,32,6),ie(i,n,Array.from({length:25},(f,p)=>d(p/24,.018)),.007,32,6),vt(i,t.seam,a*.56,.33,u,.037,.459,.586,.01),vt(i,t.rubber,a*.629,.184,u-.299,.139,.131,.018,.006)}for(let[u,d]of[[-di,or[0]-to],[or[0]+to,or[1]-to],[or[1]+to,di]])o(10,12,(f,p)=>{let x=Mn(u,d,f),m=Mn(Sl,Qn(x),l(p));return[a*jn(x,m),m,x]},a>0);for(let u of xn)o(14,12,(d,f)=>{let p=d*Ot*.5,x=u*(di+.132*Math.sin(p)),m=Mn(Sl,Qn(x),l(f)),g=jn(u*di,m)-.148*(1-Math.cos(p));return[a*g,m,x]},u*a>0);let h=(u,d)=>[a*(jn(u,d)+.001),d,u],c=u=>ie(i,t.seam,u.map(([d,f])=>h(d,f)),.0033,18,4);c([[-1.126,.895],[-1.105,.742],[-1.095,.635],[-.936,.539],[-.84,.388],[-.793,.25],[-.739,.233],[-.368,.232],[.418,.232],[.72,.24],[.773,.344],[.784,.679],[.787,.889]]),c([[-.177,.895],[-.173,.695],[-.154,.46],[-.128,.237]]);for(let u of[-.966,-.036]){let d=a*jn(u,.789);Ue(i,t.iron,d,.789,u,.009,.033,.076,15,7),vt(i,e.trim,d+a*.014,.795,u,.022,.023,.137,.011,2),u>-.1&&Ct(i,t.chrome,[d,.747,u-.047],[d+a*.006,.747,u-.047],.01,12)}vt(i,t.iron,a*.708,.21,0,.034,.043,1.65,.011),vt(i,e.trim,a*.722,.226,0,.011,.01,1.643,.004),ie(i,e.trim,[-1.417,-1.18,-.851,0,.86,1.18,1.415].map(u=>h(u,.682)),.0043,25,5),Ue(i,e.amber,a*.723,.718,.967,.012,.017,.041,12,6)}for(let a of xn)o(24,12,(h,c)=>{let u=2*h-1,d=1.653,f=Mn(Sl,Qn(d*a),l(c));return[u*(jn(a*di,f)-.148),f,a*(d+.026*(1-u*u))]},a<0);for(let a of xn){for(let[c,u,d]of[[-di,-1.462,0],[-1.462,.744,.647],[.744,di,0]])o(12,21,(f,p)=>{let x=Mn(c,u,p),m=jn(x,Qn(x)),g=Mn(d,m,f);return[a*g,Ml(x,g/m),x]},a>0);for(let c of xn)o(12,14,(u,d)=>{let f=d*Ot*.5,p=c*(di+.132*Math.sin(f)),x=jn(di*c,Qn(p))-.148*(1-Math.cos(f));return[a*x*u,Ml(p,u),p]},a*c>0),o(12,1,(u,d)=>{let f=1.653*c;return[a*(jn(c*di,Qn(f))-.148)*u,Mn(Ml(f,u),Qn(f),d),f+c*.026*(1-.996*u*u)*d]},a*c>0);let h=[];for(let c of[.805,.935,1.139,1.365,1.509,1.581]){let u=.534+(1.58-c)*.057;h.push(r([a*u,Ml(c,u/jn(c,Qn(c))),c]))}ie(i,t.seam,h,.003,17,5)}}var eo=i=>.886+.536*i,bl=i=>.704-.092*i+.016*4*i*(1-i),sr=i=>.747-.339*i,rr=i=>-1.491+.129*i,qi=(i,t,e)=>{let n=(i>0?.619:.627)-.081*e,s=i>0?.838-.377*e:-1.574+.136*e;return Ee(n*t,eo(e)+.013*(1-t*t),s+i*(.041+.015*e)*(1-t*t))};function h_(i,t,e){let{body:n,glass:s,roof:r,trim:o}=e;for(let a of xn){let h=(p,x,m,g=0,y=1)=>{Fn(i,p,6,9,(S,b)=>(b=Mn(g,y,b),[a*bl(b),eo(b),Mn(x(b),m(b),S)]),a>0)},c=p=>-.177-.021*p,u=p=>-1.046-.047*p,d=(p,x)=>m=>p(m)+x;for(let[p,x]of[[rr,d(rr,.083)],[d(u,-.015),d(u,.015)],[d(c,-.042),d(c,.042)],[d(sr,-.046),sr]])h(p===rr||x===sr?n:t.black,p,x);for(let[p,x]of[[d(rr,.083),d(u,-.015)],[d(u,.015),d(c,-.042)],[d(c,.042),d(sr,-.046)]]){h(t.black,p,x,0,.083),h(s,p,x,.083,.941),h(t.black,p,x,.941,1);for(let m of[p,x])ie(i,t.rubber,[.05,.32,.61,.9,.967].map(g=>[a*(bl(g)+.001),eo(g),m(g)]),.008,12,5)}ie(i,o,[rr(.06),-1.231,-.41,.335,sr(.06)].map(p=>[a*(bl(.06)+.002),eo(.06),p]),.008,12,6);for(let p of xn){let x=p>0?sr:rr;Fn(i,n,8,11,(m,g)=>{let y=qi(p,a,g),S=m*Ot*.5;return[a*Mn(bl(g),Math.abs(y.x),1-Math.cos(S)),eo(g),Mn(x(g),y.z,Math.sin(S))]},a*p>0)}let f=ce(i,.697*a,.963,.582);Ct(f,t.black,[0,0,0],[.111*a,.036,-.02],.026,10),Ue(f,n,.115*a,.064,-.021,.096,.065,.067,21,10),Ue(f,t.black,.115*a,.063,-.059,.09,.059,.034,18,8),Ue(f,e.mirror,.115*a,.064,-.071,.082,.052,.025,15,8)}for(let a of xn){let h=function(c,u,d,f,p){Fn(i,c,18,9,(x,m)=>qi(a,Mn(u,d,x),Mn(f,p,m)),a<0)};h(t.black,-1,1,0,.075),h(t.black,-1,1,.946,1),h(t.black,-1,-.971,.075,.946),h(t.black,.971,1,.075,.946),h(s,-.971,.971,.075,.946);for(let c of[.078,.951])ie(i,t.rubber,[-1,-.6,0,.6,1].map(u=>qi(a,u,c)),.0095,12,6);for(let c of[-1,1])ie(i,o,[0,.25,.5,.75,1].map(u=>qi(a,c,u)),.006,9,6)}vt(i,t.black,0,1.424,-.487,1.206,.046,1.894,.023,2);let l=[[1.408,.587,.947,.137],[1414/1e3,.619,.986,.121],[1.425,.633,1.013,.105],[1440/1e3,.634,1.018,.107],[1.458,.629,1.013,.113],[1.472,.617,1.001,.128],[1.485,.597,.981,.156],[1.497,.561,.92,.21],[1.509,.487,.826,.236],[1.518,.363,.608,.201],[1.524,.219,.381,.155],[1.526,.001,.002,65e-5]];Fn(i,r,72,l.length-1,(a,h)=>{let[c,u,d,f]=l[Math.round(h*(l.length-1))],p=4*(a%1),x=Math.floor(p),m=p-x,g=(x+Math.min(1,m*2))*Ot/2,y=(x<2?1:-1)*(u-f),S=(x===0||x===3?1:-1)*(d-f);return m>.5&&(x%2===0?S*=3-4*m:y*=3-4*m),[y+f*Math.sin(g),c,-.487+S+f*Math.cos(g)]});for(let a of xn)ie(i,o,[[.603*a,1.427,-1.455],[.627*a,1.427,-1.379],[.628*a,1.432,-.51],[.627*a,1.428,.409],[.586*a,1.422,.488]],.008,26,6);Ue(i,t.black,0,1.495,-1.26,.034,.034,.064,14),Ct(i,t.black,[0,1.529,-1.28],[0,1.668,-1.479],.005,8);for(let a of[-.524,.316]){let h=qi(1,a+.28,.069).add(Ee(0,.006,.02)),c=qi(1,a-.122,.161).add(Ee(0,.002,.023));Ct(i,t.iron,h,c,.007,6),ie(i,t.black,[-.415,0,.415].map(u=>qi(1,a+u,.157-.066*u).add(Ee(0,0,.012))),.009,11,6)}Ct(i,t.black,[0,.96,-1.625],[-.184,1.128,-1.593],.009,7),Ct(i,t.black,[-.349,1.073,-1.598],[.058,1.157,-1.59],.009,6);for(let a=0;a<8;a++){let h=.171+a*.088;ie(i,t.bronze,[-.895,-.5,0,.5,.895].map(c=>qi(-1,c,h).add(Ee(0,0,-.0017))),76e-5,9,4)}}function u_(i,t){let e=jt(3157288,.95,.02),n=jt(5458752,.87,.01);vt(i,t.seam,0,.499,-.358,1.342,.215,2.192,.065,2),vt(i,t.black,0,.769,.653,1.342,.339,.351,.052,3),vt(i,t.seam,0,.888,.676,1.283,.107,.319,.047,2),vt(i,t.iron,0,.832,.482,1.203,.023,.019,.008),vt(i,t.black,0,.725,-.032,.18,.193,.784,.037),vt(i,t.rubber,0,.842,-1.274,1.316,.11,.41,.035),vt(i,t.seam,0,.692,-1.435,1.364,.406,.095,.023);for(let r of xn){vt(i,t.black,r*.661,.709,-.367,.075,.406,2.228,.031,2),vt(i,e,r*.627,.758,-.397,.029,.264,1.971,.012);for(let o of[-.607,.233])vt(i,t.black,r*.599,.712,o,.077,.068,.388,.031,2),vt(i,t.iron,r*.607,.832,o+.086,.019,.023,.105,.009);vt(i,t.seam,.55*r,.737,-.187,.036,.375,.12,.011),Ct(i,t.rubber,[.559*r,1.255,-.199],[.53*r,.64,-.195],.014)}for(let r of xn)for(let o of[-.163,-1.041]){let l=.306*r;vt(i,e,l,.647,o+.203,.468,.152,.456,.062,2),vt(i,e,l,.891,o+.02,.46,.521,.16,.075,3).rotation.x=-.17,vt(i,n,l,.906,o+.056,.308,.418,.119,.052,3).rotation.x=-.17;for(let a of[-.071,.071])ne(i,t.steel,l+a,1.142,o-.035,.008,.135,7);vt(i,e,l,1.236,o-.047,.241,.15,.128,.057,3).rotation.x=-.14;for(let a of xn)ie(i,e,[[l+a*.112,.751,o+.147],[l+a*.118,.912,o+.119],[l+a*.1,1.073,o+.098]],.0028,7,5)}Ue(i,t.black,-.327,.917,.596,.219,.072,.118,16,8),Ct(i,t.black,[-.327,.914,.56],[-.327,.972,.423],.037,9);let s=ce(i,-.327,.984,.436);s.rotation.x=-.398,sn(s,t.black,0,0,0,.161,.017,28,7),vt(s,t.black,0,0,0,.137,.089,.056,.021,2);for(let r of xn)Ct(s,t.black,[0,0,0],[r*.155,.018,0],.014);Ct(s,t.black,[0,0,0],[0,-.157,0],.015),Ct(i,t.black,[0,1.426,.431],[0,1.316,.475],.01),vt(i,t.black,0,1.318,.469,.222,.064,.043,.017)}function d_(i,t,e,n,s){let{body:r,trim:o,amber:l,tail:a,glassLamp:h,beam:c}=n;vt(t,o,0,.657,1.674,.678,.183,.043,.019,3),vt(t,e.seam,0,.657,1.683,.648,.151,.032,.016,2);for(let u=0;u<27;u++)vt(t,e.iron,(u-13)*.0223,.657,1.7,.003,.121,.005);for(let u=0;u<4;u++)vt(t,o,0,.609+u*.033,1.702,.63,.009,.011,.0046);Ue(t,o,0,.654,1.709,.051,.041,.018,18,8),Ue(t,e.enamel,0,.654,1.72,.039,.03,.01,14,7),Ct(t,o,[-.018,.641,1.73],[.018,.666,1.73],.004);for(let u of xn){let d=ce(t,0,0,0);if(d.rotation.y=u>0?0:Ot,vt(d,r,0,.364,1.648,1.25,.236,.109,.052,3),vt(d,e.black,0,.229,1.65,1.257,.076,.085,.037,3),vt(d,o,0,.45,1.69,1.171,.013,.024,.006,2),u>0){vt(d,e.seam,0,.312,1.697,.838,.134,.027,.013,3);for(let p=0;p<3;p++)vt(d,e.iron,0,.274+p*.036,1.71,.812,.008,.008)}let f=ce(d,0,u>0?.357:.588,u>0?1.722:1.689);vt(f,e.black,0,0,-.008,.354,.186,.025,.009),s.panel(f,"plate",.33,.165)}for(let u of xn){let d=ce(t,.497*u,.663,1.647);d.rotation.y=.126*u,ne(d,e.seam,0,0,0,.148,.029,40).rotation.x=Ot*.5,sn(d,o,0,0,.015,.136,.013,40,9),sn(d,e.black,0,0,.024,.122,.005,40,6),Ue(d,h,0,0,.019,.119,.119,.045,32,14),sn(d,h,0,0,.047,.085,.009,38,7),Ue(d,c,0,.006,.054,.072,.062,.034,24,11);for(let g=-4;g<=4;g++){let y=g*.024,S=Math.sqrt(.116**2-y*y);ie(d,h,[-.92,-.42,0,.42,.92].map(b=>[y,S*b,.02+.045*Math.sqrt(1-(y*y+S*S*b*b)/.119**2)]),.0014,7,4)}let f=d.localToWorld(Ee(0,0,.12)),p=Ee(-.029*u,-.11,1).transformDirection(t.matrixWorld);i.light(f,16773077,53,11.8,{type:"headlight",direction:p,angle:.55,glow:.144});let x=ce(t,.514*u,.329,1.69);Ue(x,e.black,0,0,0,.081,.063,.029,16,8),Ue(x,o,0,0,.021,.06,.043,.02,16,8),Ue(x,l,0,0,.032,.047,.031,.013,16,8);let m=ce(t,u*.55,.668,-1.65);m.rotation.y=-u*.125,vt(m,e.black,0,0,0,.139,.299,.067,.033,3),vt(m,a,0,0,-.024,.119,.269,.055,.027,3),vt(m,l,0,.075,-.04,.111,.038,.033,.015,2),vt(m,e.cream,0,-.068,-.04,.107,.041,.035,.017,2);for(let g=-6;g<=6;g++)vt(m,n.reflector,0,.017*g,-.05,.107,.0018,.005);vt(t,n.reflector,u*.523,.321,-1.698,.112,.032,.018,.009),ie(t,e.seam,[[u*.449,.477,-1.667],[u*.486,.558,-1.666],[u*.49,.81,-1.661],[u*.529,.881,-1.657]],.0033,11,5)}vt(t,e.black,0,.763,-1.681,.278,.047,.028,.012),vt(t,o,0,.774,-1.695,.262,.034,.019,.008),vt(t,e.black,0,1.399,-1.479,.402,.034,.024,.009),vt(t,n.reflector,0,1.397,-1.491,.387,.019,.017,.008),Ct(t,e.iron,[.457,.169,-1.224],[.457,.156,-1.657],.029,13),Ct(t,e.seam,[.457,.156,-1.657],[.457,.156,-1.662],.023,13)}function f_(i){let t=i.rng(8469),e=512,n=new Uint8Array(e*e*4);for(let r=0;r<n.length;r+=4)n[r]=n[r+1]=128,n[r+2]=n[r+3]=255;for(let r=0;r<4850;r++){let o=t(),l=t();if(Math.hypot((o-.49)*.87,(l-.421)*1.12)<.364&&t()<.896)continue;let a=o*e,h=l*e,c=.66+1.93*t()**3,u=t()<.037?6+t()*19:0;for(let d=Math.floor(a-c);d<=a+c;d++)for(let f=Math.floor(h-c);f<=h+c+u;f++){if(d<0||f<0||d>=e||f>=e)continue;let p=u?Math.max(0,Math.min(1,(f-h)/u)):0,x=(d-a-.7*p)/(c*(1-p*.78)),m=(f-h-u*p)/c,g=x*x+m*m;if(g>1)continue;let y=(f*e+d)*4;n[y]=Math.round(128+126*x),n[y+1]=Math.round(128+126*m),n[y+2]=Math.round(128+126*Math.sqrt(1-g))}}let s=new Xe(n,e,e);return s.magFilter=de,s.minFilter=Ye,s.generateMipmaps=!0,s.needsUpdate=!0,s}function p_(i,t){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),n=new xe,s=Ee();i.traverse(r=>{if(r.material!==t)return;n.multiplyMatrices(e,r.matrixWorld);let o=r.geometry.clone(),l=o.attributes.position,a=new Float32Array(l.count*3);for(let h=0;h<l.count;h++){let{x:c,y:u,z:d}=s.fromBufferAttribute(l,h).applyMatrix4(n),f=1-ze.smoothstep(u,.16,.567),p=Math.hypot(Math.abs(d)-1.18,u-.277),x=Math.exp(-((p-.344)**2)*119),m=.77+.14*Math.sin(d*61+c*12)+.09*Math.sin(d*31+c*71+u*12),g=(.81*f+.31*x)*m;a.set([1-.34*g,1-.48*g,1-.526*g],3*h)}o.setAttribute("color",new Be(a,3)),r.geometry=o})}function pd(i,t,e){let n=i.group(30,.46,0);n.name="Kei hatchback",n.rotation.y+=.038;let s=f_(i),r={body:new Lr({color:7446173,roughness:.274,metalness:.338,clearcoat:.88,clearcoatRoughness:.103,clearcoatNormalMap:s,clearcoatNormalScale:new rt(.124,.124),vertexColors:!0,envMapIntensity:1.9}),trim:jt(13224377,.206,.82),roof:jt(14998986,.191,.28,{envMapIntensity:1.25}),mirror:jt(12044240,.079,.88),glass:jt(5597548,.055,.64,{transparent:!0,opacity:.596,depthWrite:!1,envMapIntensity:4.45,side:qe,normalMap:s,normalScale:new rt(.41,.41)}),tail:jt(7931657,.189,.19,{emissive:15539720,emissiveIntensity:1.13}),reflector:jt(8720910,.197,.16,{emissive:11539980,emissiveIntensity:.144}),amber:jt(11755538,.234,.21,{emissive:14907412,emissiveIntensity:.24}),glassLamp:nr(16770749,2.65),beam:nr(16773327,11.4)};r.beam.emissiveMap=Qr(160,96,(l,a)=>{let h=Math.cos(2*Ot*l)*Math.sin(Ot*a),c=Math.cos(Ot*a),u=.89+.11*Math.cos(32*h);return(.17+.83*Math.exp(-3.13*(h*h+c*c)))*u}),r.tail.emissiveMap=Qr(96,192,(l,a)=>{let h=Math.exp(-((l-.5)**2*11+(a-.54)**2*26)),c=.72+.17*Math.sin(20*Ot*l)+.11*Math.sin(38*Ot*a);return(.112+h*.942)*c}),r.glassLamp.emissiveMap=Qr(256,128,(l,a)=>{let h=Math.cos(2*Ot*l)*Math.sin(Ot*a),c=Math.cos(Ot*a),u=Math.hypot(h,c),d=.136+.828*Math.max(0,1-u*u),f=.69+.189*Math.sin(52*h)+.109*Math.cos(37*u);return d*f}),l_(n,t,r),c_(n,t,r),h_(n,t,r),u_(n,t),d_(i,n,t,r,e),p_(n,r.body);let o=[r.body,r.roof,r.trim,r.mirror,r.glass];i.localReflections?.push({position:n.localToWorld(Ee(0,1.77,.16)),materials:o})}function m_(i,t,e,n){for(let s of[-.531,.536]){let r=ce(i,0,.329,s);sn(r,t.rubber,0,0,0,.309,.02,48,8).rotation.y=Ot*.5,sn(r,t.iron,0,0,0,.293,.012,44,6).rotation.y=Ot*.5;for(let c of[-1,1]){sn(r,t.steel,.01*c,0,0,.29,.0033,42,4).rotation.y=Ot*.5;for(let u=0;u<14;u++){let d=u/14*2*Ot+c*.051;Ct(r,t.steel,[.024*c,.018*Math.cos(d+.41),.018*Math.sin(d+.41)],[0,.285*Math.cos(d),.285*Math.sin(d)],.00118,4,!0)}Ct(r,t.steel,[.044*c,0,0],[.052*c,0,0],.014,6),Ct(r,t.iron,[.028*c,.001,0],[.028*c,.074,Math.sign(s)*.336],.0037,5)}Ct(r,t.iron,[-.043,0,0],[.043,0,0],.023,12);let o=s>0?Ot*.889:Ot*.961,l=s>0?-.44:-.087,a=[];for(let c=0;c<=26;c++){let u=l+o*c/26;a.push([0,.349*Math.sin(u),Math.sign(s)*(-.349*Math.cos(u))])}let h=ie(r,e,a,.009,30,6);h.scale.x=3.15;for(let c of[-1,1])ie(r,t.zinc,a.map(([,u,d])=>[.024*c,u-.005,d]),.0028,28,4);if(s<0){let c=ce(r,0,.131,-.33);c.rotation.x=.318,vt(c,t.black,0,0,0,.063,.071,.021,.009),vt(c,n,0,0,-.013,.051,.056,.017,.008)}}}function g_(i,t,e){let n=ce(i,0,.79,.627),s=[[-1,-1],[-1,1],[1,1],[1,-1]];function r(o){let l=.151+.042*o,a=.112+.034*o,h=.029,c=[];for(let[d,f]of s){let p=[l*d,o*.219,a*f],x=[p[0]-h*d,p[1],p[2]],m=[p[0],p[1],p[2]-h*f];d*f===1?c.push(x,m):c.push(m,x)}let u=[];for(let d=0;d<c.length;d++){let f=c[d],p=c[(d+1)%c.length];u.push(f),d%2!==0&&u.push([(f[0]+p[0])/2,f[1],(f[2]+p[2])/2])}ie(n,e,u,o===1?.005:.0024,37,5,!0)}for(let o of[0,.16,.34,.54,.73,.92,1])r(o);for(let o of[-1,1]){for(let l=-6;l<=6;l++){let a=l/6;Ct(n,e,[a*.134,0,o*.112],[a*.174,.219,o*.146],.0017,4,!0)}for(let l=-5;l<=5;l++){let a=l/5;Ct(n,e,[.151*o,0,a*.095],[.193*o,.219,a*.128],.0017,4,!0)}Ct(n,t.iron,[.056*o,-.012,-.122],[.056*o,-.012,.076],.006),Ct(n,t.iron,[.056*o,-.012,.075],[.052*o,-.461,-.091],.006),Ct(n,t.iron,[.056*o,.146,-.134],[.023*o,.135,-.238],.005)}vt(n,e,0,.004,0,.282,.008,.214,.004),vt(n,t.zinc,0,.141,.135,.108,.032,.008,.004).rotation.x=.159}function x_(i,t,e){ie(i,t.steel,[[0,.889,.378],[0,1.036,.348],[0,1.081,.392],[0,1.082,.418]],.013,11,7);for(let n of[-1,1])ie(i,t.steel,[[0,1.082,.418],[.104*n,1.082,.417],[.198*n,1.142,.374],[.238*n,1.14,.287],[.259*n,1.129,.204]],.011,12,7),Ct(i,e,[n*.231,1.143,.316],[n*.263,1.127,.201],.018,10),Ct(i,t.iron,[n*.232,1.14,.321],[n*.227,1.146,.338],.016,8),ie(i,t.chrome,[[n*.226,1.14,.34],[n*.247,1.11,.354],[n*.291,1.069,.252]],.006,9,5),ie(i,t.black,[[n*.226,1.139,.341],[n*.135,1.087,.479],[n*.047,.987,.47],[n*.053,.691,.405],[n*.037,.633,.504]],.0033,15,4);ne(i,t.iron,-.193,1.154,.375,.024,.021,12),Ue(i,t.chrome,-.193,1.169,.375,.027,.014,.027),ne(i,t.iron,0,1.085,.414,.02,.031,10)}function v_(i,t,e,n,s){ie(i,e,[[0,.818,.391],[0,.694,.331],[0,.46,.115],[0,.377,.021],[0,.311,-.095]],.027,17,8),ie(i,e,[[0,.871,.373],[0,.673,.245],[0,.506,.052],[0,.447,-.123]],.016,13,7),Ct(i,e,[0,.314,-.092],[0,.696,-.206],.022,9),Ct(i,t.steel,[0,.668,-.199],[0,.883,-.257],.015,9),Ct(i,e,[0,.923,.376],[0,.743,.416],.027,10);for(let[a,h]of[[.913,.379],[.75,.414]])ne(i,t.zinc,0,a,h,.029,.015,8);ne(i,t.black,0,.696,-.206,.026,.021,9);for(let a of[-1,1]){let h=[.045*a,.329,-.531];ie(i,e,[[a*.011,.692,-.198],[a*.046,.603,-.294],h],.01,8,6),Ct(i,e,[a*.036,.313,-.092],h,.011),ie(i,e,[[a*.008,.731,.427],[a*.044,.647,.447],[a*.045,.443,.493],[a*.045,.329,.536]],.0125,10,7),s!==1&&(Ct(i,t.iron,h,[a*.064,.734,-.673],.007),Ct(i,t.iron,h,[a*.064,.734,-.472],.006),Ct(i,t.iron,[a*.064,.734,-.754],[a*.064,.734,-.345],.007),Ct(i,t.iron,[a*.064,.734,-.345],[a*.018,.68,-.213],.006)),Ct(i,t.steel,[a*.04,.833,-.247],[a*.064,.857,-.315],.007);for(let c=0;c<4;c++)sn(i,t.iron,.053*a,.839+c*.009,-.303,.016,.0024,9,4).rotation.x=Ot*.5}if(s!==1){for(let a=0;a<6;a++)Ct(i,t.iron,[-.067,.734,-.752+a*.078],[.067,.734,-.752+a*.078],.0056,5);for(let a=0;a<2;a++)ie(i,t.black,[[-.063,.665,-.521+a*.089],[-.068,.749,-.552+a*.096],[0,.752,-.554+a*.09],[.068,.749,-.533+a*.074],[.062,.653,-.497+a*.065]],.0039,12,5)}Ue(i,n,0,.891,-.273,.102,.039,.123,18,8),Ue(i,n,0,.894,-.177,.059,.03,.098,15,7),sn(i,t.iron,0,.894,-.27,.087,.003,18,4).rotation.x=Ot*.5;let r=ce(i,0,.314,-.092);Ct(r,t.iron,[-.081,0,0],[.081,0,0],.027,10),Ct(r,e,[.041,0,0],[.078,0,0],.107,25),Ct(r,t.zinc,[.078,0,0],[.079,0,0],.085,20),vt(r,e,.051,.038,-.207,.032,.098,.419,.015),Ct(r,t.black,[.049,-.085,0],[.049,-.025,-.439],.006,6);for(let a of[-1,1])Ct(r,t.steel,[a*.082,0,0],[a*.082,-.117*a,.089*a],.011,7),vt(r,t.black,a*.127,-.117*a,.089*a,.093,.017,.063,.007),vt(r,t.orange,a*.127,-.117*a,.089*a+.032,.068,.011,.004);let o=(.0085-i.position.y+.184*Math.sin(i.rotation.z))/Math.cos(i.rotation.z);Ct(i,t.iron,[-.048,.305,-.445],[-.184,o,-.563],.007),vt(i,t.black,-.184,o,-.563,.035,.017,.043,.005).rotation.z=-i.rotation.z;let l=ce(i,-.063,.589,.592);Ue(l,t.black,0,0,0,.041,.039,.066),Ue(l,t.cream,0,.001,.044,.036,.035,.023),Ct(i,t.iron,[-.048,.563,.46],[-.065,.589,.58],.012)}function md(i,t){let e=[[2,-1,3490631,7356200,1],[4,1,9191993,2694682,-1],[6,-1,10987404,4532770,-1]],n=jt(10098452,.31,.16),s=jt(3422007,.52,.47);for(let[r,[o,l,a,h,c]]of e.entries()){let u=i.plots.find(y=>y.side===l&&y.index===o);if(!u)continue;let d=-Math.sign(u.gate||1)*1.75,f=u.s+d,p=l*(u.wall-.478),x=i.group(f,p,1e-4);x.name=`Parked bicycle ${r}`,x.rotation.order="YXZ",x.rotation.y+=(c===1?0:Ot)+(.021+.013*r)*c*l,x.rotation.z=-l*c*.042;let m=jt(a,.37,.45),g=jt(h,.69,.08);m_(x,t,m,n),v_(x,t,m,g,r),x_(x,t,g),r!==1&&g_(x,t,s)}}function gd(i,t){let e=new Map,n=new Set((i.localReflections??[]).flatMap(c=>c.materials)),s=[jt(16777215,.82,.03,{vertexColors:!0}),jt(16777215,.54,.15,{vertexColors:!0}),jt(16777215,.45,.48,{vertexColors:!0}),jt(16777215,.24,.77,{vertexColors:!0})];function r(c){return c.map||c.transparent||n.has(c)||c.emissive.getHex()!==0?c:c.metalness>.61?s[3]:c.metalness>.32?s[2]:s[c.roughness>.65?0:1]}function o(c){if(c.name.startsWith("Utility pole")){let u=-c.position.z;return u<10?"Poles south":u<32?"Poles centre":"Poles north"}return c.name.startsWith("Parked bicycle")?"Parked bicycles":c.name}let l=i.scene.children.slice(t);for(let c of l){c.updateWorldMatrix(!0,!0);let u=o(c);e.has(u)||e.set(u,new Map);let d=e.get(u);c.traverse(f=>{if(!f.isMesh)return;let p=r(f.material);d.has(p)||d.set(p,{meshes:[],vertices:0,indices:0});let x=d.get(p),m=f.geometry.attributes.position.count;x.meshes.push(f),x.vertices+=m,x.indices+=f.geometry.index?.count??m})}let a=new O,h=new Vt;for(let[c,u]of e)for(let[d,f]of u){let p=new Float32Array(f.vertices*3),x=new Float32Array(p.length),m=new Float32Array(f.vertices*2),g=d.vertexColors?new Float32Array(p.length):null,y=f.vertices<65535?Uint16Array:Uint32Array,S=new y(f.indices),b=0,w=0;for(let M of f.meshes){let T=M.geometry,A=T.attributes,I=A.position.count,L=M.matrixWorld;h.getNormalMatrix(L);for(let C=0;C<I;C++){let N=b+C;a.fromBufferAttribute(A.position,C).applyMatrix4(L).toArray(p,3*N),a.fromBufferAttribute(A.normal,C).applyNormalMatrix(h).toArray(x,3*N),m[2*N]=A.uv.getX(C),m[2*N+1]=A.uv.getY(C),g&&(A.color?a.fromBufferAttribute(A.color,C).toArray(g,3*N):M.material.color.toArray(g,3*N))}let P=T.index?.count??I;if(T.index)for(let C=0;C<P;C++)S[w++]=b+T.index.getX(C);else for(let C=0;C<P;C++)S[w++]=b+C;b+=I}let _=new _e;_.setAttribute("position",new Be(p,3)),_.setAttribute("normal",new Be(x,3)),_.setAttribute("uv",new Be(m,2)),g&&_.setAttribute("color",new Be(g,3)),_.setIndex(new Be(S,1)),_.computeBoundingBox(),_.computeBoundingSphere();let v=new me(_,d);v.castShadow=!d.transparent,v.receiveShadow=!0,v.userData.batched=!0,v.name=c,i.scene.add(v)}i.scene.remove(...l)}function __(i,t,e,n,s){let r=4.26+s*.14,o=ce(t,0,r,0);o.rotation.y=e>0?Ot:0;let l=1.04+s*.075;vt(o,n.enamel,.159,.079,0,.066,.52,.105,.012);for(let c of[-.088,.25])ne(o,n.zinc,0,c,0,.156,.036,16,.156,!0),Ct(o,n.steel,[.19,c,0],[.204,c,0],.021,6);ie(o,n.enamel,[[.17,.218,0],[.31,.27,0],[.55,.425,0],[l-.165,.449,0],[l-.03,.391,0],[l,.247,0]],.035,19,8),ie(o,n.iron,[[.17,-.07,0],[.3,-.015,0],[.535,.219,0],[.73,.426,0]],.018,12,7),ie(o,n.wire,[[.16,.116,.048],[.27,.063,.045],[.497,.293,.039],[.749,.394,.021],[l,.29,0]],.009,14,5);let a=ce(o,l,0,0);ne(a,n.iron,0,.258,0,.058,.097,14,.048),Xi(a,n.enamel,0,0,0,[[.045,.26],[.082,.238],[.092,.212],[.093,.165],[.188,.093],[.233,.074],[.25,.057],[.249,.042]].reverse(),28),Xi(a,n.lampLip,0,0,0,[[.024,.12],[.11,.12],[.228,.054],[.249,.043]],28),sn(a,n.bronze,0,.047,0,.248,.01,30).rotation.x=Ot*.5,Xi(a,n.lampGlass,0,0,0,[[.001,-.15],[.056,-.144],[.112,-.115],[.147,-.053],[.153,.016],[.149,.048],[.121,.071],[.001,.071]],28),Ue(a,n.lamp,0,-.091,0,.12,.064,.12,18,8);for(let c=0;c<5;c++){let u=2*Ot*c/5,d=ce(a);d.rotation.y=u,ie(d,n.bronze,[[.16,.057,0],[.155,-.054,0],[.109,-.13,0],[.045,-.158,0],[0,-.16,0]],.0033,9,4)}ne(a,n.bronze,0,-.16,0,.023,.013,10);let h=a.localToWorld(Ee(0,-.204,0));i.light(h,16755803,64,7.8,{type:"street",direction:Ee(0,-1,0),angle:1.55,glow:.205})}function y_(i,t,e,n,s){let r=ce(t,0,2.77,0),o=-e*.395;for(let y of[-.09,.075])ne(r,n.iron,0,y,0,.157,.045,20,.157,!0),Ct(r,n.zinc,[-e*.08,y,0],[o,y,.014],.032,8),vt(r,n.orange,o,y,.06,.076,.055,.107,.008);let l=ce(r,o,0,.13);l.rotation.order="YXZ",l.rotation.y=-e*.545,l.rotation.x=.175;let a=jt(12898003,.038,.93,{envMapIntensity:1.76}),h=.65,c=.308,u=y=>Math.sqrt(h*h-y*y)-Math.sqrt(h*h-c*c),d=Fn(l,a,48,9,(y,S)=>{let b=c*(1-.9999*S);return[b*Math.cos(y*2*Ot),b*Math.sin(y*2*Ot),u(b)]});d.userData.batched=!0;let f=l.localToWorld(Ee(0,0,.22));i.localReflections?.push({position:f,materials:[a]}),sn(l,n.orange,0,0,0,c+.01,.018,49,7),sn(l,n.black,0,0,-.002,c-.003,.005,48,5),ne(l,n.orange,0,0,-.046,c+.011,.09,48,.227).rotation.x=-Ot*.5;let x=Fn(l,n.orange,32,1,(y,S)=>{let b=(.12+.76*y)*Ot;return[.324*Math.cos(b),.324*Math.sin(b),-.034+S*(.049+.103*Math.sin(Ot*y))]}).geometry.clone(),m=x.index.array;for(let y=0;y<m.length;y+=3){let S=m[y];m[y]=m[y+1],m[y+1]=S}x.computeVertexNormals(),Xn(l,x,n.rust);let g=ce(r,-e*.22,-.665,.122);g.rotation.y=-e*.35,s.panel(g,"mirror",.154,.487);for(let y of[-.154,.154])Ct(r,n.zinc,[0,-.665+y,0],[-e*.22,-.665+y,.114],.014),ne(r,n.iron,0,-.665+y,0,.159,.025,20,.159,!0)}function xd(i,t,e,n,s){let r=ce(i,0,2.89,0),o=-t*.443;for(let a of[-.063,.078])ne(r,e.iron,0,a,0,.16,.031,20,.16,!0),Ct(r,e.zinc,[0,a,0],[o,a,.03],.019);let l=ce(r,o,0,.059);if(l.rotation.y=s?Ot+t*.22:-t*.26,s){ne(l,e.cream,0,0,0,.253,.023,40).rotation.x=Ot/2;let a=jt(12790056,.44,.03);ne(l,a,0,0,.012,.236,.004,40).rotation.x=Ot/2,vt(l,e.cream,0,0,.015,.384,.08,.003),vt(l,e.zinc,0,-.226,-.025,.035,.444,.022),n.panel(ce(l,0,-.386,0),"bike",.413,.145)}else n.panel(l,"zone",.36,.391)}function M_(i,t,e,n){let s=ce(i,0,3.795,0),r=-t*.914;ne(s,e.iron,0,0,0,.151,.069,18,.151,!0),Ct(s,e.rust,[0,0,0],[r-.125*t,0,0],.022,9),Ct(s,e.iron,[0,-.262,0],[r*.45,0,0],.012,7);for(let l of[-1,1])Ct(s,e.iron,[r+.07*l,0,0],[r+.07*l,-.127,0],.01);let o=ce(s,r,-.345,0);o.rotation.y=-t*.134,ne(o,e.iron,0,0,0,.242,.018,42).rotation.x=.5*Ot,n.round(o,"hydrant",.239),n.round(ce(o),"hydrant",.239).rotation.y=Ot}function no(i,t,e,n,s,r){let o=r?.62:1,l=ce(i,t,e,n);return l.scale.setScalar(o),ne(l,s.zinc,0,.052,0,.026,.13,7),Xi(l,s.porcelain,0,0,0,[[.023,.053],[.072,.048],[.069,.074],[.043,.096],[.066,.099],[.063,.118],[.042,.144],[.061,.144],[.057,.162],[.045,.177],[.032,.18],[.033,.206],[.019,.211]],9),ne(l,s.iron,0,.217,0,.021,.027,6),Ee(t,e+.22*o,n)}function b_(i,t,e,n,s,r){let o=ce(i,-.083*t,n-1.6,0);o.rotation.y=t>0?Ot:0;for(let a of[-.29,.257])ne(i,e.iron,0,o.position.y+a,0,.128,.043,15,.128,!0),vt(o,e.zinc,.263,a,0,.583,.06,.087);for(let a of[-1,1])Ct(o,e.zinc,[.08,-.41,0],[.34,-.277,.2*a],.024),vt(o,e.zinc,.353,-.304,.19*a,.411,.04,.05);let l=r%2?e.zinc:e.oxide;ne(o,l,.381,.03,0,.233,.609,19);for(let a of[-.284,-.212,.302,.35])ne(o,e.iron,.381,a,0,.247,.025,19);for(let a=0;a<11;a++){let h=(a/10-.5)*Ot*1.35;vt(o,l,.381+.245*Math.cos(h),.018,.245*Math.sin(h),.062,.39,.015).rotation.y=-h}ne(o,e.zinc,.381,.367,0,.259,.023,19,.198);for(let a of[-1,1]){no(o,.38,.378,a*.109,e,!0);let h=s[a<0?0:1].clone().sub(o.position);h.applyAxisAngle(Ee(0,1,0),-o.rotation.y),ie(o,e.wire,[[.38,.516,a*.109],[.39,.639,a*.22],[.247,.81,a*.255],[.238,1.323,a*.23],h],.014,15,5),ie(o,e.wire,[[.24,.381,a*.11],[.042,.346,a*.278],[.12,-.565,a*.307],[.156,-.748,a*.17],[0,-.748,0]],.016,16,5),vt(o,e.black,.377,.087,a*.244,.121,.071,.015)}}function S_(i,t,e,n,s,r){let{s:o,side:l}=t,a=i.rng(1241+159*e),h=o===-17?2.105:o===-10?2.058:o===47.5?2.034:2.22,c=i.group(o,l*h,0);c.name=`Utility pole ${e}`;let u=(l===1?9.5:10.49)+a()*.45,d=u+.71,f=new ss(.098,.166,d+.046,18,20),{uv:p,position:x}=f.attributes,m=[];for(let C=0;C<p.count;C++){p.setXY(C,p.getX(C)+.33*e,p.getY(C)*d*1.02+.147*e);let N=Math.atan2(x.getX(C),x.getZ(C)),B=x.getY(C)+(d-.046)*.5,z=1-ze.smoothstep(B,.07,1.28),q=Math.max(0,Math.sin(7*N+e*.93+.087*B))**4,V=0;for(let j of[3.69,5.91,7.23,u])B<j&&(V+=Math.exp(-1.35*(j-B))*(.21+.79*q));let U=1-.093*q-.25*z-.065*V;m.push(U*(1-.09*z),U*(1-.167*V),U*(1-.24*V-.13*z))}f.setAttribute("color",new Ut(m,3)),Xn(c,f,r,0,(d-.046)*.5),h<2.16&&ne(c,n.oxide,0,.012,0,.198,.044,24,.194),ne(c,n.oxide,0,.07,0,.19,.156,20,.181),ne(c,n.iron,0,d-.014,0,.103,.051,12);let g=C=>.166-.068*C/d,y=-l*(Ot/2-.23);if(e%3!==1){s.onPole(c,y,"sleeve",2*Ot*.17,1.18,.754,.17);for(let C of[.186,1.322])ne(c,n.iron,0,C,0,.173,.027,24,.173,!0)}else for(let C=0;C<2;C++)ne(c,C===0?n.iron:n.zinc,0,.37+.27*C,0,.17,.039,18,.17,!0);e%5===4||e===1?s.onPole(c,y+.39*l,"clinic",.274,1.331,2.071,.165):e%4===2||e===7?s.onPole(c,y+.18*l,"safety",.253,1.058,1.957,.164):e!==3&&s.onPole(c,y,"address",.174,.522,1.684,.165),s.onPole(c,y,e===3?"tag":`tag${e%12}`,.158,.106,3.012,.154),s.onPole(c,y,"phone",.135,.098,2.854,.155);let S=y+Ot*.72,b=ce(c);b.rotation.y=S,ie(b,n.iron,[[0,.03,.184],[0,2.7,.169],[0,5.24,.147],[.133,5.83,.24]],.017,12,7);for(let C=.557;C<5.3;C+=1.24)vt(b,n.zinc,0,C,g(C)+.026,.061,.024,.021);for(let C=2.7,N=0;C<d-.56;C+=.463,N++){let B=(N%2===0?1:-1)*l;Ct(c,n.iron,[0,C,g(C)*B*.83],[0,C,(g(C)+.144)*B],.012,6),Ct(c,n.zinc,[0,C,(g(C)+.138)*B],[0,C,(g(C)+.148)*B],.021,7)}for(let C of[3.41,3.69,5.91,6.51,7.23,u-.48,u])ne(c,n.iron,0,C,0,g(C)+.008,.033,13,g(C)+.008,!0);t.lamp&&__(i,c,l,n,e%3),e===3&&y_(i,c,l,n,s),e===4&&M_(c,l,n,s),e===8&&xd(c,l,n,s,!0),e===5&&xd(c,l,n,s,!1);let w=l<0?1.855:1.528,_=-l*.349,v=.142;vt(c,n.zinc,_,u,v,w,.087,.078),vt(c,n.iron,_,u+.041,v,w+.026,.019,.106);let M=[];for(let C of[-1,1]){let N=_+C*w*.442;Ct(c,n.iron,[0,u-.572,.099],[N,u-.027,v],.028,6),M.push(no(c,N,u+.05,v,n,!1))}M.push(no(c,_,u+.05,v,n,!1));let T=7.21+a()*.19;vt(c,n.iron,-.212*l,T,0,.795,.057,.058),Ct(c,n.zinc,[0,T-.39,0],[-.422*l,T,0],.017,6);let A=[no(c,-.56*l,T+.02,0,n,!0),no(c,-.257*l,T+.02,0,n,!0)],I=6.14+a()*.19;vt(c,n.iron,-.163*l,I,.094,.653,.062,.054);let L=[Ee(-.428*l,I+.038,.094),Ee(-.26*l,I,.094),Ee(.104*l,I+.21,.051)];for(let C=0;C<L.length;C++){let N=L[C];vt(c,n.black,N.x,N.y,N.z,.059,.074,.145),C===2&&vt(c,n.iron,N.x,N.y-.108,N.z,.051,.194,.037)}if([2,4,7,9,10].includes(e)&&b_(c,l,n,u,M,e),e%3!==0){let C=a()*.067+.17;for(let N=0;N<2;N++)sn(c,n.wire,-l*(.291+.022*N),I-.187,.25,C+N*.012,.013,20,5).rotation.y=Ot*.5;ie(c,n.wire,[L[1],[-l*.247,I-.305,.409],[-l*.341,I-.404,.687],[-l*.427,I+.015,.849]],.014,15,5),Ct(c,n.black,[-.428*l,I+.014,.699],[-.428*l,I+.019,1.101],.057,9);for(let N of[.744,1.065])Ct(c,n.zinc,[-.428*l,I+.014,N],[-.428*l,I+.014,N+.011],.062,8);vt(c,n.oxide,.156*l,5.817,0,.114,.341,.21,.012),vt(c,n.iron,.17*l,5.977,0,.131,.028,.235),ie(c,n.wire,[[.169*l,5.652,0],[.169*l,5.552,.146],[.172*l,5.692,.207],L[2]],.012,9,5)}let P=C=>c.localToWorld(C.clone());return{...t,feeds:M.map(P),lower:A.map(P),cable:L.map(P),ground:P(Ee(0,d+.012,0))}}function w_(i,t,e){let n=ce(i.scene);n.name="Catenaries and service drops";let s=i.rng(6055);for(let r of[-1,1]){let o=t.filter(l=>l.side===r).sort((l,a)=>l.s-a.s);for(let l=1;l<o.length;l++){let a=o[l-1],h=o[l],c=.23+.17*s(),u=.078*(s()-.5);for(let p=0;p<3;p++)Un(n,e.wire,a.feeds[p],h.feeds[p],.0125,c+p*.046,u);r<0&&Un(n,e.wire,a.ground,h.ground,.009,c*.74,u);for(let p=0;p<2;p++)Un(n,e.wire,a.lower[p],h.lower[p],.011,.364+p*.071+s()*.07,u);let d=Un(n,e.wire,a.cable[0],h.cable[0],.024,.515+c*.16,u),f=Un(n,e.wire,a.cable[0],h.cable[0],.009,.35+c*.16,u);if(Un(n,e.wire,a.cable[1],h.cable[1],.015,.335+s()*.21,u),Un(n,e.wire,a.cable[2],h.cable[2],.013,.395+s()*.17,u),a.cable[0].distanceTo(h.cable[0])>4){let p=Math.ceil(a.cable[0].distanceTo(h.cable[0])/.84);for(let x=1;x<p;x++)Ct(n,e.wire,d(x/p),f(x/p),.0075,4,!0)}}}for(let[r,o]of[[1,2],[3,4],[6,7],[9,10],[10,11],[0,12],[11,13]]){let l=t[r],a=t[o];!l||!a||(Un(n,e.wire,l.lower[0],a.lower[0],.0145,.385,.017),Un(n,e.wire,l.lower[1],a.lower[1],.011,.462,-.024),Un(n,e.wire,l.cable[0],a.cable[0],.013,.405+s()*.18,-.045))}for(let r of i.plots){let{side:o,front:l}=r,{serviceX:a,origin:h,angle:c}=$s(i,r),u=Ee(o*(l-.11),4.65,o*a).applyAxisAngle(Ee(0,1,0),c).add(h),d=(r.index+(o>0?1:0))%3===0,f=t.filter(m=>m.side===(d?-o:o)).sort((m,g)=>Math.abs(m.s+u.z)-Math.abs(g.s+u.z))[0],p=u.distanceTo(f.lower[1]),x=Math.min(.65,.098+p*.043);if(Un(n,e.wire,f.lower[1],u,.0115,x,.04),r.index%3!==0){let m=u.clone().add(Ee(0,-.083,.012));Un(n,e.wire,f.cable[1],m,.009,x*.916,-.05);let g=(y,S,b)=>u.clone().add(Ee(-o*y,S,b));ie(n,e.wire,[u,g(.078,-.01,.003),g(.145,-.057,.017),g(.125,-.141,.03),g(.059,-.151,.029),m],.01,13,5)}}}function vd(i){let t=i.scene.children.length,e=dd(i),n=fd(i,e),s=jt(13093053,.82,.018,{map:i.tex("concrete"),normalMap:i.normal("concrete"),normalScale:new rt(.59,.59),vertexColors:!0}),r=i.poles.map((o,l)=>S_(i,o,l,e,n,s));w_(i,r,e),pd(i,e,n),md(i,e),gd(i,t)}var Yi=class{constructor(t){this.ctx=t,this.vertices=[],this.colors=[],this.st=[],this.faces=[]}vertex(t,e,n,s,r,o,l){this.vertices.push(this.ctx.lane(n)+t,e,-n),this.colors.push(s.r*r,s.g*r,s.b*r),this.st.push(o,l)}top(t,e,n,s,r,o,l=1){let a=this.vertices.length/3;this.vertex(t,r,n,o,l,t,n),this.vertex(e,r,n,o,l,e,n),this.vertex(e,r,s,o,l,e,s),this.vertex(t,r,s,o,l,t,s),this.faces.push(a,a+1,a+2,a,a+2,a+3)}edge(t,e,n,s,r,o){let l=this.vertices.length/3,[a,h]=t<0?[e,n]:[n,e];this.vertex(t,s,a,o,.31,a,s),this.vertex(t,s,h,o,.31,h,s),this.vertex(t,r,h,o,.61,h,r),this.vertex(t,r,a,o,.61,a,r),this.faces.push(l,l+1,l+2,l,l+2,l+3)}block(t,e,n,s,r,o,l,a=0){let h=l.isColor?l:new Nt(l),c=t-n*.5,u=t+n*.5,d=e-s*.5,f=e+s*.5;this.top(c+a,u-a,d+a,f-a,o,h);let p=g=>[[c+g,d+g],[u-g,d+g],[u-g,f-g],[c+g,f-g]],x=p(0),m=p(a);for(let g=0;g<4;g++){let y=(g+1)%4,[S,b]=x[g],[w,_]=x[y],v=this.vertices.length/3;this.vertex(S,r,b,h,.39,S+b,r),this.vertex(w,r,_,h,.39,w+_,r),this.vertex(w,o-a,_,h,.76,w+_,o-a),this.vertex(S,o-a,b,h,.76,S+b,o-a),this.faces.push(v,v+1,v+2,v,v+2,v+3),a&&(this.vertex(S,o-a,b,h,.78,S+b,0),this.vertex(w,o-a,_,h,.78,w+_,0),this.vertex(m[y][0],o,m[y][1],h,1.08,w+_,a),this.vertex(m[g][0],o,m[g][1],h,1.08,S+b,a),this.faces.push(v+4,v+5,v+6,v+4,v+6,v+7))}}add(t,e){let n=new _e;n.setAttribute("position",new Ut(this.vertices,3)),n.setAttribute("color",new Ut(this.colors,3)),n.setAttribute("uv",new Ut(this.st,2)),n.setIndex(this.faces),n.computeVertexNormals();let s=new Fe({name:t,vertexColors:!0,...e}),r=new me(n,s);return r.name=t,r.receiveShadow=!0,r.castShadow=!0,this.ctx.scene.add(r),r}};function T_(i){let t=document.createElement("canvas");t.width=t.height=768;let e=t.getContext("2d");e.translate(384,384),e.fillStyle="#414341",e.fillRect(-384,-384,768,768);function n(p,x,m,g,y=1,S=""){e.beginPath(),e.arc(p,x,m,0,Math.PI*2),e.strokeStyle=g,e.lineWidth=y,S&&(e.fillStyle=S,e.fill()),e.stroke()}n(0,0,364,"#a39888",14),n(0,0,329,"#191a1d",8),n(0,0,299,"#9b9f9e",10);for(let p=0;p<54;p++)e.rotate(Math.PI*2/54),e.fillStyle="#6b6b62",e.fillRect(312,-8,26,16),p%9===1&&n(324,0,10,"#9d9685",3,"#151616");for(let p=0;p<5;p++){let x=10+6*p;e.save();for(let m=0;m<x;m++){e.rotate(Math.PI*2/x);let g=88+p*44;e.beginPath(),e.moveTo(g-15,0),e.lineTo(g,-15),e.lineTo(g+15,0),e.lineTo(g,15),e.closePath(),e.lineWidth=7,e.strokeStyle=m%3?"#a1a094":"#959286",e.stroke()}e.restore()}n(0,0,64,"#a0a094",11,"#484a4b");for(let p=0;p<5;p++)e.rotate(Math.PI*2/5),e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(-40,-39,0,-52),e.quadraticCurveTo(40,-39,0,0),e.fillStyle="#afa996",e.fill();n(0,0,9,"#272923",3,"#817970");for(let p of[-219,219])e.fillStyle="#202326",e.fillRect(p-23,-36,46,72),e.fillStyle="#827c75",e.fillRect(p-20,-7,40,14);let s=e.getImageData(0,0,768,768),r=s.data,o=i.rng(7512);for(let p=0;p<r.length;p+=4){let x=(o()+o()-1)*40;r[p]+=x,r[p+1]+=x,r[p+2]+=x}e.putImageData(s,0,0);let l=new Cn(t);l.anisotropy=12,l.colorSpace=Le;let a=l.clone();a.colorSpace=an;let h=new Fe({map:l,metalness:.63,roughness:.335,bumpMap:a,bumpScale:.00195}),c=new Fe({color:2434599,roughness:.45,metalness:.34}),u=new Fe({color:7367006,roughness:.28,metalness:.71}),d=new Er(1,72),f=new Ir(.908,.942,72);for(let[p,x,m]of[[3.06,-.872,.318],[12.68,1.47,.128],[17.74,.44,.319],[25.04,-1.47,.132],[33.5,-.51,.328],[44.6,.81,.314],[-4.34,.66,.314],[53.3,.52,.314]]){let g=i.group(p,x);g.rotation.y+=o()*2;for(let[y,S,b,w]of[[d,c,.002,1],[f,u,.004,1],[d,h,.005,.893]]){let _=new me(y,S);_.rotation.x=-Math.PI*.5,_.scale.setScalar(w*m),_.position.y=b,_.receiveShadow=!0,_.name="Wakaba \xB7 inspection cover",_.userData.excludeGI=!0,g.add(_)}}}function A_(i){let t=i.rng(191607),e=new Yi(i),n=new Yi(i),s=[6770989,7300666,10062149,9195822,6444318,12225878,7562548,3232560];for(let r=0;r<970;r++){let o=t()>.5?1:-1,l=-16+t()*76,a=o*(t()<.86?1.84-t()**3*.49:t()*1.75);if(r%3===0){let h=new Nt(s[r%s.length]),c=.022+t()*.053,u=c*(.12+t()*.165),d=t()*6.28,f=Math.cos(d),p=Math.sin(d),x=e.vertices.length/3;for(let m=0;m<5;m++)for(let g=-1;g<=1;g++){let y=(m/4-.5)*c,S=g*u*(.047+Math.sin(m/4*Math.PI)),b=.0012+Math.abs(g)*.002+Math.abs(m-2)**2*t()*.0015;if(e.vertex(a+f*y-p*S,b,l+p*y+f*S,h,g===0?1.23:.82,m*.015,g*.013),m>0&&g>-1){let w=x+m*3+g+1;e.faces.push(w-4,w-1,w,w-4,w,w-3)}}}else{let h=.0019+t()**3*.012;n.block(a,l,h*1.6,h*1.18,0,h*.46,new Nt(6644315).multiplyScalar(.41+t()),h*.16)}}e.add("Washed leaves",{side:qe,roughness:.296,normalMap:i.normal("wood")}).userData.excludeGI=!0,n.add("Kerb aggregate",{roughness:.68}).userData.excludeGI=!0}function E_(i){let t=0,e=new Yi(i),n=new Yi(i),s=new Yi(i),r=new Yi(i),o=i.rng(455);for(let a of[-1,1])for(let h=0;h<160;h++){let c=-24+(h+.5)*.6,u=a*2.01,d=new Nt(8486520).multiplyScalar(.7+o()*.39),f=new Nt(11183770).multiplyScalar(.69+o()*.41),p=new Nt(7828843).multiplyScalar(.52+o()*.32);for(let m=0;m<2;m++){let g=c-.3+m*.3;r.top(a>0?2.16:-12,a>0?12:-2.16,g,g+.3,-.003,p),r.edge(a*2.16,g,g+.3,-.048,-.003,p);for(let y of[a*1.86,a*2.16])r.top(y-.032,y+.032,g,g+.3,-.026,p,.32)}e.block(u,c,.302,.6,-.22,-.155,2435369);for(let m of[-1,1])e.block(u+.126*m,c,.049,.598,-.155,-.007,d,.0038);if(s.top(u-.102,u+.102,c-.3,c+.3,-.086,new Nt(1383454)),(h+(a>0?6:1))%9===0||o()<.045){t++;for(let m of[-.099,.099])n.block(u+m,c,.016,.594,-.046,-.002,5722956,.002);for(let m of[-.049,.049])n.block(u+m,c,.011,.59,-.043,-.014,3618100);for(let m=0;m<21;m++)n.block(u,c-.29+.027857142857142855*(m+.5),.193,.009,-.038,-.003,6841950,.0016)}else{let m=-.001+o()*.003;e.block(u,c,.207,.551,-.047,m,f,.005);for(let g of[-1,1])for(let y of[-1,1])e.block(u+y*.069,c+g*.285,.067,.022,-.041,m-4e-4,f,.0019)}}let l={map:i.tex("concrete"),normalMap:i.normal("concrete"),normalScale:new rt(.97,.97),roughness:.665};return e.add("U-drain \xB7 precast cheeks, covers and bed",l),r.add("Garden aprons",{...l,roughness:.79}),n.add("Drain grilles",{map:i.tex("metal"),roughness:.33,metalness:.61}),s.add("Drain water",{roughness:.127,metalness:.32}),{covered:320-t,grates:t}}function _d(i){let t=E_(i);return T_(i),A_(i),t}var io=class i extends me{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=e.color!==void 0?new Nt(e.color):new Nt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,l=e.clipBias||0,a=e.shader||i.ReflectorShader,h=e.multisample!==void 0?e.multisample:4,c=new En,u=new O,d=new O,f=new O,p=new xe,x=new O(0,0,-1),m=new be,g=new O,y=new O,S=new be,b=new xe,w=new We(r,o,{samples:h,type:Je}),_=new tn({name:a.name!==void 0?a.name:"unspecified",uniforms:tl.clone(a.uniforms),fragmentShader:a.fragmentShader,vertexShader:a.vertexShader});_.uniforms.tDiffuse.value=w.texture,_.uniforms.color.value=s,_.uniforms.textureMatrix.value=b,this.material=_,this.onBeforeRender=function(v,M,T){let A=this.getReflectionCamera(T);if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(T.matrixWorld),p.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),g.subVectors(d,f),g.dot(u)>0===!0&&this.forceUpdate===!1)return;g.reflect(u).negate(),g.add(d),p.extractRotation(T.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(f),y.subVectors(d,x),y.reflect(u).negate(),y.add(d),A.position.copy(g),A.up.set(0,1,0),A.up.applyMatrix4(p),A.up.reflect(u),A.lookAt(y),A.far=T.far,A.updateMatrixWorld(),A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrix.elements[8]*=-1,A.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(A.projectionMatrix),b.multiply(A.matrixWorldInverse),b.multiply(n.matrixWorld),c.setFromNormalAndCoplanarPoint(u,d),c.applyMatrix4(A.matrixWorldInverse),m.set(c.normal.x,c.normal.y,c.normal.z,c.constant);let L=A.projectionMatrix;A.isOrthographicCamera?(S.x=(Math.sign(m.x)+L.elements[8])/L.elements[0],S.y=(Math.sign(m.y)+L.elements[9])/L.elements[5],S.z=-T.far,S.w=1):(S.x=(Math.sign(m.x)+L.elements[8])/L.elements[0],S.y=(Math.sign(m.y)+L.elements[9])/L.elements[5],S.z=-1,S.w=(1+L.elements[10])/L.elements[14]),m.multiplyScalar(2/m.dot(S)),L.elements[2]=m.x,L.elements[6]=m.y,A.isOrthographicCamera?(L.elements[10]=m.z-l,L.elements[14]=m.w-1):(L.elements[10]=m.z+1-l,L.elements[14]=m.w),n.visible=!1;let P=v.getRenderTarget(),C=v.xr.enabled,N=v.shadowMap.autoUpdate;v.xr.enabled=!1,v.shadowMap.autoUpdate=!1,v.setRenderTarget(w),v.state.buffers.depth.setMask(!0),v.autoClear===!1&&v.clear(),v.render(M,A),v.xr.enabled=C,v.shadowMap.autoUpdate=N,v.setRenderTarget(P);let B=T.viewport;B!==void 0&&v.state.viewport(B),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=()=>{super.dispose(),w.dispose(),n.material.dispose()},this.getReflectionCamera=function(v){let M=this._reflectionCameras.get(v);return M===void 0&&(M=v.clone(),this._reflectionCameras.set(v,M)),M}}};io.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function yd(i,t,e){let n=new io(new Si(1,1),{textureWidth:512,textureHeight:256,multisample:0,clipBias:2e-5});n.rotation.x=-Math.PI*.5,n.updateMatrixWorld(!0);let s=n.getRenderTarget();s.depthBuffer=!0,s.texture.generateMipmaps=!0,s.texture.minFilter=Ye,s.texture.name="Alley \xB7 planar radiance";let r=new xe,o=e.material.userData.surface;return o.uMirror.value=s.texture,o.uMirrorVP.value=r,{resize(l,a){s.setSize(Math.ceil(l),Math.ceil(a))},render(l){e.visible=!1;try{n.onBeforeRender(t,i.scene,l);let a=n.getReflectionCamera(l);r.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse)}finally{e.visible=!0}}}}function R_(){let i=Ai(278136),t=512,e=new Uint8Array(t*t*4);for(let s=0;s<e.length;s++)e[s]=Math.round(255*i());let n=new Xe(e,t,t);return n.wrapS=n.wrapT=fn,n.generateMipmaps=!0,n.minFilter=Ye,n.magFilter=de,n.needsUpdate=!0,n}function Md(i){let{data:t,width:e}=i.material.userData.surface.uNoise.value.image,n=(r,o,l)=>r+(o-r)*l;function s(r,o){let l=Math.floor(r-.5),a=Math.floor(o-.5),h=r-.5-l,c=o-.5-a,u=(d,f)=>t[4*((f+e)%e*e+(d+e)%e)]/255;return n(n(u(l,a),u(l+1,a),h),n(u(l,a+1),u(l+1,a+1),h),c)}return(r,o)=>{let l=o-en(r),a=1-ze.smoothstep(Math.abs(Math.abs(l+Math.sin(r*.77)*.043)-.678),.04,.331),h=.45*s(l*.78+21,r*.53+21)+.26*s(l*1.33-64.3,r*1.63-64.3)+.144*s(l*4.3,r*6.2)+.073+.045*a+.098*ze.smoothstep(Math.abs(l),1.48,1.87)+.07*Math.exp(-((l-.54)**2*4+(r-3.54)**2*.7396));return ze.smoothstep(h,.33,.62)}}function C_(){let i=Ai(6154),t=document.createElement("canvas");t.width=512,t.height=8192;let e=t.getContext("2d",{alpha:!1});e.fillStyle="black",e.fillRect(0,0,t.width,t.height),e.setTransform(128,0,0,-8192/96,256,8192*72/96),e.lineJoin=e.lineCap="round";for(let r=0;r<20;r++){e.save();let o=(i()-.5)*3.3,l=-19+i()*85;e.translate(o,l),e.rotate((i()-.5)*.11);let a=.16+i()*.49,h=.37+i()*2.2;e.fillStyle="rgb(0,"+Math.round(128+i()*125)+",0)",e.strokeStyle="#ac1700",e.lineWidth=.016,e.fillRect(-a,-h,2*a,2*h),e.strokeRect(-a,-h,2*a,2*h),e.strokeStyle="rgba(20,50,0,.68)",e.lineWidth=.007,e.strokeRect(-a-.025,-h-.025,2*a+.05,2*h+.05),e.restore()}e.globalCompositeOperation="lighter";function n(r,o,l,a,h,c){let u=[[r,o]];for(let d=0;d<a;d++){l+=(i()-.5)*.6;let f=l+(i()-.5)*.89,p=.017+i()*.084;r+=Math.sin(f)*p,o+=Math.cos(f)*p,u.push([r,o]),c>0&&i()<.073&&n(r,o,l+(i()<.5?-1:1)*(.49+i()*.8),Math.ceil(a*(.08+i()*.29)),h*.59,c-1)}for(let[d,f]of[[.055,29],[.023,65],[.011,181]]){e.strokeStyle="rgb("+f+",0,0)",e.lineWidth=d*h,e.beginPath();for(let[p,x]of u)e.lineTo(p,x);e.stroke()}}for(let r=0;r<124;r++)n((i()-.5)*3.76,-19+i()*86,(i()-.5)*Math.PI,12+Math.round(i()*54),.48+i()*.96,2);n(-1.72,.96,1.04,59,1.15,2);let s=new Cn(t);return s.anisotropy=8,s}var I_=`
varying vec2 vMeter;
uniform sampler2D uMirror, uA, uB, uNA, uNB, uH, uNoise, uScars;
uniform mat4 uMirrorVP;
uniform float uRain;
uniform float uDrip;
// Isolated drops from overhanging wires and leaves. The wave train is
// computed in metres, not screen coordinates. No rain falls in the air.
vec2 residualDrop(vec2 location,float cameraDist) {
  vec2 cell=floor(location*vec2(.88,.77));
  vec4 rnd=textureLod(uNoise,(cell+vec2(217.5,35.5))/512.,0.);
  float period=3.63+5.1*rnd.w;
  float life=mod(uDrip+period*rnd.z,period);
  vec2 center=vec2(.24)+.52*rnd.xy;
  vec2 delta=location-(cell+center)/vec2(.88,.77);
  float r=length(delta);
  float edge=r-life*.295;
  float phase=edge*137.;
  float envelope=(1.-smoothstep(.016,.095,abs(edge+.024)))*smoothstep(.0,.053,life)*
    (1.-smoothstep(.26,.84,life))*(1.-smoothstep(4.,8.,cameraDist));
  return .028*envelope*sin(phase)*delta/max(.016,r);
}
uniform float uReflect;
uniform int uSurfaceView;
vec4 rn(vec2 p){return texture2D(uNoise,p*(1./512.));}
vec3 reflectedStreet(vec2 uv, float blur, float stretch) {
  vec2 stepv=vec2(0.,stretch);
  vec3 c=textureLod(uMirror,uv,blur).rgb*.26;
  c+=textureLod(uMirror,uv-stepv,blur+.18).rgb*.19;
  c+=textureLod(uMirror,uv+stepv,blur+.18).rgb*.19;
  c+=textureLod(uMirror,uv+stepv*2.35,blur+.46).rgb*.113;
  c+=textureLod(uMirror,uv-stepv*2.35,blur+.46).rgb*.113;
  c+=textureLod(uMirror,uv+stepv*4.3,blur+.84).rgb*.067;
  c+=textureLod(uMirror,uv-stepv*4.3,blur+.84).rgb*.067;
  return c;
}
`,P_=`
vec2 p=vMeter;
vec4 macro=rn(p*vec2(.78,.53)+21.);
vec4 body=rn(p*vec2(1.33,1.63)-64.3);
vec4 small=rn(p*vec2(4.3,6.2));
vec4 grit=rn(p*39.);
vec4 dust=rn(p*140.);
vec2 patchUv=vec2(p.x*.31+.52,p.y*.31);
vec2 original=p/4.04;
vec2 marks=texture2D(uScars,vec2(p.x*.25+.5,(p.y+24.)/96.)+(grit.rg-.5)*vec2(.003,.0002)).rg;
float repair=marks.g;
float split=marks.r;
float blend01=clamp(.05+.35*smoothstep(.35,.76,body.a)+.69*repair,0.,1.);
vec3 gravel=mix(texture2D(uA,original).rgb,texture2D(uB,patchUv).rgb,blend01);
vec3 arh=texture2D(uH,original).rgb;
vec2 grain=mix(texture2D(uNA,original).rg,texture2D(uNB,patchUv).rg,blend01)*2.-1.;
float height=arh.b;
float border=smoothstep(1.48,1.87,abs(p.x));
float track=1.-smoothstep(.04,.331,abs(abs(p.x+sin(p.y*.77)*.043)-.678));
float pool=.45*macro.r+.26*body.r+.144*small.r+.071*grit.b+.045*dust.a+.03*rn(p*15.).b;
pool+=.045*track+.098*border-.028*repair+.084*(.394-height);
pool+=.07*exp(-dot((p-vec2(.54,3.54))*vec2(2.,.86),(p-vec2(.54,3.54))*vec2(2.,.86)));
float puddle=smoothstep(.565,.58,pool)*uRain;
float damp=smoothstep(.316,.568,pool+.035*body.b-.036*grit.g)*uRain;
float wet=mix(.0,.926,damp)+.073*puddle;
vec3 patina=mix(vec3(.475,.494,.55),vec3(.204,.226,.255),wet);
patina*=mix(.893,1.11,macro.b)*(1.-repair*.27)*(1.-split*.845);
patina*=mix(vec3(1.),vec3(.51,.523,.332),border*(.53+.68*small.g));
diffuseColor.rgb=gravel*patina*arh.r*(1.0-.21*track);
diffuseColor.rgb*=1.-puddle*.17;
float rough=mix(.76,.198,wet)+.22*(arh.g-.92)+.14*(height-.4)+.04*(dust.r-.5);
rough=mix(rough,.048+.026*small.a,puddle);
float viewDistance=length(vViewPosition);
vec2 ripple=(rn(p*vec2(8.,13.)).gb-.5)*.004+(rn(p*vec2(49.,90.)).bg-.5)*.002;
if(uDrip>=0.&&puddle>.005&&viewDistance<8.) ripple+=residualDrop(p,viewDistance);
vec2 microSlope=(grain+(dust.ga-.5)*.066)*mix(.82,.31,wet);
microSlope=mix(microSlope,ripple,puddle);
vec3 streetN=normalize(vec3(microSlope.x,1.,-microSlope.y));
`,L_=`
vec3 viewEye=normalize(cameraPosition-ameWorld);
float grazing=1.-saturate(dot(viewEye,streetN));
vec4 reflected=uMirrorVP*vec4(ameWorld,1.);
vec2 screen=reflected.xy/reflected.w*.5+.5;
vec2 slope=microSlope*vec2(.111,.34);
float distFactor=clamp(5./viewDistance,.31,1.);
screen+=slope*distFactor;
float blur=mix(4.12,.66,wet)*(1.-.94*puddle);
blur+=.44*small.b*(1.-puddle);
float varStretch=mix(.028,.0165,wet)*(1.-.971*puddle);
vec3 reflection=reflectedStreet(clamp(screen,.001,.999),blur,varStretch);
// Long, broken tails below bright lamps on the wind-ruffled film.
vec3 gleam=textureLod(uMirror,screen-vec2(0.,varStretch*4.6),2.72).rgb+
           textureLod(uMirror,screen+vec2(0.,varStretch*4.6),2.72).rgb;
gleam+=textureLod(uMirror,screen-vec2(0.,varStretch*7.9),3.49).rgb+
       textureLod(uMirror,screen+vec2(0.,varStretch*7.9),3.49).rgb;
float closeFilm=(1.-smoothstep(4.,12.,viewDistance))*(1.-puddle)*smoothstep(.27,.78,wet);
reflection+=.093*max(gleam-vec3(1.68),vec3(0.))*closeFilm;
reflection*=vec3(1.,1.04,1.08);
float fresnel=.029+.971*pow(grazing,4.16);
float weight=clamp(mix(.02+.057*wet+.019*track,.074,puddle)+fresnel*(.81+.21*puddle),0.,.965);
weight*=smoothstep(.03,.94,wet)*uReflect;
vec3 baseRoad=totalDiffuse+reflectedLight.indirectSpecular*.21;
vec3 specLight=min(reflectedLight.directSpecular,vec3(3.2))*mix(.65,.49,puddle);
outgoingLight=mix(baseRoad,reflection,weight)+specLight;
if(uSurfaceView==1)outgoingLight=vec3(rough);
if(uSurfaceView==2)outgoingLight=vec3(puddle,damp,.13);
if(uSurfaceView==3)outgoingLight=reflection;
`;function bd(i){let t=[],e=[],n=[];for(let a=0;a<=384;a++){let h=-24+a*.25;for(let u of[-1.86,1.86])t.push(i.lane(h)+u,0,-h),e.push(u,h);let c=2*a;a&&n.push(c-2,c-1,c,c,c-1,c+1)}let s=new _e;s.setAttribute("position",new Ut(t,3)),s.setAttribute("uv",new Ut(e,2)),s.setIndex(n),s.computeVertexNormals();let r=new Fe({name:"Rain film and aggregate",color:16777215,roughness:.5}),o={uMirror:null,uMirrorVP:null,uA:i.tex("asphalt"),uB:i.tex("patch"),uNA:i.normal("asphalt"),uNB:i.normal("patch"),uH:i.tex("asphalt-arh"),uScars:C_(),uNoise:R_(),uRain:1,uDrip:0,uReflect:1,uSurfaceView:0};r.userData.surface=Object.fromEntries(Object.entries(o).map(([a,h])=>[a,{value:h}])),r.userData.road=!0,r.onBeforeCompile=a=>{Object.assign(a.uniforms,r.userData.surface),a.vertexShader=`varying vec2 vMeter;
`+a.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vMeter=uv;`),a.fragmentShader=I_+a.fragmentShader.replace("#include <map_fragment>",P_).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(rough,.048,.88);").replace("#include <normal_fragment_maps>","normal=normalize(mat3(viewMatrix)*streetN);").replace("#include <opaque_fragment>",L_+`
#include <opaque_fragment>`)},r.customProgramCacheKey=()=>"wet-asphalt";let l=new me(s,r);return l.name="Street \xB7 wet asphalt",l.receiveShadow=!0,i.scene.add(l),l}var wl=8,rh=192,ar=24,D_={street:.445,headlight:.64,porch:.23,window:.27};function wd(){let i=[];function t(e,n,s,r,o={}){let{type:l="porch",angle:a=Math.PI,direction:h,glow:c=0}=o,u=new Nt(n).multiplyScalar(s*D_[l]),d=h?.clone().normalize()||new O,f=h?Math.cos(a):-2,p=l==="window"?.695:l==="street"?.41:l==="headlight"?.17:c?.23:.48;i.push({position:e,color:u,radius:r,axis:d,cutoff:f,sourceRadius:p,type:l,glow:c})}return{light:t,sources:i}}function Sd(i,t,e){let n=new Xe(i,t,e,yn,Ze);return n.needsUpdate=!0,n}function Td(i){let t=new Float32Array(wl*i.length*4),e=new Float32Array(rh*ar),n=0;i.forEach((o,l)=>{let a=l*wl*4;t.set([...o.position,1/(o.radius*o.radius),...o.color,o.sourceRadius,...o.axis,o.cutoff,-1,o.type==="street"?1:o.type==="headlight"?2:o.type==="window"?3:0,0,0],a)});for(let o=0;o<rh;o++){let l=24-(o+.5)/2,a=i.map((h,c)=>({...h,i:c})).filter(h=>Math.abs(h.position.z-l)<h.radius+.26);if(n=Math.max(n,a.length),a.length>ar)throw Error("Increase light cluster size \u2014 found "+a.length);a.forEach((h,c)=>{e[o*ar+c]=h.i+1})}let s=Sd(t,wl,i.length),r=Sd(e,ar/4,rh);return{uLamps:s,uZones:r,values:t,maxInRow:n}}var Tl=`
uniform highp sampler2D uLamps;
uniform highp sampler2D uZones;
int zone(vec3 p) {return clamp(int(floor((24.-p.z)*2.)),0,191);}
int emitter(int row,int i){return int(texelFetch(uZones,ivec2(i/4,row),0)[i%4]) - 1;}
vec4 lamp(int id,int k){return texelFetch(uLamps,ivec2(k,id),0);}
vec3 powerAt(int id, vec3 point, out vec3 L, out float dist) {
  vec4 p=lamp(id,0);
  vec3 v=p.xyz-point;
  float sq=max(.00001,dot(v,v));
  dist=sqrt(sq);
  L=v/dist;
  float t=sq*p.w;
  if(t>=1.)return vec3(0.);
  vec4 outputLight=lamp(id,1);
  vec4 axis=lamp(id,2);
  float cone=1.;
  if(axis.w>-1.5){
    float cosTheta=dot(axis.xyz,-L);
    cone=smoothstep(axis.w,axis.w+.49*(1.-axis.w),cosTheta);
    if(axis.w>.7){
      // A low beam has a wide, shallow footprint with a soft horizon
      // cutoff. Suppress the bright circular pool of a bare spot lamp.
      vec3 right=normalize(cross(vec3(0.,1.,0.),axis.xyz));
      vec3 up=cross(axis.xyz,right);
      vec2 uv=vec2(dot(-L,right),dot(-L,up))/max(.05,cosTheta);
      vec2 core=uv*vec2(2.26,4.96);
      vec2 spill=uv*vec2(1.64,2.95);
      float profile=exp(-dot(core,core))+.57*exp(-dot(spill,spill));
      float cutoff=smoothstep(-.046,.101,.038+.026*uv.x+L.y);
      cone*=profile*cutoff;
    }
  }
  float f=1.-t*t;
  return outputLight.rgb*(cone*f*f/(sq+outputLight.a*outputLight.a));
}
`;function Ad(i,t,e,n=!1){let s=i.sources.filter(x=>x.type==="street"||x.type==="headlight"),r=4,o=Math.ceil(s.length/r),l=n?384:768,a=new In(r*l,o*l,_n);a.minFilter=a.magFilter=De;let h=new We(r*l,o*l,{depthTexture:a,depthBuffer:!0});h.texture.name="Shadow atlas";let c=new rn,u=new as({side:qe}),d=[],f=new Map;i.scene.traverse(x=>{if(!x.isMesh||!x.visible)return;let m=x.material;if(d.push([x,m,x.visible]),m.transparent||m.userData.road||x.userData.excludeGI||m.emissiveIntensity>2){x.visible=!1;return}m.alphaTest>0?(f.has(m)||f.set(m,new as({side:qe,alphaTest:m.alphaTest,map:m.map})),x.material=f.get(m)):x.material=u});let p=t.autoClear;try{t.autoClear=!1,t.setRenderTarget(h),t.clear(),s.forEach((x,m)=>{let g=x.type==="headlight",y=i.sources.indexOf(x)*wl*4,S=m%r,b=Math.floor(m/r);c.position.copy(x.position),c.up.set(0,g?1:0,g?0:-1),c.lookAt(x.position.clone().add(x.axis)),c.fov=g?69:129,c.near=.11,c.far=x.radius+.4,c.updateProjectionMatrix(),c.updateMatrixWorld(!0);let w=new xe().multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);e.values[y+12]=m,e.values.set(w.elements,y+16),h.viewport.set(S*l,b*l,l,l),t.setRenderTarget(h),t.render(i.scene,c)})}finally{for(let[x,m,g]of d)x.material=m,x.visible=g;u.dispose();for(let x of f.values())x.dispose();t.autoClear=p,t.setRenderTarget(null)}return e.uLamps.needsUpdate=!0,{rt:h,depth:a,layout:new O(r,o,l)}}var Ed=`
uniform highp sampler2D uShadowMap;
uniform vec3 uTile;
uniform float uLampsOn;
float shadowAt(int id,vec3 p,vec3 n,vec3 L){
  float ix=lamp(id,3).x;
  if(ix<-.5)return 1.;
  mat4 vp=mat4(lamp(id,4),lamp(id,5),lamp(id,6),lamp(id,7));
  float facing=max(0.,dot(n,L));
  vec4 clip=vp*vec4(p+n*(.011+.015*(1.-facing)),1.);
  vec3 v=clip.xyz/clip.w*.5+.5;
  float edge=max(abs(v.x-.5),abs(v.y-.5));
  if(edge>.497||v.z>1.||v.z<0.)return 1.;
  vec2 atlas=(vec2(mod(ix,uTile.x),floor(ix/uTile.x))+v.xy)/uTile.xy;
  float compare=v.z-.0004-.00075*(1.-facing);
  float occlusion=0.;
  vec2 inv=1./(uTile.xy*uTile.z);
  for(int j=0;j<9;j++){
    float angle=float(j)*2.399963;
    vec2 d=vec2(cos(angle),sin(angle))*sqrt(float(j))*.76;
    float z=textureLod(uShadowMap,atlas+d*inv,0.).r;
    occlusion+=step(z,compare);
  }
  return 1.-occlusion*(.89/9.)*(1.-smoothstep(.413,.493,edge));
}
`;function Cd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new _e;a.morphTargetsRelative=l;let h=0;for(let c=0;c<i.length;++c){let u=i[c],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;a.addGroup(h,p,c),h+=p}}if(e){let c=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+c);c+=i[d].attributes.position.count}a.setIndex(u)}for(let c in r){let u=Rd(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;a.setAttribute(c,u)}for(let c in o){let u=o[c][0].length;if(u!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[c]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[c].length;++x)f.push(o[c][x][d]);let p=Rd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;a.morphAttributes[c].push(p)}}}return a}function Rd(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=c.isInterleavedBufferAttribute?Ze:c.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),l=new Be(o,e,n),a=0;for(let h=0;h<i.length;++h){let c=i[h];if(c.isInterleavedBufferAttribute){let u=a/e;for(let d=0,f=c.count;d<f;d++)for(let p=0;p<e;p++){let x=c.getComponent(d,p);l.setComponent(d+u,p,x)}}else o.set(c.array,a);a+=c.count*e}return s!==void 0&&(l.gpuType=s),l}var N_=new Float64Array(1),IS=new Int32Array(N_.buffer);function U_(i,t,e){let n=new Rn;n.name=e>0?"South turn":"North turn",n.position.set(e>0?-4.1:-4.8,0,e>0?22.13:-71.48),n.rotation.y=e*Math.PI*.5,i.scene.add(n),n.updateMatrixWorld(!0);let r=(e>0?[6,7,9]:[0,4,3]).map((l,a)=>({side:-1,index:l,s:(a-1)*8.34+(e>0?1.86:-.8),w:8.34,wall:2.6,front:4.71,gate:(a===1?-1:1)*2.12})),o={...i,scene:n,lane:()=>0,yaw:()=>0,pos:(l,a=0,h=0)=>new O(a,h,-l),plots:r,light(l,a,h,c,u){let d=l.applyMatrix4(n.matrixWorld);if(Math.abs(d.x+4.5)>8.1)return;let f=u.direction?.clone().transformDirection(n.matrixWorld);i.light(d,a,h*.85,c,{...u,direction:f})}};n.userData.plots=r,_l(o,t)}function Id(i,t){let e=i.rng(5204),n=[],s=[],r=new Gn;function o(l,a,h,c,u,d,f,p=0,x=!1){let m=r.clone();m.scale(c,u,d),m.rotateX(p),m.translate(l,a,h);let g=new Nt(f),y=new Float32Array(m.attributes.position.count*3);for(let S=0;S<y.length;S+=3)g.toArray(y,S);m.setAttribute("color",new Be(y,3)),(x?s:n).push(m)}for(let l of[-1,1]){let a=l>0?25.1:-74.3;U_(i,t,l);let h=l>0?-.24:-.235;o(-4.65,h,a-l*2.7,23,.469,6.1,5132371);for(let c=0;c<3;c++){let u=-17+c*14.1+2*e(),d=6.9+e()*4.6;if(o(u,d/2,a+l*16,13.4,d,9.3,6579316),o(u,d+.16,a+l*16,13.72,.29,9.56,4276556),o(u+1.6,d+1.16,a+l*16,3.8,2.1,3.6,5789537),c!==1){o(u+2,d+3.26,a+l*16,.041,3.19,.041,4212050),o(u+2,d+4.72,a+l*16,1.34,.039,.037,4341316);for(let f=0;f<7;f++)o(u+1.4+f*.19,d+4.72,a+l*16,.016,.018,.82-.055*f,2567222)}}o(0,-.193,a+l*3.4,100,.37,21,3422525)}for(let l of[-1,1])for(let a=0;a<8;a++){let h=7+e()*8,c=l*(21+e()*11),u=18-a*13;o(c,h*.5-1,u,12,h+2,11,8225424),o(c,h,u,12.41,.4,11.4,5396323);for(let d=0;d<Math.floor(h/2.95);d++){o(c-l*6.25,2.86*d+.41,u,1.36,.33,10.8,5858160);for(let f=-1;f<=1;f++){let p=e()<.23,x=c-l*6,m=u+f*3.5,g=2.86*d+1.66;o(x,g,m,.1,1.44,2.35,p?11700580:5003888,0,p);for(let y of[-1,0,1])o(x-l*.09,g,m+y*1.14,.11,1.54,.076,3490642);o(x-l*.084,g+.66,m,.22,.115,2.5,3228241),o(x-l*.81,g-.31,m,.042,.043,2.64,2503749);for(let y=-4;y<=4;y++)o(x-l*.81,g-.73,m+y*.32,.037,.81,.034,2503749)}}}for(let[l,a]of[[n,new Fe({roughness:.72,vertexColors:!0})],[s,new ks({vertexColors:!0})]]){let h=new me(Cd(l),a);h.name="Back streets \xB7 "+(l===n?"roofscape":"windows"),i.scene.add(h);for(let c of l)c.dispose()}}async function Pd(i,{low:t=!1,progress:e=()=>{}}={}){let n=new br,[s,r]=await Promise.all([y0(),M0()]);e(.21);let o={..._0(n),...s,...wd(),obstacles:[],localReflections:[]},l=b0(i,n,r,t);e(.33);let a=await _l(o);e(.43);let h=L0(o);await vd(o),e(.6);let c=_d(o),u=bd(o);Id(o,a),n.updateMatrixWorld(!0),n.matrixWorldAutoUpdate=!1;let d=Td(o.sources),f={triangles:0,meshes:0,materials:0,houses:o.plots.length,crossStreetHouses:6,planting:h,drainSections:c,poles:o.poles.length,emitters:o.sources.length,lampTypes:o.sources.reduce((x,m)=>(x[m.type]=(x[m.type]||0)+1,x),{}),busiestLightCluster:d.maxInRow},p=new Set;return n.traverse(x=>{if(!x.isMesh)return;let m=x.geometry;p.add(x.material),f.meshes++,f.triangles+=(m.index?.count||m.attributes.position.count)/3*(x.count||1)}),f.materials=p.size,e(.71),Object.assign(o,{road:u,sky:l,clusters:d,stats:f}),o}var F_={width:64,height:32,depth:256,step:.375,origin:[-12,0,-72]};async function Ld(i=!1){let{width:t,height:e,depth:n}=F_,s;if(!i){let l=await fetch(Zr("radiance.bin"));if(!l.ok)throw Error("Missing irradiance bake. Run npm run bake.");let a=await new Response(l.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();if(s=new Uint8Array(a),s.length!==t*e*n*12)throw Error("Baked volume dimensions differ from lighting.js")}let r=i?new Xe(new Uint8Array([255,255,255,255]),1,1):await new ls().loadAsync(Zr("contact.webp"));r.flipY=!1,r.colorSpace=an,r.anisotropy=4,r.needsUpdate=!0;let o=i?new Mi(new Uint8Array(4),1,1,1):new Mi(s,t,e*3,n);return o.format=yn,o.minFilter=o.magFilter=de,o.needsUpdate=!0,{texture:o,contact:r,enabled:!i}}var O_=`
uniform highp sampler3D uGI;
uniform sampler2D uContact;
uniform float uGround;
uniform float uProbeWeight;
uniform float uBounce;
uniform float uSkyLight;
uniform float uSourceGain;
uniform float uFogDist;
uniform vec3 uAmeHaze;
uniform int uLightingView;
vec4 cell(vec3 uv,float level){
  return textureLod(uGI,vec3(uv.x,(uv.y+level)/3.,uv.z),0.);
}
// The atlas stores zeroth-order colour and a luminance-weighted directional
// moment for the sky and for bounced light separately. Convolve with a cosine.
void probe(vec3 p,vec3 n,out vec3 sky,out vec3 bounce,out float ao){
  vec3 coord=(p+vec3(12.,0.,72.)+n*.246)/vec3(24.,12.,96.);
  vec3 margin=vec3(.5/64.,.5/32.,.5/256.);
  vec3 uv=clamp(coord,margin,1.-margin);
  float mask=(1.-smoothstep(.0,.065,length(uv-coord)))*uProbeWeight;
  vec4 a=cell(uv,0.);
  vec4 b=cell(uv,1.);
  vec4 c=cell(uv,2.);
  vec3 S=a.rgb*a.rgb*1.35;
  vec3 B=vec3(a.a,b.xy);B=B*B*1.6;
  vec3 M=vec3(b.zw,c.x)*2.-1.;
  vec3 D=c.yzw*2.-1.;
  vec3 hemisphere=mix(vec3(.032,.035,.059),vec3(.207,.279,.455),n.y*.5+.5);
  vec3 adaptiveSky=S*vec3(2.84,3.04,1.42)+vec3(.014,.025,.031);
  sky=mix(hemisphere,adaptiveSky*max(.19,1.+1.78*dot(n,M)),mask);
  bounce=mix(vec3(.013,.012,.02),B*max(.16,1.+1.74*dot(n,D)),mask);
  ao=mix(.72,clamp((S.b+S.g)*3.95+.13,.05,1.),mask);
}
`,B_=`
vec3 ameWorld=ameWP;
vec3 wsN=transformNormalByInverseViewMatrix(geometryNormal,viewMatrix);
vec3 ameSky, ameDiffuse;
float ameAO;
probe(ameWorld,wsN,ameSky,ameDiffuse,ameAO);
int row=zone(ameWorld);
for(int i=0;i<${ar};i++){
  int id=emitter(row,i);
  if(id<0)break;
  vec3 L;float dist;
  vec3 energy=powerAt(id,ameWorld,L,dist);
  if(dot(wsN,L)>.0 && energy.r>.00002) {
    IncidentLight fixture;
    fixture.direction=mat3(viewMatrix)*L;
    fixture.color=energy*shadowAt(id,ameWorld,wsN,L)*uLampsOn;
    fixture.visible=true;
    RE_Direct(fixture,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
  }
  #ifdef AME_LEAVES
  else if(energy.r>.00002) {
    float wrap=max(0.,dot(-wsN,L))*.29;
    reflectedLight.directDiffuse+=wrap*energy*material.diffuseColor*(1./PI)*uLampsOn*shadowAt(id,ameWorld,-wsN,L);
  }
  #endif
}
// Suppress the unoccluded environment diffuse term. The environment
// still provides prefiltered specular lighting at the material roughness.
irradiance=PI*(ameSky*uSkyLight+ameDiffuse*uBounce+vec3(.004,.006,.009));
radiance*=mix(.38,1.,ameAO);
`,z_=`
// The contact field is stored in world XZ. Only ground-facing materials
// near grade can receive it. A tyre should not shade the top of its own rim.
float groundWeight=smoothstep(.15,.80,wsN.y)*(1.-smoothstep(.018,.106,abs(ameWorld.y)))*uGround;
vec2 groundUV=(ameWorld.xz+vec2(12.,72.))/vec2(24.,96.);
float visibility=texture2D(uContact,groundUV).r;
gl_FragColor.rgb*=mix(1.,max(.14,visibility),groundWeight);
float fogStrength=1.-exp(-pow(max(0.,length(vViewPosition)-1.)*uFogDist,1.77));
vec3 eyeDir=normalize(ameWorld-cameraPosition);
vec3 fogTint=mix(uAmeHaze,uAmeHaze*vec3(1.42,1.15,1.03),max(0.,-eyeDir.z));
gl_FragColor.rgb=mix(gl_FragColor.rgb,fogTint,fogStrength);
if(uLightingView==1)gl_FragColor.rgb=ameSky;
if(uLightingView==2)gl_FragColor.rgb=ameDiffuse*3.;
if(uLightingView==3)gl_FragColor.rgb=vec3(ameAO*.4);
if(uLightingView==4)gl_FragColor.rgb=diffuseColor.rgb;
`;function Dd(i,t,e,n){let s={uBreeze:0,uGI:n.texture,uContact:n.contact,uGround:1,uProbeWeight:n.enabled?1:0,uLamps:t.uLamps,uZones:t.uZones,uShadowMap:e.depth,uTile:e.layout,uLampsOn:1,uSourceGain:1,uSkyLight:1.04,uBounce:1.13,uFogDist:.0165,uAmeHaze:new Nt(.102,.132,.178),uLightingView:0},r=Object.fromEntries(Object.entries(s).map(([l,a])=>[l,{value:a}])),o=new Set;return i.scene.traverse(l=>{if(!l.isMesh||!l.material.isMeshStandardMaterial||o.has(l.material))return;let a=l.material;o.add(a),a.userData.foliage&&(a.defines={...a.defines,AME_LEAVES:1});let h=a.onBeforeCompile,c=a.customProgramCacheKey();a.onBeforeCompile=function(u,d){if(h.call(this,u,d),Object.assign(u.uniforms,r),a.vertexColors){let f=p=>$t[p].replace("varying vec4 vColor","centroid varying vec4 vColor");u.vertexShader=u.vertexShader.replace("#include <color_pars_vertex>",f("color_pars_vertex")),u.fragmentShader=u.fragmentShader.replace("#include <color_pars_fragment>",f("color_pars_fragment")).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb=clamp(diffuseColor.rgb,vec3(0.),vec3(1.));`)}u.vertexShader=`varying vec3 ameWP;
`+u.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        ameWP=(vec4(mvPosition.xyz-viewMatrix[3].xyz,0.)*viewMatrix).xyz;`),a.userData.foliage&&(u.vertexShader=`uniform float uBreeze;
`+u.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          float top = smoothstep(.48,4.7,position.y);
          float drift = dot(position,vec3(.417,.308,-.402));
          float wind = uBreeze*1.35+drift;
          float gust = .65+.35*sin(.54*uBreeze-.84*drift);
          float tip = .28+.72*fract(uv.y*4.+.996);
          float travel = (.0027+.018*top)*tip*gust;
          transformed.x += travel*(sin(wind)+.32*sin(2.6*wind+position.y*1.21));
          transformed.z += travel*.53*sin(wind*1.4+position.x*1.6);
          transformed.y += travel*.26*sin(2.65*wind+position.z*2.7);`)),u.fragmentShader=`varying vec3 ameWP;
`+Tl+Ed+O_+u.fragmentShader.replace("#include <lights_fragment_end>",B_+`
#include <lights_fragment_end>`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
           totalEmissiveRadiance*=uSourceGain;`).replace("#include <fog_fragment>",z_)},a.customProgramCacheKey=()=>c+"-ame-radiance",a.needsUpdate=!0}),r}function Nd(i,t,e,n=!1){let s=new Wi(i),r=[],o=e.material;e.material=new Fe({color:3422274,roughness:.43});for(let l of t.localReflections){let a=[];t.scene.traverse(c=>{c.isMesh&&c.visible&&(l.materials.includes(c.material)||l.materials.length>1&&c.name==="Kei hatchback")&&(c.visible=!1,a.push(c))});let h=s.fromScene(t.scene,0,.045,100,{size:n?128:256,position:l.position});for(let c of a)c.visible=!0;for(let c of l.materials)c.envMap=h.texture,c.needsUpdate=!0;r.push(h)}return e.material.dispose(),e.material=o,s.dispose(),r}var k_=`
uniform highp sampler2D depthTex;
uniform vec2 planes, focal, pixel;
float linearZ(vec2 uv) {
  float z=textureLod(depthTex,uv,0.).r;
  return planes.x*planes.y/(planes.y-z*(planes.y-planes.x));
}
vec3 locate(vec2 uv) {return vec3((2.*uv-1.)*focal,-1.)*linearZ(uv);}
vec3 tangent(vec3 P,vec2 stepUV){
  vec3 a=locate(vUv+stepUV)-P;
  vec3 b=P-locate(vUv-stepUV);
  return abs(a.z)<abs(b.z)?a:b;
}
void main() {
  vec3 P=locate(vUv);
  float z=-P.z;
  if(z>37.) {gl_FragColor=vec4(1.,z,0.,1.);return;}
  vec3 X=tangent(P,vec2(pixel.x,0.)),Y=tangent(P,vec2(0.,pixel.y));
  vec3 N=normalize(cross(X,Y));
  float rot=6.283185*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  float radius=clamp(.17+.017*z,.18,.55);
  vec2 extent=radius/(2.*focal*z);
  float sum=0.;
  float norm=0.;
  for(int j=0;j<TAPS;j++){
    float q=(float(j)+.52)/float(TAPS);
    float phi=2.399963*float(j)+rot;
    vec2 offset=vec2(cos(phi),sin(phi))*extent*(.06+.94*q*q);
    vec3 V=locate(vUv+offset)-P;
    float len=length(V);
    float occ=max(0.,(dot(N,V)-.0026*z-.002)/(len+.0001)-.049);
    float weight=1.-.41*q;
    sum+=weight*occ*(1.-smoothstep(.012,radius,len));
    norm+=weight;
  }
  float occlusion=clamp(sum*3.35/norm,.0,.78);
  gl_FragColor=vec4(1.-occlusion,z,0.,1.);
}
`,G_=`
uniform sampler2D aotex;
uniform vec2 stepv;
void main(){
  vec2 c=texture2D(aotex,vUv).rg;
  float sum=c.x*1.3,weight=1.3;
  for (int i=1;i<=3;i++){
    for (int j=-1;j<2;j+=2){
      vec2 n=textureLod(aotex,vUv+stepv*float(i*j),0.).rg;
      float w=exp2(-abs(c.y-n.y)/(.012+.014*c.y)-float(i*i)*.252);
      sum+=n.x*w;weight+=w;
    }
  }
  gl_FragColor=vec4(sum/weight,c.y,0.,1.);
}
`,V_=`
uniform sampler2D frameTex,mistTex;
void main(){
  vec3 light=texture2D(frameTex,vUv).rgb+texture2D(mistTex,vUv).rgb;
  float l=clamp(dot(light,vec3(.2126,.7152,.0722)),.0035,1.65);
  float w=1.-.68*smoothstep(.03,.61,length(vUv-vec2(.5,.46)));
  gl_FragColor=vec4(log2(l)*w,w,0.,1.);
}
`,H_=`
uniform sampler2D prev,reading;
uniform float dt,ev,automatic;
void main(){
  vec2 meter=textureLod(reading,vec2(.5),6.).xy;
  float logL=meter.x/max(.001,meter.y);
  float goal=mix(1.37,clamp(exp2((-3.9-logL)*.475),.73,2.38),automatic)*exp2(ev);
  float old=texture2D(prev,vec2(.5)).x;
  float timeConstant=goal>old?1.87:3.27;
  float value=mix(old,goal,1.-exp(-timeConstant*dt));
  if(dt>2.)value=goal;
  gl_FragColor=vec4(value,goal,logL,1.);
}
`,W_=`
uniform sampler2D source;
uniform vec2 taps;
uniform float first;
vec3 highlight(vec2 q){
  vec3 c=texture2D(source,q).rgb;
  if(first>0.){
    float l=max(max(c.x,c.y),c.z);
    c*=smoothstep(.25,1.31,l);
  }
  return c;
}
void main(){
  vec3 c=highlight(vUv)*.25;
  c+=highlight(vUv+taps)*.125+highlight(vUv-taps)*.125;
  c+=highlight(vUv+taps*vec2(-1.,1.))*.125+highlight(vUv+taps*vec2(1.,-1.))*.125;
  c+=highlight(vUv+vec2(taps.x*1.43,0.))*.0625+highlight(vUv-vec2(taps.x*1.43,0.))*.0625;
  c+=highlight(vUv+vec2(0.,taps.y*1.43))*.0625+highlight(vUv-vec2(0.,taps.y*1.43))*.0625;
  gl_FragColor=vec4(c,1.);
}
`,X_=`
uniform sampler2D sharper,broader;
uniform vec2 taps;
void main(){
  vec3 sum=vec3(0.);
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
    vec2 a=vec2(i,j);
    sum+=textureLod(broader,vUv+a*taps,0.).rgb*((2.-abs(a.x))*(2.-abs(a.y))*.0625);
  }
  gl_FragColor=vec4(sum*.805+texture2D(sharper,vUv).rgb*.38,1.);
}
`,q_=`
uniform sampler2D frameTex,glare,iris,aoTex,mistTex;
uniform float film,vignette,bloom,distort,grain,clock,ao,aberration;
uniform vec2 pixel;
float rand(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));a+=dot(a,a.yxz+33.33);return fract((a.x+a.y)*a.z);}
vec3 display(vec3 x){
  // Filmic shoulder and partial luminance preservation near saturation.
  vec3 c=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);
  // Compress the highest stops gradually so warm glass ribs survive.
  vec3 shoulder=max(vec3(.0),c-.946);
  c=min(c,vec3(.946))+shoulder/(1.+shoulder*9.8);
  vec3 grey=vec3(dot(c,vec3(.226,.704,.07)));
  c=mix(grey,c,.992);
  return clamp(c,0.,1.);
}
vec3 encode(vec3 linearRGB){
  return mix(12.92*linearRGB,1.055*pow(max(linearRGB,0.),vec3(.4166667))-.055,step(.0031308,linearRGB));
}
void main(){
  vec2 p=vUv-.5;
  vec2 lens=p*2.;
  float rsq=dot(lens,lens);
  vec2 uv=.5+p*(1.+distort*(rsq-2.));
  vec2 chroma=p*(aberration*rsq);
  vec3 src=texture2D(frameTex,uv).rgb;
  if(aberration>0.){
    src.r=texture2D(frameTex,uv+chroma).r;
    src.b=texture2D(frameTex,uv-chroma).b;
  }
  float light=dot(src,vec3(.2126,.7152,.0722));
  float attenuation=texture2D(aoTex,uv).r;
  src*=mix(1.,attenuation,ao*(1.-smoothstep(.19,.62,light)));
  vec3 flare=texture2D(glare,uv).rgb;
  vec3 c=src+flare*bloom+texture2D(mistTex,uv).rgb;
  float exposure=texture2D(iris,vec2(.5)).r;
  c*=exposure*(1.-vignette*smoothstep(.06,1.93,rsq));
  // Emulate mild tungsten halation and a cool blue-sensitive shadow response.
  vec3 tinted=c*vec3(.988,1.025,1.064);
  vec3 mid=display(max(vec3(0.),mix(c,tinted,film)));
  vec3 col=encode(mid);
  vec3 toe=vec3(.012,.021,.036);
  col=col*(1.-toe)+toe;
  float y=dot(col,vec3(.23,.68,.09));
  float noise=rand(gl_FragCoord.xy+fract(clock*.135)*990.)+rand(gl_FragCoord.yx+fract(clock*.167)*762.)-1.;
  col+=noise*grain*(.72+1.12*sqrt(max(.0,y*(1.-y))));
  gl_FragColor=vec4(clamp(col,0.,1.),1.);
}
`;function Ud(i,t,e,n){let s=wn(1,1,{depthTexture:new In(1,1,_n),depthBuffer:!0,samples:e?0:4}),r=wn(64,64,{minFilter:Ye,generateMipmaps:!0}),o=[wn(),wn()],l=[wn(),wn()],a=Array.from({length:6},()=>wn()),h=Array.from({length:5},()=>wn()),c=Dn(k_,{depthTex:s.depthTexture,planes:new rt(t.near,t.far),pixel:new rt,focal:new rt},{TAPS:e?10:17}),u=Dn(G_,{aotex:null,stepv:new rt}),d=Dn(V_,{frameTex:s.texture,mistTex:n.texture}),f=Dn(H_,{prev:null,reading:r.texture,dt:0,ev:0,automatic:1}),p=Dn(W_,{source:null,taps:new rt,first:1}),x=Dn(X_,{broader:null,sharper:null,taps:new rt}),m=Dn(q_,{frameTex:s.texture,mistTex:n.texture,glare:h[0].texture,iris:null,aoTex:l[0].texture,film:1,vignette:.285,bloom:.132,grain:.017,distort:.016,aberration:.0011,ao:.915,clock:0,pixel:new rt}),g=0,y=!0,S={exposure:0,auto:!0,scattering:1,bloom:.132,grain:.017,lens:.016,ao:.915,film:1};function b(M,T,A=4){s.samples!==A&&s.width===M&&s.height===T&&s.dispose(),s.samples=A,s.setSize(M,T),n.resize(M,T);for(let I of l)I.setSize(Math.ceil(M*(e?.5:.79)),Math.ceil(T*(e?.5:.79)));for(let I=0;I<a.length;I++){let L=Math.max(1,M>>I+1),P=Math.max(1,T>>I+1);a[I].setSize(L,P),h[I]?.setSize(L,P)}c.u.pixel.value.set(1/M,1/T),m.u.pixel.value.set(1/M,1/T)}function w(M,T,A=!1){n.render(i,s.depthTexture,S.scattering),d(i,r),f.u.prev.value=o[g].texture,f.u.dt.value=y||A?10:M,f.u.ev.value=S.exposure,f.u.automatic.value=S.auto?1:0,g=1-g,f(i,o[g]),y=!1;let I=l[0].width,L=l[0].height;if(S.ao>0){let P=Math.tan(.5*ze.degToRad(t.fov));c.u.focal.value.set(P*t.aspect,P),c(i,l[0]);for(let C=0;C<=1;C++)u.u.stepv.value.set((1-C)/I,C/L),u.u.aotex.value=l[C].texture,u(i,l[1-C])}if(S.bloom>0){for(let P=0;P<a.length;P++){let C=P?a[P-1]:s;p.u.source.value=C.texture,p.u.first.value=P===0?1:0,p.u.taps.value.set(1.04/C.width,1.04/C.height),p(i,a[P])}for(let P=h.length-1;P>=0;P--){let C=h[P+1]||a[P+1];x.u.sharper.value=a[P].texture,x.u.broader.value=C.texture,x.u.taps.value.set(1.29/C.width,1.29/C.height),x(i,h[P])}}m.u.iris.value=o[g].texture,m.u.clock.value=T,m.u.bloom.value=S.bloom,m.u.grain.value=S.grain,m.u.distort.value=S.lens,m.u.aberration.value=S.lens*.0625,m.u.vignette.value=.285*S.film,m.u.film.value=S.film,m.u.ao.value=S.ao,m(i)}function _(){let M=new Uint16Array(4);i.readRenderTargetPixels(o[g],0,0,1,1,M);let[T,A,I]=Array.from(M,Hn.fromHalfFloat);return{exposure:T,goal:A,logLuminance:I}}function v(){let M=new Uint16Array(s.width*s.height*4);i.readRenderTargetPixels(s,0,0,s.width,s.height,M);let T=0,A=0,I=0,L=[],P=0,C=0;for(let N=0;N<M.length;N+=4){let B=Math.max(M[N],M[N+1],M[N+2]);if(B>=31744)for(let z=0;z<3;z++){let q=Hn.fromHalfFloat(M[N+z]);(!Number.isFinite(q)||q<-1e-5)&&(I++,Number.isFinite(q)?P++:C++,L.length<10&&L.push([N/4%s.width,s.height-1-Math.floor(N/4/s.width),z,String(q),M[N+z]]))}else T=Math.max(T,B),B>15360&&A++}return{size:[s.width,s.height],maximum:Hn.fromHalfFloat(T),aboveOne:A,invalid:I,negative:P,nonfinite:C,samples:L}}return{sceneRT:s,resize:b,finish:w,inspect:_,inspectRadiance:v,settings:S}}function Fd(i){let t=new Si(1,1),e=[];for(let n of i.sources.filter(s=>s.glow)){let s=n.type==="headlight",r=n.type==="street",o=n.color.clone().multiplyScalar(1/Math.max(1e-4,n.color.r)),l=r?2.45:s?1.87:.79,a=new tn({transparent:!0,blending:Fr,depthWrite:!1,depthTest:!0,uniforms:{power:{value:r?.158:s?.242:.068},tint:{value:o},diameter:{value:l},spot:{value:s?1:0},forward:{value:n.axis}},vertexShader:`
      uniform float diameter;uniform float spot;uniform vec3 forward;
      varying vec2 offset;
      varying float strength;
      void main(){
        vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);
        vec3 toEye=normalize(cameraPosition-modelMatrix[3].xyz);
        strength=mix(1.,smoothstep(.59,.972,dot(forward,toEye)),spot);
        float spread=1.+spot*.027*max(0.,-c.z-7.);
        offset=position.xy*2.;
        c.xy+=diameter*position.xy*spread;
        gl_Position=projectionMatrix*c;
      }`,fragmentShader:`
      varying vec2 offset;varying float strength;uniform float power;uniform vec3 tint;uniform float spot;
      void main(){
        float d=length(offset);
        float scatter=exp(-5.4*d)*(1.-smoothstep(.68,1.,d));
        float core=exp(-28.*d);
        float h=exp(-abs(offset.y)*114.)*exp(-abs(offset.x)*5.5);
        float v=exp(-abs(offset.x)*139.)*exp(-abs(offset.y)*8.);
        float flare=(scatter*1.52+core*3.4+(.37+spot*.71)*h+.34*v)*power;
        gl_FragColor=vec4(tint*flare*strength,1.);
      }`}),h=new me(t,a);h.position.copy(n.position),r&&(h.position.y+=.15),s&&h.position.addScaledVector(n.axis,.015),h.name="Misted air \xB7 "+n.type,h.userData.excludeGI=!0,h.renderOrder=980,i.scene.add(h),h.updateMatrixWorld(!0),e.push(h)}return e}var Y_=`
uniform highp sampler2D depthTex, uShadowMap;
uniform vec3 uTile;
uniform vec2 planes, focal;
uniform mat3 toWorld;
uniform vec3 eye;
uniform int sources[COUNT];
uniform float gain;
${Tl}
float visibility(int id, vec3 point){
  float tile=lamp(id,3).x;
  mat4 vp=mat4(lamp(id,4),lamp(id,5),lamp(id,6),lamp(id,7));
  vec4 p=vp*vec4(point,1.);
  vec3 v=.5+.5*p.xyz/max(.0001,p.w);
  if(p.w<.11||max(abs(v.x-.5),abs(v.y-.5))>.496||v.z>1.)return 1.;
  vec2 uv=(vec2(mod(tile,uTile.x),floor(tile/uTile.x))+v.xy)/uTile.xy;
  return step(v.z-.0005,textureLod(uShadowMap,uv,0.).x);
}
void main(){
  float z=textureLod(depthTex,vUv,0.).r;
  float linearZ=planes.x*planes.y/(planes.y-z*(planes.y-planes.x));
  vec3 view=vec3((vUv*2.-1.)*focal,-1.);
  vec3 d=toWorld*normalize(view);
  float limit=min(linearZ*length(view),54.);
  float offset=.25+.5*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec3 total=vec3(0.);
  for(int j=0;j<COUNT;j++){
    int id=sources[j];
    vec4 meta=lamp(id,3);
    vec3 loc=lamp(id,0).xyz;
    bool head=meta.y>1.5;
    float radius=head?8.8:4.15;
    vec3 delta=loc-eye;
    float t0=dot(delta,d);
    float h2=max(.0,dot(delta,delta)-t0*t0);
    if(h2>=radius*radius||t0+radius<=0.||t0-radius>=limit)continue;
    float chord=sqrt(radius*radius-h2);
    float a=max(.0,t0-chord),b=min(t0+chord,limit);
    if(head){
      // Drop samples behind the reflector or entirely above the cutoff.
      vec3 beam=lamp(id,2).xyz;
      float w=dot(d,beam);
      float first=dot(delta,beam);
      if(max(a*w,b*w)<first)continue;
      float crossing=first/(abs(w)>.00001?w:.00001);
      if(w>0.)a=max(a,crossing);else b=min(b,crossing);
      if(min(eye.y+d.y*a,eye.y+d.y*b)>loc.y+.86)continue;
    }else{
      if(min(eye.y+d.y*a,eye.y+d.y*b)>loc.y)continue;
    }
    if(b<=a)continue;
    float h=sqrt(h2+(head?.102:.24));
    float low=atan((a-t0)/h),high=atan((b-t0)/h);
    float dt=(high-low)/float(STEPS);
    vec3 sum=vec3(0.);
    for(int k=0;k<STEPS;k++){
      float r=tan(low+(float(k)+offset)*dt);
      float t=t0+h*r;
      vec3 p=eye+d*t;
      float dist;vec3 L;
      vec3 light=powerAt(id,p,L,dist);
      if(light.r<.0002)continue;
      float angular=1.+1.75*pow(max(0.,dot(L,d)),5.);
      float edge=(1.-smoothstep(radius*.55,radius,dist))*smoothstep(.0,.32,dist);
      float extinction=exp(-.017*t);
      float density=head?.00079:.00066;
      sum+=light*(edge*angular*density*visibility(id,p)*extinction*(1.+r*r));
    }
    total+=sum*(h*dt);
  }
  gl_FragColor=vec4(total*gain,linearZ);
}`,Z_=`
uniform sampler2D haze;
uniform vec2 pixel;
void main(){
  vec4 c=texture2D(haze,vUv);
  vec3 sum=c.rgb*2.;
  float W=2.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec4 n=textureLod(haze,vUv+vec2(float(x),float(y))*pixel,0.);
    float w=exp2(-abs(c.a-n.a)/(.016+.051*c.a));
    sum+=w*n.rgb;W+=w;
  }
  gl_FragColor=vec4(sum/W,c.a);
}`;function Od(i,t,e,n){let s=[];i.sources.forEach((h,c)=>{(h.type==="street"||h.type==="headlight")&&s.push(c)});let r=wn(),o=wn(),l=Dn(Y_,{eye:t.position,toWorld:new Vt,depthTex:null,planes:new rt(t.near,t.far),focal:new rt,sources:new Int32Array(s),gain:1,uLamps:e.uLamps.value,uZones:e.uZones.value,uShadowMap:e.uShadowMap.value,uTile:e.uTile.value},{COUNT:s.length,STEPS:n?6:11}),a=Dn(Z_,{haze:r.texture,pixel:new rt});return{texture:o.texture,resize(h,c){let u=n?6:4;r.setSize(Math.ceil(h/u),Math.ceil(c/u)),o.setSize(r.width,r.height),a.u.pixel.value.set(1/r.width,1/r.height)},render(h,c,u){let d=Math.tan(.5*ze.degToRad(t.fov));l.u.focal.value.set(d*t.aspect,d),l.u.toWorld.value.setFromMatrix4(t.matrixWorld),l.u.depthTex.value=c,l.u.gain.value=e.uLampsOn.value*(e.uLightingView.value?0:u),l(h,r),a(h,o)}}}var oh={eco:{maxPixels:1024*650,mirror:.48,msaa:2,ratio:1},balanced:{maxPixels:1600*1e3,mirror:.61,msaa:2,ratio:1.15},high:{maxPixels:2560*1440,mirror:.77,msaa:4,ratio:1.35},ultra:{maxPixels:3840*2160,mirror:1,msaa:4,ratio:1.85}};function J_(i,t=0){return t>0?ze.radToDeg(2*Math.atan(18/(t*Math.max(1,i)))):Math.max(64,Math.min(83,65.5+Math.max(0,1.43-i)*21.5))}async function Bd(i,t=()=>{},e="high",n=!1){let s=new rl({canvas:i,powerPreference:"high-performance",antialias:!1,preserveDrawingBuffer:n});if(!s.getContext().getExtension("EXT_color_buffer_float"))throw new Error("This scene needs WebGL 2 with floating-point render targets. Enable browser hardware acceleration or try a desktop with a recent graphics driver.");s.info.autoReset=!1;let o=new rn(67,1,.038,148),l=e==="eco",[a,h]=await Promise.all([Pd(s,{low:l,progress:t}),Ld()]),{scene:c,clusters:u,road:d}=a,f=Ad(a,s,u,l),p=Dd(a,u,f,h),x=yd(a,s,d),m=Od(a,o,p,l),g=Ud(s,o,l,m);t(.76);let y=Nd(s,a,d,l),S=Fd(a);t(.91);let b=0,w=0,_=0,v=e;function M(P){_=P===30||P===50?P:0,o.fov=J_(o.aspect,_),o.updateProjectionMatrix(),g.settings.lens=_?0:.016}function T(P,C,N=v,B=1){v=N;let z=oh[v],q=Math.min(devicePixelRatio||1,z.ratio,Math.sqrt(z.maxPixels/(P*C)))*B;b=Math.max(2,Math.floor(P*q)),w=Math.max(2,Math.floor(C*q)),s.setSize(b,w,!1),o.aspect=P/C,M(_),x.resize(b*z.mirror,w*z.mirror),g.resize(b,w,z.msaa)}let A=matchMedia("(prefers-reduced-motion: reduce)");function I(P,C,N=!1){p.uBreeze.value=A.matches?0:C,d.material.userData.surface.uDrip.value=A.matches?-1:C,s.info.reset(),o.updateMatrixWorld(!0),x.render(o),s.setRenderTarget(g.sceneRT),s.render(c,o),g.finish(P,C,N)}function L(){return{...a.stats,...g.inspect(),viewport:[b,w],lensMM:_,verticalFov:o.fov,quality:v,drawCalls:s.info.render.calls,trianglesPerFrame:s.info.render.triangles,textures:s.info.memory.textures,programs:s.info.programs.length}}return{renderer:s,ctx:a,camera:o,uniforms:p,post:g,locals:y,halos:S,resize:T,setLens:M,draw:I,report:L}}var ps=(i,t,e)=>Math.max(t,Math.min(i,e)),zd=(i,t,e)=>{let n=ps((e-i)/(t-i),0,1);return n*n*(3-2*n)},so=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),kd=(i,t)=>i+Math.atan2(Math.sin(t-i),Math.cos(t-i)),Ri={start:-9,end:47,width:1.524,height:1.625},ah={s:-.72,lateral:.018,pitch:.036,yaw:-.063,eye:Ri.height},$_={s:29.985,lateral:.48,halfWidth:.958,halfLength:1.823},Al=.212;function K_(i,t,e=[]){t.s=ps(t.s,Ri.start,Ri.end),t.x=en(t.s)+ps(t.x-en(t.s),-Ri.width,Ri.width);for(let n of[$_,...e]){let s=n.s-n.halfLength-Al,r=n.s+n.halfLength+Al,o=n.lateral-n.halfWidth-Al,l=n.lateral+n.halfWidth+Al,a=t.x-en(t.s),h=i.x-en(i.s);t.s<=s||t.s>=r||a<=o||a>=l||(h<=o+1e-5?t.x=en(t.s)+o:h>=l-1e-5?t.x=en(t.s)+l:i.s<=s+1e-5?t.s=s:i.s>=r-1e-5?t.s=r:t.x=en(t.s)+o)}return t}function Gd(i){let t=zd(21.3,27.5,i)*(1-zd(32.4,37.7,i));return(.16*Math.sin(.285*i)-.071*Math.sin(.63*i))*(1-t)-1.11*t}var El=class{constructor(t=[]){this.obstacles=t,this.keys=new Set,this.stick={x:0,y:0},this.sensitivity=1,this.steady=!1,this.onStep=()=>{},this.onEnd=()=>{},this.teleport()}teleport(t={}){let e={...ah,...t};this.s=e.s,this.x=en(e.s)+e.lateral,this.pitch=this.targetPitch=e.pitch,this.yaw=this.targetYaw=e.yaw,this.vx=this.vs=this.energy=this.phase=this.travel=0,this.nextStep=.48,this.eye=e.eye,this.guide=0,this.stopKeys()}stopKeys(){this.keys.clear(),this.stick.x=0,this.stick.y=0}look(t,e){this.guide=0,this.targetYaw-=t*.00239*this.sensitivity,this.targetPitch=ps(this.targetPitch-e*.00216*this.sensitivity,-1.34,1.34)}toggleWalk(){if(this.guide){this.guide=0;return}this.guide=this.s>Ri.end-1?-1:this.s<Ri.start+1?1:Math.cos(this.yaw)<0?-1:1,this.stopKeys()}turn(){this.guide=0,this.targetYaw=kd(this.yaw,ll(this.s)+(Math.cos(this.yaw)>0?Math.PI:0)),this.targetPitch=.023}update(t){t=ps(t,0,.1);let e=p=>Number(this.keys.has(p)),n=e("KeyW")-e("KeyS")+this.stick.y,s=e("KeyD")-e("KeyA")+this.stick.x,r=e("ArrowLeft")-e("ArrowRight"),o=e("ArrowUp")-e("ArrowDown");(n||s||r||o)&&(this.guide=0),this.targetYaw+=r*t*1.52,this.targetPitch=ps(this.targetPitch+o*t*1.14,-1.34,1.34);let l,a;if(this.guide){let p=this.guide,x=this.s,m=p>0?Ri.end:Ri.start,g=Math.abs(m-x),y=x+.8*p,S=x+p*7,b=en(y)+Gd(y),w=en(S)+.25*Gd(S),_=Math.atan2(this.x-w,7*p);this.targetYaw=kd(this.yaw,_+.099*Math.sin(x*.53)+.045*Math.sin(x*.82)),this.targetPitch=.026+Math.sin(.36*x+.55)*.046+Math.cos(.72*x)*.017;let v=(1.34+.076*Math.cos(x*.275))*Math.min(1,g*1.5);l=ps((b-this.x)*1.62,-1.15,1.15),a=p*v,g<.082&&(this.guide=0,this.onEnd())}else{let p=(e("ShiftLeft")||e("ShiftRight")?2.54:1.515)/Math.max(1,Math.hypot(s,n));l=(Math.cos(this.yaw)*s-Math.sin(this.yaw)*n)*p,a=(Math.sin(this.yaw)*s+Math.cos(this.yaw)*n)*p}let h=this.guide?3.13:22.2;this.yaw=so(this.yaw,this.targetYaw,h,t),this.pitch=so(this.pitch,this.targetPitch,h,t),this.vs=so(this.vs,a,12,t),this.vx=so(this.vx,l,12,t),Math.abs(this.vs)+Math.abs(this.vx)<15e-5&&(this.vs=0,this.vx=0);let c=this.s,u=this.x,d=Math.max(1,Math.ceil(t/.016));for(let p=0;p<d;p++){let x=K_(this,{s:this.s+this.vs*t/d,x:this.x+this.vx*t/d},this.obstacles);this.x=x.x,this.s=x.s}let f=Math.hypot(this.x-u,this.s-c);this.energy=so(this.energy,Math.min(1.34,f/Math.max(1e-4,t*1.5)),10,t),this.travel+=f,this.phase+=f*(Math.PI/.735),this.travel>=this.nextStep&&(this.onStep(this.s,this.x,this.energy),this.nextStep+=.735)}pose(){let t=this.phase,e=this.steady?0:this.energy,n=e*(.018*Math.sin(t)+.0023*Math.sin(t*3.2));return{s:this.s,x:this.x,lateral:this.x-en(this.s),eye:this.eye+e*(.018*Math.sin(t*2-.42)+.0034*Math.cos(t*4.1)),sway:n,yaw:this.yaw+e*.0017*Math.cos(t),pitch:this.pitch+e*(.0038*Math.sin(t*2+.7)+92e-5*Math.sin(t*5.061)),roll:e*(.0042*Math.sin(t-.36)+81e-5*Math.sin(t*3.06)),walking:this.energy>.055,guide:this.guide,distance:this.travel}}positionCamera(t){let e=this.pose();return t.position.set(e.x+e.sway*Math.cos(e.yaw),e.eye,-e.s-e.sway*Math.sin(e.yaw)),t.rotation.set(e.pitch,e.yaw,e.roll,"YXZ"),e}};var Rl=class{constructor(t=()=>.68){this.moisture=t,this.enabled=!1,this.random=Ai(4137),this.nextDrop=0,this.side=1}now(){return this.atTime??this.audio.currentTime}setup(t){this.audio=t,this.out=t.createGain(),this.out.gain.value=0,this.out.connect(t.destination);let e=t.sampleRate*5;this.noise=t.createBuffer(2,e,t.sampleRate);for(let a=0;a<2;a++){let h=this.noise.getChannelData(a);for(let c=0;c<e;c++)h[c]=this.random()*2-1}let n=t.createBufferSource();n.buffer=this.noise,n.loop=!0;let s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=590;let r=t.createGain();r.gain.value=.066,n.connect(s),s.connect(r),r.connect(this.out),n.start();let o=t.createBiquadFilter();o.type="bandpass",o.frequency.value=4850,o.Q.value=1.6;let l=t.createGain();l.gain.value=.0029,n.connect(o),o.connect(l),l.connect(this.out),this.idle=t.createGain(),this.idle.gain.value=0,this.engine=t.createStereoPanner(),this.idle.connect(this.engine),this.engine.connect(this.out);for(let a of[38.5,77.6,112.3,154.8]){let h=t.createOscillator();h.type="sine",h.frequency.value=a;let c=t.createGain();c.gain.value=25/a,h.connect(c),c.connect(this.idle),h.start()}}async toggle(){this.audio||this.setup(new AudioContext);let t=!this.enabled;return t&&await this.audio.resume(),this.enabled=t,this.fade(t),t}fade(t){if(!this.out)return;let e=this.now();this.out.gain.cancelScheduledValues(e),this.out.gain.setTargetAtTime(t?.76:0,e,t?.26:.035)}gate(t){!this.audio||!this.enabled||this.fade(t)}pulse(t,e,n,s,r,o,l,a=.65){let h=this.audio,c=h.createGain(),u=h.createStereoPanner();if(u.pan.value=o,c.gain.setValueAtTime(1e-5,n),c.gain.linearRampToValueAtTime(e,n+s),c.gain.exponentialRampToValueAtTime(1e-5,n+s+r),l){let d=h.createBiquadFilter();d.type="bandpass",d.frequency.value=l,d.Q.value=a,t.connect(d),d.connect(c)}else t.connect(c);c.connect(u),u.connect(this.out),t.buffer?t.start(n,this.random()*3):t.start(n),t.stop(n+s+r+.02)}burst(t,e,n,s,r,o){let l=this.audio.createBufferSource();l.buffer=this.noise,this.pulse(l,e,this.now()+n,.006+this.random()*.01,s,r,t,o)}drop(t,e,n,s){let r=this.now()+n,o=this.audio.createOscillator();o.frequency.setValueAtTime(t,r),o.frequency.exponentialRampToValueAtTime(t*1.38,r+.024),this.pulse(o,e,r,.0011,.041+this.random()*.042,s)}step(t,e,n){if(!this.enabled)return;let s=n*(.74+.28*this.random()),r=this.side*.16;this.side*=-1;let o=this.moisture(t,e+r*.55);this.burst(126+this.random()*43,s*(.64-.09*o),0,.19,r,1.08),this.burst(595+this.random()*105,s*.11,.028,.163,r,.9),this.burst(2800+this.random()*400,s*(.013+.038*o),.052,.23,r,1.2);for(let l=0;l<Math.round(8*o);l++)this.drop(800+this.random()*2600,s*.0047*o,.03+this.random()*.085,r+this.random()*.14)}update(t){if(!this.enabled)return;let e=this.now(),n=Math.hypot(t.s-30,t.lateral-.46);this.idle.gain.setTargetAtTime(.022/(1+n*n*.08),e,.24);let s=Math.cos(t.yaw)*(.46-t.lateral)+Math.sin(t.yaw)*(30-t.s);if(this.engine.pan.setTargetAtTime(Math.max(-.8,Math.min(.8,s/(n+.1))),e,.24),e>this.nextDrop){let r=this.random()>.5?.79:-.75,o=.002+this.random()**3*.013;this.burst(2700,o*.9,0,.135,r,1.2),this.drop(580+this.random()*1040,o,.003,r),this.nextDrop=e+.26+this.random()**2*3.1}}};var ae=i=>document.getElementById(i);function lh(i,t,e,n){i.querySelector("use").setAttribute("href","#"+t),i.setAttribute("aria-label",e),i.title=e+(n?" ("+n+")":"")}function Vd(i,t,e){let n=ae("scene"),s=ae("panel"),r=ae("hud"),o=i.post.settings,l=matchMedia("(pointer:coarse)").matches,a=Md(i.ctx.road),h=i.ctx.road.material.userData.surface,c=new Rl((U,j)=>a(U,j)*h.uRain.value);t.onStep=(...U)=>c.step(...U);let u=1/0,d,f=!1,p=!1,x=new Set(["KeyW","KeyS","KeyA","KeyD","ShiftLeft","ShiftRight","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"]),m=null,g=null;function y(U,j=2200){let tt=ae("notice");tt.textContent=U,tt.classList.add("show"),clearTimeout(d),d=setTimeout(()=>tt.classList.remove("show"),j)}function S(U=3300){r.classList.remove("away"),u=performance.now()+U}function b(){s.hidden&&(document.activeElement?.tagName==="BUTTON"&&document.activeElement.blur(),r.classList.add("away"))}function w(U=!0){s.hidden=!0,ae("adjust").setAttribute("aria-expanded","false"),U&&S(),n.focus({preventScroll:!0})}function _(){if(!s.hidden){w();return}document.pointerLockElement&&document.exitPointerLock(),t.guide=0,t.stopKeys(),document.body.classList.remove("clean"),s.hidden=!1,ae("adjust").setAttribute("aria-expanded","true"),ae("close").focus({preventScroll:!0}),S(1/0)}function v(){let U=!!t.guide;if(U===f)return;f=U;let j=ae("guide"),tt=U?"Pause walk":"Auto walk";lh(j,U?"pause":"play",tt,"Space"),j.querySelector("span").textContent=tt,j.setAttribute("aria-pressed",String(U))}function M(){s.hidden||w(!1),t.toggleWalk(),v(),S(t.guide?1250:3200),n.focus({preventScroll:!0})}function T(){t.teleport(ah),e.snap=!0,w()}function A(){t.turn(),w()}async function I(){try{let U=await c.toggle();lh(ae("sound"),U?"unmuted":"muted",U?"Mute sound":"Enable sound","M"),ae("sound").setAttribute("aria-pressed",String(U)),y(U?"Sound on":"Sound off",1100)}catch{y("Audio is unavailable in this browser.")}S()}async function L(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{y("Full screen is unavailable in this window.")}}function P(){e.photo=()=>{n.toBlob(U=>{if(!U){y("Could not save this frame.");return}let j=document.createElement("a"),tt=URL.createObjectURL(U);j.href=tt,j.download="Ameagari-"+new Date().toISOString().replaceAll(":","-").split(".")[0]+".png",j.click(),setTimeout(()=>URL.revokeObjectURL(tt),4e3),y("Photo captured",1400)},"image/png")}}function C(){y(l?"End of the walk \xB7 Tap Auto walk to head back":"End of the walk \xB7 Press Space to head back",3300),v(),S(6e3)}t.onEnd=C,ae("sound").onclick=I,ae("expand").onclick=L,ae("adjust").onclick=_,ae("close").onclick=()=>w(),ae("photoButton").onclick=()=>{P(),S()},ae("guide").onclick=M,ae("home").onclick=T,ae("reverse").onclick=A,ae("steady").checked=t.steady=matchMedia("(prefers-reduced-motion: reduce)").matches,ae("quality").value=e.mode,ae("quality").onchange=U=>{e.mode=U.target.value,e.resize=!0},ae("lens").value="0",ae("lens").onchange=U=>{let j=Number(U.target.value);i.setLens(j),t.sensitivity=j===30?.68:j===50?.44:1,e.snap=!0},ae("steady").onchange=U=>{t.steady=U.target.checked},ae("automatic").onchange=U=>{o.auto=U.target.checked},ae("bias").oninput=U=>{o.exposure=Number(U.target.value),ae("biasLabel").textContent=(o.exposure>0?"+":"")+o.exposure.toFixed(1)+" EV"},matchMedia("(prefers-reduced-motion: reduce)").matches&&(ae("grain").checked=!1,o.grain=0),ae("grain").onchange=U=>{o.grain=U.target.checked?.017:0},ae("wet").onchange=U=>{h.uRain.value=U.target.checked?1:0},ae("bounce").onchange=U=>{i.uniforms.uBounce.value=U.target.checked?1.13:0},document.addEventListener("fullscreenchange",()=>{let U=!!document.fullscreenElement;lh(ae("expand"),U?"exitFull":"fullscreen",U?"Exit full screen":"Full screen","F"),e.resize=!0}),ae("expand").hidden=!document.fullscreenEnabled;let B={Space:M,KeyT:A,KeyH:()=>{s.hidden||w(),document.body.classList.toggle("clean")||S(5e3)},KeyP:P,KeyM:I,KeyF:L,KeyC:_,KeyR:T};window.addEventListener("keydown",U=>{if(!(U.ctrlKey||U.altKey||U.metaKey)){if(U.code==="Escape"){s.hidden?(t.guide=0,document.body.classList.remove("clean"),S()):w();return}!s.hidden&&U.code!=="KeyC"||U.code==="Space"&&document.activeElement?.tagName==="BUTTON"||(x.has(U.code)?(U.code.startsWith("Shift")||(t.guide=0,v()),U.preventDefault(),t.keys.add(U.code),n.focus({preventScroll:!0}),b()):B[U.code]&&(U.preventDefault(),U.repeat||B[U.code]()))}}),window.addEventListener("keyup",U=>t.keys.delete(U.code));function z(){ae("stick").hidden=!0,g=null,t.stick.x=0,t.stick.y=0}function q(){t.stopKeys(),z(),m=null}window.addEventListener("blur",q),document.addEventListener("visibilitychange",()=>{document.hidden?(q(),t.guide=0,c.gate(!1)):(c.gate(!0),e.snap=!0)}),window.addEventListener("pointermove",U=>{U.pointerType==="mouse"&&!p&&!m&&Math.abs(U.movementX)+Math.abs(U.movementY)>0&&S()}),document.addEventListener("pointerlockchange",()=>{p=document.pointerLockElement===n,p?(b(),y("Esc to release the mouse",1700)):S()}),document.addEventListener("mousemove",U=>{p&&t.look(U.movementX,U.movementY)}),n.addEventListener("pointerdown",U=>{if(!(U.button!==0||p)){if(!s.hidden){w();return}if(n.focus({preventScroll:!0}),n.setPointerCapture(U.pointerId),U.pointerType==="touch"&&U.clientX<innerWidth*.44&&!g){z(),g={x:U.clientX,y:U.clientY,id:U.pointerId};let j=ae("stick");j.style.left=g.x+"px",j.style.top=g.y+"px",j.hidden=!1,j.firstElementChild.style.transform="none",b();return}m||(m={x:U.clientX,y:U.clientY,id:U.pointerId,distance:0})}}),n.addEventListener("pointermove",U=>{if(!p){if(U.pointerId===g?.id){let j=U.clientX-g.x,tt=U.clientY-g.y,bt=Math.max(42,Math.hypot(j,tt));Math.hypot(j,tt)>3&&(t.guide=0,v()),t.stick.x=j/bt,t.stick.y=-tt/bt,ae("stick").firstElementChild.style.transform="translate("+j/bt*36+"px,"+tt/bt*36+"px)"}else if(m?.id===U.pointerId){let j=U.clientX-m.x,tt=U.clientY-m.y;if(m.x=U.clientX,m.y=U.clientY,m.distance+=Math.hypot(j,tt),m.distance>3){let bt=U.pointerType==="touch"?1.83:1.28;t.look(j*bt,tt*bt),b()}}}}),n.addEventListener("pointerup",U=>{if(U.pointerId===g?.id)z(),S(1950);else if(U.pointerId===m?.id){let j=m.distance<4;if(m=null,j&&U.pointerType==="mouse"&&n.requestPointerLock&&!p)try{n.requestPointerLock()?.catch(()=>y("Drag to look around"))}catch{y("Drag to look around")}else j?S():l&&S(2400)}}),n.addEventListener("pointercancel",q),n.addEventListener("contextmenu",U=>U.preventDefault()),r.addEventListener("focusin",()=>S(1/0)),r.addEventListener("pointerleave",()=>{s.hidden&&u!==1/0&&(u=performance.now()+2300)});let V=!1;return{audio:c,notice:y,tick(U){v(),c.update(U),!U.walking&&V&&l&&S(3e3),V=U.walking,performance.now()>u&&s.hidden&&!r.classList.contains("away")&&b()}}}var Sn=i=>document.getElementById(i),Xd=new URLSearchParams(location.search),Cl=Xd.has("qa"),qd=matchMedia("(pointer:coarse)").matches,Hd=Xd.get("quality"),bn={resize:!0,mode:Object.hasOwn(oh,Hd)?Hd:qd?"eco":"high",snap:!0,photo:null},ch=!1;function Yd(i){ch=!0;let t=i?.message||String(i);console.error(i),Sn("loader").classList.remove("done"),Sn("loader").hidden=!1,Sn("status").hidden=!0,Sn("hud").hidden=!0,Sn("progress").hidden=!0,Sn("loadError").hidden=!1,Sn("loadError").textContent=t,Sn("retry").hidden=!1,Sn("retry").onclick=()=>location.reload(),window.ameError=t}function Wd(i){Sn("progress").value=i,Sn("status").textContent=i<.3?"Preparing the street":i<.61?"Building the neighbourhood":i<.8?"Tracing reflections":"Adjusting the lens"}async function j_(){let i=performance.now(),t=Sn("scene");t.addEventListener("webglcontextlost",p=>{p.preventDefault(),Yd(new Error("The graphics context was lost. Close other GPU-intensive tabs and try again."))});let e=await Bd(t,Wd,bn.mode,Cl),n=new El(e.ctx.obstacles),s=Vd(e,n,bn),r=[],o=()=>{e.resize(innerWidth,innerHeight,bn.mode),bn.resize=!1};window.addEventListener("resize",()=>{bn.resize=!0});let l=0,a=0,h=0,c=0,u=!1,d=(p,x)=>{bn.resize&&o();let m=n.positionCamera(e.camera);return e.draw(p,a,x),c++,s.tick(m),bn.photo&&(bn.photo(),bn.photo=null),m},f=p=>{if(ch)return;let x=(p-l)/1e3;if(document.hidden||u){l=p,requestAnimationFrame(f);return}if((n.guide||n.keys.size||n.stick.x||n.stick.y||Math.abs(n.pitch-n.targetPitch)>1e-4||Math.abs(n.yaw-n.targetYaw)>1e-4||bn.snap||bn.resize||bn.photo)&&(h=0),h>2.9&&!Cl&&x<.063){requestAnimationFrame(f);return}l=p;let g=Math.max(.001,Math.min(.1,x));a+=g,n.update(g);let y=d(g,bn.snap);bn.snap=!1,y.walking?h=0:h+=g,Cl&&x>0&&(r.push(x*1e3),r.length>1200&&r.shift()),requestAnimationFrame(f)};ch||(d(0,!0),Wd(1),Cl&&(window.ame={rig:e,audio:s.audio,walker:n,flags:bn,timing:r,get paused(){return u},set paused(p){u=p,l=performance.now()},pose:()=>n.pose(),info:()=>({...e.report(),pose:n.pose(),frameNumber:c}),draw:(p=0,x=!0)=>d(p,x),goto(p){return n.teleport(p),a=0,d(0,!0)},frame(p){return a+=p,n.update(p),d(p,!1)},walkFor(p,x=1/60){for(let m=0;m<Math.round(p/x);m++)n.update(x);return a+=p,d(p,!0)}}),Sn("hud").hidden=!1,Sn("loader").classList.add("done"),setTimeout(()=>{Sn("loader").hidden=!0},680),qd&&s.notice("Left side to walk \xB7 Right side to look",4800),l=performance.now(),window.ameLoaded=Math.round(l-i),requestAnimationFrame(f))}j_().catch(Yd);})();
