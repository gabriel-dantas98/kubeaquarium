(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Ra="180",Zh=0,lc=1,jh=2,Wl=1,Jh=2,_n=3,Fn=0,Le=1,$e=2,Un=0,Ni=1,gs=2,hc=3,uc=4,Kh=5,$n=100,Qh=101,$h=102,tu=103,eu=104,nu=200,iu=201,su=202,ru=203,_o=204,So=205,ou=206,au=207,cu=208,lu=209,hu=210,uu=211,du=212,fu=213,pu=214,bo=0,Eo=1,wo=2,zi=3,To=4,Ro=5,Co=6,Po=7,Xl=0,mu=1,gu=2,Nn=0,Au=1,vu=2,xu=3,Mu=4,yu=5,_u=6,Su=7,ql=300,ki=301,Hi=302,Lo=303,Do=304,Er=306,Io=1e3,ni=1001,Uo=1002,He=1003,bu=1004,Ds=1005,ln=1006,Fr=1007,ii=1008,fn=1009,Yl=1010,Zl=1011,As=1012,Ca=1013,oi=1014,hn=1015,Rs=1016,Pa=1017,La=1018,vs=1020,jl=35902,Jl=35899,Kl=1021,Ql=1022,nn=1023,xs=1026,Ms=1027,Da=1028,Ia=1029,$l=1030,Ua=1031,Na=1033,cr=33776,lr=33777,hr=33778,ur=33779,No=35840,Fo=35841,Oo=35842,Bo=35843,zo=36196,ko=37492,Ho=37496,Vo=37808,Go=37809,Wo=37810,Xo=37811,qo=37812,Yo=37813,Zo=37814,jo=37815,Jo=37816,Ko=37817,Qo=37818,$o=37819,ta=37820,ea=37821,na=36492,ia=36494,sa=36495,ra=36283,oa=36284,aa=36285,ca=36286,Eu=3200,wu=3201,th=0,Tu=1,In="",qe="srgb",Vi="srgb-linear",vr="linear",re="srgb",mi=7680,dc=519,Ru=512,Cu=513,Pu=514,eh=515,Lu=516,Du=517,Iu=518,Uu=519,fc=35044,Nu=35048,pc="300 es",un=2e3,xr=2001;class Zi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let mc=1234567;const us=Math.PI/180,ys=180/Math.PI;function di(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(be[i&255]+be[i>>8&255]+be[i>>16&255]+be[i>>24&255]+"-"+be[t&255]+be[t>>8&255]+"-"+be[t>>16&15|64]+be[t>>24&255]+"-"+be[e&63|128]+be[e>>8&255]+"-"+be[e>>16&255]+be[e>>24&255]+be[n&255]+be[n>>8&255]+be[n>>16&255]+be[n>>24&255]).toLowerCase()}function Wt(i,t,e){return Math.max(t,Math.min(e,i))}function Fa(i,t){return(i%t+t)%t}function Fu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ou(i,t,e){return i!==t?(e-i)/(t-i):0}function ds(i,t,e){return(1-e)*i+e*t}function Bu(i,t,e,n){return ds(i,t,1-Math.exp(-e*n))}function zu(i,t=1){return t-Math.abs(Fa(i,t*2)-t)}function ku(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Hu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Vu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Gu(i,t){return i+Math.random()*(t-i)}function Wu(i){return i*(.5-Math.random())}function Xu(i){i!==void 0&&(mc=i);let t=mc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qu(i){return i*us}function Yu(i){return i*ys}function Zu(i){return(i&i-1)===0&&i!==0}function ju(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ju(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ku(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Re(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const se={DEG2RAD:us,RAD2DEG:ys,generateUUID:di,clamp:Wt,euclideanModulo:Fa,mapLinear:Fu,inverseLerp:Ou,lerp:ds,damp:Bu,pingpong:zu,smoothstep:ku,smootherstep:Hu,randInt:Vu,randFloat:Gu,randFloatSpread:Wu,seededRandom:Xu,degToRad:qu,radToDeg:Yu,isPowerOfTwo:Zu,ceilPowerOfTwo:ju,floorPowerOfTwo:Ju,setQuaternionFromProperEuler:Ku,normalize:Re,denormalize:Pi};class dt{constructor(t=0,e=0){dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ai{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],A=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=A;return}if(u!==A||c!==d||l!==f||h!==g){let m=1-a;const p=c*d+l*f+h*g+u*A,w=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const C=Math.sqrt(S),b=Math.atan2(C,p*w);m=Math.sin(m*b)/C,a=Math.sin(a*b)/C}const x=a*w;if(c=c*m+d*x,l=l*m+f*x,h=h*m+g*x,u=u*m+A*x,m===1-a){const C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(t=0,e=0,n=0){T.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Or.copy(this).projectOnVector(t),this.sub(Or)}reflect(t){return this.sub(Or.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Or=new T,gc=new ai;class Vt{constructor(t,e,n,s,r,o,a,c,l){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],A=s[0],m=s[3],p=s[6],w=s[1],S=s[4],x=s[7],C=s[2],b=s[5],P=s[8];return r[0]=o*A+a*w+c*C,r[3]=o*m+a*S+c*b,r[6]=o*p+a*x+c*P,r[1]=l*A+h*w+u*C,r[4]=l*m+h*S+u*b,r[7]=l*p+h*x+u*P,r[2]=d*A+f*w+g*C,r[5]=d*m+f*S+g*b,r[8]=d*p+f*x+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/g;return t[0]=u*A,t[1]=(s*l-h*n)*A,t[2]=(a*n-s*o)*A,t[3]=d*A,t[4]=(h*e-s*c)*A,t[5]=(s*r-a*e)*A,t[6]=f*A,t[7]=(n*c-l*e)*A,t[8]=(o*e-n*r)*A,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Br.makeScale(t,e)),this}rotate(t){return this.premultiply(Br.makeRotation(-t)),this}translate(t,e){return this.premultiply(Br.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Br=new Vt;function nh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qu(){const i=Mr("canvas");return i.style.display="block",i}const Ac={};function _s(i){i in Ac||(Ac[i]=!0,console.warn(i))}function $u(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const vc=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xc=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function td(){const i={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===re&&(s.r=bn(s.r),s.g=bn(s.g),s.b=bn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===In?vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return _s("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return _s("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vi]:{primaries:t,whitePoint:n,transfer:vr,toXYZ:vc,fromXYZ:xc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:re,toXYZ:vc,fromXYZ:xc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}const Qt=td();function bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let gi;class ed{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gi===void 0&&(gi=Mr("canvas")),gi.width=t.width,gi.height=t.height;const s=gi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Mr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bn(e[n]/255)*255):e[n]=bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let nd=0;class Oa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=di(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zr(s[o].image)):r.push(zr(s[o]))}else r=zr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function zr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ed.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let id=0;const kr=new T;class De extends Zi{constructor(t=De.DEFAULT_IMAGE,e=De.DEFAULT_MAPPING,n=ni,s=ni,r=ln,o=ii,a=nn,c=fn,l=De.DEFAULT_ANISOTROPY,h=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=di(),this.name="",this.source=new Oa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(kr).x}get height(){return this.source.getSize(kr).y}get depth(){return this.source.getSize(kr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ql)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Io:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case Uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Io:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case Uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=ql;De.DEFAULT_ANISOTROPY=1;class oe{constructor(t=0,e=0,n=0,s=1){oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],A=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-A)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+A)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,x=(f+1)/2,C=(p+1)/2,b=(h+d)/4,P=(u+A)/4,D=(g+m)/4;return S>x&&S>C?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=P/n):x>C?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=b/s,r=D/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=P/r,s=D/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-A)*(u-A)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-A)/w,this.z=(d-h)/w,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sd extends Zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new De(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Oa(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ci extends sd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ih extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class rd extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bn{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Je):Je.fromBufferAttribute(r,o),Je.applyMatrix4(t.matrixWorld),this.expandByPoint(Je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Is.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Is.copy(n.boundingBox)),Is.applyMatrix4(t.matrixWorld),this.union(Is)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Je),Je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($i),Us.subVectors(this.max,$i),Ai.subVectors(t.a,$i),vi.subVectors(t.b,$i),xi.subVectors(t.c,$i),Tn.subVectors(vi,Ai),Rn.subVectors(xi,vi),Hn.subVectors(Ai,xi);let e=[0,-Tn.z,Tn.y,0,-Rn.z,Rn.y,0,-Hn.z,Hn.y,Tn.z,0,-Tn.x,Rn.z,0,-Rn.x,Hn.z,0,-Hn.x,-Tn.y,Tn.x,0,-Rn.y,Rn.x,0,-Hn.y,Hn.x,0];return!Hr(e,Ai,vi,xi,Us)||(e=[1,0,0,0,1,0,0,0,1],!Hr(e,Ai,vi,xi,Us))?!1:(Ns.crossVectors(Tn,Rn),e=[Ns.x,Ns.y,Ns.z],Hr(e,Ai,vi,xi,Us))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(An),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const An=[new T,new T,new T,new T,new T,new T,new T,new T],Je=new T,Is=new Bn,Ai=new T,vi=new T,xi=new T,Tn=new T,Rn=new T,Hn=new T,$i=new T,Us=new T,Ns=new T,Vn=new T;function Hr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vn.fromArray(i,r);const a=s.x*Math.abs(Vn.x)+s.y*Math.abs(Vn.y)+s.z*Math.abs(Vn.z),c=t.dot(Vn),l=e.dot(Vn),h=n.dot(Vn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const od=new Bn,ts=new T,Vr=new T;class En{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):od.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ts.subVectors(t,this.center);const e=ts.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ts,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ts.copy(t.center).add(Vr)),this.expandByPoint(ts.copy(t.center).sub(Vr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const vn=new T,Gr=new T,Fs=new T,Cn=new T,Wr=new T,Os=new T,Xr=new T;class Ba{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vn.copy(this.origin).addScaledVector(this.direction,e),vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Gr.copy(t).add(e).multiplyScalar(.5),Fs.copy(e).sub(t).normalize(),Cn.copy(this.origin).sub(Gr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Fs),a=Cn.dot(this.direction),c=-Cn.dot(Fs),l=Cn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const A=1/h;u*=A,d*=A,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Gr).addScaledVector(Fs,d),f}intersectSphere(t,e){vn.subVectors(t.center,this.origin);const n=vn.dot(this.direction),s=vn.dot(vn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vn)!==null}intersectTriangle(t,e,n,s,r){Wr.subVectors(e,t),Os.subVectors(n,t),Xr.crossVectors(Wr,Os);let o=this.direction.dot(Xr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Cn.subVectors(this.origin,t);const c=a*this.direction.dot(Os.crossVectors(Cn,Os));if(c<0)return null;const l=a*this.direction.dot(Wr.cross(Cn));if(l<0||c+l>o)return null;const h=-a*Cn.dot(Xr);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $t{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,g,A,m){$t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,A,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,A,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=A,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $t().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Mi.setFromMatrixColumn(t,0).length(),r=1/Mi.setFromMatrixColumn(t,1).length(),o=1/Mi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,A=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-A*l,e[9]=-a*c,e[2]=A-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,A=l*u;e[0]=d+A*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=A+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,A=l*u;e[0]=d-A*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=A-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,A=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+A,e[1]=c*u,e[5]=A*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,g=a*c,A=a*l;e[0]=c*h,e[4]=A-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-A*u}else if(t.order==="XZY"){const d=o*c,f=o*l,g=a*c,A=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+A,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=A*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ad,t,cd)}lookAt(t,e,n){const s=this.elements;return Be.subVectors(t,e),Be.lengthSq()===0&&(Be.z=1),Be.normalize(),Pn.crossVectors(n,Be),Pn.lengthSq()===0&&(Math.abs(n.z)===1?Be.x+=1e-4:Be.z+=1e-4,Be.normalize(),Pn.crossVectors(n,Be)),Pn.normalize(),Bs.crossVectors(Be,Pn),s[0]=Pn.x,s[4]=Bs.x,s[8]=Be.x,s[1]=Pn.y,s[5]=Bs.y,s[9]=Be.y,s[2]=Pn.z,s[6]=Bs.z,s[10]=Be.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],A=n[6],m=n[10],p=n[14],w=n[3],S=n[7],x=n[11],C=n[15],b=s[0],P=s[4],D=s[8],_=s[12],M=s[1],L=s[5],O=s[9],B=s[13],q=s[2],H=s[6],X=s[10],K=s[14],V=s[3],lt=s[7],pt=s[11],xt=s[15];return r[0]=o*b+a*M+c*q+l*V,r[4]=o*P+a*L+c*H+l*lt,r[8]=o*D+a*O+c*X+l*pt,r[12]=o*_+a*B+c*K+l*xt,r[1]=h*b+u*M+d*q+f*V,r[5]=h*P+u*L+d*H+f*lt,r[9]=h*D+u*O+d*X+f*pt,r[13]=h*_+u*B+d*K+f*xt,r[2]=g*b+A*M+m*q+p*V,r[6]=g*P+A*L+m*H+p*lt,r[10]=g*D+A*O+m*X+p*pt,r[14]=g*_+A*B+m*K+p*xt,r[3]=w*b+S*M+x*q+C*V,r[7]=w*P+S*L+x*H+C*lt,r[11]=w*D+S*O+x*X+C*pt,r[15]=w*_+S*B+x*K+C*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],A=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+A*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],A=t[13],m=t[14],p=t[15],w=u*m*l-A*d*l+A*c*f-a*m*f-u*c*p+a*d*p,S=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,x=h*A*l-g*u*l+g*a*f-o*A*f-h*a*p+o*u*p,C=g*u*c-h*A*c-g*a*d+o*A*d+h*a*m-o*u*m,b=e*w+n*S+s*x+r*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/b;return t[0]=w*P,t[1]=(A*d*r-u*m*r-A*s*f+n*m*f+u*s*p-n*d*p)*P,t[2]=(a*m*r-A*c*r+A*s*l-n*m*l-a*s*p+n*c*p)*P,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*P,t[4]=S*P,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*P,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*P,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*P,t[8]=x*P,t[9]=(g*u*r-h*A*r-g*n*f+e*A*f+h*n*p-e*u*p)*P,t[10]=(o*A*r-g*a*r+g*n*l-e*A*l-o*n*p+e*a*p)*P,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*P,t[12]=C*P,t[13]=(h*A*s-g*u*s+g*n*d-e*A*d-h*n*m+e*u*m)*P,t[14]=(g*a*s-o*A*s-g*n*c+e*A*c+o*n*m-e*a*m)*P,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,A=o*h,m=o*u,p=a*u,w=c*l,S=c*h,x=c*u,C=n.x,b=n.y,P=n.z;return s[0]=(1-(A+p))*C,s[1]=(f+x)*C,s[2]=(g-S)*C,s[3]=0,s[4]=(f-x)*b,s[5]=(1-(d+p))*b,s[6]=(m+w)*b,s[7]=0,s[8]=(g+S)*P,s[9]=(m-w)*P,s[10]=(1-(d+A))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Mi.set(s[0],s[1],s[2]).length();const o=Mi.set(s[4],s[5],s[6]).length(),a=Mi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ke.copy(this);const l=1/r,h=1/o,u=1/a;return Ke.elements[0]*=l,Ke.elements[1]*=l,Ke.elements[2]*=l,Ke.elements[4]*=h,Ke.elements[5]*=h,Ke.elements[6]*=h,Ke.elements[8]*=u,Ke.elements[9]*=u,Ke.elements[10]*=u,e.setFromRotationMatrix(Ke),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=un,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let g,A;if(c)g=r/(o-r),A=o*r/(o-r);else if(a===un)g=-(o+r)/(o-r),A=-2*o*r/(o-r);else if(a===xr)g=-o/(o-r),A=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=A,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=un,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let g,A;if(c)g=1/(o-r),A=o/(o-r);else if(a===un)g=-2/(o-r),A=-(o+r)/(o-r);else if(a===xr)g=-1/(o-r),A=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=A,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Mi=new T,Ke=new $t,ad=new T(0,0,0),cd=new T(1,1,1),Pn=new T,Bs=new T,Be=new T,Mc=new $t,yc=new ai;class Ye{constructor(t=0,e=0,n=0,s=Ye.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yc.setFromEuler(this),this.setFromQuaternion(yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ye.DEFAULT_ORDER="XYZ";class za{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ld=0;const _c=new T,yi=new ai,xn=new $t,zs=new T,es=new T,hd=new T,ud=new ai,Sc=new T(1,0,0),bc=new T(0,1,0),Ec=new T(0,0,1),wc={type:"added"},dd={type:"removed"},_i={type:"childadded",child:null},qr={type:"childremoved",child:null};class Ie extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new T,e=new Ye,n=new ai,s=new T(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Vt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yi.setFromAxisAngle(t,e),this.quaternion.multiply(yi),this}rotateOnWorldAxis(t,e){return yi.setFromAxisAngle(t,e),this.quaternion.premultiply(yi),this}rotateX(t){return this.rotateOnAxis(Sc,t)}rotateY(t){return this.rotateOnAxis(bc,t)}rotateZ(t){return this.rotateOnAxis(Ec,t)}translateOnAxis(t,e){return _c.copy(t).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sc,t)}translateY(t){return this.translateOnAxis(bc,t)}translateZ(t){return this.translateOnAxis(Ec,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zs.copy(t):zs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(es,zs,this.up):xn.lookAt(zs,es,this.up),this.quaternion.setFromRotationMatrix(xn),s&&(xn.extractRotation(s.matrixWorld),yi.setFromRotationMatrix(xn),this.quaternion.premultiply(yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wc),_i.child=t,this.dispatchEvent(_i),_i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dd),qr.child=t,this.dispatchEvent(qr),qr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wc),_i.child=t,this.dispatchEvent(_i),_i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,t,hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ie.DEFAULT_UP=new T(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qe=new T,Mn=new T,Yr=new T,yn=new T,Si=new T,bi=new T,Tc=new T,Zr=new T,jr=new T,Jr=new T,Kr=new oe,Qr=new oe,$r=new oe;class tn{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qe.subVectors(t,e),s.cross(Qe);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qe.subVectors(s,e),Mn.subVectors(n,e),Yr.subVectors(t,e);const o=Qe.dot(Qe),a=Qe.dot(Mn),c=Qe.dot(Yr),l=Mn.dot(Mn),h=Mn.dot(Yr),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yn.x),c.addScaledVector(o,yn.y),c.addScaledVector(a,yn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Kr.setScalar(0),Qr.setScalar(0),$r.setScalar(0),Kr.fromBufferAttribute(t,e),Qr.fromBufferAttribute(t,n),$r.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Kr,r.x),o.addScaledVector(Qr,r.y),o.addScaledVector($r,r.z),o}static isFrontFacing(t,e,n,s){return Qe.subVectors(n,e),Mn.subVectors(t,e),Qe.cross(Mn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qe.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),Qe.cross(Mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return tn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Si.subVectors(s,n),bi.subVectors(r,n),Zr.subVectors(t,n);const c=Si.dot(Zr),l=bi.dot(Zr);if(c<=0&&l<=0)return e.copy(n);jr.subVectors(t,s);const h=Si.dot(jr),u=bi.dot(jr);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Si,o);Jr.subVectors(t,r);const f=Si.dot(Jr),g=bi.dot(Jr);if(g>=0&&f<=g)return e.copy(r);const A=f*l-c*g;if(A<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(bi,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Tc.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Tc,a);const p=1/(m+A+d);return o=A*p,a=d*p,e.copy(n).addScaledVector(Si,o).addScaledVector(bi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},ks={h:0,s:0,l:0};function to(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=Fa(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=to(o,r,t+1/3),this.g=to(o,r,t),this.b=to(o,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){const n=sh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bn(t.r),this.g=bn(t.g),this.b=bn(t.b),this}copyLinearToSRGB(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return Qt.workingToColorSpace(Ee.copy(this),t),Math.round(Wt(Ee.r*255,0,255))*65536+Math.round(Wt(Ee.g*255,0,255))*256+Math.round(Wt(Ee.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(Ee.copy(this),e);const n=Ee.r,s=Ee.g,r=Ee.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(Ee.copy(this),e),t.r=Ee.r,t.g=Ee.g,t.b=Ee.b,t}getStyle(t=qe){Qt.workingToColorSpace(Ee.copy(this),t);const e=Ee.r,n=Ee.g,s=Ee.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ln),this.setHSL(Ln.h+t,Ln.s+e,Ln.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ln),t.getHSL(ks);const n=ds(Ln.h,ks.h,e),s=ds(Ln.s,ks.s,e),r=ds(Ln.l,ks.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ee=new kt;kt.NAMES=sh;let fd=0;class ji extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=di(),this.name="",this.type="Material",this.blending=Ni,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_o,this.blendDst=So,this.blendEquation=$n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mi,this.stencilZFail=mi,this.stencilZPass=mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ni&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_o&&(n.blendSrc=this.blendSrc),this.blendDst!==So&&(n.blendDst=this.blendDst),this.blendEquation!==$n&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Li extends ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new T,Hs=new dt;let pd=0;class Ne{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fc,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hs.fromBufferAttribute(this,e),Hs.applyMatrix3(t),this.setXY(e,Hs.x,Hs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),s=Re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),s=Re(s,this.array),r=Re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fc&&(t.usage=this.usage),t}}class rh extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class oh extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ne extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}}let md=0;const We=new $t,eo=new Ie,Ei=new T,ze=new Bn,ns=new Bn,ye=new T;class Se extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nh(t)?oh:rh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return We.makeRotationFromQuaternion(t),this.applyMatrix4(We),this}rotateX(t){return We.makeRotationX(t),this.applyMatrix4(We),this}rotateY(t){return We.makeRotationY(t),this.applyMatrix4(We),this}rotateZ(t){return We.makeRotationZ(t),this.applyMatrix4(We),this}translate(t,e,n){return We.makeTranslation(t,e,n),this.applyMatrix4(We),this}scale(t,e,n){return We.makeScale(t,e,n),this.applyMatrix4(We),this}lookAt(t){return eo.lookAt(t),eo.updateMatrix(),this.applyMatrix4(eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ei).negate(),this.translate(Ei.x,Ei.y,Ei.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];ze.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,ze.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,ze.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(ze.min),this.boundingBox.expandByPoint(ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){const n=this.boundingSphere.center;if(ze.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ns.setFromBufferAttribute(a),this.morphTargetsRelative?(ye.addVectors(ze.min,ns.min),ze.expandByPoint(ye),ye.addVectors(ze.max,ns.max),ze.expandByPoint(ye)):(ze.expandByPoint(ns.min),ze.expandByPoint(ns.max))}ze.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ye));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ye.fromBufferAttribute(a,l),c&&(Ei.fromBufferAttribute(t,l),ye.add(Ei)),s=Math.max(s,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ne(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new T,c[D]=new T;const l=new T,h=new T,u=new T,d=new dt,f=new dt,g=new dt,A=new T,m=new T;function p(D,_,M){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,_),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(A.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[D].add(A),a[_].add(A),a[M].add(A),c[D].add(m),c[_].add(m),c[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,_=w.length;D<_;++D){const M=w[D],L=M.start,O=M.count;for(let B=L,q=L+O;B<q;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const S=new T,x=new T,C=new T,b=new T;function P(D){C.fromBufferAttribute(s,D),b.copy(C);const _=a[D];S.copy(_),S.sub(C.multiplyScalar(C.dot(_))).normalize(),x.crossVectors(b,_);const L=x.dot(c[D])<0?-1:1;o.setXYZW(D,S.x,S.y,S.z,L)}for(let D=0,_=w.length;D<_;++D){const M=w[D],L=M.start,O=M.count;for(let B=L,q=L+O;B<q;B+=3)P(t.getX(B+0)),P(t.getX(B+1)),P(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new T,r=new T,o=new T,a=new T,c=new T,l=new T,h=new T,u=new T;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),A=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,A),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,A),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(A,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let A=0,m=c.length;A<m;A++){a.isInterleavedBufferAttribute?f=c[A]*a.data.stride+a.offset:f=c[A]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Ne(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rc=new $t,Gn=new Ba,Vs=new En,Cc=new T,Gs=new T,Ws=new T,Xs=new T,no=new T,qs=new T,Pc=new T,Ys=new T;class _e extends Ie{constructor(t=new Se,e=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){qs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(no.fromBufferAttribute(u,t),o?qs.addScaledVector(no,h):qs.addScaledVector(no.sub(e),h))}e.add(qs)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vs.copy(n.boundingSphere),Vs.applyMatrix4(r),Gn.copy(t.ray).recast(t.near),!(Vs.containsPoint(Gn.origin)===!1&&(Gn.intersectSphere(Vs,Cc)===null||Gn.origin.distanceToSquared(Cc)>(t.far-t.near)**2))&&(Rc.copy(r).invert(),Gn.copy(t.ray).applyMatrix4(Rc),!(n.boundingBox!==null&&Gn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gn)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,A=d.length;g<A;g++){const m=d[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=w,C=S;x<C;x+=3){const b=a.getX(x),P=a.getX(x+1),D=a.getX(x+2);s=Zs(this,p,t,n,l,h,u,b,P,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),A=Math.min(a.count,f.start+f.count);for(let m=g,p=A;m<p;m+=3){const w=a.getX(m),S=a.getX(m+1),x=a.getX(m+2);s=Zs(this,o,t,n,l,h,u,w,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,A=d.length;g<A;g++){const m=d[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=w,C=S;x<C;x+=3){const b=x,P=x+1,D=x+2;s=Zs(this,p,t,n,l,h,u,b,P,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),A=Math.min(c.count,f.start+f.count);for(let m=g,p=A;m<p;m+=3){const w=m,S=m+1,x=m+2;s=Zs(this,o,t,n,l,h,u,w,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function gd(i,t,e,n,s,r,o,a){let c;if(t.side===Le?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Fn,a),c===null)return null;Ys.copy(a),Ys.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ys);return l<e.near||l>e.far?null:{distance:l,point:Ys.clone(),object:i}}function Zs(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Gs),i.getVertexPosition(c,Ws),i.getVertexPosition(l,Xs);const h=gd(i,t,e,n,Gs,Ws,Xs,Pc);if(h){const u=new T;tn.getBarycoord(Pc,Gs,Ws,Xs,u),s&&(h.uv=tn.getInterpolatedAttribute(s,a,c,l,u,new dt)),r&&(h.uv1=tn.getInterpolatedAttribute(r,a,c,l,u,new dt)),o&&(h.normal=tn.getInterpolatedAttribute(o,a,c,l,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new T,materialIndex:0};tn.getNormal(Gs,Ws,Xs,d.normal),h.face=d,h.barycoord=u}return h}class me extends Se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function g(A,m,p,w,S,x,C,b,P,D,_){const M=x/P,L=C/D,O=x/2,B=C/2,q=b/2,H=P+1,X=D+1;let K=0,V=0;const lt=new T;for(let pt=0;pt<X;pt++){const xt=pt*L-B;for(let Ut=0;Ut<H;Ut++){const qt=Ut*M-O;lt[A]=qt*w,lt[m]=xt*S,lt[p]=q,l.push(lt.x,lt.y,lt.z),lt[A]=0,lt[m]=0,lt[p]=b>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(Ut/P),u.push(1-pt/D),K+=1}}for(let pt=0;pt<D;pt++)for(let xt=0;xt<P;xt++){const Ut=d+xt+H*pt,qt=d+xt+H*(pt+1),jt=d+(xt+1)+H*(pt+1),Jt=d+(xt+1)+H*pt;c.push(Ut,qt,Jt),c.push(qt,jt,Jt),V+=6}a.addGroup(f,V,_),f+=V,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new me(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Gi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ce(i){const t={};for(let e=0;e<i.length;e++){const n=Gi(i[e]);for(const s in n)t[s]=n[s]}return t}function Ad(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ah(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}const vd={clone:Gi,merge:Ce};var xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ze extends ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xd,this.fragmentShader=Md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gi(t.uniforms),this.uniformsGroups=Ad(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ch extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Dn=new T,Lc=new dt,Dc=new dt;class ke extends ch{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(us*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Dn.x,Dn.y).multiplyScalar(-t/Dn.z),Dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dn.x,Dn.y).multiplyScalar(-t/Dn.z)}getViewSize(t,e){return this.getViewBounds(t,Lc,Dc),e.subVectors(Dc,Lc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(us*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const wi=-90,Ti=1;class yd extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ke(wi,Ti,t,e);s.layers=this.layers,this.add(s);const r=new ke(wi,Ti,t,e);r.layers=this.layers,this.add(r);const o=new ke(wi,Ti,t,e);o.layers=this.layers,this.add(o);const a=new ke(wi,Ti,t,e);a.layers=this.layers,this.add(a);const c=new ke(wi,Ti,t,e);c.layers=this.layers,this.add(c);const l=new ke(wi,Ti,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=A,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class lh extends De{constructor(t=[],e=ki,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class _d extends ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new lh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new me(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:Un});r.uniforms.tEquirect.value=e;const o=new _e(s,r),a=e.minFilter;return e.minFilter===ii&&(e.minFilter=ln),new yd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class we extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sd={type:"move"};class io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const A of t.hand.values()){const m=e.getJointPose(A,n),p=this._getHandJoint(l,A);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new we;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ka{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new ka(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class bd extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ye,this.environmentIntensity=1,this.environmentRotation=new Ye,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ed extends De{constructor(t=null,e=1,n=1,s,r,o,a,c,l=He,h=He,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ss extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ri=new $t,Ic=new $t,js=[],Uc=new Bn,wd=new $t,is=new _e,ss=new En;class dr extends _e{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ri),Uc.copy(t.boundingBox).applyMatrix4(Ri),this.boundingBox.union(Uc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ri),ss.copy(t.boundingSphere).applyMatrix4(Ri),this.boundingSphere.union(ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(is.geometry=this.geometry,is.material=this.material,is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ss.copy(this.boundingSphere),ss.applyMatrix4(n),t.ray.intersectsSphere(ss)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ri),Ic.multiplyMatrices(n,Ri),is.matrixWorld=Ic,is.raycast(t,js);for(let o=0,a=js.length;o<a;o++){const c=js[o];c.instanceId=r,c.object=this,e.push(c)}js.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ed(new Float32Array(s*this.count),s,this.count,Da,hn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const so=new T,Td=new T,Rd=new Vt;class Kn{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=so.subVectors(n,e).cross(Td.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(so),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Rd.getNormalMatrix(t),s=this.coplanarPoint(so).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wn=new En,Cd=new dt(.5,.5),Js=new T;class wr{constructor(t=new Kn,e=new Kn,n=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=un,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],A=r[9],m=r[10],p=r[11],w=r[12],S=r[13],x=r[14],C=r[15];if(s[0].setComponents(l-o,f-h,p-g,C-w).normalize(),s[1].setComponents(l+o,f+h,p+g,C+w).normalize(),s[2].setComponents(l+a,f+u,p+A,C+S).normalize(),s[3].setComponents(l-a,f-u,p-A,C-S).normalize(),n)s[4].setComponents(c,d,m,x).normalize(),s[5].setComponents(l-c,f-d,p-m,C-x).normalize();else if(s[4].setComponents(l-c,f-d,p-m,C-x).normalize(),e===un)s[5].setComponents(l+c,f+d,p+m,C+x).normalize();else if(e===xr)s[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wn)}intersectsSprite(t){Wn.center.set(0,0,0);const e=Cd.distanceTo(t.center);return Wn.radius=.7071067811865476+e,Wn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Js.x=s.normal.x>0?t.max.x:t.min.x,Js.y=s.normal.y>0?t.max.y:t.min.y,Js.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Js)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Pd extends ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Nc=new $t,la=new Ba,Ks=new En,Qs=new T;class Ld extends Ie{constructor(t=new Se,e=new Pd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(s),Ks.radius+=r,t.ray.intersectsSphere(Ks)===!1)return;Nc.copy(s).invert(),la.copy(t.ray).applyMatrix4(Nc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,A=f;g<A;g++){const m=l.getX(g);Qs.fromBufferAttribute(u,m),Fc(Qs,m,c,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,A=f;g<A;g++)Qs.fromBufferAttribute(u,g),Fc(Qs,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Fc(i,t,e,n,s,r,o){const a=la.distanceSqToPoint(i);if(a<e){const c=new T;la.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class hh extends De{constructor(t,e,n=oi,s,r,o,a=He,c=He,l,h=xs,u=1){if(h!==xs&&h!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Oa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class uh extends De{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Wi extends Se{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=n*2+r,A=s+1,m=new T,p=new T;for(let w=0;w<=g;w++){let S=0,x=0,C=0,b=0;if(w<=n){const _=w/n,M=_*Math.PI/2;x=-h-t*Math.cos(M),C=t*Math.sin(M),b=-t*Math.cos(M),S=_*u}else if(w<=n+r){const _=(w-n)/r;x=-h+_*e,C=t,b=0,S=u+_*d}else{const _=(w-n-r)/n,M=_*Math.PI/2;x=h+t*Math.sin(M),C=t*Math.cos(M),b=t*Math.sin(M),S=u+d+_*u}const P=Math.max(0,Math.min(1,S/f));let D=0;w===0?D=.5/s:w===g&&(D=-.5/s);for(let _=0;_<=s;_++){const M=_/s,L=M*Math.PI*2,O=Math.sin(L),B=Math.cos(L);p.x=-C*B,p.y=x,p.z=C*O,a.push(p.x,p.y,p.z),m.set(-C*B,b,C*O),m.normalize(),c.push(m.x,m.y,m.z),l.push(M+D,P)}if(w>0){const _=(w-1)*A;for(let M=0;M<s;M++){const L=_+M,O=_+M+1,B=w*A+M,q=w*A+M+1;o.push(L,O,B),o.push(O,q,B)}}}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wi(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Xi extends Se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const A=[],m=n/2;let p=0;w(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function w(){const x=new T,C=new T;let b=0;const P=(e-t)/n;for(let D=0;D<=r;D++){const _=[],M=D/r,L=M*(e-t)+t;for(let O=0;O<=s;O++){const B=O/s,q=B*c+a,H=Math.sin(q),X=Math.cos(q);C.x=L*H,C.y=-M*n+m,C.z=L*X,u.push(C.x,C.y,C.z),x.set(H,P,X).normalize(),d.push(x.x,x.y,x.z),f.push(B,1-M),_.push(g++)}A.push(_)}for(let D=0;D<s;D++)for(let _=0;_<r;_++){const M=A[_][D],L=A[_+1][D],O=A[_+1][D+1],B=A[_][D+1];(t>0||_!==0)&&(h.push(M,L,B),b+=3),(e>0||_!==r-1)&&(h.push(L,O,B),b+=3)}l.addGroup(p,b,0),p+=b}function S(x){const C=g,b=new dt,P=new T;let D=0;const _=x===!0?t:e,M=x===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const L=g;for(let O=0;O<=s;O++){const q=O/s*c+a,H=Math.cos(q),X=Math.sin(q);P.x=_*X,P.y=m*M,P.z=_*H,u.push(P.x,P.y,P.z),d.push(0,M,0),b.x=H*.5+.5,b.y=X*.5*M+.5,f.push(b.x,b.y),g++}for(let O=0;O<s;O++){const B=C+O,q=L+O;x===!0?h.push(q,q+1,B):h.push(q+1,q,B),D+=3}l.addGroup(p,D,x===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ha extends Xi{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ha(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class mn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new dt:new T);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new T,s=[],r=[],o=[],a=new T,c=new $t;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new T)}r[0]=new T,o[0]=new T;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Wt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Wt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Va extends mn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new dt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Dd extends Va{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ga(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const $s=new T,ro=new Ga,oo=new Ga,ao=new Ga;class dh extends mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new T){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:($s.subVectors(s[0],s[1]).add(s[0]),l=$s);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:($s.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$s),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),A=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);A<1e-4&&(A=1),g<1e-4&&(g=A),m<1e-4&&(m=A),ro.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,A,m),oo.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,A,m),ao.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,A,m)}else this.curveType==="catmullrom"&&(ro.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),oo.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),ao.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(ro.calc(c),oo.calc(c),ao.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new T().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Oc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Id(i,t){const e=1-i;return e*e*t}function Ud(i,t){return 2*(1-i)*i*t}function Nd(i,t){return i*i*t}function fs(i,t,e,n){return Id(i,t)+Ud(i,e)+Nd(i,n)}function Fd(i,t){const e=1-i;return e*e*e*t}function Od(i,t){const e=1-i;return 3*e*e*i*t}function Bd(i,t){return 3*(1-i)*i*i*t}function zd(i,t){return i*i*i*t}function ps(i,t,e,n,s){return Fd(i,t)+Od(i,e)+Bd(i,n)+zd(i,s)}class fh extends mn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ps(t,s.x,r.x,o.x,a.x),ps(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kd extends mn{constructor(t=new T,e=new T,n=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new T){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ps(t,s.x,r.x,o.x,a.x),ps(t,s.y,r.y,o.y,a.y),ps(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ph extends mn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hd extends mn{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mh extends mn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fs(t,s.x,r.x,o.x),fs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gh extends mn{constructor(t=new T,e=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new T){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fs(t,s.x,r.x,o.x),fs(t,s.y,r.y,o.y),fs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ah extends mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Oc(a,c.x,l.x,h.x,u.x),Oc(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new dt().fromArray(s))}return this}}var yr=Object.freeze({__proto__:null,ArcCurve:Dd,CatmullRomCurve3:dh,CubicBezierCurve:fh,CubicBezierCurve3:kd,EllipseCurve:Va,LineCurve:ph,LineCurve3:Hd,QuadraticBezierCurve:mh,QuadraticBezierCurve3:gh,SplineCurve:Ah});class Vd extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new yr[s.type]().fromJSON(s))}return this}}class Bc extends Vd{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ph(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new mh(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new fh(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ah(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new Va(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class vh extends Bc{constructor(t){super(t),this.uuid=di(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Bc().fromJSON(s))}return this}}function Gd(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=xh(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Zd(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){const f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return bs(r,o,e,a,c,l,0),o}function xh(i,t,e,n,s){let r;if(s===of(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=zc(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=zc(o/n|0,i[o],i[o+1],r);return r&&qi(r,r.next)&&(ws(r),r=r.next),r}function li(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(qi(e,e.next)||fe(e.prev,e,e.next)===0)){if(ws(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function bs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&$d(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Xd(i,n,s,r):Wd(i)){t.push(c.i,i.i,l.i),ws(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=qd(li(i),t),bs(i,t,e,n,s,r,2)):o===2&&Yd(i,t,e,n,s,r):bs(li(i),t,e,n,s,r,1);break}}}function Wd(i){const t=i.prev,e=i,n=i.next;if(fe(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ls(s,a,r,c,o,l,g.x,g.y)&&fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Xd(i,t,e,n){const s=i.prev,r=i,o=i.next;if(fe(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),g=Math.min(h,u,d),A=Math.max(a,c,l),m=Math.max(h,u,d),p=ha(f,g,t,e,n),w=ha(A,m,t,e,n);let S=i.prevZ,x=i.nextZ;for(;S&&S.z>=p&&x&&x.z<=w;){if(S.x>=f&&S.x<=A&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&ls(a,h,c,u,l,d,S.x,S.y)&&fe(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=f&&x.x<=A&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ls(a,h,c,u,l,d,x.x,x.y)&&fe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=A&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&ls(a,h,c,u,l,d,S.x,S.y)&&fe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=w;){if(x.x>=f&&x.x<=A&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ls(a,h,c,u,l,d,x.x,x.y)&&fe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function qd(i,t){let e=i;do{const n=e.prev,s=e.next.next;!qi(n,s)&&yh(n,e,e.next,s)&&Es(n,s)&&Es(s,n)&&(t.push(n.i,e.i,s.i),ws(e),ws(e.next),e=i=s),e=e.next}while(e!==i);return li(e)}function Yd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&nf(o,a)){let c=_h(o,a);o=li(o,o.next),c=li(c,c.next),bs(o,t,e,n,s,r,0),bs(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Zd(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=xh(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(ef(l))}s.sort(jd);for(let r=0;r<s.length;r++)e=Jd(s[r],e);return e}function jd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Jd(i,t){const e=Kd(i,t);if(!e)return t;const n=_h(e,i);return li(n,n.next),li(e,e.next)}function Kd(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(qi(i,e))return e;do{if(qi(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Mh(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Es(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Qd(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Qd(i,t){return fe(i.prev,i,t.prev)<0&&fe(t.next,i,i.next)<0}function $d(i,t,e,n){let s=i;do s.z===0&&(s.z=ha(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tf(s)}function tf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ha(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ef(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Mh(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ls(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Mh(i,t,e,n,s,r,o,a)}function nf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!sf(i,t)&&(Es(i,t)&&Es(t,i)&&rf(i,t)&&(fe(i.prev,i,t.prev)||fe(i,t.prev,t))||qi(i,t)&&fe(i.prev,i,i.next)>0&&fe(t.prev,t,t.next)>0)}function fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function qi(i,t){return i.x===t.x&&i.y===t.y}function yh(i,t,e,n){const s=er(fe(i,t,e)),r=er(fe(i,t,n)),o=er(fe(e,n,i)),a=er(fe(e,n,t));return!!(s!==r&&o!==a||s===0&&tr(i,e,t)||r===0&&tr(i,n,t)||o===0&&tr(e,i,n)||a===0&&tr(e,t,n))}function tr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function er(i){return i>0?1:i<0?-1:0}function sf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&yh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Es(i,t){return fe(i.prev,i,i.next)<0?fe(i,t,i.next)>=0&&fe(i,i.prev,t)>=0:fe(i,t,i.prev)<0||fe(i,i.next,t)<0}function rf(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _h(i,t){const e=ua(i.i,i.x,i.y),n=ua(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zc(i,t,e,n){const s=ua(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ws(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ua(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function of(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class af{static triangulate(t,e,n=2){return Gd(t,e,n)}}class Di{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Di.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];kc(t),Hc(n,t);let o=t.length;e.forEach(kc);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Hc(n,e[c]);const a=af.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function kc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Wa extends Se{constructor(t=new vh([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,A=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:cf;let S,x=!1,C,b,P,D;p&&(S=p.getSpacedPoints(h),x=!0,d=!1,C=p.computeFrenetFrames(h,!1),b=new T,P=new T,D=new T),d||(m=0,f=0,g=0,A=0);const _=a.extractPoints(l);let M=_.shape;const L=_.holes;if(!Di.isClockWise(M)){M=M.reverse();for(let tt=0,Q=L.length;tt<Q;tt++){const J=L[tt];Di.isClockWise(J)&&(L[tt]=J.reverse())}}function B(tt){const J=10000000000000001e-36;let Z=tt[0];for(let at=1;at<=tt.length;at++){const nt=at%tt.length,ht=tt[nt],Bt=ht.x-Z.x,Ot=ht.y-Z.y,E=Bt*Bt+Ot*Ot,v=Math.max(Math.abs(ht.x),Math.abs(ht.y),Math.abs(Z.x),Math.abs(Z.y)),F=J*v*v;if(E<=F){tt.splice(nt,1),at--;continue}Z=ht}}B(M),L.forEach(B);const q=L.length,H=M;for(let tt=0;tt<q;tt++){const Q=L[tt];M=M.concat(Q)}function X(tt,Q,J){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(Q,J)}const K=M.length;function V(tt,Q,J){let Z,at,nt;const ht=tt.x-Q.x,Bt=tt.y-Q.y,Ot=J.x-tt.x,E=J.y-tt.y,v=ht*ht+Bt*Bt,F=ht*E-Bt*Ot;if(Math.abs(F)>Number.EPSILON){const G=Math.sqrt(v),et=Math.sqrt(Ot*Ot+E*E),W=Q.x-Bt/G,Rt=Q.y+ht/G,ct=J.x-E/et,Et=J.y+Ot/et,wt=((ct-W)*E-(Et-Rt)*Ot)/(ht*E-Bt*Ot);Z=W+ht*wt-tt.x,at=Rt+Bt*wt-tt.y;const it=Z*Z+at*at;if(it<=2)return new dt(Z,at);nt=Math.sqrt(it/2)}else{let G=!1;ht>Number.EPSILON?Ot>Number.EPSILON&&(G=!0):ht<-Number.EPSILON?Ot<-Number.EPSILON&&(G=!0):Math.sign(Bt)===Math.sign(E)&&(G=!0),G?(Z=-Bt,at=ht,nt=Math.sqrt(v)):(Z=ht,at=Bt,nt=Math.sqrt(v/2))}return new dt(Z/nt,at/nt)}const lt=[];for(let tt=0,Q=H.length,J=Q-1,Z=tt+1;tt<Q;tt++,J++,Z++)J===Q&&(J=0),Z===Q&&(Z=0),lt[tt]=V(H[tt],H[J],H[Z]);const pt=[];let xt,Ut=lt.concat();for(let tt=0,Q=q;tt<Q;tt++){const J=L[tt];xt=[];for(let Z=0,at=J.length,nt=at-1,ht=Z+1;Z<at;Z++,nt++,ht++)nt===at&&(nt=0),ht===at&&(ht=0),xt[Z]=V(J[Z],J[nt],J[ht]);pt.push(xt),Ut=Ut.concat(xt)}let qt;if(m===0)qt=Di.triangulateShape(H,L);else{const tt=[],Q=[];for(let J=0;J<m;J++){const Z=J/m,at=f*Math.cos(Z*Math.PI/2),nt=g*Math.sin(Z*Math.PI/2)+A;for(let ht=0,Bt=H.length;ht<Bt;ht++){const Ot=X(H[ht],lt[ht],nt);St(Ot.x,Ot.y,-at),Z===0&&tt.push(Ot)}for(let ht=0,Bt=q;ht<Bt;ht++){const Ot=L[ht];xt=pt[ht];const E=[];for(let v=0,F=Ot.length;v<F;v++){const G=X(Ot[v],xt[v],nt);St(G.x,G.y,-at),Z===0&&E.push(G)}Z===0&&Q.push(E)}}qt=Di.triangulateShape(tt,Q)}const jt=qt.length,Jt=g+A;for(let tt=0;tt<K;tt++){const Q=d?X(M[tt],Ut[tt],Jt):M[tt];x?(P.copy(C.normals[0]).multiplyScalar(Q.x),b.copy(C.binormals[0]).multiplyScalar(Q.y),D.copy(S[0]).add(P).add(b),St(D.x,D.y,D.z)):St(Q.x,Q.y,0)}for(let tt=1;tt<=h;tt++)for(let Q=0;Q<K;Q++){const J=d?X(M[Q],Ut[Q],Jt):M[Q];x?(P.copy(C.normals[tt]).multiplyScalar(J.x),b.copy(C.binormals[tt]).multiplyScalar(J.y),D.copy(S[tt]).add(P).add(b),St(D.x,D.y,D.z)):St(J.x,J.y,u/h*tt)}for(let tt=m-1;tt>=0;tt--){const Q=tt/m,J=f*Math.cos(Q*Math.PI/2),Z=g*Math.sin(Q*Math.PI/2)+A;for(let at=0,nt=H.length;at<nt;at++){const ht=X(H[at],lt[at],Z);St(ht.x,ht.y,u+J)}for(let at=0,nt=L.length;at<nt;at++){const ht=L[at];xt=pt[at];for(let Bt=0,Ot=ht.length;Bt<Ot;Bt++){const E=X(ht[Bt],xt[Bt],Z);x?St(E.x,E.y+S[h-1].y,S[h-1].x+J):St(E.x,E.y,u+J)}}}j(),Y();function j(){const tt=s.length/3;if(d){let Q=0,J=K*Q;for(let Z=0;Z<jt;Z++){const at=qt[Z];Mt(at[2]+J,at[1]+J,at[0]+J)}Q=h+m*2,J=K*Q;for(let Z=0;Z<jt;Z++){const at=qt[Z];Mt(at[0]+J,at[1]+J,at[2]+J)}}else{for(let Q=0;Q<jt;Q++){const J=qt[Q];Mt(J[2],J[1],J[0])}for(let Q=0;Q<jt;Q++){const J=qt[Q];Mt(J[0]+K*h,J[1]+K*h,J[2]+K*h)}}n.addGroup(tt,s.length/3-tt,0)}function Y(){const tt=s.length/3;let Q=0;At(H,Q),Q+=H.length;for(let J=0,Z=L.length;J<Z;J++){const at=L[J];At(at,Q),Q+=at.length}n.addGroup(tt,s.length/3-tt,1)}function At(tt,Q){let J=tt.length;for(;--J>=0;){const Z=J;let at=J-1;at<0&&(at=tt.length-1);for(let nt=0,ht=h+m*2;nt<ht;nt++){const Bt=K*nt,Ot=K*(nt+1),E=Q+Z+Bt,v=Q+at+Bt,F=Q+at+Ot,G=Q+Z+Ot;Xt(E,v,F,G)}}}function St(tt,Q,J){c.push(tt),c.push(Q),c.push(J)}function Mt(tt,Q,J){ee(tt),ee(Q),ee(J);const Z=s.length/3,at=w.generateTopUV(n,s,Z-3,Z-2,Z-1);R(at[0]),R(at[1]),R(at[2])}function Xt(tt,Q,J,Z){ee(tt),ee(Q),ee(Z),ee(Q),ee(J),ee(Z);const at=s.length/3,nt=w.generateSideWallUV(n,s,at-6,at-3,at-2,at-1);R(nt[0]),R(nt[1]),R(nt[3]),R(nt[1]),R(nt[2]),R(nt[3])}function ee(tt){s.push(c[tt*3+0]),s.push(c[tt*3+1]),s.push(c[tt*3+2])}function R(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return lf(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new yr[s.type]().fromJSON(s)),new Wa(n,t.options)}}const cf={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new dt(r,o),new dt(a,c),new dt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],A=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new dt(o,1-c),new dt(l,1-u),new dt(d,1-g),new dt(A,1-p)]:[new dt(a,1-c),new dt(h,1-u),new dt(f,1-g),new dt(m,1-p)]}};function lf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Tr extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],A=[],m=[];for(let p=0;p<h;p++){const w=p*d-o;for(let S=0;S<l;S++){const x=S*u-r;g.push(x,-w,0),A.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<a;w++){const S=w+l*p,x=w+l*(p+1),C=w+1+l*(p+1),b=w+1+l*p;f.push(S,x,b),f.push(x,C,b)}this.setIndex(f),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(A,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tr(t.width,t.height,t.widthSegments,t.heightSegments)}}class Xa extends Se{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/s,f=new T,g=new dt;for(let A=0;A<=s;A++){for(let m=0;m<=n;m++){const p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let A=0;A<s;A++){const m=A*(n+1);for(let p=0;p<n;p++){const w=p+m,S=w,x=w+n+1,C=w+n+2,b=w+1;a.push(S,x,b),a.push(x,C,b)}}this.setIndex(a),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xa(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ge extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new T,d=new T,f=[],g=[],A=[],m=[];for(let p=0;p<=n;p++){const w=[],S=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){const b=C/e;u.x=-t*Math.cos(s+b*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(s+b*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),A.push(d.x,d.y,d.z),m.push(b+x,1-S),w.push(l++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){const S=h[p][w+1],x=h[p][w],C=h[p+1][w],b=h[p+1][w+1];(p!==0||o>0)&&f.push(S,x,b),(p!==n-1||c<Math.PI)&&f.push(x,C,b)}this.setIndex(f),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(A,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class On extends Se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new T,u=new T,d=new T;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const A=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(A),u.y=(t+e*Math.cos(m))*Math.sin(A),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(A),h.y=t*Math.sin(A),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const A=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,w=(s+1)*f+g;o.push(A,m,w),o.push(m,p,w)}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new On(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class qa extends Se{constructor(t=new gh(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new T,c=new T,l=new dt;let h=new T;const u=[],d=[],f=[],g=[];A(),this.setIndex(g),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function A(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),w(),p()}function m(S){h=t.getPointAt(S/e,h);const x=o.normals[S],C=o.binormals[S];for(let b=0;b<=s;b++){const P=b/s*Math.PI*2,D=Math.sin(P),_=-Math.cos(P);c.x=_*x.x+D*C.x,c.y=_*x.y+D*C.y,c.z=_*x.z+D*C.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=e;S++)for(let x=1;x<=s;x++){const C=(s+1)*(S-1)+(x-1),b=(s+1)*S+(x-1),P=(s+1)*S+x,D=(s+1)*(S-1)+x;g.push(C,b,D),g.push(b,P,D)}}function w(){for(let S=0;S<=e;S++)for(let x=0;x<=s;x++)l.x=S/e,l.y=x/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new qa(new yr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ya extends ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class hf extends ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class uf extends ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Sh extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const co=new $t,Vc=new T,Gc=new T;class df{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Vc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vc),Gc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gc),e.updateMatrixWorld(),co.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(co,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(co)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Wc=new $t,rs=new T,lo=new T;class ff extends df{constructor(){super(new ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),rs.setFromMatrixPosition(t.matrixWorld),n.position.copy(rs),lo.copy(n.position),lo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(lo),n.updateMatrixWorld(),s.makeTranslation(-rs.x,-rs.y,-rs.z),Wc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wc,n.coordinateSystem,n.reversedDepth)}}class bh extends Sh{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ff}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class pf extends ch{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class mf extends Sh{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class gf extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Xc=new $t;class Af{constructor(t,e,n=0,s=1/0){this.ray=new Ba(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new za,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xc),this}intersectObject(t,e=!0,n=[]){return da(t,this,n,e),n.sort(qc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)da(t[s],this,n,e);return n.sort(qc),n}}function qc(i,t){return i.distance-t.distance}function da(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)da(r[o],t,e,!0)}}class vf{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Wt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Wt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}function Yc(i,t,e,n){const s=xf(n);switch(e){case Kl:return i*t;case Da:return i*t/s.components*s.byteLength;case Ia:return i*t/s.components*s.byteLength;case $l:return i*t*2/s.components*s.byteLength;case Ua:return i*t*2/s.components*s.byteLength;case Ql:return i*t*3/s.components*s.byteLength;case nn:return i*t*4/s.components*s.byteLength;case Na:return i*t*4/s.components*s.byteLength;case cr:case lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fo:case Bo:return Math.max(i,16)*Math.max(t,8)/4;case No:case Oo:return Math.max(i,8)*Math.max(t,8)/2;case zo:case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Go:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case qo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ta:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ea:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case na:case ia:case sa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ra:case oa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case aa:case ca:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xf(i){switch(i){case fn:case Yl:return{byteLength:1,components:1};case As:case Zl:case Rs:return{byteLength:2,components:1};case Pa:case La:return{byteLength:2,components:4};case oi:case Ca:case hn:return{byteLength:4,components:1};case jl:case Jl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ra}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ra);function Eh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Mf(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],A=u[f];A.start<=g.start+g.count+1?g.count=Math.max(g.count,A.start+A.count-g.start):(++d,u[d]=A)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const A=u[f];i.bufferSubData(l,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_f=`#ifdef USE_ALPHAHASH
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
#endif`,Sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tf=`#ifdef USE_AOMAP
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
#endif`,Rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,If=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uf=`#ifdef USE_IRIDESCENCE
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
#endif`,Nf=`#ifdef USE_BUMPMAP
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
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Wf=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Xf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,qf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$f=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cp=`#ifdef USE_GRADIENTMAP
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
}`,lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,fp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,xp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Mp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,yp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_p=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pp=`#if defined( USE_POINTS_UV )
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
#endif`,Lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ip=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Up=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`#ifdef USE_MORPHTARGETS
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
#endif`,Op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gp=`#ifdef USE_NORMALMAP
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
#endif`,Wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,rm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mm=`#ifdef USE_TRANSMISSION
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ym=`uniform sampler2D t2D;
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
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
}`,Tm=`#if DEPTH_PACKING == 3200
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
}`,Rm=`#define DISTANCE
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
}`,Cm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`uniform float scale;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Fm=`#define LAMBERT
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
}`,Om=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Bm=`#define MATCAP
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
}`,zm=`#define MATCAP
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
}`,km=`#define NORMAL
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
}`,Hm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Vm=`#define PHONG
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
}`,Gm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Wm=`#define STANDARD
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
}`,Xm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,qm=`#define TOON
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
}`,Ym=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Zm=`uniform float size;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,Km=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Qm=`uniform float rotation;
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
}`,$m=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:yf,alphahash_pars_fragment:_f,alphamap_fragment:Sf,alphamap_pars_fragment:bf,alphatest_fragment:Ef,alphatest_pars_fragment:wf,aomap_fragment:Tf,aomap_pars_fragment:Rf,batching_pars_vertex:Cf,batching_vertex:Pf,begin_vertex:Lf,beginnormal_vertex:Df,bsdfs:If,iridescence_fragment:Uf,bumpmap_pars_fragment:Nf,clipping_planes_fragment:Ff,clipping_planes_pars_fragment:Of,clipping_planes_pars_vertex:Bf,clipping_planes_vertex:zf,color_fragment:kf,color_pars_fragment:Hf,color_pars_vertex:Vf,color_vertex:Gf,common:Wf,cube_uv_reflection_fragment:Xf,defaultnormal_vertex:qf,displacementmap_pars_vertex:Yf,displacementmap_vertex:Zf,emissivemap_fragment:jf,emissivemap_pars_fragment:Jf,colorspace_fragment:Kf,colorspace_pars_fragment:Qf,envmap_fragment:$f,envmap_common_pars_fragment:tp,envmap_pars_fragment:ep,envmap_pars_vertex:np,envmap_physical_pars_fragment:fp,envmap_vertex:ip,fog_vertex:sp,fog_pars_vertex:rp,fog_fragment:op,fog_pars_fragment:ap,gradientmap_pars_fragment:cp,lightmap_pars_fragment:lp,lights_lambert_fragment:hp,lights_lambert_pars_fragment:up,lights_pars_begin:dp,lights_toon_fragment:pp,lights_toon_pars_fragment:mp,lights_phong_fragment:gp,lights_phong_pars_fragment:Ap,lights_physical_fragment:vp,lights_physical_pars_fragment:xp,lights_fragment_begin:Mp,lights_fragment_maps:yp,lights_fragment_end:_p,logdepthbuf_fragment:Sp,logdepthbuf_pars_fragment:bp,logdepthbuf_pars_vertex:Ep,logdepthbuf_vertex:wp,map_fragment:Tp,map_pars_fragment:Rp,map_particle_fragment:Cp,map_particle_pars_fragment:Pp,metalnessmap_fragment:Lp,metalnessmap_pars_fragment:Dp,morphinstance_vertex:Ip,morphcolor_vertex:Up,morphnormal_vertex:Np,morphtarget_pars_vertex:Fp,morphtarget_vertex:Op,normal_fragment_begin:Bp,normal_fragment_maps:zp,normal_pars_fragment:kp,normal_pars_vertex:Hp,normal_vertex:Vp,normalmap_pars_fragment:Gp,clearcoat_normal_fragment_begin:Wp,clearcoat_normal_fragment_maps:Xp,clearcoat_pars_fragment:qp,iridescence_pars_fragment:Yp,opaque_fragment:Zp,packing:jp,premultiplied_alpha_fragment:Jp,project_vertex:Kp,dithering_fragment:Qp,dithering_pars_fragment:$p,roughnessmap_fragment:tm,roughnessmap_pars_fragment:em,shadowmap_pars_fragment:nm,shadowmap_pars_vertex:im,shadowmap_vertex:sm,shadowmask_pars_fragment:rm,skinbase_vertex:om,skinning_pars_vertex:am,skinning_vertex:cm,skinnormal_vertex:lm,specularmap_fragment:hm,specularmap_pars_fragment:um,tonemapping_fragment:dm,tonemapping_pars_fragment:fm,transmission_fragment:pm,transmission_pars_fragment:mm,uv_pars_fragment:gm,uv_pars_vertex:Am,uv_vertex:vm,worldpos_vertex:xm,background_vert:Mm,background_frag:ym,backgroundCube_vert:_m,backgroundCube_frag:Sm,cube_vert:bm,cube_frag:Em,depth_vert:wm,depth_frag:Tm,distanceRGBA_vert:Rm,distanceRGBA_frag:Cm,equirect_vert:Pm,equirect_frag:Lm,linedashed_vert:Dm,linedashed_frag:Im,meshbasic_vert:Um,meshbasic_frag:Nm,meshlambert_vert:Fm,meshlambert_frag:Om,meshmatcap_vert:Bm,meshmatcap_frag:zm,meshnormal_vert:km,meshnormal_frag:Hm,meshphong_vert:Vm,meshphong_frag:Gm,meshphysical_vert:Wm,meshphysical_frag:Xm,meshtoon_vert:qm,meshtoon_frag:Ym,points_vert:Zm,points_frag:jm,shadow_vert:Jm,shadow_frag:Km,sprite_vert:Qm,sprite_frag:$m},ft={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},an={basic:{uniforms:Ce([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Ce([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new kt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Ce([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Ce([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Ce([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new kt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Ce([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Ce([ft.points,ft.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Ce([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Ce([ft.common,ft.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Ce([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Ce([ft.sprite,ft.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Ce([ft.common,ft.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Ce([ft.lights,ft.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};an.physical={uniforms:Ce([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const nr={r:0,b:0,g:0},Xn=new Ye,tg=new $t;function eg(i,t,e,n,s,r,o){const a=new kt(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?e:t).get(x)),x}function A(S){let x=!1;const C=g(S);C===null?p(a,c):C&&C.isColor&&(p(C,1),x=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,x){const C=g(x);C&&(C.isCubeTexture||C.mapping===Er)?(h===void 0&&(h=new _e(new me(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:Gi(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Xn.copy(x.backgroundRotation),Xn.x*=-1,Xn.y*=-1,Xn.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Xn.y*=-1,Xn.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(Xn)),h.material.toneMapped=Qt.getTransfer(C.colorSpace)!==re,(u!==C||d!==C.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new _e(new Tr(2,2),new Ze({name:"BackgroundMaterial",uniforms:Gi(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(C.colorSpace)!==re,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=C,d=C.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,x){S.getRGB(nr,ah(i)),n.buffers.color.setClear(nr.r,nr.g,nr.b,x,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,x=1){a.set(S),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:A,addToRenderList:m,dispose:w}}function ng(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(M,L,O,B,q){let H=!1;const X=u(B,O,L);r!==X&&(r=X,l(r.object)),H=f(M,B,O,q),H&&g(M,B,O,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,x(M,L,O,B),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,L,O){const B=O.wireframe===!0;let q=n[M.id];q===void 0&&(q={},n[M.id]=q);let H=q[L.id];H===void 0&&(H={},q[L.id]=H);let X=H[B];return X===void 0&&(X=d(c()),H[B]=X),X}function d(M){const L=[],O=[],B=[];for(let q=0;q<e;q++)L[q]=0,O[q]=0,B[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:B,object:M,attributes:{},index:null}}function f(M,L,O,B){const q=r.attributes,H=L.attributes;let X=0;const K=O.getAttributes();for(const V in K)if(K[V].location>=0){const pt=q[V];let xt=H[V];if(xt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(xt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(xt=M.instanceColor)),pt===void 0||pt.attribute!==xt||xt&&pt.data!==xt.data)return!0;X++}return r.attributesNum!==X||r.index!==B}function g(M,L,O,B){const q={},H=L.attributes;let X=0;const K=O.getAttributes();for(const V in K)if(K[V].location>=0){let pt=H[V];pt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor));const xt={};xt.attribute=pt,pt&&pt.data&&(xt.data=pt.data),q[V]=xt,X++}r.attributes=q,r.attributesNum=X,r.index=B}function A(){const M=r.newAttributes;for(let L=0,O=M.length;L<O;L++)M[L]=0}function m(M){p(M,0)}function p(M,L){const O=r.newAttributes,B=r.enabledAttributes,q=r.attributeDivisors;O[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),q[M]!==L&&(i.vertexAttribDivisor(M,L),q[M]=L)}function w(){const M=r.newAttributes,L=r.enabledAttributes;for(let O=0,B=L.length;O<B;O++)L[O]!==M[O]&&(i.disableVertexAttribArray(O),L[O]=0)}function S(M,L,O,B,q,H,X){X===!0?i.vertexAttribIPointer(M,L,O,q,H):i.vertexAttribPointer(M,L,O,B,q,H)}function x(M,L,O,B){A();const q=B.attributes,H=O.getAttributes(),X=L.defaultAttributeValues;for(const K in H){const V=H[K];if(V.location>=0){let lt=q[K];if(lt===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),lt!==void 0){const pt=lt.normalized,xt=lt.itemSize,Ut=t.get(lt);if(Ut===void 0)continue;const qt=Ut.buffer,jt=Ut.type,Jt=Ut.bytesPerElement,j=jt===i.INT||jt===i.UNSIGNED_INT||lt.gpuType===Ca;if(lt.isInterleavedBufferAttribute){const Y=lt.data,At=Y.stride,St=lt.offset;if(Y.isInstancedInterleavedBuffer){for(let Mt=0;Mt<V.locationSize;Mt++)p(V.location+Mt,Y.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Mt=0;Mt<V.locationSize;Mt++)m(V.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let Mt=0;Mt<V.locationSize;Mt++)S(V.location+Mt,xt/V.locationSize,jt,pt,At*Jt,(St+xt/V.locationSize*Mt)*Jt,j)}else{if(lt.isInstancedBufferAttribute){for(let Y=0;Y<V.locationSize;Y++)p(V.location+Y,lt.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Y=0;Y<V.locationSize;Y++)m(V.location+Y);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let Y=0;Y<V.locationSize;Y++)S(V.location+Y,xt/V.locationSize,jt,pt,xt*Jt,xt/V.locationSize*Y*Jt,j)}}else if(X!==void 0){const pt=X[K];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(V.location,pt);break;case 3:i.vertexAttrib3fv(V.location,pt);break;case 4:i.vertexAttrib4fv(V.location,pt);break;default:i.vertexAttrib1fv(V.location,pt)}}}}w()}function C(){D();for(const M in n){const L=n[M];for(const O in L){const B=L[O];for(const q in B)h(B[q].object),delete B[q];delete L[O]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;const L=n[M.id];for(const O in L){const B=L[O];for(const q in B)h(B[q].object),delete B[q];delete L[O]}delete n[M.id]}function P(M){for(const L in n){const O=n[L];if(O[M.id]===void 0)continue;const B=O[M.id];for(const q in B)h(B[q].object),delete B[q];delete O[M.id]}}function D(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:_,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfProgram:P,initAttributes:A,enableAttribute:m,disableUnusedAttributes:w}}function ig(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let A=0;A<u;A++)g+=h[A]*d[A];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function sg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==nn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const D=P===Rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==fn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==hn&&!D)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:A,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:C,maxSamples:b}}function rg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Kn,a=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,A=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const w=r?0:n,S=w*4;let x=p.clippingState||null;c.value=x,x=h(g,d,S,f);for(let C=0;C!==S;++C)x[C]=e[C];p.clippingState=x,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const A=u!==null?u.length:0;let m=null;if(A!==0){if(m=c.value,g!==!0||m===null){const p=f+A*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,x=f;S!==A;++S,x+=4)o.copy(u[S]).applyMatrix4(w,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,m}}function og(i){let t=new WeakMap;function e(o,a){return a===Lo?o.mapping=ki:a===Do&&(o.mapping=Hi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Lo||a===Do)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new _d(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ii=4,Zc=[.125,.215,.35,.446,.526,.582],ti=20,ho=new pf,jc=new kt;let uo=null,fo=0,po=0,mo=!1;const Qn=(1+Math.sqrt(5))/2,Ci=1/Qn,Jc=[new T(-Qn,Ci,0),new T(Qn,Ci,0),new T(-Ci,0,Qn),new T(Ci,0,Qn),new T(0,Qn,-Ci),new T(0,Qn,Ci),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],ag=new T;class Kc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=ag}=r;uo=this._renderer.getRenderTarget(),fo=this._renderer.getActiveCubeFace(),po=this._renderer.getActiveMipmapLevel(),mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(uo,fo,po),this._renderer.xr.enabled=mo,t.scissorTest=!1,ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ki||t.mapping===Hi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),uo=this._renderer.getRenderTarget(),fo=this._renderer.getActiveCubeFace(),po=this._renderer.getActiveMipmapLevel(),mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:Rs,format:nn,colorSpace:Vi,depthBuffer:!1},s=Qc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cg(r)),this._blurMaterial=lg(r,t,e)}return s}_compileMaterial(t){const e=new _e(this._lodPlanes[0],t);this._renderer.compile(e,ho)}_sceneToCubeUV(t,e,n,s,r){const c=new ke(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(jc),u.toneMapping=Nn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const A=new Li({name:"PMREM.Background",side:Le,depthWrite:!1,depthTest:!1}),m=new _e(new me,A);let p=!1;const w=t.background;w?w.isColor&&(A.color.copy(w),t.background=null,p=!0):(A.color.copy(jc),p=!0);for(let S=0;S<6;S++){const x=S%3;x===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):x===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));const C=this._cubeSize;ir(s,x*C,S>2?C:0,C,C),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=w}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ki||t.mapping===Hi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$c());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new _e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;ir(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ho)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jc[(s-r-1)%Jc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new _e(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ti-1),A=r/g,m=isFinite(r)?1+Math.floor(h*A):ti;m>ti&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ti}`);const p=[];let w=0;for(let P=0;P<ti;++P){const D=P/A,_=Math.exp(-D*D/2);p.push(_),P===0?w+=_:P<m&&(w+=2*_)}for(let P=0;P<p.length;P++)p[P]=p[P]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;const x=this._sizeLods[s],C=3*x*(s>S-Ii?s-S+Ii:0),b=4*(this._cubeSize-x);ir(e,C,b,3*x,2*x),c.setRenderTarget(e),c.render(u,ho)}}function cg(i){const t=[],e=[],n=[];let s=i;const r=i-Ii+1+Zc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ii?c=Zc[o-i+Ii-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,A=3,m=2,p=1,w=new Float32Array(A*g*f),S=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let b=0;b<f;b++){const P=b%3*2/3-1,D=b>2?0:-1,_=[P,D,0,P+2/3,D,0,P+2/3,D+1,0,P,D,0,P+2/3,D+1,0,P,D+1,0];w.set(_,A*g*b),S.set(d,m*g*b);const M=[b,b,b,b,b,b];x.set(M,p*g*b)}const C=new Se;C.setAttribute("position",new Ne(w,A)),C.setAttribute("uv",new Ne(S,m)),C.setAttribute("faceIndex",new Ne(x,p)),t.push(C),s>Ii&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Qc(i,t,e){const n=new ci(i,t,e);return n.texture.mapping=Er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ir(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function lg(i,t,e){const n=new Float32Array(ti),s=new T(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:ti,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function $c(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function tl(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Za(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function hg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Lo||c===Do,h=c===ki||c===Hi;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Kc(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Kc(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ug(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&_s("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function dg(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let A=0;if(f!==null){const w=f.array;A=f.version;for(let S=0,x=w.length;S<x;S+=3){const C=w[S+0],b=w[S+1],P=w[S+2];d.push(C,b,b,P,P,C)}}else if(g!==void 0){const w=g.array;A=g.version;for(let S=0,x=w.length/3-1;S<x;S+=3){const C=S+0,b=S+1,P=S+2;d.push(C,b,b,P,P,C)}}else return;const m=new(nh(d)?oh:rh)(d,1);m.version=A;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function fg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,A){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],A[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,A,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w]*A[w];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function pg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mg(i,t,e){const n=new WeakMap,s=new oe;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let M=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,A=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),A===!0&&(x=2),m===!0&&(x=3);let C=a.attributes.position.count*x,b=1;C>t.maxTextureSize&&(b=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const P=new Float32Array(C*b*4*u),D=new ih(P,C,b,u);D.type=hn,D.needsUpdate=!0;const _=x*4;for(let L=0;L<u;L++){const O=p[L],B=w[L],q=S[L],H=C*b*4*L;for(let X=0;X<O.count;X++){const K=X*_;g===!0&&(s.fromBufferAttribute(O,X),P[H+K+0]=s.x,P[H+K+1]=s.y,P[H+K+2]=s.z,P[H+K+3]=0),A===!0&&(s.fromBufferAttribute(B,X),P[H+K+4]=s.x,P[H+K+5]=s.y,P[H+K+6]=s.z,P[H+K+7]=0),m===!0&&(s.fromBufferAttribute(q,X),P[H+K+8]=s.x,P[H+K+9]=s.y,P[H+K+10]=s.z,P[H+K+11]=q.itemSize===4?s.w:1)}}d={count:u,texture:D,size:new dt(C,b)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const A=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",A),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function gg(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const wh=new De,el=new hh(1,1),Th=new ih,Rh=new rd,Ch=new lh,nl=[],il=[],sl=new Float32Array(16),rl=new Float32Array(9),ol=new Float32Array(4);function Ji(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=nl[s];if(r===void 0&&(r=new Float32Array(s),nl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Rr(i,t){let e=il[t];e===void 0&&(e=new Int32Array(t),il[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ag(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2fv(this.addr,t),Me(e,t)}}function xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;i.uniform3fv(this.addr,t),Me(e,t)}}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4fv(this.addr,t),Me(e,t)}}function yg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(xe(e,n))return;ol.set(n),i.uniformMatrix2fv(this.addr,!1,ol),Me(e,n)}}function _g(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(xe(e,n))return;rl.set(n),i.uniformMatrix3fv(this.addr,!1,rl),Me(e,n)}}function Sg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(xe(e,n))return;sl.set(n),i.uniformMatrix4fv(this.addr,!1,sl),Me(e,n)}}function bg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2iv(this.addr,t),Me(e,t)}}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3iv(this.addr,t),Me(e,t)}}function Tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4iv(this.addr,t),Me(e,t)}}function Rg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2uiv(this.addr,t),Me(e,t)}}function Pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3uiv(this.addr,t),Me(e,t)}}function Lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4uiv(this.addr,t),Me(e,t)}}function Dg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(el.compareFunction=eh,r=el):r=wh,e.setTexture2D(t||r,s)}function Ig(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rh,s)}function Ug(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ch,s)}function Ng(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Th,s)}function Fg(i){switch(i){case 5126:return Ag;case 35664:return vg;case 35665:return xg;case 35666:return Mg;case 35674:return yg;case 35675:return _g;case 35676:return Sg;case 5124:case 35670:return bg;case 35667:case 35671:return Eg;case 35668:case 35672:return wg;case 35669:case 35673:return Tg;case 5125:return Rg;case 36294:return Cg;case 36295:return Pg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Ng}}function Og(i,t){i.uniform1fv(this.addr,t)}function Bg(i,t){const e=Ji(t,this.size,2);i.uniform2fv(this.addr,e)}function zg(i,t){const e=Ji(t,this.size,3);i.uniform3fv(this.addr,e)}function kg(i,t){const e=Ji(t,this.size,4);i.uniform4fv(this.addr,e)}function Hg(i,t){const e=Ji(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Vg(i,t){const e=Ji(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Gg(i,t){const e=Ji(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Wg(i,t){i.uniform1iv(this.addr,t)}function Xg(i,t){i.uniform2iv(this.addr,t)}function qg(i,t){i.uniform3iv(this.addr,t)}function Yg(i,t){i.uniform4iv(this.addr,t)}function Zg(i,t){i.uniform1uiv(this.addr,t)}function jg(i,t){i.uniform2uiv(this.addr,t)}function Jg(i,t){i.uniform3uiv(this.addr,t)}function Kg(i,t){i.uniform4uiv(this.addr,t)}function Qg(i,t,e){const n=this.cache,s=t.length,r=Rr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||wh,r[o])}function $g(i,t,e){const n=this.cache,s=t.length,r=Rr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Rh,r[o])}function t0(i,t,e){const n=this.cache,s=t.length,r=Rr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ch,r[o])}function e0(i,t,e){const n=this.cache,s=t.length,r=Rr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Th,r[o])}function n0(i){switch(i){case 5126:return Og;case 35664:return Bg;case 35665:return zg;case 35666:return kg;case 35674:return Hg;case 35675:return Vg;case 35676:return Gg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return Yg;case 5125:return Zg;case 36294:return jg;case 36295:return Jg;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return t0;case 36289:case 36303:case 36311:case 36292:return e0}}class i0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fg(e.type)}}class s0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=n0(e.type)}}class r0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const go=/(\w+)(\])?(\[|\.)?/g;function al(i,t){i.seq.push(t),i.map[t.id]=t}function o0(i,t,e){const n=i.name,s=n.length;for(go.lastIndex=0;;){const r=go.exec(n),o=go.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){al(e,l===void 0?new i0(a,i,t):new s0(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new r0(a),al(e,u)),e=u}}}class fr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);o0(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function cl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const a0=37297;let c0=0;function l0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ll=new Vt;function h0(i){Qt._getMatrix(ll,Qt.workingColorSpace,i);const t=`mat3( ${ll.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case vr:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+l0(i.getShaderSource(t),a)}else return r}function u0(i,t){const e=h0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function d0(i,t){let e;switch(t){case Au:e="Linear";break;case vu:e="Reinhard";break;case xu:e="Cineon";break;case Mu:e="ACESFilmic";break;case _u:e="AgX";break;case Su:e="Neutral";break;case yu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const sr=new T;function f0(){Qt.getLuminanceCoefficients(sr);const i=sr.x.toFixed(4),t=sr.y.toFixed(4),e=sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hs).join(`
`)}function m0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function g0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function hs(i){return i!==""}function ul(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const A0=/^[ \t]*#include +<([\w\d./]+)>/gm;function fa(i){return i.replace(A0,x0)}const v0=new Map;function x0(i,t){let e=Gt[t];if(e===void 0){const n=v0.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fa(e)}const M0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fl(i){return i.replace(M0,y0)}function y0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function _0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Jh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_n&&(t="SHADOWMAP_TYPE_VSM"),t}function S0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ki:case Hi:t="ENVMAP_TYPE_CUBE";break;case Er:t="ENVMAP_TYPE_CUBE_UV";break}return t}function b0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Hi&&(t="ENVMAP_MODE_REFRACTION"),t}function E0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xl:t="ENVMAP_BLENDING_MULTIPLY";break;case mu:t="ENVMAP_BLENDING_MIX";break;case gu:t="ENVMAP_BLENDING_ADD";break}return t}function w0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function T0(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=_0(e),l=S0(e),h=b0(e),u=E0(e),d=w0(e),f=p0(e),g=m0(r),A=s.createProgram();let m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(hs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(hs).join(`
`),p.length>0&&(p+=`
`)):(m=[pl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hs).join(`
`),p=[pl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Nn?d0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,u0("linearToOutputTexel",e.outputColorSpace),f0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hs).join(`
`)),o=fa(o),o=ul(o,e),o=dl(o,e),a=fa(a),a=ul(a,e),a=dl(a,e),o=fl(o),a=fl(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=w+m+o,x=w+p+a,C=cl(s,s.VERTEX_SHADER,S),b=cl(s,s.FRAGMENT_SHADER,x);s.attachShader(A,C),s.attachShader(A,b),e.index0AttributeName!==void 0?s.bindAttribLocation(A,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function P(L){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(A)||"",B=s.getShaderInfoLog(C)||"",q=s.getShaderInfoLog(b)||"",H=O.trim(),X=B.trim(),K=q.trim();let V=!0,lt=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,A,C,b);else{const pt=hl(s,C,"vertex"),xt=hl(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+H+`
`+pt+`
`+xt)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(X===""||K==="")&&(lt=!1);lt&&(L.diagnostics={runnable:V,programLog:H,vertexShader:{log:X,prefix:m},fragmentShader:{log:K,prefix:p}})}s.deleteShader(C),s.deleteShader(b),D=new fr(s,A),_=g0(s,A)}let D;this.getUniforms=function(){return D===void 0&&P(this),D};let _;this.getAttributes=function(){return _===void 0&&P(this),_};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(A,a0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=c0++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=C,this.fragmentShader=b,this}let R0=0;class C0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new P0(t),e.set(t,n)),n}}class P0{constructor(t){this.id=R0++,this.code=t,this.usedTimes=0}}function L0(i,t,e,n,s,r,o){const a=new za,c=new C0,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,M,L,O,B){const q=O.fog,H=B.geometry,X=_.isMeshStandardMaterial?O.environment:null,K=(_.isMeshStandardMaterial?e:t).get(_.envMap||X),V=K&&K.mapping===Er?K.image.height:null,lt=g[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));const pt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,xt=pt!==void 0?pt.length:0;let Ut=0;H.morphAttributes.position!==void 0&&(Ut=1),H.morphAttributes.normal!==void 0&&(Ut=2),H.morphAttributes.color!==void 0&&(Ut=3);let qt,jt,Jt,j;if(lt){const te=an[lt];qt=te.vertexShader,jt=te.fragmentShader}else qt=_.vertexShader,jt=_.fragmentShader,c.update(_),Jt=c.getVertexShaderID(_),j=c.getFragmentShaderID(_);const Y=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),St=B.isInstancedMesh===!0,Mt=B.isBatchedMesh===!0,Xt=!!_.map,ee=!!_.matcap,R=!!K,tt=!!_.aoMap,Q=!!_.lightMap,J=!!_.bumpMap,Z=!!_.normalMap,at=!!_.displacementMap,nt=!!_.emissiveMap,ht=!!_.metalnessMap,Bt=!!_.roughnessMap,Ot=_.anisotropy>0,E=_.clearcoat>0,v=_.dispersion>0,F=_.iridescence>0,G=_.sheen>0,et=_.transmission>0,W=Ot&&!!_.anisotropyMap,Rt=E&&!!_.clearcoatMap,ct=E&&!!_.clearcoatNormalMap,Et=E&&!!_.clearcoatRoughnessMap,wt=F&&!!_.iridescenceMap,it=F&&!!_.iridescenceThicknessMap,vt=G&&!!_.sheenColorMap,Nt=G&&!!_.sheenRoughnessMap,Ct=!!_.specularMap,mt=!!_.specularColorMap,Ht=!!_.specularIntensityMap,I=et&&!!_.transmissionMap,ot=et&&!!_.thicknessMap,ut=!!_.gradientMap,_t=!!_.alphaMap,st=_.alphaTest>0,$=!!_.alphaHash,Tt=!!_.extensions;let zt=Nn;_.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(zt=i.toneMapping);const ce={shaderID:lt,shaderType:_.type,shaderName:_.name,vertexShader:qt,fragmentShader:jt,defines:_.defines,customVertexShaderID:Jt,customFragmentShaderID:j,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:Mt,batchingColor:Mt&&B._colorsTexture!==null,instancing:St,instancingColor:St&&B.instanceColor!==null,instancingMorph:St&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Vi,alphaToCoverage:!!_.alphaToCoverage,map:Xt,matcap:ee,envMap:R,envMapMode:R&&K.mapping,envMapCubeUVHeight:V,aoMap:tt,lightMap:Q,bumpMap:J,normalMap:Z,displacementMap:d&&at,emissiveMap:nt,normalMapObjectSpace:Z&&_.normalMapType===Tu,normalMapTangentSpace:Z&&_.normalMapType===th,metalnessMap:ht,roughnessMap:Bt,anisotropy:Ot,anisotropyMap:W,clearcoat:E,clearcoatMap:Rt,clearcoatNormalMap:ct,clearcoatRoughnessMap:Et,dispersion:v,iridescence:F,iridescenceMap:wt,iridescenceThicknessMap:it,sheen:G,sheenColorMap:vt,sheenRoughnessMap:Nt,specularMap:Ct,specularColorMap:mt,specularIntensityMap:Ht,transmission:et,transmissionMap:I,thicknessMap:ot,gradientMap:ut,opaque:_.transparent===!1&&_.blending===Ni&&_.alphaToCoverage===!1,alphaMap:_t,alphaTest:st,alphaHash:$,combine:_.combine,mapUv:Xt&&A(_.map.channel),aoMapUv:tt&&A(_.aoMap.channel),lightMapUv:Q&&A(_.lightMap.channel),bumpMapUv:J&&A(_.bumpMap.channel),normalMapUv:Z&&A(_.normalMap.channel),displacementMapUv:at&&A(_.displacementMap.channel),emissiveMapUv:nt&&A(_.emissiveMap.channel),metalnessMapUv:ht&&A(_.metalnessMap.channel),roughnessMapUv:Bt&&A(_.roughnessMap.channel),anisotropyMapUv:W&&A(_.anisotropyMap.channel),clearcoatMapUv:Rt&&A(_.clearcoatMap.channel),clearcoatNormalMapUv:ct&&A(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&A(_.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&A(_.iridescenceMap.channel),iridescenceThicknessMapUv:it&&A(_.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&A(_.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&A(_.sheenRoughnessMap.channel),specularMapUv:Ct&&A(_.specularMap.channel),specularColorMapUv:mt&&A(_.specularColorMap.channel),specularIntensityMapUv:Ht&&A(_.specularIntensityMap.channel),transmissionMapUv:I&&A(_.transmissionMap.channel),thicknessMapUv:ot&&A(_.thicknessMap.channel),alphaMapUv:_t&&A(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Z||Ot),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!H.attributes.uv&&(Xt||_t),fog:!!q,useFog:_.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:At,skinning:B.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Ut,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:zt,decodeVideoTexture:Xt&&_.map.isVideoTexture===!0&&Qt.getTransfer(_.map.colorSpace)===re,decodeVideoTextureEmissive:nt&&_.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(_.emissiveMap.colorSpace)===re,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===$e,flipSided:_.side===Le,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Tt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&_.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce}function p(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const L in _.defines)M.push(L),M.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(w(M,_),S(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function w(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function S(_,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),_.push(a.mask)}function x(_){const M=g[_.type];let L;if(M){const O=an[M];L=vd.clone(O.uniforms)}else L=_.uniforms;return L}function C(_,M){let L;for(let O=0,B=h.length;O<B;O++){const q=h[O];if(q.cacheKey===M){L=q,++L.usedTimes;break}}return L===void 0&&(L=new T0(i,M,_,r),h.push(L)),L}function b(_){if(--_.usedTimes===0){const M=h.indexOf(_);h[M]=h[h.length-1],h.pop(),_.destroy()}}function P(_){c.remove(_)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:C,releaseProgram:b,releaseShaderCache:P,programs:h,dispose:D}}function D0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function I0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ml(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,A,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:A,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=A,p.group=m),t++,p}function a(u,d,f,g,A,m){const p=o(u,d,f,g,A,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,g,A,m){const p=o(u,d,f,g,A,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||I0),n.length>1&&n.sort(d||ml),s.length>1&&s.sort(d||ml)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function U0(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new gl,i.set(n,[o])):s>=r.length?(o=new gl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function N0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new kt};break;case"SpotLight":e={position:new T,direction:new T,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new T,halfWidth:new T,halfHeight:new T};break}return i[t.id]=e,e}}}function F0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let O0=0;function B0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function z0(i){const t=new N0,e=F0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new T);const s=new T,r=new $t,o=new $t;function a(l){let h=0,u=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,g=0,A=0,m=0,p=0,w=0,S=0,x=0,C=0,b=0,P=0;l.sort(B0);for(let _=0,M=l.length;_<M;_++){const L=l[_],O=L.color,B=L.intensity,q=L.distance,H=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=O.r*B,u+=O.g*B,d+=O.b*B;else if(L.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(L.sh.coefficients[X],B);P++}else if(L.isDirectionalLight){const X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,V=e.get(L);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=L.shadow.matrix,w++}n.directional[f]=X,f++}else if(L.isSpotLight){const X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(O).multiplyScalar(B),X.distance=q,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[A]=X;const K=L.shadow;if(L.map&&(n.spotLightMap[C]=L.map,C++,K.updateMatrices(L),L.castShadow&&b++),n.spotLightMatrix[A]=K.matrix,L.castShadow){const V=e.get(L);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.spotShadow[A]=V,n.spotShadowMap[A]=H,x++}A++}else if(L.isRectAreaLight){const X=t.get(L);X.color.copy(O).multiplyScalar(B),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=X,m++}else if(L.isPointLight){const X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){const K=L.shadow,V=e.get(L);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=L.shadow.matrix,S++}n.point[g]=X,g++}else if(L.isHemisphereLight){const X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(B),X.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==A||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==w||D.numPointShadows!==S||D.numSpotShadows!==x||D.numSpotMaps!==C||D.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=A,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+C-b,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=P,D.directionalLength=f,D.pointLength=g,D.spotLength=A,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=w,D.numPointShadows=S,D.numSpotShadows=x,D.numSpotMaps=C,D.numLightProbes=P,n.version=O0++)}function c(l,h){let u=0,d=0,f=0,g=0,A=0;const m=h.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){const S=l[p];if(S.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(S.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(S.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const x=n.hemi[A];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(m),A++}}}return{setup:a,setupView:c,state:n}}function Al(i){const t=new z0(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function k0(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Al(i),t.set(s,[a])):r>=o.length?(a=new Al(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const H0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function G0(i,t,e){let n=new wr;const s=new dt,r=new dt,o=new oe,a=new hf({depthPacking:wu}),c=new uf,l={},h=e.maxTextureSize,u={[Fn]:Le,[Le]:Fn,[$e]:$e},d=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:H0,fragmentShader:V0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Se;g.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new _e(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wl;let p=this.type;this.render=function(b,P,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const _=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Un),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const B=p!==_n&&this.type===_n,q=p===_n&&this.type!==_n;for(let H=0,X=b.length;H<X;H++){const K=b[H],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const lt=V.getFrameExtents();if(s.multiply(lt),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,V.mapSize.y=r.y)),V.map===null||B===!0||q===!0){const xt=this.type!==_n?{minFilter:He,magFilter:He}:{};V.map!==null&&V.map.dispose(),V.map=new ci(s.x,s.y,xt),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const pt=V.getViewportCount();for(let xt=0;xt<pt;xt++){const Ut=V.getViewport(xt);o.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),O.viewport(o),V.updateMatrices(K,xt),n=V.getFrustum(),x(P,D,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===_n&&w(V,D),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,M,L)};function w(b,P){const D=t.update(A);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ci(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(P,null,D,d,A,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(P,null,D,f,A,null)}function S(b,P,D,_){let M=null;const L=D.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)M=L;else if(M=D.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const O=M.uuid,B=P.uuid;let q=l[O];q===void 0&&(q={},l[O]=q);let H=q[B];H===void 0&&(H=M.clone(),q[B]=H,P.addEventListener("dispose",C)),M=H}if(M.visible=P.visible,M.wireframe=P.wireframe,_===_n?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:u[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const O=i.properties.get(M);O.light=D}return M}function x(b,P,D,_,M){if(b.visible===!1)return;if(b.layers.test(P.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===_n)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,b.matrixWorld);const B=t.update(b),q=b.material;if(Array.isArray(q)){const H=B.groups;for(let X=0,K=H.length;X<K;X++){const V=H[X],lt=q[V.materialIndex];if(lt&&lt.visible){const pt=S(b,lt,_,M);b.onBeforeShadow(i,b,P,D,B,pt,V),i.renderBufferDirect(D,null,B,pt,b,V),b.onAfterShadow(i,b,P,D,B,pt,V)}}}else if(q.visible){const H=S(b,q,_,M);b.onBeforeShadow(i,b,P,D,B,H,null),i.renderBufferDirect(D,null,B,H,b,null),b.onAfterShadow(i,b,P,D,B,H,null)}}const O=b.children;for(let B=0,q=O.length;B<q;B++)x(O[B],P,D,_,M)}function C(b){b.target.removeEventListener("dispose",C);for(const D in l){const _=l[D],M=b.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}const W0={[bo]:Eo,[wo]:Co,[To]:Po,[zi]:Ro,[Eo]:bo,[Co]:wo,[Po]:To,[Ro]:zi};function X0(i,t){function e(){let I=!1;const ot=new oe;let ut=null;const _t=new oe(0,0,0,0);return{setMask:function(st){ut!==st&&!I&&(i.colorMask(st,st,st,st),ut=st)},setLocked:function(st){I=st},setClear:function(st,$,Tt,zt,ce){ce===!0&&(st*=zt,$*=zt,Tt*=zt),ot.set(st,$,Tt,zt),_t.equals(ot)===!1&&(i.clearColor(st,$,Tt,zt),_t.copy(ot))},reset:function(){I=!1,ut=null,_t.set(-1,0,0,0)}}}function n(){let I=!1,ot=!1,ut=null,_t=null,st=null;return{setReversed:function($){if(ot!==$){const Tt=t.get("EXT_clip_control");$?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),ot=$;const zt=st;st=null,this.setClear(zt)}},getReversed:function(){return ot},setTest:function($){$?Y(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function($){ut!==$&&!I&&(i.depthMask($),ut=$)},setFunc:function($){if(ot&&($=W0[$]),_t!==$){switch($){case bo:i.depthFunc(i.NEVER);break;case Eo:i.depthFunc(i.ALWAYS);break;case wo:i.depthFunc(i.LESS);break;case zi:i.depthFunc(i.LEQUAL);break;case To:i.depthFunc(i.EQUAL);break;case Ro:i.depthFunc(i.GEQUAL);break;case Co:i.depthFunc(i.GREATER);break;case Po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=$}},setLocked:function($){I=$},setClear:function($){st!==$&&(ot&&($=1-$),i.clearDepth($),st=$)},reset:function(){I=!1,ut=null,_t=null,st=null,ot=!1}}}function s(){let I=!1,ot=null,ut=null,_t=null,st=null,$=null,Tt=null,zt=null,ce=null;return{setTest:function(te){I||(te?Y(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(te){ot!==te&&!I&&(i.stencilMask(te),ot=te)},setFunc:function(te,gn,rn){(ut!==te||_t!==gn||st!==rn)&&(i.stencilFunc(te,gn,rn),ut=te,_t=gn,st=rn)},setOp:function(te,gn,rn){($!==te||Tt!==gn||zt!==rn)&&(i.stencilOp(te,gn,rn),$=te,Tt=gn,zt=rn)},setLocked:function(te){I=te},setClear:function(te){ce!==te&&(i.clearStencil(te),ce=te)},reset:function(){I=!1,ot=null,ut=null,_t=null,st=null,$=null,Tt=null,zt=null,ce=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,A=!1,m=null,p=null,w=null,S=null,x=null,C=null,b=null,P=new kt(0,0,0),D=0,_=!1,M=null,L=null,O=null,B=null,q=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,K=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=K>=2);let lt=null,pt={};const xt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),qt=new oe().fromArray(xt),jt=new oe().fromArray(Ut);function Jt(I,ot,ut,_t){const st=new Uint8Array(4),$=i.createTexture();i.bindTexture(I,$),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Tt=0;Tt<ut;Tt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(ot+Tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return $}const j={};j[i.TEXTURE_2D]=Jt(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=Jt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=Jt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=Jt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(zi),J(!1),Z(lc),Y(i.CULL_FACE),tt(Un);function Y(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function At(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function St(I,ot){return u[I]!==ot?(i.bindFramebuffer(I,ot),u[I]=ot,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ot),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function Mt(I,ot){let ut=f,_t=!1;if(I){ut=d.get(ot),ut===void 0&&(ut=[],d.set(ot,ut));const st=I.textures;if(ut.length!==st.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let $=0,Tt=st.length;$<Tt;$++)ut[$]=i.COLOR_ATTACHMENT0+$;ut.length=st.length,_t=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,_t=!0);_t&&i.drawBuffers(ut)}function Xt(I){return g!==I?(i.useProgram(I),g=I,!0):!1}const ee={[$n]:i.FUNC_ADD,[Qh]:i.FUNC_SUBTRACT,[$h]:i.FUNC_REVERSE_SUBTRACT};ee[tu]=i.MIN,ee[eu]=i.MAX;const R={[nu]:i.ZERO,[iu]:i.ONE,[su]:i.SRC_COLOR,[_o]:i.SRC_ALPHA,[hu]:i.SRC_ALPHA_SATURATE,[cu]:i.DST_COLOR,[ou]:i.DST_ALPHA,[ru]:i.ONE_MINUS_SRC_COLOR,[So]:i.ONE_MINUS_SRC_ALPHA,[lu]:i.ONE_MINUS_DST_COLOR,[au]:i.ONE_MINUS_DST_ALPHA,[uu]:i.CONSTANT_COLOR,[du]:i.ONE_MINUS_CONSTANT_COLOR,[fu]:i.CONSTANT_ALPHA,[pu]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(I,ot,ut,_t,st,$,Tt,zt,ce,te){if(I===Un){A===!0&&(At(i.BLEND),A=!1);return}if(A===!1&&(Y(i.BLEND),A=!0),I!==Kh){if(I!==m||te!==_){if((p!==$n||x!==$n)&&(i.blendEquation(i.FUNC_ADD),p=$n,x=$n),te)switch(I){case Ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gs:i.blendFunc(i.ONE,i.ONE);break;case hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}w=null,S=null,C=null,b=null,P.set(0,0,0),D=0,m=I,_=te}return}st=st||ot,$=$||ut,Tt=Tt||_t,(ot!==p||st!==x)&&(i.blendEquationSeparate(ee[ot],ee[st]),p=ot,x=st),(ut!==w||_t!==S||$!==C||Tt!==b)&&(i.blendFuncSeparate(R[ut],R[_t],R[$],R[Tt]),w=ut,S=_t,C=$,b=Tt),(zt.equals(P)===!1||ce!==D)&&(i.blendColor(zt.r,zt.g,zt.b,ce),P.copy(zt),D=ce),m=I,_=!1}function Q(I,ot){I.side===$e?At(i.CULL_FACE):Y(i.CULL_FACE);let ut=I.side===Le;ot&&(ut=!ut),J(ut),I.blending===Ni&&I.transparent===!1?tt(Un):tt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);const _t=I.stencilWrite;a.setTest(_t),_t&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),nt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(I){M!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),M=I)}function Z(I){I!==Zh?(Y(i.CULL_FACE),I!==L&&(I===lc?i.cullFace(i.BACK):I===jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),L=I}function at(I){I!==O&&(X&&i.lineWidth(I),O=I)}function nt(I,ot,ut){I?(Y(i.POLYGON_OFFSET_FILL),(B!==ot||q!==ut)&&(i.polygonOffset(ot,ut),B=ot,q=ut)):At(i.POLYGON_OFFSET_FILL)}function ht(I){I?Y(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function Bt(I){I===void 0&&(I=i.TEXTURE0+H-1),lt!==I&&(i.activeTexture(I),lt=I)}function Ot(I,ot,ut){ut===void 0&&(lt===null?ut=i.TEXTURE0+H-1:ut=lt);let _t=pt[ut];_t===void 0&&(_t={type:void 0,texture:void 0},pt[ut]=_t),(_t.type!==I||_t.texture!==ot)&&(lt!==ut&&(i.activeTexture(ut),lt=ut),i.bindTexture(I,ot||j[I]),_t.type=I,_t.texture=ot)}function E(){const I=pt[lt];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function G(){try{i.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function et(){try{i.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Rt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ct(){try{i.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Et(){try{i.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function wt(){try{i.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function it(){try{i.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function vt(I){qt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),qt.copy(I))}function Nt(I){jt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),jt.copy(I))}function Ct(I,ot){let ut=l.get(ot);ut===void 0&&(ut=new WeakMap,l.set(ot,ut));let _t=ut.get(I);_t===void 0&&(_t=i.getUniformBlockIndex(ot,I.name),ut.set(I,_t))}function mt(I,ot){const _t=l.get(ot).get(I);c.get(ot)!==_t&&(i.uniformBlockBinding(ot,_t,I.__bindingPointIndex),c.set(ot,_t))}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},lt=null,pt={},u={},d=new WeakMap,f=[],g=null,A=!1,m=null,p=null,w=null,S=null,x=null,C=null,b=null,P=new kt(0,0,0),D=0,_=!1,M=null,L=null,O=null,B=null,q=null,qt.set(0,0,i.canvas.width,i.canvas.height),jt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:At,bindFramebuffer:St,drawBuffers:Mt,useProgram:Xt,setBlending:tt,setMaterial:Q,setFlipSided:J,setCullFace:Z,setLineWidth:at,setPolygonOffset:nt,setScissorTest:ht,activeTexture:Bt,bindTexture:Ot,unbindTexture:E,compressedTexImage2D:v,compressedTexImage3D:F,texImage2D:wt,texImage3D:it,updateUBOMapping:Ct,uniformBlockBinding:mt,texStorage2D:ct,texStorage3D:Et,texSubImage2D:G,texSubImage3D:et,compressedTexSubImage2D:W,compressedTexSubImage3D:Rt,scissor:vt,viewport:Nt,reset:Ht}}function q0(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return f?new OffscreenCanvas(E,v):Mr("canvas")}function A(E,v,F){let G=1;const et=Ot(E);if((et.width>F||et.height>F)&&(G=F/Math.max(et.width,et.height)),G<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const W=Math.floor(G*et.width),Rt=Math.floor(G*et.height);u===void 0&&(u=g(W,Rt));const ct=v?g(W,Rt):u;return ct.width=W,ct.height=Rt,ct.getContext("2d").drawImage(E,0,0,W,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+W+"x"+Rt+")."),ct}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,v,F,G,et=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let W=v;if(v===i.RED&&(F===i.FLOAT&&(W=i.R32F),F===i.HALF_FLOAT&&(W=i.R16F),F===i.UNSIGNED_BYTE&&(W=i.R8)),v===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(W=i.R8UI),F===i.UNSIGNED_SHORT&&(W=i.R16UI),F===i.UNSIGNED_INT&&(W=i.R32UI),F===i.BYTE&&(W=i.R8I),F===i.SHORT&&(W=i.R16I),F===i.INT&&(W=i.R32I)),v===i.RG&&(F===i.FLOAT&&(W=i.RG32F),F===i.HALF_FLOAT&&(W=i.RG16F),F===i.UNSIGNED_BYTE&&(W=i.RG8)),v===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(W=i.RG8UI),F===i.UNSIGNED_SHORT&&(W=i.RG16UI),F===i.UNSIGNED_INT&&(W=i.RG32UI),F===i.BYTE&&(W=i.RG8I),F===i.SHORT&&(W=i.RG16I),F===i.INT&&(W=i.RG32I)),v===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(W=i.RGB8UI),F===i.UNSIGNED_SHORT&&(W=i.RGB16UI),F===i.UNSIGNED_INT&&(W=i.RGB32UI),F===i.BYTE&&(W=i.RGB8I),F===i.SHORT&&(W=i.RGB16I),F===i.INT&&(W=i.RGB32I)),v===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),F===i.UNSIGNED_INT&&(W=i.RGBA32UI),F===i.BYTE&&(W=i.RGBA8I),F===i.SHORT&&(W=i.RGBA16I),F===i.INT&&(W=i.RGBA32I)),v===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),v===i.RGBA){const Rt=et?vr:Qt.getTransfer(G);F===i.FLOAT&&(W=i.RGBA32F),F===i.HALF_FLOAT&&(W=i.RGBA16F),F===i.UNSIGNED_BYTE&&(W=Rt===re?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function x(E,v){let F;return E?v===null||v===oi||v===vs?F=i.DEPTH24_STENCIL8:v===hn?F=i.DEPTH32F_STENCIL8:v===As&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===oi||v===vs?F=i.DEPTH_COMPONENT24:v===hn?F=i.DEPTH_COMPONENT32F:v===As&&(F=i.DEPTH_COMPONENT16),F}function C(E,v){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==He&&E.minFilter!==ln?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function b(E){const v=E.target;v.removeEventListener("dispose",b),D(v),v.isVideoTexture&&h.delete(v)}function P(E){const v=E.target;v.removeEventListener("dispose",P),M(v)}function D(E){const v=n.get(E);if(v.__webglInit===void 0)return;const F=E.source,G=d.get(F);if(G){const et=G[v.__cacheKey];et.usedTimes--,et.usedTimes===0&&_(E),Object.keys(G).length===0&&d.delete(F)}n.remove(E)}function _(E){const v=n.get(E);i.deleteTexture(v.__webglTexture);const F=E.source,G=d.get(F);delete G[v.__cacheKey],o.memory.textures--}function M(E){const v=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(v.__webglFramebuffer[G]))for(let et=0;et<v.__webglFramebuffer[G].length;et++)i.deleteFramebuffer(v.__webglFramebuffer[G][et]);else i.deleteFramebuffer(v.__webglFramebuffer[G]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[G])}else{if(Array.isArray(v.__webglFramebuffer))for(let G=0;G<v.__webglFramebuffer.length;G++)i.deleteFramebuffer(v.__webglFramebuffer[G]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let G=0;G<v.__webglColorRenderbuffer.length;G++)v.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[G]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const F=E.textures;for(let G=0,et=F.length;G<et;G++){const W=n.get(F[G]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove(F[G])}n.remove(E)}let L=0;function O(){L=0}function B(){const E=L;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),L+=1,E}function q(E){const v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function H(E,v){const F=n.get(E);if(E.isVideoTexture&&ht(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&F.__version!==E.version){const G=E.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(F,E,v);return}}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+v)}function X(E,v){const F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){j(F,E,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+v)}function K(E,v){const F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){j(F,E,v);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+v)}function V(E,v){const F=n.get(E);if(E.version>0&&F.__version!==E.version){Y(F,E,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+v)}const lt={[Io]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[Uo]:i.MIRRORED_REPEAT},pt={[He]:i.NEAREST,[bu]:i.NEAREST_MIPMAP_NEAREST,[Ds]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[Fr]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},xt={[Ru]:i.NEVER,[Uu]:i.ALWAYS,[Cu]:i.LESS,[eh]:i.LEQUAL,[Pu]:i.EQUAL,[Iu]:i.GEQUAL,[Lu]:i.GREATER,[Du]:i.NOTEQUAL};function Ut(E,v){if(v.type===hn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===ln||v.magFilter===Fr||v.magFilter===Ds||v.magFilter===ii||v.minFilter===ln||v.minFilter===Fr||v.minFilter===Ds||v.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,lt[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,lt[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,lt[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,pt[v.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,pt[v.minFilter]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,xt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===He||v.minFilter!==Ds&&v.minFilter!==ii||v.type===hn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function qt(E,v){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",b));const G=v.source;let et=d.get(G);et===void 0&&(et={},d.set(G,et));const W=q(v);if(W!==E.__cacheKey){et[W]===void 0&&(et[W]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),et[W].usedTimes++;const Rt=et[E.__cacheKey];Rt!==void 0&&(et[E.__cacheKey].usedTimes--,Rt.usedTimes===0&&_(v)),E.__cacheKey=W,E.__webglTexture=et[W].texture}return F}function jt(E,v,F){return Math.floor(Math.floor(E/F)/v)}function Jt(E,v,F,G){const W=E.updateRanges;if(W.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,F,G,v.data);else{W.sort((it,vt)=>it.start-vt.start);let Rt=0;for(let it=1;it<W.length;it++){const vt=W[Rt],Nt=W[it],Ct=vt.start+vt.count,mt=jt(Nt.start,v.width,4),Ht=jt(vt.start,v.width,4);Nt.start<=Ct+1&&mt===Ht&&jt(Nt.start+Nt.count-1,v.width,4)===mt?vt.count=Math.max(vt.count,Nt.start+Nt.count-vt.start):(++Rt,W[Rt]=Nt)}W.length=Rt+1;const ct=i.getParameter(i.UNPACK_ROW_LENGTH),Et=i.getParameter(i.UNPACK_SKIP_PIXELS),wt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let it=0,vt=W.length;it<vt;it++){const Nt=W[it],Ct=Math.floor(Nt.start/4),mt=Math.ceil(Nt.count/4),Ht=Ct%v.width,I=Math.floor(Ct/v.width),ot=mt,ut=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),i.pixelStorei(i.UNPACK_SKIP_ROWS,I),e.texSubImage2D(i.TEXTURE_2D,0,Ht,I,ot,ut,F,G,v.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ct),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),i.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function j(E,v,F){let G=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(G=i.TEXTURE_3D);const et=qt(E,v),W=v.source;e.bindTexture(G,E.__webglTexture,i.TEXTURE0+F);const Rt=n.get(W);if(W.version!==Rt.__version||et===!0){e.activeTexture(i.TEXTURE0+F);const ct=Qt.getPrimaries(Qt.workingColorSpace),Et=v.colorSpace===In?null:Qt.getPrimaries(v.colorSpace),wt=v.colorSpace===In||ct===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let it=A(v.image,!1,s.maxTextureSize);it=Bt(v,it);const vt=r.convert(v.format,v.colorSpace),Nt=r.convert(v.type);let Ct=S(v.internalFormat,vt,Nt,v.colorSpace,v.isVideoTexture);Ut(G,v);let mt;const Ht=v.mipmaps,I=v.isVideoTexture!==!0,ot=Rt.__version===void 0||et===!0,ut=W.dataReady,_t=C(v,it);if(v.isDepthTexture)Ct=x(v.format===Ms,v.type),ot&&(I?e.texStorage2D(i.TEXTURE_2D,1,Ct,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Ct,it.width,it.height,0,vt,Nt,null));else if(v.isDataTexture)if(Ht.length>0){I&&ot&&e.texStorage2D(i.TEXTURE_2D,_t,Ct,Ht[0].width,Ht[0].height);for(let st=0,$=Ht.length;st<$;st++)mt=Ht[st],I?ut&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,mt.width,mt.height,vt,Nt,mt.data):e.texImage2D(i.TEXTURE_2D,st,Ct,mt.width,mt.height,0,vt,Nt,mt.data);v.generateMipmaps=!1}else I?(ot&&e.texStorage2D(i.TEXTURE_2D,_t,Ct,it.width,it.height),ut&&Jt(v,it,vt,Nt)):e.texImage2D(i.TEXTURE_2D,0,Ct,it.width,it.height,0,vt,Nt,it.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){I&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Ct,Ht[0].width,Ht[0].height,it.depth);for(let st=0,$=Ht.length;st<$;st++)if(mt=Ht[st],v.format!==nn)if(vt!==null)if(I){if(ut)if(v.layerUpdates.size>0){const Tt=Yc(mt.width,mt.height,v.format,v.type);for(const zt of v.layerUpdates){const ce=mt.data.subarray(zt*Tt/mt.data.BYTES_PER_ELEMENT,(zt+1)*Tt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,zt,mt.width,mt.height,1,vt,ce)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,mt.width,mt.height,it.depth,vt,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,Ct,mt.width,mt.height,it.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,mt.width,mt.height,it.depth,vt,Nt,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,Ct,mt.width,mt.height,it.depth,0,vt,Nt,mt.data)}else{I&&ot&&e.texStorage2D(i.TEXTURE_2D,_t,Ct,Ht[0].width,Ht[0].height);for(let st=0,$=Ht.length;st<$;st++)mt=Ht[st],v.format!==nn?vt!==null?I?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,mt.width,mt.height,vt,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,st,Ct,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?ut&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,mt.width,mt.height,vt,Nt,mt.data):e.texImage2D(i.TEXTURE_2D,st,Ct,mt.width,mt.height,0,vt,Nt,mt.data)}else if(v.isDataArrayTexture)if(I){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Ct,it.width,it.height,it.depth),ut)if(v.layerUpdates.size>0){const st=Yc(it.width,it.height,v.format,v.type);for(const $ of v.layerUpdates){const Tt=it.data.subarray($*st/it.data.BYTES_PER_ELEMENT,($+1)*st/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,it.width,it.height,1,vt,Nt,Tt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,vt,Nt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,it.width,it.height,it.depth,0,vt,Nt,it.data);else if(v.isData3DTexture)I?(ot&&e.texStorage3D(i.TEXTURE_3D,_t,Ct,it.width,it.height,it.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,vt,Nt,it.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,it.width,it.height,it.depth,0,vt,Nt,it.data);else if(v.isFramebufferTexture){if(ot)if(I)e.texStorage2D(i.TEXTURE_2D,_t,Ct,it.width,it.height);else{let st=it.width,$=it.height;for(let Tt=0;Tt<_t;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,Ct,st,$,0,vt,Nt,null),st>>=1,$>>=1}}else if(Ht.length>0){if(I&&ot){const st=Ot(Ht[0]);e.texStorage2D(i.TEXTURE_2D,_t,Ct,st.width,st.height)}for(let st=0,$=Ht.length;st<$;st++)mt=Ht[st],I?ut&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,vt,Nt,mt):e.texImage2D(i.TEXTURE_2D,st,Ct,vt,Nt,mt);v.generateMipmaps=!1}else if(I){if(ot){const st=Ot(it);e.texStorage2D(i.TEXTURE_2D,_t,Ct,st.width,st.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Nt,it)}else e.texImage2D(i.TEXTURE_2D,0,Ct,vt,Nt,it);m(v)&&p(G),Rt.__version=W.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Y(E,v,F){if(v.image.length!==6)return;const G=qt(E,v),et=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+F);const W=n.get(et);if(et.version!==W.__version||G===!0){e.activeTexture(i.TEXTURE0+F);const Rt=Qt.getPrimaries(Qt.workingColorSpace),ct=v.colorSpace===In?null:Qt.getPrimaries(v.colorSpace),Et=v.colorSpace===In||Rt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const wt=v.isCompressedTexture||v.image[0].isCompressedTexture,it=v.image[0]&&v.image[0].isDataTexture,vt=[];for(let $=0;$<6;$++)!wt&&!it?vt[$]=A(v.image[$],!0,s.maxCubemapSize):vt[$]=it?v.image[$].image:v.image[$],vt[$]=Bt(v,vt[$]);const Nt=vt[0],Ct=r.convert(v.format,v.colorSpace),mt=r.convert(v.type),Ht=S(v.internalFormat,Ct,mt,v.colorSpace),I=v.isVideoTexture!==!0,ot=W.__version===void 0||G===!0,ut=et.dataReady;let _t=C(v,Nt);Ut(i.TEXTURE_CUBE_MAP,v);let st;if(wt){I&&ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Ht,Nt.width,Nt.height);for(let $=0;$<6;$++){st=vt[$].mipmaps;for(let Tt=0;Tt<st.length;Tt++){const zt=st[Tt];v.format!==nn?Ct!==null?I?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt,0,0,zt.width,zt.height,Ct,zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt,Ht,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt,0,0,zt.width,zt.height,Ct,mt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt,Ht,zt.width,zt.height,0,Ct,mt,zt.data)}}}else{if(st=v.mipmaps,I&&ot){st.length>0&&_t++;const $=Ot(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Ht,$.width,$.height)}for(let $=0;$<6;$++)if(it){I?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,vt[$].width,vt[$].height,Ct,mt,vt[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ht,vt[$].width,vt[$].height,0,Ct,mt,vt[$].data);for(let Tt=0;Tt<st.length;Tt++){const ce=st[Tt].image[$].image;I?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt+1,0,0,ce.width,ce.height,Ct,mt,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt+1,Ht,ce.width,ce.height,0,Ct,mt,ce.data)}}else{I?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ct,mt,vt[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ht,Ct,mt,vt[$]);for(let Tt=0;Tt<st.length;Tt++){const zt=st[Tt];I?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt+1,0,0,Ct,mt,zt.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Tt+1,Ht,Ct,mt,zt.image[$])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),W.__version=et.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function At(E,v,F,G,et,W){const Rt=r.convert(F.format,F.colorSpace),ct=r.convert(F.type),Et=S(F.internalFormat,Rt,ct,F.colorSpace),wt=n.get(v),it=n.get(F);if(it.__renderTarget=v,!wt.__hasExternalTextures){const vt=Math.max(1,v.width>>W),Nt=Math.max(1,v.height>>W);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,W,Et,vt,Nt,v.depth,0,Rt,ct,null):e.texImage2D(et,W,Et,vt,Nt,0,Rt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),nt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,et,it.__webglTexture,0,at(v)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,et,it.__webglTexture,W),e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(E,v,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){const G=v.depthTexture,et=G&&G.isDepthTexture?G.type:null,W=x(v.stencilBuffer,et),Rt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=at(v);nt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,W,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,W,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,W,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,E)}else{const G=v.textures;for(let et=0;et<G.length;et++){const W=G[et],Rt=r.convert(W.format,W.colorSpace),ct=r.convert(W.type),Et=S(W.internalFormat,Rt,ct,W.colorSpace),wt=at(v);F&&nt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,Et,v.width,v.height):nt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,Et,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Et,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(E,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const G=n.get(v.depthTexture);G.__renderTarget=v,(!G.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),H(v.depthTexture,0);const et=G.__webglTexture,W=at(v);if(v.depthTexture.format===xs)nt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(v.depthTexture.format===Ms)nt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Xt(E){const v=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){const G=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),G){const et=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,G.removeEventListener("dispose",et)};G.addEventListener("dispose",et),v.__depthDisposeCallback=et}v.__boundDepthTexture=G}if(E.depthTexture&&!v.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");const G=E.texture.mipmaps;G&&G.length>0?Mt(v.__webglFramebuffer[0],E):Mt(v.__webglFramebuffer,E)}else if(F){v.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[G]),v.__webglDepthbuffer[G]===void 0)v.__webglDepthbuffer[G]=i.createRenderbuffer(),St(v.__webglDepthbuffer[G],E,!1);else{const et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=v.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,W)}}else{const G=E.texture.mipmaps;if(G&&G.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),St(v.__webglDepthbuffer,E,!1);else{const et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,W)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(E,v,F){const G=n.get(E);v!==void 0&&At(G.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Xt(E)}function R(E){const v=E.texture,F=n.get(E),G=n.get(v);E.addEventListener("dispose",P);const et=E.textures,W=E.isWebGLCubeRenderTarget===!0,Rt=et.length>1;if(Rt||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=v.version,o.memory.textures++),W){F.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer[ct]=[];for(let Et=0;Et<v.mipmaps.length;Et++)F.__webglFramebuffer[ct][Et]=i.createFramebuffer()}else F.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer=[];for(let ct=0;ct<v.mipmaps.length;ct++)F.__webglFramebuffer[ct]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let ct=0,Et=et.length;ct<Et;ct++){const wt=n.get(et[ct]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&nt(E)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ct=0;ct<et.length;ct++){const Et=et[ct];F.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[ct]);const wt=r.convert(Et.format,Et.colorSpace),it=r.convert(Et.type),vt=S(Et.internalFormat,wt,it,Et.colorSpace,E.isXRRenderTarget===!0),Nt=at(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,vt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,F.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),St(F.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,v);for(let ct=0;ct<6;ct++)if(v.mipmaps&&v.mipmaps.length>0)for(let Et=0;Et<v.mipmaps.length;Et++)At(F.__webglFramebuffer[ct][Et],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Et);else At(F.__webglFramebuffer[ct],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(v)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let ct=0,Et=et.length;ct<Et;ct++){const wt=et[ct],it=n.get(wt);let vt=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(vt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,it.__webglTexture),Ut(vt,wt),At(F.__webglFramebuffer,E,wt,i.COLOR_ATTACHMENT0+ct,vt,0),m(wt)&&p(vt)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ct=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,G.__webglTexture),Ut(ct,v),v.mipmaps&&v.mipmaps.length>0)for(let Et=0;Et<v.mipmaps.length;Et++)At(F.__webglFramebuffer[Et],E,v,i.COLOR_ATTACHMENT0,ct,Et);else At(F.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,ct,0);m(v)&&p(ct),e.unbindTexture()}E.depthBuffer&&Xt(E)}function tt(E){const v=E.textures;for(let F=0,G=v.length;F<G;F++){const et=v[F];if(m(et)){const W=w(E),Rt=n.get(et).__webglTexture;e.bindTexture(W,Rt),p(W),e.unbindTexture()}}}const Q=[],J=[];function Z(E){if(E.samples>0){if(nt(E)===!1){const v=E.textures,F=E.width,G=E.height;let et=i.COLOR_BUFFER_BIT;const W=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(E),ct=v.length>1;if(ct)for(let wt=0;wt<v.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);const Et=E.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let wt=0;wt<v.length;wt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[wt]);const it=n.get(v[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,F,G,0,0,F,G,et,i.NEAREST),c===!0&&(Q.length=0,J.length=0,Q.push(i.COLOR_ATTACHMENT0+wt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Q.push(W),J.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let wt=0;wt<v.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[wt]);const it=n.get(v[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){const v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function at(E){return Math.min(s.maxSamples,E.samples)}function nt(E){const v=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ht(E){const v=o.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Bt(E,v){const F=E.colorSpace,G=E.format,et=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==Vi&&F!==In&&(Qt.getTransfer(F)===re?(G!==nn||et!==fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),v}function Ot(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.setTexture2D=H,this.setTexture2DArray=X,this.setTexture3D=K,this.setTextureCube=V,this.rebindTextures=ee,this.setupRenderTarget=R,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=nt}function Y0(i,t){function e(n,s=In){let r;const o=Qt.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===Pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===La)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yl)return i.BYTE;if(n===Zl)return i.SHORT;if(n===As)return i.UNSIGNED_SHORT;if(n===Ca)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===Rs)return i.HALF_FLOAT;if(n===Kl)return i.ALPHA;if(n===Ql)return i.RGB;if(n===nn)return i.RGBA;if(n===xs)return i.DEPTH_COMPONENT;if(n===Ms)return i.DEPTH_STENCIL;if(n===Da)return i.RED;if(n===Ia)return i.RED_INTEGER;if(n===$l)return i.RG;if(n===Ua)return i.RG_INTEGER;if(n===Na)return i.RGBA_INTEGER;if(n===cr||n===lr||n===hr||n===ur)if(o===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===No||n===Fo||n===Oo||n===Bo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===No)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zo||n===ko||n===Ho)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zo||n===ko)return o===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ho)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vo||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===jo||n===Jo||n===Ko||n===Qo||n===$o||n===ta||n===ea)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Go)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ko)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qo)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$o)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ta)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ea)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===na||n===ia||n===sa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===na)return o===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ia)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ra||n===oa||n===aa||n===ca)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ra)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ca)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Z0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j0=`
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

}`;class J0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new uh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ze({vertexShader:Z0,fragmentShader:j0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new Tr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class K0 extends Zi{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const A=typeof XRWebGLBinding<"u",m=new J0,p={},w=e.getContextAttributes();let S=null,x=null;const C=[],b=[],P=new dt;let D=null;const _=new ke;_.viewport=new oe;const M=new ke;M.viewport=new oe;const L=[_,M],O=new gf;let B=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Y=C[j];return Y===void 0&&(Y=new io,C[j]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(j){let Y=C[j];return Y===void 0&&(Y=new io,C[j]=Y),Y.getGripSpace()},this.getHand=function(j){let Y=C[j];return Y===void 0&&(Y=new io,C[j]=Y),Y.getHandSpace()};function H(j){const Y=b.indexOf(j.inputSource);if(Y===-1)return;const At=C[Y];At!==void 0&&(At.update(j.inputSource,j.frame,l||o),At.dispatchEvent({type:j.type,data:j.inputSource}))}function X(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",K);for(let j=0;j<C.length;j++){const Y=b[j];Y!==null&&(b[j]=null,C[j].disconnect(Y))}B=null,q=null,m.reset();for(const j in p)delete p[j];t.setRenderTarget(S),f=null,d=null,u=null,s=null,x=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&A&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",X),s.addEventListener("inputsourceschange",K),w.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(P),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,St=null,Mt=null;w.depth&&(Mt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=w.stencil?Ms:xs,St=w.stencil?vs:oi);const Xt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Xt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new ci(d.textureWidth,d.textureHeight,{format:nn,type:fn,depthTexture:new hh(d.textureWidth,d.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const At={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ci(f.framebufferWidth,f.framebufferHeight,{format:nn,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(j){for(let Y=0;Y<j.removed.length;Y++){const At=j.removed[Y],St=b.indexOf(At);St>=0&&(b[St]=null,C[St].disconnect(At))}for(let Y=0;Y<j.added.length;Y++){const At=j.added[Y];let St=b.indexOf(At);if(St===-1){for(let Xt=0;Xt<C.length;Xt++)if(Xt>=b.length){b.push(At),St=Xt;break}else if(b[Xt]===null){b[Xt]=At,St=Xt;break}if(St===-1)break}const Mt=C[St];Mt&&Mt.connect(At)}}const V=new T,lt=new T;function pt(j,Y,At){V.setFromMatrixPosition(Y.matrixWorld),lt.setFromMatrixPosition(At.matrixWorld);const St=V.distanceTo(lt),Mt=Y.projectionMatrix.elements,Xt=At.projectionMatrix.elements,ee=Mt[14]/(Mt[10]-1),R=Mt[14]/(Mt[10]+1),tt=(Mt[9]+1)/Mt[5],Q=(Mt[9]-1)/Mt[5],J=(Mt[8]-1)/Mt[0],Z=(Xt[8]+1)/Xt[0],at=ee*J,nt=ee*Z,ht=St/(-J+Z),Bt=ht*-J;if(Y.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Bt),j.translateZ(ht),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Mt[10]===-1)j.projectionMatrix.copy(Y.projectionMatrix),j.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const Ot=ee+ht,E=R+ht,v=at-Bt,F=nt+(St-Bt),G=tt*R/E*Ot,et=Q*R/E*Ot;j.projectionMatrix.makePerspective(v,F,G,et,Ot,E),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function xt(j,Y){Y===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Y.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Y=j.near,At=j.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(At=m.depthFar)),O.near=M.near=_.near=Y,O.far=M.far=_.far=At,(B!==O.near||q!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),B=O.near,q=O.far),O.layers.mask=j.layers.mask|6,_.layers.mask=O.layers.mask&3,M.layers.mask=O.layers.mask&5;const St=j.parent,Mt=O.cameras;xt(O,St);for(let Xt=0;Xt<Mt.length;Xt++)xt(Mt[Xt],St);Mt.length===2?pt(O,_,M):O.projectionMatrix.copy(_.projectionMatrix),Ut(j,O,St)};function Ut(j,Y,At){At===null?j.matrix.copy(Y.matrixWorld):(j.matrix.copy(At.matrixWorld),j.matrix.invert(),j.matrix.multiply(Y.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Y.projectionMatrix),j.projectionMatrixInverse.copy(Y.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ys*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(j){return p[j]};let qt=null;function jt(j,Y){if(h=Y.getViewerPose(l||o),g=Y,h!==null){const At=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let St=!1;At.length!==O.cameras.length&&(O.cameras.length=0,St=!0);for(let R=0;R<At.length;R++){const tt=At[R];let Q=null;if(f!==null)Q=f.getViewport(tt);else{const Z=u.getViewSubImage(d,tt);Q=Z.viewport,R===0&&(t.setRenderTargetTextures(x,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(x))}let J=L[R];J===void 0&&(J=new ke,J.layers.enable(R),J.viewport=new oe,L[R]=J),J.matrix.fromArray(tt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(tt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Q.x,Q.y,Q.width,Q.height),R===0&&(O.matrix.copy(J.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),St===!0&&O.cameras.push(J)}const Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){u=n.getBinding();const R=u.getDepthInformation(At[0]);R&&R.isValid&&R.texture&&m.init(R,s.renderState)}if(Mt&&Mt.includes("camera-access")&&A){t.state.unbindTexture(),u=n.getBinding();for(let R=0;R<At.length;R++){const tt=At[R].camera;if(tt){let Q=p[tt];Q||(Q=new uh,p[tt]=Q);const J=u.getCameraImage(tt);Q.sourceTexture=J}}}}for(let At=0;At<C.length;At++){const St=b[At],Mt=C[At];St!==null&&Mt!==void 0&&Mt.update(St,Y,l||o)}qt&&qt(j,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}const Jt=new Eh;Jt.setAnimationLoop(jt),this.setAnimationLoop=function(j){qt=j},this.dispose=function(){}}}const qn=new Ye,Q0=new $t;function $0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ah(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,S,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),A(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,w,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Le&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Le&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const w=t.get(p),S=w.envMap,x=w.envMapRotation;S&&(m.envMap.value=S,qn.copy(x),qn.x*=-1,qn.y*=-1,qn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(qn.y*=-1,qn.z*=-1),m.envMapRotation.value.setFromMatrix4(Q0.makeRotationFromEuler(qn)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,w,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Le&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function A(m,p){const w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tA(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,S){const x=S.program;n.uniformBlockBinding(w,x)}function l(w,S){let x=s[w.id];x===void 0&&(g(w),x=h(w),s[w.id]=x,w.addEventListener("dispose",m));const C=S.program;n.updateUBOMapping(w,C);const b=t.render.frame;r[w.id]!==b&&(d(w),r[w.id]=b)}function h(w){const S=u();w.__bindingPointIndex=S;const x=i.createBuffer(),C=w.__size,b=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,C,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,x),x}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const S=s[w.id],x=w.uniforms,C=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,P=x.length;b<P;b++){const D=Array.isArray(x[b])?x[b]:[x[b]];for(let _=0,M=D.length;_<M;_++){const L=D[_];if(f(L,b,_,C)===!0){const O=L.__offset,B=Array.isArray(L.value)?L.value:[L.value];let q=0;for(let H=0;H<B.length;H++){const X=B[H],K=A(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,O+q,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,q),q+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,S,x,C){const b=w.value,P=S+"_"+x;if(C[P]===void 0)return typeof b=="number"||typeof b=="boolean"?C[P]=b:C[P]=b.clone(),!0;{const D=C[P];if(typeof b=="number"||typeof b=="boolean"){if(D!==b)return C[P]=b,!0}else if(D.equals(b)===!1)return D.copy(b),!0}return!1}function g(w){const S=w.uniforms;let x=0;const C=16;for(let P=0,D=S.length;P<D;P++){const _=Array.isArray(S[P])?S[P]:[S[P]];for(let M=0,L=_.length;M<L;M++){const O=_[M],B=Array.isArray(O.value)?O.value:[O.value];for(let q=0,H=B.length;q<H;q++){const X=B[q],K=A(X),V=x%C,lt=V%K.boundary,pt=V+lt;x+=lt,pt!==0&&C-pt<K.storage&&(x+=C-pt),O.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=K.storage}}}const b=x%C;return b>0&&(x+=C-b),w.__size=x,w.__cache={},this}function A(w){const S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function m(w){const S=w.target;S.removeEventListener("dispose",m);const x=o.indexOf(S.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(const w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class eA{constructor(t={}){const{canvas:e=Qu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),A=new Int32Array(4);let m=null,p=null;const w=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let C=!1;this._outputColorSpace=qe;let b=0,P=0,D=null,_=-1,M=null;const L=new oe,O=new oe;let B=null;const q=new kt(0);let H=0,X=e.width,K=e.height,V=1,lt=null,pt=null;const xt=new oe(0,0,X,K),Ut=new oe(0,0,X,K);let qt=!1;const jt=new wr;let Jt=!1,j=!1;const Y=new $t,At=new T,St=new oe,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function ee(){return D===null?V:1}let R=n;function tt(y,U){return e.getContext(y,U)}try{const y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ra}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",st,!1),R===null){const U="webgl2";if(R=tt(U,y),R===null)throw tt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Q,J,Z,at,nt,ht,Bt,Ot,E,v,F,G,et,W,Rt,ct,Et,wt,it,vt,Nt,Ct,mt,Ht;function I(){Q=new ug(R),Q.init(),Ct=new Y0(R,Q),J=new sg(R,Q,t,Ct),Z=new X0(R,Q),J.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),at=new pg(R),nt=new D0,ht=new q0(R,Q,Z,nt,J,Ct,at),Bt=new og(x),Ot=new hg(x),E=new Mf(R),mt=new ng(R,E),v=new dg(R,E,at,mt),F=new gg(R,v,E,at),it=new mg(R,J,ht),ct=new rg(nt),G=new L0(x,Bt,Ot,Q,J,mt,ct),et=new $0(x,nt),W=new U0,Rt=new k0(Q),wt=new eg(x,Bt,Ot,Z,F,f,c),Et=new G0(x,F,J),Ht=new tA(R,at,J,Z),vt=new ig(R,Q,at),Nt=new fg(R,Q,at),at.programs=G.programs,x.capabilities=J,x.extensions=Q,x.properties=nt,x.renderLists=W,x.shadowMap=Et,x.state=Z,x.info=at}I();const ot=new K0(x,R);this.xr=ot,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const y=Q.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Q.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(y){y!==void 0&&(V=y,this.setSize(X,K,!1))},this.getSize=function(y){return y.set(X,K)},this.setSize=function(y,U,z=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=y,K=U,e.width=Math.floor(y*V),e.height=Math.floor(U*V),z===!0&&(e.style.width=y+"px",e.style.height=U+"px"),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(X*V,K*V).floor()},this.setDrawingBufferSize=function(y,U,z){X=y,K=U,V=z,e.width=Math.floor(y*z),e.height=Math.floor(U*z),this.setViewport(0,0,y,U)},this.getCurrentViewport=function(y){return y.copy(L)},this.getViewport=function(y){return y.copy(xt)},this.setViewport=function(y,U,z,k){y.isVector4?xt.set(y.x,y.y,y.z,y.w):xt.set(y,U,z,k),Z.viewport(L.copy(xt).multiplyScalar(V).round())},this.getScissor=function(y){return y.copy(Ut)},this.setScissor=function(y,U,z,k){y.isVector4?Ut.set(y.x,y.y,y.z,y.w):Ut.set(y,U,z,k),Z.scissor(O.copy(Ut).multiplyScalar(V).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(y){Z.setScissorTest(qt=y)},this.setOpaqueSort=function(y){lt=y},this.setTransparentSort=function(y){pt=y},this.getClearColor=function(y){return y.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,z=!0){let k=0;if(y){let N=!1;if(D!==null){const rt=D.texture.format;N=rt===Na||rt===Ua||rt===Ia}if(N){const rt=D.texture.type,gt=rt===fn||rt===oi||rt===As||rt===vs||rt===Pa||rt===La,bt=wt.getClearColor(),yt=wt.getClearAlpha(),It=bt.r,Ft=bt.g,Lt=bt.b;gt?(g[0]=It,g[1]=Ft,g[2]=Lt,g[3]=yt,R.clearBufferuiv(R.COLOR,0,g)):(A[0]=It,A[1]=Ft,A[2]=Lt,A[3]=yt,R.clearBufferiv(R.COLOR,0,A))}else k|=R.COLOR_BUFFER_BIT}U&&(k|=R.DEPTH_BUFFER_BIT),z&&(k|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",st,!1),wt.dispose(),W.dispose(),Rt.dispose(),nt.dispose(),Bt.dispose(),Ot.dispose(),F.dispose(),mt.dispose(),Ht.dispose(),G.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",rn),ot.removeEventListener("sessionend",ic),zn.stop()};function ut(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const y=at.autoReset,U=Et.enabled,z=Et.autoUpdate,k=Et.needsUpdate,N=Et.type;I(),at.autoReset=y,Et.enabled=U,Et.autoUpdate=z,Et.needsUpdate=k,Et.type=N}function st(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function $(y){const U=y.target;U.removeEventListener("dispose",$),Tt(U)}function Tt(y){zt(y),nt.remove(y)}function zt(y){const U=nt.get(y).programs;U!==void 0&&(U.forEach(function(z){G.releaseProgram(z)}),y.isShaderMaterial&&G.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,z,k,N,rt){U===null&&(U=Mt);const gt=N.isMesh&&N.matrixWorld.determinant()<0,bt=Vh(y,U,z,k,N);Z.setMaterial(k,gt);let yt=z.index,It=1;if(k.wireframe===!0){if(yt=v.getWireframeAttribute(z),yt===void 0)return;It=2}const Ft=z.drawRange,Lt=z.attributes.position;let Yt=Ft.start*It,ie=(Ft.start+Ft.count)*It;rt!==null&&(Yt=Math.max(Yt,rt.start*It),ie=Math.min(ie,(rt.start+rt.count)*It)),yt!==null?(Yt=Math.max(Yt,0),ie=Math.min(ie,yt.count)):Lt!=null&&(Yt=Math.max(Yt,0),ie=Math.min(ie,Lt.count));const pe=ie-Yt;if(pe<0||pe===1/0)return;mt.setup(N,k,bt,z,yt);let he,ae=vt;if(yt!==null&&(he=E.get(yt),ae=Nt,ae.setIndex(he)),N.isMesh)k.wireframe===!0?(Z.setLineWidth(k.wireframeLinewidth*ee()),ae.setMode(R.LINES)):ae.setMode(R.TRIANGLES);else if(N.isLine){let Dt=k.linewidth;Dt===void 0&&(Dt=1),Z.setLineWidth(Dt*ee()),N.isLineSegments?ae.setMode(R.LINES):N.isLineLoop?ae.setMode(R.LINE_LOOP):ae.setMode(R.LINE_STRIP)}else N.isPoints?ae.setMode(R.POINTS):N.isSprite&&ae.setMode(R.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)_s("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ae.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))ae.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Dt=N._multiDrawStarts,ue=N._multiDrawCounts,Kt=N._multiDrawCount,Fe=yt?E.get(yt).bytesPerElement:1,pi=nt.get(k).currentProgram.getUniforms();for(let Oe=0;Oe<Kt;Oe++)pi.setValue(R,"_gl_DrawID",Oe),ae.render(Dt[Oe]/Fe,ue[Oe])}else if(N.isInstancedMesh)ae.renderInstances(Yt,pe,N.count);else if(z.isInstancedBufferGeometry){const Dt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,ue=Math.min(z.instanceCount,Dt);ae.renderInstances(Yt,pe,ue)}else ae.render(Yt,pe)};function ce(y,U,z){y.transparent===!0&&y.side===$e&&y.forceSinglePass===!1?(y.side=Le,y.needsUpdate=!0,Ls(y,U,z),y.side=Fn,y.needsUpdate=!0,Ls(y,U,z),y.side=$e):Ls(y,U,z)}this.compile=function(y,U,z=null){z===null&&(z=y),p=Rt.get(z),p.init(U),S.push(p),z.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),y!==z&&y.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const k=new Set;return y.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const rt=N.material;if(rt)if(Array.isArray(rt))for(let gt=0;gt<rt.length;gt++){const bt=rt[gt];ce(bt,z,N),k.add(bt)}else ce(rt,z,N),k.add(rt)}),p=S.pop(),k},this.compileAsync=function(y,U,z=null){const k=this.compile(y,U,z);return new Promise(N=>{function rt(){if(k.forEach(function(gt){nt.get(gt).currentProgram.isReady()&&k.delete(gt)}),k.size===0){N(y);return}setTimeout(rt,10)}Q.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let te=null;function gn(y){te&&te(y)}function rn(){zn.stop()}function ic(){zn.start()}const zn=new Eh;zn.setAnimationLoop(gn),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(y){te=y,ot.setAnimationLoop(y),y===null?zn.stop():zn.start()},ot.addEventListener("sessionstart",rn),ot.addEventListener("sessionend",ic),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(U),U=ot.getCamera()),y.isScene===!0&&y.onBeforeRender(x,y,U,D),p=Rt.get(y,S.length),p.init(U),S.push(p),Y.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),jt.setFromProjectionMatrix(Y,un,U.reversedDepth),j=this.localClippingEnabled,Jt=ct.init(this.clippingPlanes,j),m=W.get(y,w.length),m.init(),w.push(m),ot.enabled===!0&&ot.isPresenting===!0){const rt=x.xr.getDepthSensingMesh();rt!==null&&Ur(rt,U,-1/0,x.sortObjects)}Ur(y,U,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(lt,pt),Xt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Xt&&wt.addToRenderList(m,y),this.info.render.frame++,Jt===!0&&ct.beginShadows();const z=p.state.shadowsArray;Et.render(z,y,U),Jt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const rt=U.cameras;if(N.length>0)for(let gt=0,bt=rt.length;gt<bt;gt++){const yt=rt[gt];rc(k,N,y,yt)}Xt&&wt.render(y);for(let gt=0,bt=rt.length;gt<bt;gt++){const yt=rt[gt];sc(m,y,yt,yt.viewport)}}else N.length>0&&rc(k,N,y,U),Xt&&wt.render(y),sc(m,y,U);D!==null&&P===0&&(ht.updateMultisampleRenderTarget(D),ht.updateRenderTargetMipmap(D)),y.isScene===!0&&y.onAfterRender(x,y,U),mt.resetDefaultState(),_=-1,M=null,S.pop(),S.length>0?(p=S[S.length-1],Jt===!0&&ct.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Ur(y,U,z,k){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)z=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)p.pushLight(y),y.castShadow&&p.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||jt.intersectsSprite(y)){k&&St.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Y);const gt=F.update(y),bt=y.material;bt.visible&&m.push(y,gt,bt,z,St.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||jt.intersectsObject(y))){const gt=F.update(y),bt=y.material;if(k&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),St.copy(y.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),St.copy(gt.boundingSphere.center)),St.applyMatrix4(y.matrixWorld).applyMatrix4(Y)),Array.isArray(bt)){const yt=gt.groups;for(let It=0,Ft=yt.length;It<Ft;It++){const Lt=yt[It],Yt=bt[Lt.materialIndex];Yt&&Yt.visible&&m.push(y,gt,Yt,z,St.z,Lt)}}else bt.visible&&m.push(y,gt,bt,z,St.z,null)}}const rt=y.children;for(let gt=0,bt=rt.length;gt<bt;gt++)Ur(rt[gt],U,z,k)}function sc(y,U,z,k){const N=y.opaque,rt=y.transmissive,gt=y.transparent;p.setupLightsView(z),Jt===!0&&ct.setGlobalState(x.clippingPlanes,z),k&&Z.viewport(L.copy(k)),N.length>0&&Ps(N,U,z),rt.length>0&&Ps(rt,U,z),gt.length>0&&Ps(gt,U,z),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function rc(y,U,z,k){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[k.id]===void 0&&(p.state.transmissionRenderTarget[k.id]=new ci(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Rs:fn,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));const rt=p.state.transmissionRenderTarget[k.id],gt=k.viewport||L;rt.setSize(gt.z*x.transmissionResolutionScale,gt.w*x.transmissionResolutionScale);const bt=x.getRenderTarget(),yt=x.getActiveCubeFace(),It=x.getActiveMipmapLevel();x.setRenderTarget(rt),x.getClearColor(q),H=x.getClearAlpha(),H<1&&x.setClearColor(16777215,.5),x.clear(),Xt&&wt.render(z);const Ft=x.toneMapping;x.toneMapping=Nn;const Lt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),p.setupLightsView(k),Jt===!0&&ct.setGlobalState(x.clippingPlanes,k),Ps(y,z,k),ht.updateMultisampleRenderTarget(rt),ht.updateRenderTargetMipmap(rt),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let ie=0,pe=U.length;ie<pe;ie++){const he=U[ie],ae=he.object,Dt=he.geometry,ue=he.material,Kt=he.group;if(ue.side===$e&&ae.layers.test(k.layers)){const Fe=ue.side;ue.side=Le,ue.needsUpdate=!0,oc(ae,z,k,Dt,ue,Kt),ue.side=Fe,ue.needsUpdate=!0,Yt=!0}}Yt===!0&&(ht.updateMultisampleRenderTarget(rt),ht.updateRenderTargetMipmap(rt))}x.setRenderTarget(bt,yt,It),x.setClearColor(q,H),Lt!==void 0&&(k.viewport=Lt),x.toneMapping=Ft}function Ps(y,U,z){const k=U.isScene===!0?U.overrideMaterial:null;for(let N=0,rt=y.length;N<rt;N++){const gt=y[N],bt=gt.object,yt=gt.geometry,It=gt.group;let Ft=gt.material;Ft.allowOverride===!0&&k!==null&&(Ft=k),bt.layers.test(z.layers)&&oc(bt,U,z,yt,Ft,It)}}function oc(y,U,z,k,N,rt){y.onBeforeRender(x,U,z,k,N,rt),y.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),N.onBeforeRender(x,U,z,k,y,rt),N.transparent===!0&&N.side===$e&&N.forceSinglePass===!1?(N.side=Le,N.needsUpdate=!0,x.renderBufferDirect(z,U,k,N,y,rt),N.side=Fn,N.needsUpdate=!0,x.renderBufferDirect(z,U,k,N,y,rt),N.side=$e):x.renderBufferDirect(z,U,k,N,y,rt),y.onAfterRender(x,U,z,k,N,rt)}function Ls(y,U,z){U.isScene!==!0&&(U=Mt);const k=nt.get(y),N=p.state.lights,rt=p.state.shadowsArray,gt=N.state.version,bt=G.getParameters(y,N.state,rt,U,z),yt=G.getProgramCacheKey(bt);let It=k.programs;k.environment=y.isMeshStandardMaterial?U.environment:null,k.fog=U.fog,k.envMap=(y.isMeshStandardMaterial?Ot:Bt).get(y.envMap||k.environment),k.envMapRotation=k.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,It===void 0&&(y.addEventListener("dispose",$),It=new Map,k.programs=It);let Ft=It.get(yt);if(Ft!==void 0){if(k.currentProgram===Ft&&k.lightsStateVersion===gt)return cc(y,bt),Ft}else bt.uniforms=G.getUniforms(y),y.onBeforeCompile(bt,x),Ft=G.acquireProgram(bt,yt),It.set(yt,Ft),k.uniforms=bt.uniforms;const Lt=k.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Lt.clippingPlanes=ct.uniform),cc(y,bt),k.needsLights=Wh(y),k.lightsStateVersion=gt,k.needsLights&&(Lt.ambientLightColor.value=N.state.ambient,Lt.lightProbe.value=N.state.probe,Lt.directionalLights.value=N.state.directional,Lt.directionalLightShadows.value=N.state.directionalShadow,Lt.spotLights.value=N.state.spot,Lt.spotLightShadows.value=N.state.spotShadow,Lt.rectAreaLights.value=N.state.rectArea,Lt.ltc_1.value=N.state.rectAreaLTC1,Lt.ltc_2.value=N.state.rectAreaLTC2,Lt.pointLights.value=N.state.point,Lt.pointLightShadows.value=N.state.pointShadow,Lt.hemisphereLights.value=N.state.hemi,Lt.directionalShadowMap.value=N.state.directionalShadowMap,Lt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Lt.spotShadowMap.value=N.state.spotShadowMap,Lt.spotLightMatrix.value=N.state.spotLightMatrix,Lt.spotLightMap.value=N.state.spotLightMap,Lt.pointShadowMap.value=N.state.pointShadowMap,Lt.pointShadowMatrix.value=N.state.pointShadowMatrix),k.currentProgram=Ft,k.uniformsList=null,Ft}function ac(y){if(y.uniformsList===null){const U=y.currentProgram.getUniforms();y.uniformsList=fr.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function cc(y,U){const z=nt.get(y);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function Vh(y,U,z,k,N){U.isScene!==!0&&(U=Mt),ht.resetTextureUnits();const rt=U.fog,gt=k.isMeshStandardMaterial?U.environment:null,bt=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Vi,yt=(k.isMeshStandardMaterial?Ot:Bt).get(k.envMap||gt),It=k.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ft=!!z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Lt=!!z.morphAttributes.position,Yt=!!z.morphAttributes.normal,ie=!!z.morphAttributes.color;let pe=Nn;k.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(pe=x.toneMapping);const he=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ae=he!==void 0?he.length:0,Dt=nt.get(k),ue=p.state.lights;if(Jt===!0&&(j===!0||y!==M)){const Te=y===M&&k.id===_;ct.setState(k,y,Te)}let Kt=!1;k.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==ue.state.version||Dt.outputColorSpace!==bt||N.isBatchedMesh&&Dt.batching===!1||!N.isBatchedMesh&&Dt.batching===!0||N.isBatchedMesh&&Dt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Dt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Dt.instancing===!1||!N.isInstancedMesh&&Dt.instancing===!0||N.isSkinnedMesh&&Dt.skinning===!1||!N.isSkinnedMesh&&Dt.skinning===!0||N.isInstancedMesh&&Dt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Dt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Dt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Dt.instancingMorph===!1&&N.morphTexture!==null||Dt.envMap!==yt||k.fog===!0&&Dt.fog!==rt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==ct.numPlanes||Dt.numIntersection!==ct.numIntersection)||Dt.vertexAlphas!==It||Dt.vertexTangents!==Ft||Dt.morphTargets!==Lt||Dt.morphNormals!==Yt||Dt.morphColors!==ie||Dt.toneMapping!==pe||Dt.morphTargetsCount!==ae)&&(Kt=!0):(Kt=!0,Dt.__version=k.version);let Fe=Dt.currentProgram;Kt===!0&&(Fe=Ls(k,U,N));let pi=!1,Oe=!1,Qi=!1;const de=Fe.getUniforms(),Ve=Dt.uniforms;if(Z.useProgram(Fe.program)&&(pi=!0,Oe=!0,Qi=!0),k.id!==_&&(_=k.id,Oe=!0),pi||M!==y){Z.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),de.setValue(R,"projectionMatrix",y.projectionMatrix),de.setValue(R,"viewMatrix",y.matrixWorldInverse);const Ue=de.map.cameraPosition;Ue!==void 0&&Ue.setValue(R,At.setFromMatrixPosition(y.matrixWorld)),J.logarithmicDepthBuffer&&de.setValue(R,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&de.setValue(R,"isOrthographic",y.isOrthographicCamera===!0),M!==y&&(M=y,Oe=!0,Qi=!0)}if(N.isSkinnedMesh){de.setOptional(R,N,"bindMatrix"),de.setOptional(R,N,"bindMatrixInverse");const Te=N.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),de.setValue(R,"boneTexture",Te.boneTexture,ht))}N.isBatchedMesh&&(de.setOptional(R,N,"batchingTexture"),de.setValue(R,"batchingTexture",N._matricesTexture,ht),de.setOptional(R,N,"batchingIdTexture"),de.setValue(R,"batchingIdTexture",N._indirectTexture,ht),de.setOptional(R,N,"batchingColorTexture"),N._colorsTexture!==null&&de.setValue(R,"batchingColorTexture",N._colorsTexture,ht));const Ge=z.morphAttributes;if((Ge.position!==void 0||Ge.normal!==void 0||Ge.color!==void 0)&&it.update(N,z,Fe),(Oe||Dt.receiveShadow!==N.receiveShadow)&&(Dt.receiveShadow=N.receiveShadow,de.setValue(R,"receiveShadow",N.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Ve.envMap.value=yt,Ve.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&U.environment!==null&&(Ve.envMapIntensity.value=U.environmentIntensity),Oe&&(de.setValue(R,"toneMappingExposure",x.toneMappingExposure),Dt.needsLights&&Gh(Ve,Qi),rt&&k.fog===!0&&et.refreshFogUniforms(Ve,rt),et.refreshMaterialUniforms(Ve,k,V,K,p.state.transmissionRenderTarget[y.id]),fr.upload(R,ac(Dt),Ve,ht)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(fr.upload(R,ac(Dt),Ve,ht),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&de.setValue(R,"center",N.center),de.setValue(R,"modelViewMatrix",N.modelViewMatrix),de.setValue(R,"normalMatrix",N.normalMatrix),de.setValue(R,"modelMatrix",N.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const Te=k.uniformsGroups;for(let Ue=0,Nr=Te.length;Ue<Nr;Ue++){const kn=Te[Ue];Ht.update(kn,Fe),Ht.bind(kn,Fe)}}return Fe}function Gh(y,U){y.ambientLightColor.needsUpdate=U,y.lightProbe.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function Wh(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(y,U,z){const k=nt.get(y);k.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),nt.get(y.texture).__webglTexture=U,nt.get(y.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:z,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,U){const z=nt.get(y);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0};const Xh=R.createFramebuffer();this.setRenderTarget=function(y,U=0,z=0){D=y,b=U,P=z;let k=!0,N=null,rt=!1,gt=!1;if(y){const yt=nt.get(y);if(yt.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(R.FRAMEBUFFER,null),k=!1;else if(yt.__webglFramebuffer===void 0)ht.setupRenderTarget(y);else if(yt.__hasExternalTextures)ht.rebindTextures(y,nt.get(y.texture).__webglTexture,nt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Lt=y.depthTexture;if(yt.__boundDepthTexture!==Lt){if(Lt!==null&&nt.has(Lt)&&(y.width!==Lt.image.width||y.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(y)}}const It=y.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(gt=!0);const Ft=nt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ft[U])?N=Ft[U][z]:N=Ft[U],rt=!0):y.samples>0&&ht.useMultisampledRTT(y)===!1?N=nt.get(y).__webglMultisampledFramebuffer:Array.isArray(Ft)?N=Ft[z]:N=Ft,L.copy(y.viewport),O.copy(y.scissor),B=y.scissorTest}else L.copy(xt).multiplyScalar(V).floor(),O.copy(Ut).multiplyScalar(V).floor(),B=qt;if(z!==0&&(N=Xh),Z.bindFramebuffer(R.FRAMEBUFFER,N)&&k&&Z.drawBuffers(y,N),Z.viewport(L),Z.scissor(O),Z.setScissorTest(B),rt){const yt=nt.get(y.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+U,yt.__webglTexture,z)}else if(gt){const yt=U;for(let It=0;It<y.textures.length;It++){const Ft=nt.get(y.textures[It]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+It,Ft.__webglTexture,z,yt)}}else if(y!==null&&z!==0){const yt=nt.get(y.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,yt.__webglTexture,z)}_=-1},this.readRenderTargetPixels=function(y,U,z,k,N,rt,gt,bt=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=nt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&gt!==void 0&&(yt=yt[gt]),yt){Z.bindFramebuffer(R.FRAMEBUFFER,yt);try{const It=y.textures[bt],Ft=It.format,Lt=It.type;if(!J.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-k&&z>=0&&z<=y.height-N&&(y.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+bt),R.readPixels(U,z,k,N,Ct.convert(Ft),Ct.convert(Lt),rt))}finally{const It=D!==null?nt.get(D).__webglFramebuffer:null;Z.bindFramebuffer(R.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(y,U,z,k,N,rt,gt,bt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=nt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&gt!==void 0&&(yt=yt[gt]),yt)if(U>=0&&U<=y.width-k&&z>=0&&z<=y.height-N){Z.bindFramebuffer(R.FRAMEBUFFER,yt);const It=y.textures[bt],Ft=It.format,Lt=It.type;if(!J.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Yt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Yt),R.bufferData(R.PIXEL_PACK_BUFFER,rt.byteLength,R.STREAM_READ),y.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+bt),R.readPixels(U,z,k,N,Ct.convert(Ft),Ct.convert(Lt),0);const ie=D!==null?nt.get(D).__webglFramebuffer:null;Z.bindFramebuffer(R.FRAMEBUFFER,ie);const pe=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await $u(R,pe,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Yt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,rt),R.deleteBuffer(Yt),R.deleteSync(pe),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,U=null,z=0){const k=Math.pow(2,-z),N=Math.floor(y.image.width*k),rt=Math.floor(y.image.height*k),gt=U!==null?U.x:0,bt=U!==null?U.y:0;ht.setTexture2D(y,0),R.copyTexSubImage2D(R.TEXTURE_2D,z,0,0,gt,bt,N,rt),Z.unbindTexture()};const qh=R.createFramebuffer(),Yh=R.createFramebuffer();this.copyTextureToTexture=function(y,U,z=null,k=null,N=0,rt=null){rt===null&&(N!==0?(_s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=N,N=0):rt=0);let gt,bt,yt,It,Ft,Lt,Yt,ie,pe;const he=y.isCompressedTexture?y.mipmaps[rt]:y.image;if(z!==null)gt=z.max.x-z.min.x,bt=z.max.y-z.min.y,yt=z.isBox3?z.max.z-z.min.z:1,It=z.min.x,Ft=z.min.y,Lt=z.isBox3?z.min.z:0;else{const Ge=Math.pow(2,-N);gt=Math.floor(he.width*Ge),bt=Math.floor(he.height*Ge),y.isDataArrayTexture?yt=he.depth:y.isData3DTexture?yt=Math.floor(he.depth*Ge):yt=1,It=0,Ft=0,Lt=0}k!==null?(Yt=k.x,ie=k.y,pe=k.z):(Yt=0,ie=0,pe=0);const ae=Ct.convert(U.format),Dt=Ct.convert(U.type);let ue;U.isData3DTexture?(ht.setTexture3D(U,0),ue=R.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ht.setTexture2DArray(U,0),ue=R.TEXTURE_2D_ARRAY):(ht.setTexture2D(U,0),ue=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,U.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,U.unpackAlignment);const Kt=R.getParameter(R.UNPACK_ROW_LENGTH),Fe=R.getParameter(R.UNPACK_IMAGE_HEIGHT),pi=R.getParameter(R.UNPACK_SKIP_PIXELS),Oe=R.getParameter(R.UNPACK_SKIP_ROWS),Qi=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,he.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,he.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,It),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ft),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Lt);const de=y.isDataArrayTexture||y.isData3DTexture,Ve=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){const Ge=nt.get(y),Te=nt.get(U),Ue=nt.get(Ge.__renderTarget),Nr=nt.get(Te.__renderTarget);Z.bindFramebuffer(R.READ_FRAMEBUFFER,Ue.__webglFramebuffer),Z.bindFramebuffer(R.DRAW_FRAMEBUFFER,Nr.__webglFramebuffer);for(let kn=0;kn<yt;kn++)de&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,nt.get(y).__webglTexture,N,Lt+kn),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,nt.get(U).__webglTexture,rt,pe+kn)),R.blitFramebuffer(It,Ft,gt,bt,Yt,ie,gt,bt,R.DEPTH_BUFFER_BIT,R.NEAREST);Z.bindFramebuffer(R.READ_FRAMEBUFFER,null),Z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(N!==0||y.isRenderTargetTexture||nt.has(y)){const Ge=nt.get(y),Te=nt.get(U);Z.bindFramebuffer(R.READ_FRAMEBUFFER,qh),Z.bindFramebuffer(R.DRAW_FRAMEBUFFER,Yh);for(let Ue=0;Ue<yt;Ue++)de?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ge.__webglTexture,N,Lt+Ue):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ge.__webglTexture,N),Ve?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Te.__webglTexture,rt,pe+Ue):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Te.__webglTexture,rt),N!==0?R.blitFramebuffer(It,Ft,gt,bt,Yt,ie,gt,bt,R.COLOR_BUFFER_BIT,R.NEAREST):Ve?R.copyTexSubImage3D(ue,rt,Yt,ie,pe+Ue,It,Ft,gt,bt):R.copyTexSubImage2D(ue,rt,Yt,ie,It,Ft,gt,bt);Z.bindFramebuffer(R.READ_FRAMEBUFFER,null),Z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Ve?y.isDataTexture||y.isData3DTexture?R.texSubImage3D(ue,rt,Yt,ie,pe,gt,bt,yt,ae,Dt,he.data):U.isCompressedArrayTexture?R.compressedTexSubImage3D(ue,rt,Yt,ie,pe,gt,bt,yt,ae,he.data):R.texSubImage3D(ue,rt,Yt,ie,pe,gt,bt,yt,ae,Dt,he):y.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,rt,Yt,ie,gt,bt,ae,Dt,he.data):y.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,rt,Yt,ie,he.width,he.height,ae,he.data):R.texSubImage2D(R.TEXTURE_2D,rt,Yt,ie,gt,bt,ae,Dt,he);R.pixelStorei(R.UNPACK_ROW_LENGTH,Kt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Fe),R.pixelStorei(R.UNPACK_SKIP_PIXELS,pi),R.pixelStorei(R.UNPACK_SKIP_ROWS,Oe),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Qi),rt===0&&U.generateMipmaps&&R.generateMipmap(ue),Z.unbindTexture()},this.initRenderTarget=function(y){nt.get(y).__webglFramebuffer===void 0&&ht.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?ht.setTextureCube(y,0):y.isData3DTexture?ht.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?ht.setTexture2DArray(y,0):ht.setTexture2D(y,0),Z.unbindTexture()},this.resetState=function(){b=0,P=0,D=null,Z.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}}function nA(){const i={value:0},t=new _e(new ge(1,32,20),new Ze({side:Le,depthWrite:!1,depthTest:!1,uniforms:{time:i},vertexShader:`
      varying vec3 direction;
      void main() {
        direction = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
      }
    `,fragmentShader:`
      varying vec3 direction;
      uniform float time;
      void main() {
        vec3 d = normalize(direction);
        float height = smoothstep(-.73,.74,d.y);
        vec3 deep = vec3(.009,.028,.085);
        vec3 water = mix(deep, vec3(.018,.25,.41), height);
        vec3 sun = normalize(vec3(-.36,.84,-.45));
        float light = max(dot(d,sun),0.);
        // Bands converge toward the surface and diffuse into deeper water.
        vec2 uv = (d.xz - sun.xz * d.y / sun.y) / max(.32, 1.12 - d.y);
        float u = uv.x + .38 * uv.y;
        float drift = time * .16;
        float wide = .5 + .5 * sin(18. * u + drift + sin(8. * u - drift));
        float thin = .5 + .5 * cos(47. * u - drift + 2. * sin(13. * u + drift));
        float beams = (.68 * wide * wide + .32 * thin * thin) * height * 1.38;
        water += vec3(.045,.30,.32) * (beams * (.27 + .73 * light) + pow(light, 6.));
        gl_FragColor = vec4(water, 1.);
      }
    `}));t.frustumCulled=!1,t.renderOrder=-1;const e=new Float32Array(3600*3);for(let r=0;r<e.length;r++)e[r]=Math.random()*64;const n=new Se;n.setAttribute("position",new Ne(e,3));const s=new Ld(n,new Ze({uniforms:{time:i},transparent:!0,depthWrite:!1,blending:gs,vertexShader:`
      uniform float time;
      varying float alpha;
      varying float bubble;
      void main() {
        float seed = fract(position.x * 13.3);
        bubble = step(.91, seed);
        vec3 p = position + vec3(.38 * sin(position.y + time * .6),
          time * (.09 + .22 * seed + .56 * bubble), time * .075);
        vec3 relative = mod(p - cameraPosition + 32., 64.) - 32.;
        float dist = length(relative);
        alpha = (.24 + seed * .48) * smoothstep(1.5,5.,dist) * (1. - smoothstep(17.,32.,dist));
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * relative, 1.);
        gl_PointSize = clamp((23. + 27. * seed + 60. * bubble) / max(dist,1.), 1., 14.);
      }
    `,fragmentShader:`
      varying float alpha;
      varying float bubble;
      void main() {
        vec2 p = gl_PointCoord * 2. - 1.;
        float r = length(p);
        float fleck = 1. - smoothstep(.03,1.,r);
        float edge = .55 * (1. - smoothstep(.02,.27,abs(r - .70)));
        float glint = 1. - smoothstep(.02,.32,length(p + vec2(.39,.42)));
        gl_FragColor = vec4(.54,.92,1.,alpha * mix(fleck,edge + glint,bubble));
      }
    `}));return s.frustumCulled=!1,{water:t,motes:s,time:i}}function iA(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var pr={exports:{}},sA=pr.exports,vl;function rA(){return vl||(vl=1,(function(i,t){(function(e,n){i.exports=n()})(sA,function(){var e=function(){function n(f){return o.appendChild(f.dom),f}function s(f){for(var g=0;g<o.children.length;g++)o.children[g].style.display=g===f?"block":"none";r=f}var r=0,o=document.createElement("div");o.style.cssText="position:fixed;top:0;left:0;cursor:pointer;opacity:0.9;z-index:10000",o.addEventListener("click",function(f){f.preventDefault(),s(++r%o.children.length)},!1);var a=(performance||Date).now(),c=a,l=0,h=n(new e.Panel("FPS","#0ff","#002")),u=n(new e.Panel("MS","#0f0","#020"));if(self.performance&&self.performance.memory)var d=n(new e.Panel("MB","#f08","#201"));return s(0),{REVISION:16,dom:o,addPanel:n,showPanel:s,begin:function(){a=(performance||Date).now()},end:function(){l++;var f=(performance||Date).now();if(u.update(f-a,200),f>c+1e3&&(h.update(1e3*l/(f-c),100),c=f,l=0,d)){var g=performance.memory;d.update(g.usedJSHeapSize/1048576,g.jsHeapSizeLimit/1048576)}return f},update:function(){a=this.end()},domElement:o,setMode:s}};return e.Panel=function(n,s,r){var o=1/0,a=0,c=Math.round,l=c(window.devicePixelRatio||1),h=80*l,u=48*l,d=3*l,f=2*l,g=3*l,A=15*l,m=74*l,p=30*l,w=document.createElement("canvas");w.width=h,w.height=u,w.style.cssText="width:80px;height:48px";var S=w.getContext("2d");return S.font="bold "+9*l+"px Helvetica,Arial,sans-serif",S.textBaseline="top",S.fillStyle=r,S.fillRect(0,0,h,u),S.fillStyle=s,S.fillText(n,d,f),S.fillRect(g,A,m,p),S.fillStyle=r,S.globalAlpha=.9,S.fillRect(g,A,m,p),{dom:w,update:function(x,C){o=Math.min(o,x),a=Math.max(a,x),S.fillStyle=r,S.globalAlpha=1,S.fillRect(0,0,h,A),S.fillStyle=s,S.fillText(c(x)+" "+n+" ("+c(o)+"-"+c(a)+")",d,f),S.drawImage(w,g+l,A,m-l,p,g,A,m-l,p),S.fillRect(g+m-l,A,l,p),S.fillStyle=r,S.globalAlpha=.9,S.fillRect(g+m-l,A,l,c((1-x/C)*p))}}},e})})(pr)),pr.exports}var oA=rA();const xl=iA(oA);function pa(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Se;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Ml(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let A=0;A<o[h].length;++A)f.push(o[h][A][d]);const g=Ml(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Ml(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Ne(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const A=h.getComponent(d,g);a.setComponent(d+u,g,A)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function aA(i){const t=[];function e(l,h){l.deleteAttribute("uv");const u=l.getAttribute("position").count;l.setAttribute("region",new ne(new Float32Array(u).fill(h),1)),t.push(l)}if(i==="cargo")return e(new me,4),t[0];if(e(new me(.76,.075,.38).translate(.12,.38,0),3),i==="far")return e(new ge(1,7,4).scale(.76,.43,.45).translate(.1,0,0),0),e(new Ha(.32,.76,4).scale(1,1,.28).rotateZ(-Math.PI/2).rotateX(Math.PI/2).translate(-.76,.06,0),1),pa(t);const n=[[-1.02,.1,0,0],[-.91,.1,.08,.1],[-.7,.04,.12,.14],[-.43,0,.25,.27],[-.14,-.015,.38,.39],[.21,-.02,.43,.46],[.46,-.015,.4,.42],[.65,0,.33,.34],[.78,.02,.21,.22],[.84,.03,0,0]],s=[],r=[],o=14;n.forEach(([l,h,u,d],f)=>{for(let g=0;g<o;g++){const A=g*Math.PI*2/o;if(s.push(l,h+u*Math.cos(A),d*Math.sin(A)),!f)continue;const m=(f-1)*o+g,p=(f-1)*o+(g+1)%o;f>1&&r.push(m,p,m+o),f<n.length-1&&r.push(p,p+o,m+o)}});const a=new Se;a.setAttribute("position",new ne(s,3)),a.setIndex(r),a.computeVertexNormals();const c=a.getAttribute("normal");for(let l=0;l<o;l++)c.setXYZ(l,-1,0,0),c.setXYZ(c.count-1-l,1,0,0);e(a,0);for(const l of[-1,1]){const h=new ge(1,8,4),u=h.getAttribute("position");for(let f=0;f<u.count;f++){const g=(1+l*u.getZ(f))*.5;u.setXYZ(f,-.9-.29*g**2+.135*u.getX(f),.1+.06*g**2+.052*u.getY(f),l*(.49*g-.025))}h.computeVertexNormals(),e(h,1);const d=new ge(1,8,4);d.scale(.12,.052,.32),d.rotateX(l*.47),d.rotateY(-l*.72),d.translate(-.09,-.19,l*.47),e(d,2)}return pa(t)}function cA(){return new Ze({uniforms:{uTime:{value:0},uReducedMotion:{value:0}},transparent:!0,vertexShader:`
      attribute vec4 tintAndState;
      attribute float swimPhase;
      attribute float region;
      uniform float uTime;
      uniform float uReducedMotion;
      varying vec3 vNormal, vColor, vLocal, vView;
      flat varying float vRegion, vState;

      void main() {
        vLocal = position;
        vRegion = region;
        float instanceState = tintAndState.w;
        vState = instanceState;
        vColor = tintAndState.rgb;
        vec3 p = position;
        vec3 n = normal;
        float speed = instanceState == 1.0 ? .45 : (instanceState == 3.0 ? 0.0 : 1.0);
        float motion = (1.0 - uReducedMotion) * speed;
        float phase = uTime * 3.15 * speed + swimPhase;
        // A wave travels from the shoulders to the flukes. Keep cargo rigid.
        float tail = region < 2. ? max(0., -p.x - .18) : 0.;
        float wave = phase - tail * 1.7;
        p.y += .24 * motion * tail * tail * sin(wave);
        n.x += .24 * motion * tail * (2. * sin(wave) - 1.7 * tail * cos(wave)) * n.y;
        if (region == 2.) {
          float beat = .27 * motion * sin(phase - .7);
          p.y += beat * max(0., abs(p.z) - .31);
          n.z -= beat * sign(p.z) * n.y;
        }

        vec4 world = instanceMatrix * vec4(p, 1.);
        vView = cameraPosition - world.xyz;
        vNormal = normalize(mat3(instanceMatrix) * n);
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      varying vec3 vNormal, vColor, vLocal, vView;
      flat varying float vRegion, vState;
      uniform float uTime, uReducedMotion;

      void main() {
        vec3 n = normalize(vNormal);
        vec3 view = normalize(vView);
        float light = max(0., dot(n, normalize(vec3(.35,1.,.42))));
        float rim = pow(1. - max(0., dot(n,view)), 3.);
        float visibility = smoothstep(.24, .49, max(max(vColor.r,vColor.g),vColor.b));
        vec3 skin = mix(vColor, sqrt(vColor), .32 * visibility);
        vec3 paint = skin;
        if (vRegion == 0.) {
          float x = vLocal.x;
          float jaw = vLocal.y + .16 - .10 * smoothstep(.42,.84,x) + .13 * max(0.,-x);
          paint = mix(paint, vec3(.72,.88,.96), (1. - smoothstep(-.022,.012,jaw)) * visibility);
          // Eyes and smile follow the actual curvature on both sides.
          if (x > .32) {
            vec2 eye = vLocal.xy - vec2(.49,.046);
            float smile = (1. - smoothstep(.006,.017,abs(jaw))) * smoothstep(.46,.52,x);
            float pupil = 1. - smoothstep(.064,.074,length(eye));
            paint = mix(paint, vec3(.008,.021,.065), max(pupil,smile));
            paint += visibility * (1. - smoothstep(.014,.021,length(eye - vec2(.018,.022))));
          }
        } else if (vRegion == 3.) {
          paint *= .35;
        } else if (vRegion == 4.) {
          // Raised frame, corrugated sides and a small corner plate.
          vec3 a = abs(vLocal);
          vec2 face = a.z >= .499 ? vLocal.xy : (a.x >= .499 ? vLocal.zy : vLocal.xz);
          float edge = smoothstep(.42, .45, max(abs(face.x), abs(face.y)));
          float ribs = smoothstep(.35, .65, cos(face.x * 38.)) * (1. - edge);
          float plate = step(.18, face.x) * step(.23, face.y) * (1. - edge);
          paint = mix(skin, vec3(.65,.9,1.), .23 * visibility);
          paint *= 1. - .24 * ribs - .52 * edge;
          paint += vec3(.8,.85,.75) * visibility * plate;
        }
        float pulse = vState == 2. ? .055 * (1. + sin(uTime * 5.2)) * (1. - uReducedMotion) : 0.;
        vec3 color = paint * (.69 + .45 * light + pulse);
        color += visibility * rim * vec3(.22,.42,.5);
        gl_FragColor = vec4(color,1.);
      }
    `})}class ma extends dr{tint;phase;constructor(t,e,n){super(aA(n),t,e),this.count=0,this.frustumCulled=!1,this.tint=new Ss(new Float32Array(e*4),4),this.phase=new Ss(new Float32Array(e),1),this.geometry.setAttribute("tintAndState",this.tint),this.geometry.setAttribute("swimPhase",this.phase);for(const s of[this.instanceMatrix,this.tint,this.phase])s.setUsage(Nu)}append(t,e,n,s){this.setMatrixAt(this.count,t),this.tint.setXYZW(this.count,e.r,e.g,e.b,n),this.phase.setX(this.count,s%1024*(Math.PI/512)),this.count++}upload(){if(this.visible=this.count>0,!!this.visible)for(const t of[this.instanceMatrix,this.tint,this.phase])t.clearUpdateRanges(),t.addUpdateRange(0,this.count*t.itemSize),t.needsUpdate=!0}}class lA extends we{constructor(t,e){super(),this.material=t,this.capacity=e}material;capacity;box=new $t;batches=[];paint=new kt;used=0;reset(){this.used=0;for(const t of this.batches)t.count=0}append(t,e,n,s,r){const o=Math.ceil(Math.sqrt(e)),a=Math.min(.39,.74/o),c=Math.min(.21,.59/Math.ceil(e/o));for(let l=0;l<e;l++){const h=Math.floor(this.used++/this.capacity);if(!this.batches[h]){const g=new ma(this.material,this.capacity,"cargo");this.batches.push(g),this.add(g)}const u=Math.floor(l/o),d=Math.min(o,e-u*o),f=.12+(l%o-(d-1)/2)*a;this.box.makeScale(a*.94,c*.96,.32),this.box.setPosition(f,.418+(u+.5)*c,0).premultiply(t),this.paint.copy(n).multiplyScalar(l%3===0?1:l%3===1?.69:1.32),this.batches[h].append(this.box,this.paint,s,r)}}upload(){for(const t of this.batches)t.upload()}}const yl=14,Ph=14;function hA(i,t){const e=Number.isFinite(i)?Math.max(0,i)/250:0,n=Number.isFinite(t)?Math.max(0,t)/256:0,s=(e+n)/2;return Math.min(12,.55+.7*Math.log2(1+s)+.36*Math.sqrt(s))}function uA(i,t,e,n=new Map){const s=[...new Set(i)].sort((c,l)=>c.localeCompare(l)),r=new Map(s.map(c=>[c,fA(t.get(c)??0,n.get(c))]));for(const c of s){const l=r.get(c),h=e.allocations.get(c);h?h.reservedRadius=Math.max(h.reservedRadius,l):e.allocations.set(c,{center:dA(c,l,e.allocations),initialRadius:l,reservedRadius:l})}const o=[...e.allocations.values()];let a=1;for(let c=0;c<o.length;c++)for(let l=c+1;l<o.length;l++){const h=o[c],u=o[l],d=Math.hypot(h.center.x-u.center.x,h.center.z-u.center.z);a=Math.max(a,(h.reservedRadius+u.reservedRadius+Ph)/d)}if(a>1)for(const c of o)c.center.x*=a,c.center.z*=a;return new Map(s.map(c=>{const l=e.allocations.get(c);return[c,{name:c,center:l.center.clone(),radius:r.get(c),capacityRadius:l.reservedRadius,dense:!1,podCount:t.get(c)??0}]}))}function dA(i,t,e){const n=ga(i),s=n%1e3/1e3*yl-yl/2;if(e.size===0)return new T(0,s,0);const r=n/4294967295*Math.PI*2,o=Ph+(n>>>12)%1200/100;for(let a=t+o;;a+=4){const c=Math.ceil(2*Math.PI*a/8);for(let l=0;l<c;l++){const h=r+l*2.399963229728653,u=Math.cos(h)*a,d=Math.sin(h)*a;if([...e.values()].every(f=>Math.hypot(u-f.center.x,d-f.center.z)>=t+f.reservedRadius+o))return new T(u,s,d)}}}function fA(i,t){const e=t??Math.max(1,i)*2.7439999999999993;return 7+3.8*Math.cbrt(Math.max(1,e))}function ga(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function _l(i){const t=new we;t.position.copy(i.center),t.userData.namespace=i.name;const e={uVisibility:{value:1}},n=new _e(new ge(i.radius,32,24),new Ze({transparent:!0,depthWrite:!1,side:$e,uniforms:e,vertexShader:`
        varying vec3 vViewPosition;
        varying vec3 vNormal;
        void main() {
          vViewPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
          vNormal = normalMatrix * normal;
          gl_Position = projectionMatrix * vec4(vViewPosition, 1.0);
        }
      `,fragmentShader:`
        varying vec3 vViewPosition;
        varying vec3 vNormal;
        uniform float uVisibility;
        void main() {
          float rim = pow(1.0 - abs(dot(normalize(vNormal), normalize(-vViewPosition))), 3.0);
          float alpha = mix(0.012, 0.20, rim) * uVisibility;
          gl_FragColor = vec4(vec3(0.43, 0.76, 0.96), alpha);
        }
      `}));return n.userData.bubbleUniforms=e,t.add(n),t}function Sl(i,t,e){const n=Math.max(1,Math.ceil(Math.cbrt(i.podCount))),s=e%n**3;let r=ga(t);r=Math.imul(r^r>>>16,2146121005),r=Math.imul(r^r>>>15,2221713035),r=(r^r>>>16)>>>0;const o=ga(i.name),a=new Ye(.4+(o&255)/255*1.1,(o>>>8&255)/255*Math.PI*2,.3+(o>>>16&255)/255*1.2),c=i.radius*1.05/n,l=h=>((r>>>h&255)/255-.5)*.4;return new T((s%n-(n-1)/2+l(0))*c,(Math.floor(s/n)%n-(n-1)/2+l(8))*c,(Math.floor(s/(n*n))-(n-1)/2+l(16))*c).applyEuler(a).add(i.center)}class pA{values=new Float64Array(3600);cursor=0;count=0;last;reset(){this.cursor=this.count=0,this.last=void 0}record(t){this.last!==void 0&&(this.values[this.cursor]=t-this.last,this.cursor=(this.cursor+1)%this.values.length,this.count=Math.min(this.count+1,this.values.length)),this.last=t}snapshot(){const t=Array.from(this.values.subarray(0,this.count)).sort((n,s)=>n-s),e=n=>t[Math.ceil(t.length*n)-1]??0;return{samples:this.count,p50Ms:e(.5),p95Ms:e(.95),p99Ms:e(.99),over50Ms:t.filter(n=>n>50).length}}}function Ao(i){return i.composedPath().some(t=>t instanceof Element&&!!t.closest('input,textarea,select,button,a,[contenteditable]:not([contenteditable="false"]),[role="dialog"],.radar,.search,.detail'))}const Yn={fwd:["KeyW","ArrowUp"],back:["KeyS","ArrowDown"],left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"],up:["Space"],down:["ShiftLeft","ShiftRight"]};class mA{camera;mode="orbit";target=new T(0,0,0);spherical=new vf(60,Math.PI/2.6,0);dragging=!1;looking=!1;dragPointer=null;dragStartX=0;dragStartY=0;dragDistance=0;dragClick=!1;blocked=!1;preferences={lookSensitivity:1,invertY:!1,reducedMotion:typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches};lastX=0;lastY=0;focusFrom=new T;focusTo=new T;focusLookFrom=new T;focusLookTo=new T;focusT=1;focusDuration=.9;onFocusDone;yaw=0;pitch=0;velocity=new T;keys=new Set;diveSpeed=18;shakeAmp=0;shakeTime=0;shakeDuration=.15;shakeOffset=new T;shakeSeed=0;el;constructor(t,e){this.camera=t,this.el=e,this.applyOrbit(),this.bind()}get isLooking(){return this.looking}get isInputBlocked(){return this.blocked}get direction(){return this.cameraForward()}get currentPreferences(){return{...this.preferences}}setPreferences(t){this.preferences={lookSensitivity:Number.isFinite(t.lookSensitivity)?se.clamp(t.lookSensitivity,.25,2):1,invertY:t.invertY===!0,reducedMotion:t.reducedMotion===!0},this.preferences.reducedMotion&&(this.removeShake(),this.velocity.set(0,0,0))}clearInput(){this.keys.clear(),this.velocity.set(0,0,0),this.dragging=!1,this.looking=!1,this.dragPointer!==null&&this.el.hasPointerCapture?.(this.dragPointer)&&this.el.releasePointerCapture(this.dragPointer),this.dragPointer=null}setInputBlocked(t){this.blocked=t,t&&this.clearInput()}consumeDragClick(){const t=this.dragClick;return this.dragClick=!1,t}removeShake(){this.camera.position.sub(this.shakeOffset),this.shakeOffset.set(0,0,0),this.shakeAmp=0,this.shakeTime=0}setOrbitTarget(t){this.target.copy(t),this.applyOrbit()}focusOn(t,e,n=.9,s){if(this.clearInput(),this.removeShake(),this.preferences.reducedMotion){this.target.copy(t),this.camera.position.copy(e),this.spherical.setFromVector3(this.camera.position.clone().sub(this.target)),this.mode="orbit",this.applyOrbit(),s?.();return}this.mode="focus",this.focusFrom.copy(this.camera.position),this.focusTo.copy(e),this.focusLookFrom.copy(this.target),this.focusLookTo.copy(t),this.focusT=0,this.focusDuration=n,this.onFocusDone=s}enterDive(){if(this.mode==="dive")return;this.clearInput(),this.removeShake(),this.onFocusDone=void 0,this.mode="dive",document.body.classList.add("dive");const t=new T;this.camera.getWorldDirection(t),this.yaw=Math.atan2(t.x,t.z),this.pitch=Math.asin(se.clamp(t.y,-1,1))}exitDive(){this.clearInput(),this.removeShake(),document.body.classList.remove("dive"),this.target.copy(this.camera.position).add(this.cameraForward().multiplyScalar(20)),this.spherical.setFromVector3(this.camera.position.clone().sub(this.target)),this.mode="orbit"}resetToOrbit(){if(this.clearInput(),this.removeShake(),this.mode==="dive"){this.exitDive();return}this.mode="orbit",this.applyOrbit()}frameBounds(t){this.clearInput(),this.removeShake(),this.onFocusDone=void 0,document.body.classList.remove("dive");const e=new En;t.isEmpty()?e.set(new T,10):t.getBoundingSphere(e);const n=se.degToRad(this.camera.fov),s=2*Math.atan(Math.tan(n/2)*this.camera.aspect),r=e.radius/Math.sin(Math.min(n,s)/2)*1.1,o=this.camera.position.clone().sub(this.target).normalize();o.lengthSq()<.5&&o.set(0,.4,1).normalize(),this.target.copy(e.center),this.camera.position.copy(e.center).addScaledVector(o,r),this.spherical.setFromVector3(this.camera.position.clone().sub(this.target)),this.camera.near=Math.max(.01,Math.min(.1,r-e.radius)),this.camera.far=Math.max(500,r+e.radius*3),this.camera.updateProjectionMatrix(),this.mode="orbit",this.applyOrbit()}cameraForward(){const t=new T;return this.camera.getWorldDirection(t),t}applyOrbit(){const t=new T().setFromSpherical(this.spherical).add(this.target);this.camera.position.copy(t),this.camera.lookAt(this.target)}impulse(t=1){this.preferences.reducedMotion||(this.shakeAmp=Math.min(.24,.13*t+this.shakeAmp*.4),this.shakeTime=this.shakeDuration,this.shakeSeed=Math.random()*100)}update(t){this.camera.position.sub(this.shakeOffset),this.shakeOffset.set(0,0,0),this.updateMode(t),this.applyShake(t)}applyShake(t){if(this.shakeTime<=0)return;this.shakeTime=Math.max(0,this.shakeTime-t);const e=this.shakeTime/this.shakeDuration,n=this.shakeAmp*e*e,s=(this.shakeDuration-this.shakeTime)*46+this.shakeSeed;this.shakeOffset.set(Math.sin(s*1.3)*n,Math.cos(s*1.7)*n*.7,Math.sin(s*.9)*n*.5),this.camera.position.add(this.shakeOffset),this.shakeTime<=0&&(this.shakeAmp=0)}updateMode(t){if(this.mode==="focus"){this.focusT=Math.min(1,this.focusT+t/this.focusDuration);const e=gA(this.focusT);this.camera.position.lerpVectors(this.focusFrom,this.focusTo,e);const n=new T().lerpVectors(this.focusLookFrom,this.focusLookTo,e);if(this.camera.lookAt(n),this.focusT>=1){this.target.copy(this.focusLookTo);const s=this.camera.position.clone().sub(this.target);this.spherical.setFromVector3(s),this.mode="orbit",this.onFocusDone?.(),this.onFocusDone=void 0}return}if(this.mode==="dive"){const e=new T(Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),Math.cos(this.yaw)*Math.cos(this.pitch)),n=new T().crossVectors(e,new T(0,1,0)).normalize(),s=new T(0,1,0),r=new T;this.pressed(Yn.fwd)&&r.add(e),this.pressed(Yn.back)&&r.sub(e),this.pressed(Yn.right)&&r.add(n),this.pressed(Yn.left)&&r.sub(n),this.pressed(Yn.up)&&r.add(s),this.pressed(Yn.down)&&r.sub(s),r.lengthSq()>0&&r.normalize();const o=r.multiplyScalar(this.diveSpeed);this.preferences.reducedMotion?this.velocity.copy(o):this.velocity.lerp(o,Math.min(1,t*8)),this.camera.position.addScaledVector(this.velocity,t),this.camera.lookAt(this.camera.position.clone().add(e));return}this.applyOrbit()}pressed(t){for(const e of t)if(this.keys.has(e))return!0;return!1}bind(){this.el.addEventListener("pointerdown",e=>{this.blocked||Ao(e)||e.defaultPrevented||this.mode==="orbit"&&e.button!==0||this.mode==="dive"&&e.button!==2||this.mode==="focus"||(this.dragging=this.mode==="orbit",this.looking=this.mode==="dive",this.dragPointer=e.pointerId,this.dragClick=!1,this.dragDistance=0,this.dragStartX=this.lastX=e.clientX,this.dragStartY=this.lastY=e.clientY,this.el.setPointerCapture(e.pointerId))}),this.el.addEventListener("pointermove",e=>{if(this.dragPointer!==e.pointerId||!this.dragging&&!this.looking)return;const n=e.clientX-this.lastX,s=e.clientY-this.lastY;this.lastX=e.clientX,this.lastY=e.clientY,this.dragDistance=Math.max(this.dragDistance,Math.hypot(e.clientX-this.dragStartX,e.clientY-this.dragStartY)),this.dragging?(this.spherical.theta-=n*.005,this.spherical.phi=se.clamp(this.spherical.phi-s*.005,.15,Math.PI-.15)):(this.yaw-=n*.003*this.preferences.lookSensitivity,this.pitch=se.clamp(this.pitch+s*.003*this.preferences.lookSensitivity*(this.preferences.invertY?1:-1),-Math.PI*.47,Math.PI*.47),this.camera.lookAt(this.camera.position.clone().add(new T(Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),Math.cos(this.yaw)*Math.cos(this.pitch)))))});const t=e=>{this.dragPointer===e.pointerId&&(this.dragClick=this.dragging&&this.dragDistance>5,this.dragging=!1,this.looking=!1,this.el.hasPointerCapture(e.pointerId)&&this.el.releasePointerCapture(e.pointerId),this.dragPointer=null)};this.el.addEventListener("pointerup",t),this.el.addEventListener("pointercancel",t),this.el.addEventListener("contextmenu",e=>{this.mode==="dive"&&e.preventDefault()}),this.el.addEventListener("wheel",e=>{this.mode!=="orbit"||this.blocked||Ao(e)||(e.preventDefault(),this.spherical.radius*=1+Math.sign(e.deltaY)*.08,this.spherical.radius=se.clamp(this.spherical.radius,5,Math.max(220,this.camera.far*.8)))},{passive:!1}),window.addEventListener("keydown",e=>{this.blocked||Ao(e)||e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||(e.code==="KeyF"&&!e.repeat?(e.preventDefault(),this.mode==="dive"?this.exitDive():this.enterDive()):this.mode==="dive"&&Object.values(Yn).some(n=>n.includes(e.code))&&(e.preventDefault(),this.keys.add(e.code)))}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("blur",()=>this.clearInput()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.clearInput()})}}function gA(i){return i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2}const os=new T;function Xe(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;os.copy(t),os[n]=0,os.normalize();const l=.5*o/(o+a),h=1-os.angleTo(i)/c;return Math.sign(os[e])===1?h*l:a/(o+a)+l+l*(1-h)}class ja extends me{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new T,l=new T,h=new T(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,A=new T,m=.5/o;for(let p=0,w=0;p<u.length;p+=3,w+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:A.set(1,0,0),f[w+0]=Xe(A,l,"z","y",r,n),f[w+1]=1-Xe(A,l,"y","z",r,e);break;case 1:A.set(-1,0,0),f[w+0]=1-Xe(A,l,"z","y",r,n),f[w+1]=1-Xe(A,l,"y","z",r,e);break;case 2:A.set(0,1,0),f[w+0]=1-Xe(A,l,"x","z",r,t),f[w+1]=Xe(A,l,"z","x",r,n);break;case 3:A.set(0,-1,0),f[w+0]=1-Xe(A,l,"x","z",r,t),f[w+1]=1-Xe(A,l,"z","x",r,n);break;case 4:A.set(0,0,1),f[w+0]=1-Xe(A,l,"x","y",r,t),f[w+1]=1-Xe(A,l,"y","x",r,e);break;case 5:A.set(0,0,-1),f[w+0]=Xe(A,l,"x","y",r,t),f[w+1]=1-Xe(A,l,"y","x",r,e);break}}static fromJSON(t){return new ja(t.width,t.height,t.depth,t.segments,t.radius)}}const cn=1057081,Ts=528672,ms=16772541,Oi=8432572,ei=16756018,Bi=6553567,si=[-1,1];class hi{pieces=[];add(t,e,[n,s,r]){const o=t.index?t.toNonIndexed():t;o.deleteAttribute("uv"),o.translate(n,s,r);const a=new kt(e).multiplyScalar(e===Bi?3.3:1.43),c=o.getAttribute("position").count,l=new Ne(new Float32Array(c*3),3);for(let h=0;h<c;h++)l.setXYZ(h,a.r,a.g,a.b);o.setAttribute("color",l),this.pieces.push(o)}box(t,e,[n,s,r],o=0,a=0){const c=o?new ja(n,s,r,1,o):new me(n,s,r);this.add(c.rotateZ(a),t,e)}oval(t,e,[n,s,r],o=0){this.add(new ge(1,18,12).scale(n,s,r).rotateZ(o),t,e)}ring(t,e,n,s){this.add(new On(n,s,6,24),t,e)}pipe(t,e,n){const s=new dh(e.map(r=>new T(...r)));this.add(new qa(s,e.length*3,n,7,!1),t,[0,0,0])}mount(t,e){const n=new _e(pa(this.pieces),new Ya({vertexColors:!0,roughness:.52,metalness:.15}));return n.name=e,t.add(n),n}}class Cr extends we{animate=()=>{};constructor(){super(),this.position.y=.035,this.scale.setScalar(.91)}}function Ja(i,t,e,n,s,r,o){t.oval(cn,[e,n,s-.25],[r*1.12,r*1.12,.33]),t.oval(Ts,[e,n,s],[r,r,.025]),t.ring(o,[e,n,s+.02],r,.027);const a=new we;a.name="rotor",a.position.set(e,n,s+.04),i.add(a);const c=new hi;for(let l=0;l<5;l++){const h=l*Math.PI*2/5;c.box(Oi,[-.51*r*Math.sin(h),.51*r*Math.cos(h),0],[.29*r,.71*r,.018],0,h-.23)}c.oval(o,[0,0,.016],[r*.29,r*.29,r*.23]),c.mount(a,"impeller")}function AA(){const i=new Cr,t=new hi,e=11880481,n=14972978;t.oval(e,[0,0,-.18],[.56,.44,.88]),t.oval(n,[0,.04,.21],[.52,.45,.43]),t.ring(cn,[0,.02,.23],.47,.036),t.oval(ms,[0,-.13,.58],[.38,.213,.14]);for(const o of si)t.oval(e,[o*.592,.04,.385],[.29,.28,.3]),t.ring(n,[o*.605,.04,.69],.223,.055),Ja(i,t,o*.605,.04,.72,.167,o<0?Bi:ei),t.oval(ms,[o*.169,.112,.537],[.245,.241,.092]),t.ring(cn,[o*.181,.137,.622],.147,.046),t.ring(o<0?ei:Oi,[o*.181,.137,.667],.142,.023),t.oval(Ts,[o*.181,.137,.65],[.137,.137,.064]),t.oval(Bi,[o*.168,.133,.708],[.047,.071,.018]),t.oval(16777215,[o*.168-.03,.171,.725],[.022,.022,.011]),t.oval(e,[o*.06,-.052,.72],[.034,.021,.018],o*.36),t.box(cn,[o*.324,-.3,.43],[.15,.07,.22],.02,o*.18),t.oval(Oi,[o*.307,-.28,.651],[.026,.026,.018]);t.box(Ts,[0,-.167,.713],[.37,.103,.04],.019,.085);for(let o=-2;o<=2;o++)t.box(o===1?ei:16775920,[o*.066,-.157+.006*o,.742],[.055,.069,.022],.008,.085);t.box(Oi,[.276,.35,.463],[.222,.092,.085],.015,-.47);for(const o of si)t.oval(cn,[.276+o*.07,.35-o*.033,.51],[.017,.017,.012]);t.box(cn,[0,.457,.08],[.225,.087,.24],.026),t.mount(i,"patched-boiler");const s=new hi;s.box(ei,[0,.116,0],[.064,.25,.064]);for(const o of si)s.ring(ei,[o*.104,.259,0],.105,.036);const r=s.mount(i,"clockwork");return r.position.set(0,.47,.08),i.animate=(o,a)=>{r.rotation.z=-.25+.09*Math.sin(o*5)+.12*a,r.rotation.y=o*1.7+.18*Math.sin(o*9)},i}function vA(i,t){const e=new hi;for(const[s,r,o]of[[10436892,1,0],[16765046,.82,.036]])e.box(s,[0,.15,o],[.395*r,.362*r,.07],.033),e.oval(s,[0,.313,o],[.242*r,.123*r,.04]);e.pipe(9056791,[[-.134,.115,.075],[-.06,.216,.075],[.019,.163,.075],[.13,.305,.075]],.018);const n=e.mount(i,"toast");return n.position.set(t*.243,.17,.23),n}function xA(){const i=new Cr,t=new hi,e=15481138;t.box(cn,[0,-.259,0],[1.18,.17,1.41],.076),t.box(e,[0,0,0],[1.25,.58,1.4],.142),t.box(ms,[0,.238,0],[1.19,.131,1.31],.065),t.box(Ts,[0,.296,.23],[1.025,.022,.21],.011),t.box(Oi,[0,.146,.685],[1.08,.043,.043],.02),t.box(cn,[0,-.067,.701],[.584,.23,.06],.03);for(let s=-2;s<=2;s++){const r=[.08,.133,.074,.111,.166][s+2];t.box(s===2?16732210:ei,[s*.098,-.151+r/2,.737],[.056,r,.024])}for(const s of si)t.box(Oi,[s*.681,-.026,.13],[.38,.109,.58],.04),t.oval(ms,[s*.738,-.072,.21],[.207,.205,.573]),t.ring(e,[s*.738,-.072,.644],.174,.033),Ja(i,t,s*.738,-.072,.799,.158,ei),t.oval(cn,[s*.419,-.064,.698],[.081,.081,.04]),t.box(ms,[s*.419,-.064,.74],[.025,.095,.019],0,-.67);t.mount(i,"enamel");const n=si.map(s=>vA(i,s));return i.animate=(s,r)=>{n.forEach((o,a)=>{const c=(s*.67+a*.42+.21)%1,l=Math.max(0,1-((c-.31)/.31)**2);o.position.y=.157+l*(.279+r*.082),o.rotation.z=si[a]*(.03+l*.137)})},i}function MA(){const i=new Cr,t=new hi,e=7616981,n=13010431,s=16416206;t.oval(e,[0,.105,-.24],[.514,.444,.89]),t.oval(n,[0,.134,.171],[.544,.45,.45]),t.oval(cn,[0,.11,.483],[.479,.272,.183]),t.oval(Ts,[0,.11,.525],[.438,.225,.159]);for(const o of si){t.oval(e,[o*.457,.317,-.41],[.33,.111,.355],o*.56),t.oval(s,[o*.62,.402,-.37],[.144,.055,.217],o*.56),t.oval(Bi,[o*.163,.116,.678],[.048,.086,.026]);for(let a=0;a<3;a++)t.oval(s,[o*(.259+a*.033),.047,.652-a*.012],[.01,.027,.014],-.35);t.oval(e,[o*.494,-.019,.227],[.18,.178,.514]),Ja(i,t,o*.509,-.019,.714,.119,Bi)}t.mount(i,"mantle");const r=[-3,-2,-1,1,2,3].map(o=>{const a=new hi,c=Math.sign(o),l=Math.abs(o)===3,h=Math.abs(o)===1,u=[c*(l?.397:h?-.047:.137),l?-.066:h?-.301:-.241,.28];a.pipe(l?n:e,[[0,0,0],[h?0:c*.076,-.16,.115],[u[0]*.73,u[1]-.1,.224],u],.064),a.oval(s,u,[.069,.069,.069]),a.oval(Bi,[u[0],u[1],u[2]+.054],[.042,.042,.022]);const d=a.mount(i,"sync-arm");return d.position.set(o*.126,-.091,.358),d});return i.animate=(o,a)=>{r.forEach((c,l)=>{const h=l<3?-1:1,u=Math.sin(4*o-Math.abs(l-2.5)*1.35);c.rotation.z=h*(.18+a*.12)*u,c.rotation.x=.19*Math.cos(o*4-Math.abs(l-2.5))})},i}const yA=1926125,_A=728895,SA=9431295,Lh=[{id:"nautilus",name:"Nautilus",description:"Classic exploration hull",color:"#5b9bff"},{id:"manta",name:"Manta",description:"Swept wings · cyan canopy",color:"#63edcf"},{id:"atlas",name:"Atlas",description:"Twin pods · industrial frame",color:"#ffbc69"},{id:"prometoast",name:"Prometoast",description:"Hot metrics. Extra crispy.",color:"#ff9783"},{id:"argo-squid",name:"Argo Squid",description:"Six arms. Always in sync.",color:"#dcacff"},{id:"chaos-chimp",name:"Chaos Chimp",description:"Wind it up. What could go wrong?",color:"#ffcd63"}];function bA(i){return Lh.some(t=>t.id===i)}function EA(i="nautilus"){const t=new TA;return t.name="submarine-cockpit",t.position.set(0,-.855,-2.98),t.scale.setScalar(.6),Dh(t,i),t}function Dh(i,t){if(i.userData.model===t)return;const e=new Set,n=new Set;i.traverse(o=>{if(o instanceof _e){e.add(o.geometry);for(const a of Array.isArray(o.material)?o.material:[o.material])n.add(a)}}),i.clear(),i.rotors.length=0,e.forEach(o=>o.dispose()),n.forEach(o=>o.dispose());const s=wA[t]();i.salvage=s instanceof Cr?s:void 0,i.salvage?.animate(0,0),s.name=t;const r=new bh(13232383,5,5,2);r.position.set(-1.2,2.5,1.5),s.add(r),s.traverse(o=>{if(o instanceof we&&o.name==="rotor"&&i.rotors.push(o),!(o instanceof _e))return;const a=o.material;a instanceof Ya&&!a.vertexColors&&a.emissive.getHex()===0&&(a.emissive.copy(a.color),a.emissiveIntensity=.18)}),i.add(s),i.userData.model=t}const wA={nautilus:RA,manta:CA,atlas:PA,prometoast:xA,"argo-squid":MA,"chaos-chimp":AA};class TA extends we{rotors=[];salvage}function Ka(i,t,e,n,s,r){const o=new we;o.position.set(t,e,n),o.scale.setScalar(s),i.add(o);const a=Pe(1650504);Zt(o,new Xi(1,1.06,.45,24),a,[0,0,-.24]).rotation.x=Math.PI/2,Zt(o,new On(.91,.075,6,28),r,[0,0,.04]);const c=new we;c.name="rotor",o.add(c);const l=new me(.16,.62,.055).translate(0,.49,0),h=Pe(8565198);for(let u=0;u<5;u++){const d=Zt(c,l,h,[0,0,.05]);d.rotation.z=u*Math.PI*2/5}Zt(c,new ge(.23,10,6),r,[0,0,.03])}function RA(){const i=new we,t=Pe(yA),e=Pe(_A),n=Pe(15070207),s=Pe(SA,4378106),r=Pe(16755250),o=Zt(i,new Wi(.32,1.22,8,24),t,[0,0,0]);o.rotation.x=Math.PI/2;for(const a of[-.53,.49])Zt(i,new On(.319,.035,8,28),n,[0,0,a]);Zt(i,new Xi(.155,.21,.29,20),e,[0,.37,-.29],[1,1,1.48]),Zt(i,new Xi(.155,.17,.095,20),s,[0,.51,-.29],[1,1,1.48]),Zt(i,new ge(.171,16,8),n,[0,.56,-.29],[1,.45,1.5]),Zt(i,new me(.85,.044,.14),n,[0,.42,-.32]),Zt(i,new me(.08,.025,.45),r,[0,.316,.22]);for(const a of[-1,1]){const c=Zt(i,new me(.43,.055,.25),n,[a*.4,0,.43]);c.rotation.y=-a*.35;const l=Zt(i,new Wi(.107,.52,6,12),e,[a*.51,0,.47]);l.rotation.x=Math.PI/2,Zt(i,new On(.109,.018,6,16),r,[a*.51,0,.56]),Zt(i,new ge(.045,8,6),s,[a*.51,0,.12]);for(let h=0;h<3;h++)Zt(i,new ge(.032,8,6),s,[a*.272,.16,-.37+.24*h])}return Ka(i,0,0,.97,.245,s),i}function Pe(i,t=0){return new Ya({color:i,roughness:.38,metalness:.4,emissive:t,emissiveIntensity:t?1.5:0})}function Zt(i,t,e,n,s=[1,1,1]){const r=new _e(t,e);return r.position.set(...n),r.scale.set(...s),i.add(r),r}function CA(){const i=new we,t=Pe(1473657),e=Pe(6548943),n=Pe(1060672),s=Pe(11534324,3522474);Zt(i,new ge(.4,24,16),t,[0,0,-.18],[1,.56,2.5]),Zt(i,new ge(.25,20,12),s,[0,.18,-.48],[.82,.5,1.5]),Zt(i,new ge(.21,16,10),n,[0,.22,-.48],[.76,.51,1.55]);for(let a=0;a<4;a++){const c=.03+a*.126;Zt(i,new me(.37-a*.052,.032,.054),a===0?s:e,[0,.223*Math.sqrt(1-(c+.18)**2),c]).rotation.x=.25*(c+.18)}const r=new vh;r.moveTo(-.24,-.7),r.lineTo(-1.12,.6),r.lineTo(-.3,.4),r.lineTo(0,.72),r.lineTo(.3,.4),r.lineTo(1.12,.6),r.lineTo(.24,-.7),r.closePath();const o=Zt(i,new Wa(r,{depth:.065,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:1}),t,[0,0,0]);o.rotation.x=Math.PI/2;for(const a of[-1,1]){const c=Zt(i,new Wi(.115,.65,6,12),n,[a*.6,-.01,.3]);c.rotation.x=Math.PI/2,Ka(i,a*.6,-.01,.76,.116,s);const l=Zt(i,new me(.051,.24,.19),e,[a*1.02,.065,.47]);l.rotation.z=-a*.52,Zt(i,new ge(.037,8,6),s,[a*1.08,.17,.51]),Zt(i,new me(.05,.035,.62),e,[a*.34,.12,.02])}return i}function PA(){const i=new we,t=Pe(14646568),e=Pe(2372679),n=Pe(16765324),s=Pe(12119551,4568300);Zt(i,new me(.64,.36,.95),e,[0,.02,0]),Zt(i,new ge(.28,16,12),s,[0,.2,-.22],[1,.8,1.35]),Zt(i,new On(.275,.035,8,20),t,[0,.245,-.22],[1,1.36,1]).rotation.x=Math.PI/2,Zt(i,new me(.53,.08,.06),s,[0,.005,.48]),Zt(i,new me(1.42,.09,.18),n,[0,.12,.45]);for(const r of[-1,1]){const o=Zt(i,new Wi(.25,1.38,8,16),t,[r*.53,-.05,0]);o.rotation.x=Math.PI/2;for(const a of[-.48,.43])Zt(i,new On(.253,.034,8,16),e,[r*.53,-.05,a]);Zt(i,new ge(.12,12,8),s,[r*.53,-.05,-.94],[1,1,.3]),Ka(i,r*.53,-.05,.96,.21,s),Zt(i,new me(.065,.036,.82),n,[r*.53,.2,0]);for(let a=0;a<3;a++)Zt(i,new me(.125,.036,.057),e,[r*.53,.22,.08+a*.11]);Zt(i,new me(.055,.44,.27),n,[r*.53,.17,.65])}return i}const Pr=()=>!0;function LA(i){const t=i.trim();if(!t)return null;if(t.startsWith("/")&&t.endsWith("/")&&t.length>1)try{const s=new RegExp(t.slice(1,-1),"i");return{test:r=>s.test(r.name)}}catch{return null}const e=t.indexOf(":");if(e>0){const s=t.slice(0,e).toLowerCase();let r=t.slice(e+1),o=!1;r.startsWith("!")&&(o=!0,r=r.slice(1));const a=r.split(",").map(l=>l.toLowerCase().trim()).filter(Boolean);return a.length===0?null:{test:l=>{let h;switch(s){case"ns":case"namespace":h=l.namespace;break;case"phase":case"status":h=l.reason||l.phase;break;case"node":h=l.node;break;case"name":h=l.name;break;case"reason":h=l.reason;break;default:return!0}const u=(h||"").toLowerCase(),d=a.some(f=>u===f||u.includes(f));return o?!d:d}}}const n=t.toLowerCase();return{test:s=>s.name.toLowerCase().includes(n)}}function DA(i){const t=[],e=i.match(/(?:[^\s"]+|"[^"]*")+/g)??[];for(const n of e){const s=n.replace(/^"|"$/g,""),r=LA(s);r&&t.push(r)}return t.length===0?Pr:n=>{for(const s of t)if(!s.test(n))return!1;return!0}}class IA{constructor(t){this.handlers=t,window.addEventListener("keydown",e=>this.onKey(e)),this.input.addEventListener("input",()=>{const e=this.input.value;this.handlers.onChange(DA(e),e)}),this.input.addEventListener("keydown",e=>{e.key==="Escape"?(e.stopPropagation(),e.preventDefault(),this.close()):e.key==="Enter"&&(e.preventDefault(),this.handlers.onSubmit(this.input.value))})}handlers;root=document.getElementById("search");input=document.getElementById("search-input");count=document.getElementById("search-count");isOpen=!1;open(){this.isOpen=!0,this.root.classList.remove("hidden"),this.input.focus(),this.input.select()}close(){this.isOpen=!1,this.root.classList.add("hidden"),this.input.blur(),this.input.value="",this.handlers.onChange(Pr,"")}onKey(t){const e=t.target,n=e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.isContentEditable);!this.isOpen&&t.key==="/"&&!n&&(t.preventDefault(),this.open())}setCount(t,e,n){if(!n){this.count.textContent="";return}this.count.textContent=`${t} / ${e}`}}const rr=2e4,UA=1200,NA=24,bl=180,El=32,vo=64,FA=.25,OA=.18,Zn={running:new kt(2397933),pending:new kt(10929632),crash:new kt(16281969),succeed:new kt(4906624),unknown:new kt(10265519)};class BA{constructor(t){this.canvas=t,this.renderer=new eA({canvas:t,powerPreference:"high-performance"}),this.pixelRatio=this.pixelRatioForLoad(),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.setClearColor(266270,1),this.scene.fog=new ka(266270,.012),this.scene.add(this.bubbleRoot),this.scene.add(this.ocean.water,this.ocean.motes),this.scene.add(new mf(16777215,.2)),this.camera=new ke(58,window.innerWidth/window.innerHeight,.1,600),this.camera.position.set(0,8,60),this.prevCameraPos.copy(this.camera.position),this.scene.add(this.camera),this.submarine=EA(),this.submarineBasePos.copy(this.submarine.position),this.camera.add(this.submarine),this.camera.add(new bh(16774351,1.15,8)),this.hybrid=new mA(this.camera,t),this.mat=cA(),this.nearWhales=new ma(this.mat,rr,"near"),this.farWhales=new ma(this.mat,rr,"far"),this.cargo=new lA(this.mat,rr),this.scene.add(this.nearWhales,this.farWhales,this.cargo),this.bubbleMesh=new dr(new ge(.09,8,6),new Li({color:12447743,transparent:!0,opacity:.48,depthWrite:!1}),bl),this.bubbleMesh.frustumCulled=!1,this.bubbleMesh.count=0,this.scene.add(this.bubbleMesh),this.projectileMesh=new dr(new ge(.18,12,8),new Li({color:16736109}),El),this.projectileMesh.count=0,this.scene.add(this.projectileMesh),this.fragmentMesh=new dr(new ge(.16,6,5),new Li({color:16777215,transparent:!0,opacity:.95,blending:gs,depthWrite:!1}),vo),this.fragmentMesh.instanceColor=new Ss(new Float32Array(vo*3),3),this.fragmentMesh.count=0,this.fragmentMesh.frustumCulled=!1,this.scene.add(this.fragmentMesh),this.flashMat=new Li({color:16763274,transparent:!0,opacity:0,side:$e,blending:gs,depthWrite:!1}),this.flashMesh=new _e(new Xa(.58,1,24),this.flashMat),this.flashMesh.visible=!1,this.flashMesh.frustumCulled=!1,this.scene.add(this.flashMesh),this.stats=new xl,this.stats.dom.id="stats-container",document.body.appendChild(this.stats.dom),t.addEventListener("click",e=>this.onCanvasClick(e)),window.addEventListener("resize",()=>this.onResize())}canvas;renderer;scene=new bd;camera;previousFrame;stats;statsStale=!1;mat;cargo;nearWhales;farWhales;viewProjection=new $t;frustum=new wr;bounds=new En;orientation=new Ye;bubbleMesh;projectileMesh;fragmentMesh;flashMesh;flashMat;flashStart=-1;flashSize=1;ocean=nA();submarine;hybrid;slots=new Map;bubbleMembers=new Map;bubbles=new Map;layoutState={allocations:new Map};frameMetrics=new pA;reducedMotion=!1;overview=!1;layouts=new Map;bubbleRoot=new we;dummyMatrix=new $t;dummyPos=new T;dummyQuat=new ai;dummyScale=new T;forward=new T;right=new T;up=new T(0,1,0);prevCameraPos=new T;cameraFrameDelta=new T;submarineBasePos=new T;submarineKick=0;raycaster=new Af;pointer=new dt;aimPoint=new dt(0,0);pixelRatio=1;nextQualityCheckAt=0;particles=[];fragments=[];projectiles=[];attackMode=!1;wakeDelay=0;onSelect;onAttackHit;onImpact;onFire;fpsAvg=60;paused=!1;focusedUid=null;filter=Pr;filterActive=!1;labelTargets=[];namespaceLabelTargets=[];rankedLabelSlots=[];nextLabelRankAt=0;projVec=new T;resetStats(){this.stats.dom.remove(),this.stats=new xl,this.stats.dom.id="stats-container",document.body.appendChild(this.stats.dom)}get isDiving(){return this.hybrid.mode==="dive"}setSubmarineModel(t){Dh(this.submarine,t)}setInputBlocked(t){this.hybrid.setInputBlocked(t)}setPreferences(t){this.hybrid.setPreferences(t),this.setReducedMotion(t.reducedMotion)}setReducedMotion(t){this.reducedMotion=t,t&&this.submarine.salvage?.animate(0,0),this.mat.uniforms.uReducedMotion.value=t?1:0,t&&(this.flashStart=-1,this.flashMesh.visible=!1,this.flashMat.opacity=0,this.submarineKick=0)}toggleDive(){this.isDiving?this.hybrid.exitDive():this.hybrid.enterDive()}exitDive(){this.isDiving&&this.hybrid.exitDive()}getNavigationDebug(){return{mode:this.hybrid.mode,model:this.submarine.userData.model,position:this.camera.position.toArray(),direction:this.hybrid.direction.toArray(),blocked:this.hybrid.isInputBlocked}}getFrameMetrics(){return{...this.frameMetrics.snapshot(),pixelRatio:this.pixelRatio,near:this.nearWhales.count,far:this.farWhales.count,drawCalls:this.renderer.info.render.calls,geometries:this.renderer.info.memory.geometries,textures:this.renderer.info.memory.textures}}getPodPosition(t){const e=this.slots.get(t);return e&&e.removingAt===void 0?{x:e.pos.x,y:e.pos.y,z:e.pos.z}:null}getRadarPose(){const t=this.hybrid.direction;return{position:{x:this.camera.position.x,y:this.camera.position.y,z:this.camera.position.z},forward:{x:t.x,y:t.y,z:t.z}}}showOverview(){const t=new Bn;for(const s of this.layouts.values()){const r=new T().setScalar(s.radius);t.expandByPoint(s.center.clone().sub(r)),t.expandByPoint(s.center.clone().add(r))}t.isEmpty()&&t.set(new T(-10,-10,-10),new T(10,10,10)),this.setFocused(null),this.hybrid.frameBounds(t),this.overview=!0;const e=t.getBoundingSphere(new En),n=this.camera.position.distanceTo(e.center)+e.radius;this.scene.fog.density=Math.min(.012,Math.sqrt(-Math.log(.5))/n)}reconcilePods(t){for(const e of this.slots.keys())t.has(e)||this.removePod(e)}get projectileCount(){return this.projectiles.length}getSlotsDebug(){return[...this.slots.values()].map(t=>({ns:t.namespace,name:t.name.slice(0,24),pos:[Number(t.pos.x.toFixed(1)),Number(t.pos.y.toFixed(1)),Number(t.pos.z.toFixed(1))],containerCount:t.containerCount,scale:Number(t.baseScale.toFixed(2)),uid:t.uid}))}getSubmarineDebug(){return{model:this.submarine.userData.model,visible:this.submarine.visible,position:{x:Number(this.submarine.position.x.toFixed(3)),y:Number(this.submarine.position.y.toFixed(3)),z:Number(this.submarine.position.z.toFixed(3))},rotation:{x:Number(this.submarine.rotation.x.toFixed(3)),y:Number(this.submarine.rotation.y.toFixed(3)),z:Number(this.submarine.rotation.z.toFixed(3))}}}setAttackMode(t){this.attackMode=t}setAimClientPoint(t,e){const n=this.canvas.getBoundingClientRect();this.aimPoint.x=se.clamp((t-n.left)/n.width*2-1,-.96,.96),this.aimPoint.y=se.clamp(-((e-n.top)/n.height)*2+1,-.92,.92)}fireAttack(){return!this.attackMode||this.hybrid.mode!=="dive"?!1:(this.fireProjectile(),!0)}onResize(){this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix()}updateBubbleVisibility(){for(const[t,e]of this.bubbles){const n=this.layouts.get(t);if(!n)continue;const s=this.camera.position.distanceTo(n.center),r=se.clamp((s-(n.radius-1))/2,0,1),o=se.lerp(.15,1,r),c=e.children[0].userData.bubbleUniforms;c&&(c.uVisibility.value=o)}}rebuildNamespaceBubbles(t,e){const n=new Map;for(const a of e)n.set(a.namespace,(n.get(a.namespace)??0)+this.scaleFor(a)**3);const s=[...t.keys()],r=this.layouts,o=uA(s,t,this.layoutState,n);this.layouts=o;for(const[a,c]of this.bubbles)o.has(a)||(this.bubbleRoot.remove(c),Rl(c),this.bubbles.delete(a));for(const[a,c]of o){let l=this.bubbles.get(a);const h=r.get(a);l?!h||Math.abs(h.radius-c.radius)>.1?(this.bubbleRoot.remove(l),Rl(l),l=_l(c),this.bubbleRoot.add(l),this.bubbles.set(a,l)):l.position.copy(c.center):(l=_l(c),this.bubbleRoot.add(l),this.bubbles.set(a,l),this.bubbleMembers.set(a,new Set)),h&&this.relayoutBubbleMembers(a,h,c)}}upsertPod(t,e){const n=this.layouts.get(t.namespace);if(!n)return;const s=e.get(t.namespace)??0;e.set(t.namespace,s+1);let r=this.slots.get(t.uid);if(r)r.namespace!==t.namespace&&(this.removeFromBubble(r.namespace,t.uid),r.namespace=t.namespace,this.addToBubble(t.namespace,t.uid),r.pos.copy(Sl(n,t.uid,s))),r.name=t.name,r.containerCount=t.containerCount,r.baseScale=this.scaleFor(t),r.collisionRadius=r.baseScale*1,r.phase=t.phase,r.reason=t.reason,r.ready=t.ready,r.removingAt=void 0,r.killedAt=void 0,r.matched=this.filter(t),r.baseColor=this.colorFor(t),this.addToBubble(t.namespace,t.uid);else{if(this.slots.size>=rr)return;const o=zA(t.uid),a=Sl(n,t.uid,this.bubbleMembers.get(t.namespace)?.size??s),c=this.scaleFor(t);r={tint:new kt,state:0,detailed:!1,uid:t.uid,name:t.name,pos:a.clone(),vel:kA(o).multiplyScalar(.6+(o>>>5)%100/200),containerCount:t.containerCount,baseScale:c,collisionRadius:c*1,namespace:t.namespace,phase:t.phase,reason:t.reason,ready:t.ready,yaw:0,pitch:0,spawnAt:performance.now()/1e3,wanderSeed:o,matched:this.filter(t),baseColor:this.colorFor(t)},this.slots.set(t.uid,r),this.addToBubble(t.namespace,t.uid)}this.writeRenderColor(r),this.writeInstanceState(r)}setFilter(t,e,n){this.nextLabelRankAt=0,this.filter=t,this.filterActive=e;for(const s of this.slots.values()){const r=n.get(s.uid);r&&(s.matched=t(r),this.writeRenderColor(s))}}setFocused(t){if(this.focusedUid===t)return;this.nextLabelRankAt=0;const e=this.focusedUid;if(this.focusedUid=t,e){const n=this.slots.get(e);n&&this.writeRenderColor(n)}if(t){const n=this.slots.get(t);n&&(n.vel.set(0,0,0),this.writeRenderColor(n))}}countMatched(){let t=0;for(const e of this.slots.values())e.matched&&t++;return t}firstMatchUid(){let t=null,e=1/0;const n=this.camera.position;for(const s of this.slots.values()){if(!s.matched)continue;const r=s.pos.distanceToSquared(n);r<e&&(e=r,t=s.uid)}return t}removePod(t){const e=this.slots.get(t);if(!e||e.killedAt!==void 0)return;const n=performance.now()/1e3;if(e.marked){e.killedAt=n,e.removingAt=n;for(let s=0;s<5;s++){const r=new T((Math.random()-.5)*1.6,.8+Math.random()*1.4,(Math.random()-.5)*1.6);this.addParticle(e.pos.clone(),r,.6+Math.random()*.5,.3+Math.random()*.4)}}else e.removingAt=n}markTargeted(t){const e=this.slots.get(t);!e||e.marked||(e.marked=!0,this.writeRenderColor(e))}clearTargeted(t){const e=this.slots.get(t);!e||!e.marked||(e.marked=!1,this.writeRenderColor(e))}addToBubble(t,e){let n=this.bubbleMembers.get(t);n||(n=new Set,this.bubbleMembers.set(t,n)),n.add(e)}removeFromBubble(t,e){this.bubbleMembers.get(t)?.delete(e)}relayoutBubbleMembers(t,e,n){const s=this.bubbleMembers.get(t);if(!s||s.size===0)return;const r=n.center.clone().sub(e.center),o=e.radius>0?n.radius/e.radius:1,a=Math.abs(o-1)>.01,c=r.lengthSq()>1e-4;if(!(!a&&!c))for(const l of s){const h=this.slots.get(l);h&&(h.pos.sub(e.center).multiplyScalar(o).add(n.center),h.vel.multiplyScalar(Math.min(1.15,Math.max(.85,o))))}}pixelRatioForLoad(){const t=this.slots.size>=2500?1:this.slots.size>=1200?1.25:1.5;return Math.min(window.devicePixelRatio||1,t)}updateRendererQuality(t){if(t<this.nextQualityCheckAt)return;this.nextQualityCheckAt=t+1;const e=this.pixelRatioForLoad();let n=Math.min(e,this.pixelRatio);this.fpsAvg<28?n=Math.min(e,Math.max(.7,n-.2)):this.fpsAvg>52&&(n=Math.min(e,n+.1)),!(Math.abs(n-this.pixelRatio)<.01)&&(this.pixelRatio=n,this.renderer.setPixelRatio(n))}scaleFor(t){return hA(t.cpuMillis,t.memMib)}colorFor(t){const e=t.reason;if(e==="CrashLoopBackOff"||e==="Error"||e==="ImagePullBackOff"||e==="ErrImagePull")return Zn.crash;switch(t.phase){case"Running":return t.ready?Zn.running:Zn.pending;case"Pending":return Zn.pending;case"Succeeded":return Zn.succeed;case"Failed":case"CrashLoopBackOff":return Zn.crash;default:return Zn.unknown}}writeInstanceState(t){const e=xo(t),n=e.statusClass==="err"?2:e.status==="Completed"?3:e.statusClass==="warn"?1:0;t.state=n}writeRenderColor(t){const e=t.baseColor;let n=e.r,s=e.g,r=e.b;this.filterActive&&(t.matched?(n=Math.min(1,n*1.15+.04),s=Math.min(1,s*1.15+.04),r=Math.min(1,r*1.15+.04)):(n=n*.18+.02,s=s*.18+.04,r=r*.18+.08)),t.uid===this.focusedUid&&(n=Math.min(1,n*1.2+.15),s=Math.min(1,s*1.2+.18),r=Math.min(1,r*1.2+.22)),t.marked&&(n=Math.min(1,n*.5+.55),s=s*.35,r=r*.35),t.hitFlashUntil&&performance.now()/1e3<t.hitFlashUntil&&(n=1,s=.9,r=.25),t.tint.setRGB(n,s,r)}freeSlot(t){this.removeFromBubble(t.namespace,t.uid),this.slots.delete(t.uid)}computeLabelTargets(){const e=this.labelTargets;e.length=0;const n=window.innerWidth,s=window.innerHeight,r=this.camera.position,o=.5*s*this.camera.projectionMatrix.elements[5],a=performance.now();a>=this.nextLabelRankAt&&(this.nextLabelRankAt=a+100,this.rankedLabelSlots=[...this.slots.values()].filter(c=>c.removingAt===void 0).sort((c,l)=>+(l.uid===this.focusedUid)-+(c.uid===this.focusedUid)||Number(this.filterActive&&l.matched)-Number(this.filterActive&&c.matched)||c.pos.distanceToSquared(r)-l.pos.distanceToSquared(r)||c.uid.localeCompare(l.uid)).slice(0,80));for(const c of this.rankedLabelSlots){if(c.removingAt!==void 0)continue;const l=c.pos.x-r.x,h=c.pos.y-r.y,u=c.pos.z-r.z,d=l*l+h*h+u*u;if(!(c.uid===this.focusedUid||this.filterActive&&c.matched)&&(d>3600||this.layouts.get(c.namespace)?.dense&&d>900)||(this.projVec.copy(c.pos),this.projVec.project(this.camera),this.projVec.z>1||this.projVec.z<-1))continue;const g=(this.projVec.x*.5+.5)*n,A=(-this.projVec.y*.5+.5)*s;!Number.isFinite(g)||!Number.isFinite(A)||!Number.isFinite(d)||g<-100||g>n+100||A<-100||A>s+100||e.push({uid:c.uid,name:c.name,namespace:c.namespace,...xo(c),screen:{x:g,y:A,depth:d,offsetY:10+Math.min(s*.32,c.baseScale*o/Math.sqrt(d))},matched:this.filterActive?c.matched:!1,focused:c.uid===this.focusedUid})}this.computeNamespaceLabelTargets()}computeNamespaceLabelTargets(){const t=this.namespaceLabelTargets;t.length=0;const e=innerWidth,n=innerHeight;for(const[s,r]of this.layouts){let o=0,a=0;for(const h of this.bubbleMembers.get(s)??[]){const u=this.slots.get(h);!u||u.removingAt!==void 0||(o++,xo(u).statusClass==="err"&&a++)}if(!o||(this.projVec.copy(r.center).add(new T(0,r.radius+.6,0)).project(this.camera),this.projVec.z<-1||this.projVec.z>1))continue;const c=(this.projVec.x*.5+.5)*e,l=(-this.projVec.y*.5+.5)*n;c<0||c>e||l<0||l>n||t.push({namespace:s,total:o,unhealthy:a,dense:r.dense,x:c,y:l,depth:r.center.distanceToSquared(this.camera.position)})}}getLabelTargets(){return this.labelTargets}getNamespaceLabelTargets(){return this.namespaceLabelTargets}focusOnPod(t,e){const n=this.slots.get(t);if(!n)return;this.overview=!1,this.scene.fog.density=.012;const s=n.pos.clone(),r=document.getElementById("detail"),o=r&&!r.classList.contains("hidden")?r.getBoundingClientRect().width:0,a=Math.max(window.innerWidth*.35,window.innerWidth-o-32),c=se.degToRad(this.camera.fov),l=2*Math.atan(Math.tan(c/2)*a/window.innerHeight),h=n.baseScale*1.72,u=Math.min(c,l)/2,d=h/Math.sin(Math.atan(Math.tan(u)*.6)),f=new T(0,.16,1).normalize().multiplyScalar(d),g=o/window.innerWidth*d*Math.tan(c/2)*this.camera.aspect,A=s.clone().add(new T(g,0,0)),m=A.clone().add(f);this.hybrid.focusOn(A,m,.9,e)}prepareDiveOnPod(t){this.setFocused(t),this.focusOnPod(t,()=>this.hybrid.enterDive())}onCanvasClick(t){if(this.hybrid.consumeDragClick()||this.hybrid.isInputBlocked)return;const e=this.hybrid.mode==="dive";if(e&&this.attackMode)return;if(e)this.pointer.copy(this.aimPoint);else{const a=this.canvas.getBoundingClientRect();this.pointer.x=(t.clientX-a.left)/a.width*2-1,this.pointer.y=-((t.clientY-a.top)/a.height)*2+1}this.raycaster.setFromCamera(this.pointer,this.camera);let n=null,s=1/0;const r=this.raycaster.ray,o=new T;for(const a of this.slots.values()){const c=a.baseScale*(e?3.2:1.4);o.copy(a.pos).sub(r.origin);const l=o.dot(r.direction);if(l<0)continue;o.lengthSq()-l*l<=c*c&&l<s&&(s=l,n=a.uid)}!n&&e&&(n=this.closestToCrosshairUid(96)),n&&(this.focusOnPod(n),this.onSelect?.(n))}closestToCrosshairUid(t){let e=null,n=1/0;const s=(this.aimPoint.x*.5+.5)*window.innerWidth,r=(-this.aimPoint.y*.5+.5)*window.innerHeight;for(const o of this.slots.values()){if(o.removingAt!==void 0||o.marked||(this.projVec.copy(o.pos),this.projVec.project(this.camera),this.projVec.z>1||this.projVec.z<-1))continue;const a=(this.projVec.x*.5+.5)*window.innerWidth,c=(-this.projVec.y*.5+.5)*window.innerHeight;if(!Number.isFinite(a)||!Number.isFinite(c))continue;const l=a-s,h=c-r,u=Math.hypot(l,h),d=Math.max(t,o.baseScale*34);if(u>d)continue;const f=u*u+o.pos.distanceToSquared(this.camera.position)*.015;f<n&&(n=f,e=o.uid)}return e}fireProjectile(){if(this.projectiles.length>=El)return;this.raycaster.setFromCamera(this.aimPoint,this.camera);const t=this.aimedTargetUid(),e=new T,n=t?this.slots.get(t):void 0;n?e.copy(n.pos):e.copy(this.raycaster.ray.origin).addScaledVector(this.raycaster.ray.direction,60),this.updateDiveBasis();const s=this.submarine.getWorldPosition(new T).addScaledVector(this.forward,1.35).addScaledVector(this.up,-.12),r=Math.max(.001,s.distanceTo(e)),o=se.clamp(r/90,.25,.5),a=r/o,c=e.clone().sub(s).normalize().multiplyScalar(a);this.projectiles.push({pos:s,prev:s.clone(),vel:c,age:0,ttl:o+1,armedAt:.06,target:e,targetUid:t,speed:a}),this.submarineKick=this.reducedMotion?0:1,this.onFire?.(),this.reducedMotion||this.spawnImpactBubbles(s,c.clone().normalize(),4)}aimedTargetUid(){const t=this.focusedUid?this.slots.get(this.focusedUid):void 0;if(t&&t.removingAt===void 0&&!t.marked)return t.uid;const e=this.raycaster.ray,n=new T;let s=null,r=1/0;for(const o of this.slots.values()){if(o.removingAt!==void 0||o.marked)continue;const a=o.baseScale*3.2;n.copy(o.pos).sub(e.origin);const c=n.dot(e.direction);if(c<0)continue;n.lengthSq()-c*c<=a*a&&c<r&&(r=c,s=o.uid)}return s??this.closestToCrosshairUid(96)}updateProjectiles(t){let e=0;const n=new ai,s=new T(0,0,1);for(const r of this.projectiles){if(r.age+=t,r.age>=r.ttl)continue;if(r.targetUid){const c=this.slots.get(r.targetUid);c&&c.removingAt===void 0&&!c.marked&&r.target.copy(c.pos)}r.vel.copy(r.target).sub(r.pos);const o=r.vel.length();o>.001&&r.vel.multiplyScalar(r.speed/o),r.prev.copy(r.pos),r.pos.addScaledVector(r.vel,t);const a=r.age>=r.armedAt?this.projectileHitUid(r):null;if(a){const c=this.slots.get(a);this.spawnExplosion(r.pos,r.vel.clone().normalize(),c?c.baseScale:1),this.flashHit(a),this.markTargeted(a),this.hybrid.impulse(),this.onImpact?.(),this.onAttackHit?.(a);continue}if(o<=r.speed*t){this.spawnImpactBubbles(r.pos,r.vel.clone().normalize(),6);continue}this.reducedMotion||this.addParticle(r.pos.clone(),r.vel.clone().multiplyScalar(-.03),.3+Math.random()*.15,.26),this.projectiles[e++]=r,n.setFromUnitVectors(s,r.vel.clone().normalize()),this.dummyPos.copy(r.pos),this.dummyScale.set(.72,.72,1.9),this.dummyMatrix.compose(this.dummyPos,n,this.dummyScale),this.projectileMesh.setMatrixAt(e-1,this.dummyMatrix)}this.projectiles.length=e,this.projectileMesh.count=e,this.projectileMesh.instanceMatrix.needsUpdate=!0}projectileHitUid(t){let e=null,n=1/0;for(const s of this.slots.values()){if(s.removingAt!==void 0||s.marked)continue;const r=s.collisionRadius*1.35+.35,o=HA(s.pos,t.prev,t.pos);o<=r*r&&o<n&&(n=o,e=s.uid)}return e}flashHit(t){const e=this.slots.get(t);!e||this.reducedMotion||(e.hitFlashUntil=performance.now()/1e3+.45,this.writeRenderColor(e))}updateSubmarine(t){if(this.hybrid.mode!=="dive"){this.submarine.visible=!1,this.prevCameraPos.copy(this.camera.position),this.updateParticles(t);return}if(this.submarine.visible=!0,this.resolveSubmarineCollisions(),this.animateSubmarine(t),!this.reducedMotion){const e=Math.min(1,this.cameraFrameDelta.length()/16);this.submarine.salvage?.animate(this.ocean.time.value,e),this.wakeDelay-=t;for(const n of this.submarine.rotors){if(n.rotation.z+=t*(2.4+e*9),this.wakeDelay>0)continue;const s=n.getWorldPosition(new T);s.addScaledVector(this.right,(Math.random()-.5)*.13);const r=this.forward.clone().multiplyScalar(-.6-e).addScaledVector(this.up,.13+Math.random()*.22).addScaledVector(this.right,(Math.random()-.5)*.56);this.addParticle(s,r,.46+Math.random()*.24,.055+Math.random()*.105)}this.wakeDelay<=0&&(this.wakeDelay=.12-.08*e)}this.updateParticles(t)}animateSubmarine(t){if(this.reducedMotion){this.submarine.position.copy(this.submarineBasePos),this.submarine.rotation.set(0,0,0),this.prevCameraPos.copy(this.camera.position);return}const e=performance.now()/1e3,n=Math.max(t,1/120);this.cameraFrameDelta.copy(this.camera.position).sub(this.prevCameraPos).multiplyScalar(1/n),this.prevCameraPos.copy(this.camera.position),this.updateDiveBasis();const s=se.clamp(this.cameraFrameDelta.dot(this.forward),-22,22),r=se.clamp(this.cameraFrameDelta.dot(this.right),-22,22),o=se.clamp(this.cameraFrameDelta.y,-18,18),a=this.aimPoint.x,c=this.aimPoint.y,l=Math.sin(e*3.1)*.035+Math.sin(e*5.7)*.014,h=se.clamp(a*.22+r*.012,-.34,.34),u=se.clamp(-c*.08+o*.006,-.18,.18),d=this.submarineKick;this.dummyPos.copy(this.submarineBasePos),this.dummyPos.x+=h,this.dummyPos.y+=l+u,this.dummyPos.z+=d*.18,this.submarine.position.lerp(this.dummyPos,Math.min(1,t*7));const f=se.clamp(c*.14-s*.004+o*.012,-.28,.28),g=se.clamp(-a*.18+r*.006,-.24,.24),A=se.clamp(-a*.24-r*.018+Math.sin(e*2.4)*.035,-.34,.34);this.submarine.rotation.x=se.lerp(this.submarine.rotation.x,f+d*.05,Math.min(1,t*8)),this.submarine.rotation.y=se.lerp(this.submarine.rotation.y,g,Math.min(1,t*8)),this.submarine.rotation.z=se.lerp(this.submarine.rotation.z,A+d*.12,Math.min(1,t*8)),this.submarineKick=Math.max(0,this.submarineKick-t*5.5)}updateDiveBasis(){this.camera.getWorldDirection(this.forward).normalize(),this.right.crossVectors(this.forward,this.up),this.right.lengthSq()<1e-4?this.right.set(1,0,0):this.right.normalize()}resolveSubmarineCollisions(){if(this.hybrid.isInputBlocked)return;const t=1.1,e=this.camera.position;for(const n of this.slots.values()){if(n.removingAt!==void 0)continue;this.dummyPos.copy(e).sub(n.pos);const s=t+n.collisionRadius*1.1,r=this.dummyPos.length();r>.001&&r<s&&e.addScaledVector(this.dummyPos.normalize(),s-r)}}spawnImpactBubbles(t,e,n){for(let s=0;s<n;s++){const r=new T((Math.random()-.5)*3,Math.random()*2.4,(Math.random()-.5)*3);this.addParticle(t.clone(),e.clone().multiplyScalar(-1.4-Math.random()*2.4).add(r),this.reducedMotion?.25:.7+Math.random()*.8,.35+Math.random()*.55)}}addParticle(t,e,n,s){this.particles.length>=bl&&this.particles.shift(),this.particles.push({pos:t,vel:e,age:0,ttl:n,scale:s})}addFragment(t,e,n,s,r){this.fragments.length>=vo&&this.fragments.shift(),this.fragments.push({pos:t,vel:e,age:0,ttl:n,scale:s,color:r})}spawnExplosion(t,e,n=1){const s=Math.min(1.5,.8+n*.2),r=this.reducedMotion?6:12;for(let o=0;o<r;o++){const a=o*Math.PI*2/r,c=new T(Math.cos(a),.3+Math.sin(a*2)*.3,Math.sin(a));c.multiplyScalar(2*s).addScaledVector(e,-.5),this.addParticle(t.clone(),c,this.reducedMotion?.25:.3+o/r*.15,.18*s)}if(!this.reducedMotion){for(let o=0;o<4;o++){const a=o*Math.PI/2,c=new T(Math.cos(a),.4,Math.sin(a)).multiplyScalar(2*s);this.addFragment(t.clone(),c,.3+o*.04,n*1.72*.2,new kt(1,.45,.12))}this.flashMesh.position.copy(t),this.flashSize=s,this.flashStart=performance.now()/1e3,this.flashMesh.visible=!0}}updateExplosionFx(t){let e=0;const n=this.fragmentMesh.instanceColor,s=n.array;for(const r of this.fragments){if(r.age+=t,r.age>=r.ttl)continue;r.vel.multiplyScalar(Math.max(0,1-t*2.4)),r.vel.y+=t*.4,r.pos.addScaledVector(r.vel,t);const o=1-r.age/r.ttl;this.fragments[e++]=r,this.dummyPos.copy(r.pos),this.dummyQuat.identity(),this.dummyScale.setScalar(r.scale*o),this.dummyMatrix.compose(this.dummyPos,this.dummyQuat,this.dummyScale),this.fragmentMesh.setMatrixAt(e-1,this.dummyMatrix);const a=r.color;s[(e-1)*3+0]=a.r,s[(e-1)*3+1]=a.g*(.4+o*.6),s[(e-1)*3+2]=a.b*o}if(this.fragments.length=e,this.fragmentMesh.count=e,this.fragmentMesh.instanceMatrix.needsUpdate=!0,n.needsUpdate=!0,this.flashStart>=0){const r=(performance.now()/1e3-this.flashStart)/OA;if(r>=1)this.flashStart=-1,this.flashMesh.visible=!1,this.flashMat.opacity=0;else{const o=this.flashMesh.position.clone().sub(this.camera.position).dot(this.hybrid.direction),c=.12*(Math.max(0,o)*Math.tan(se.degToRad(this.camera.fov)/2))*Math.min(1,this.camera.aspect);this.flashMesh.scale.setScalar(Math.min((.4+r)*this.flashSize,c)),this.flashMesh.quaternion.copy(this.camera.quaternion),this.flashMat.opacity=(1-r)*(1-r)*.25}}}updateParticles(t){let e=0;for(const n of this.particles){if(n.age+=t,n.age>=n.ttl)continue;n.vel.y+=t*.28,n.pos.addScaledVector(n.vel,t);const s=1-n.age/n.ttl;this.particles[e++]=n,this.dummyPos.copy(n.pos),this.dummyQuat.identity(),this.dummyScale.setScalar(n.scale*(.35+s*.85)),this.dummyMatrix.compose(this.dummyPos,this.dummyQuat,this.dummyScale),this.bubbleMesh.setMatrixAt(e-1,this.dummyMatrix)}this.particles.length=e,this.bubbleMesh.count=e,this.bubbleMesh.instanceMatrix.needsUpdate=!0}simulate(t){const e=performance.now()/1e3;t=Math.min(.05,t);const n=6,s=1.6,r=.45,o=1.9,a=.018,c=.18,l=.5,h=new T,u=new T,d=new T,f=this.slots.size<=UA&&this.fpsAvg>=NA;for(const[g,A]of this.bubbleMembers){const m=this.layouts.get(g);if(!m||A.size===0)continue;const p=m.radius,w=m.center,S=Math.max(4,p/5,...[...A].map(b=>(this.slots.get(b)?.collisionRadius??0)*4)),x=f?new Map:void 0,C=[];for(const b of A){const P=this.slots.get(b);if(!(!P||P.removingAt!==void 0)&&(C.push(P),x)){const D=wl(P.pos,w,S);let _=x.get(D);_||(_=[],x.set(D,_)),_.push(P)}}if(C.length!==0)for(const b of C){if(b.uid===this.focusedUid){const Y=this.reducedMotion?1:Math.min(1,t*n);b.yaw=Tl(b.yaw,Math.PI/2-.29,Y),b.pitch=se.lerp(b.pitch,0,Y),b.vel.set(0,0,0);continue}if(b.phase==="Succeeded"){b.vel.set(0,0,0);continue}d.set(0,0,0);const P=e,D=b.wanderSeed;d.x+=Math.sin(P*.7+D*1e-4)*l,d.y+=Math.sin(P*.5+D*3e-4)*l*.5,d.z+=Math.cos(P*.6+D*2e-4)*l,h.copy(b.pos).sub(w);const _=h.length(),M=Math.max(1,p-b.baseScale*2);if(_>M){const Y=_-M;h.normalize().multiplyScalar(-2.4*(1+Y)),d.add(h)}let L=0,O=0,B=0,q=0,H=0,X=0,K=0,V=0,lt=0,pt=0,xt=0;if(x){const Y=wl(b.pos,w,S);for(let At=-1;At<=1;At++)for(let St=-1;St<=1;St++)for(let Mt=-1;Mt<=1;Mt++){const Xt=Y+Mt+St*73856093+At*19349663,ee=x.get(Xt);if(ee)for(const R of ee){if(R===b)continue;u.copy(b.pos).sub(R.pos);const tt=u.lengthSq(),Q=(b.collisionRadius+R.collisionRadius)*2;if(tt<Q*Q&&tt>1e-4){const Z=1/Math.sqrt(tt),at=(Q-tt*Z)*Z*Z;L+=u.x*at*o,O+=u.y*at*o,B+=u.z*at*o}const J=S*1.5*(S*1.5);tt<J&&(q+=R.pos.x,H+=R.pos.y,X+=R.pos.z,K++,V+=R.vel.x,lt+=R.vel.y,pt+=R.vel.z,xt++)}}}d.x+=L,d.y+=O,d.z+=B,K>0&&(d.x+=(q/K-b.pos.x)*a,d.y+=(H/K-b.pos.y)*a,d.z+=(X/K-b.pos.z)*a),xt>0&&(d.x+=(V/xt-b.vel.x)*c,d.y+=(lt/xt-b.vel.y)*c,d.z+=(pt/xt-b.vel.z)*c),b.reason==="CrashLoopBackOff"&&!this.reducedMotion&&(d.x+=Math.sin(e*9+D)*.35,d.y+=Math.sin(e*11+D*.7)*.25,d.z+=Math.cos(e*8+D*.3)*.35),b.vel.x+=d.x*t,b.vel.y+=d.y*t,b.vel.z+=d.z*t;const Ut=Math.hypot(b.vel.x,b.vel.y,b.vel.z);if(Ut>s){const Y=s/Ut;b.vel.x*=Y,b.vel.y*=Y,b.vel.z*=Y}else if(Ut<r)if(Ut>1e-4){const Y=r/Ut;b.vel.x*=Y,b.vel.y*=Y,b.vel.z*=Y}else b.vel.set(r,0,0);b.pos.x+=b.vel.x*t,b.pos.y+=b.vel.y*t,b.pos.z+=b.vel.z*t,h.copy(b.pos).sub(w);const qt=h.length(),jt=Math.max(1,p-b.baseScale*1.8);if(qt>jt){h.multiplyScalar(jt/qt),b.pos.copy(w).add(h);const Y=h.x/jt,At=h.y/jt,St=h.z/jt,Mt=b.vel.x*Y+b.vel.y*At+b.vel.z*St;Mt>0&&(b.vel.x-=2*Mt*Y,b.vel.y-=2*Mt*At,b.vel.z-=2*Mt*St,b.vel.multiplyScalar(.6))}const Jt=Math.atan2(b.vel.x,b.vel.z),j=Math.atan2(b.vel.y,Math.hypot(b.vel.x,b.vel.z));b.yaw=Tl(b.yaw,Jt,Math.min(1,t*n)),b.pitch=se.lerp(b.pitch,j,Math.min(1,t*n))}}}start(){const t=e=>{if(document.hidden||this.paused){this.frameMetrics.reset(),this.previousFrame=void 0,this.statsStale=!0,setTimeout(()=>requestAnimationFrame(t),50);return}this.statsStale&&(this.statsStale=!1,this.resetStats()),this.stats.begin(),this.frameMetrics.record(e),this.previousFrame===void 0&&(this.nextQualityCheckAt=e/1e3+1);const n=this.previousFrame===void 0?1/60:(e-this.previousFrame)/1e3;this.previousFrame=e;const s=Math.min(.1,n);n>0&&(this.fpsAvg=1/se.lerp(1/this.fpsAvg,n,.08)),this.hybrid.update(s),this.overview&&this.hybrid.mode!=="orbit"&&(this.overview=!1,this.scene.fog.density=.012),this.mat.uniforms.uTime.value+=s,this.reducedMotion||(this.ocean.time.value+=s),this.updateSubmarine(s),this.simulate(s),this.updateProjectiles(s),this.updateExplosionFx(s);const r=performance.now()/1e3;this.updateRendererQuality(e/1e3);const o=[];this.camera.updateMatrixWorld(),this.viewProjection.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.viewProjection);const a=.5*window.innerHeight*this.camera.projectionMatrix.elements[5];this.nearWhales.count=this.farWhales.count=0,this.cargo.reset();for(const c of this.slots.values()){if(c.hitFlashUntil){const d=r>=c.hitFlashUntil;this.writeRenderColor(c),d&&(c.hitFlashUntil=void 0)}let l=c.baseScale;if(this.dummyPos.copy(c.pos),c.killedAt!==void 0){const d=(r-c.killedAt)/FA;if(d>=1){o.push(c);continue}l*=d<.35?1+d/.35*.15:1.15*(1-(d-.35)/.65)}else if(c.removingAt!==void 0){const d=(r-c.removingAt)/1.5;if(d>=1){o.push(c);continue}l*=1-d,this.dummyPos.y-=d*1.4}if(this.bounds.set(this.dummyPos,l*1.5),!this.frustum.intersectsSphere(this.bounds))continue;const h=this.dummyPos.distanceTo(this.camera.position);c.detailed=c.uid===this.focusedUid||l*a>h*(c.detailed?10:13);const u=c.detailed?this.nearWhales:this.farWhales;this.orientation.set(c.pitch,c.yaw-Math.PI/2,0,"YXZ"),this.dummyQuat.setFromEuler(this.orientation),this.dummyScale.setScalar(l),this.dummyMatrix.compose(this.dummyPos,this.dummyQuat,this.dummyScale),u.append(this.dummyMatrix,c.tint,c.state,c.wanderSeed),this.cargo.append(this.dummyMatrix,c.containerCount,c.tint,c.state,c.wanderSeed)}if(this.nearWhales.upload(),this.farWhales.upload(),this.cargo.upload(),o.length)for(const c of o)this.freeSlot(c);this.computeLabelTargets(),this.renderer.render(this.scene,this.camera),this.stats.end(),requestAnimationFrame(t)};requestAnimationFrame(t)}}function zA(i){let t=5381;for(let e=0;e<i.length;e++)t=(t<<5)+t^i.charCodeAt(e);return t>>>0}function kA(i){const t=i%1e4/1e4*Math.PI*2,e=(i>>>13)%1e4/1e4*2-1,n=Math.sqrt(1-e*e);return new T(Math.cos(t)*n,e*.4,Math.sin(t)*n).normalize()}function wl(i,t,e){const n=Math.floor((i.x-t.x)/e),s=Math.floor((i.y-t.y)/e),r=Math.floor((i.z-t.z)/e);return n+s*73856093+r*19349663}function xo(i){return i.reason==="CrashLoopBackOff"?{status:"CrashLooping",statusClass:"err"}:i.reason==="ImagePullBackOff"||i.reason==="ErrImagePull"?{status:"Image Pull",statusClass:"err"}:i.reason==="Error"?{status:"Error",statusClass:"err"}:i.phase==="Pending"?{status:"Pending",statusClass:"warn"}:i.phase==="Running"&&i.ready?{status:"Healthy",statusClass:"ok"}:i.phase==="Running"?{status:"Not Ready",statusClass:"warn"}:i.phase==="Succeeded"?{status:"Completed",statusClass:"info"}:i.phase==="Failed"?{status:"Failed",statusClass:"err"}:{status:i.reason||i.phase||"Unknown",statusClass:"info"}}function HA(i,t,e){const n=e.x-t.x,s=e.y-t.y,r=e.z-t.z,o=i.x-t.x,a=i.y-t.y,c=i.z-t.z,l=n*n+s*s+r*r;if(l<=1e-6)return i.distanceToSquared(t);const h=se.clamp((o*n+a*s+c*r)/l,0,1),u=t.x+n*h,d=t.y+s*h,f=t.z+r*h,g=i.x-u,A=i.y-d,m=i.z-f;return g*g+A*A+m*m}function Tl(i,t,e){let n=t-i;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return i+n*e}function Rl(i){i.traverse(t=>{const e=t;e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(n=>n.dispose()):e.material.dispose())})}const VA={select:[520,520,.06],dive:[180,100,.18],fire:[220,90,.1],impact:[110,45,.12],recovery:[440,660,.12],error:[180,120,.16]};class GA{context;master;muted=!0;voices=new Set;lastPlayed=new Map;async enableFromGesture(){this.context||(this.context=new AudioContext,this.master=this.context.createGain(),this.master.gain.value=this.muted?0:1,this.master.connect(this.context.destination)),await this.context.resume()}setMuted(t){this.muted=t,this.master&&this.context&&this.master.gain.setValueAtTime(t?0:1,this.context.currentTime)}play(t){const e=this.context,n=this.master;if(this.muted||!e||!n||e.state!=="running"||this.voices.size>=4)return;const s=performance.now();if(s-(this.lastPlayed.get(t)??-1/0)<150)return;this.lastPlayed.set(t,s);const[r,o,a]=VA[t],c=e.createOscillator(),l=e.createGain(),h=e.currentTime;c.type=t==="impact"||t==="error"?"triangle":"sine",c.frequency.setValueAtTime(r,h),c.frequency.exponentialRampToValueAtTime(o,h+a),l.gain.setValueAtTime(1e-4,h),l.gain.exponentialRampToValueAtTime(.04,h+Math.min(.02,a/3)),l.gain.exponentialRampToValueAtTime(1e-4,h+a),c.connect(l).connect(n),this.voices.add(c),c.onended=()=>{c.disconnect(),l.disconnect(),this.voices.delete(c)},c.start(h),c.stop(h+a)}suspend(){this.context?.state==="running"&&this.context.suspend()}dispose(){for(const t of this.voices)t.stop(),t.disconnect();this.voices.clear(),this.master?.disconnect(),this.context?.close(),this.master=void 0,this.context=void 0}}class WA{ws;url;handler;reconnectTimer;generation=0;stopped=!0;onConnectionChange;constructor(t){this.handler=t;const e=location.protocol==="https:"?"wss":"ws";this.url=`${e}://${location.host}/api/stream`}start(){this.stopped&&(this.stopped=!1,this.connect())}connect(){const t=++this.generation,e=new WebSocket(this.url);this.ws=e,e.onopen=()=>{this.valid(t)&&this.onConnectionChange?.(!0)},e.onclose=()=>{this.valid(t)&&(this.onConnectionChange?.(!1),this.reconnectTimer=window.setTimeout(()=>{this.valid(t)&&this.connect()},1500))},e.onerror=()=>{this.valid(t)&&e.close()},e.onmessage=n=>{if(this.valid(t))try{const s=JSON.parse(n.data);s&&(s.type==="snapshot"?Array.isArray(s.pods):s.type==="deleted"?typeof s.uid=="string":(s.type==="added"||s.type==="updated")&&s.pod)&&this.handler(s)}catch{}}}valid(t){return!this.stopped&&t===this.generation}stop(){this.stopped=!0,++this.generation,this.reconnectTimer!==void 0&&clearTimeout(this.reconnectTimer),this.reconnectTimer=void 0,this.ws?.close(),this.ws=void 0,this.onConnectionChange?.(!1)}}class XA{pods=new Map;onChange;apply(t){switch(t.type){case"snapshot":this.pods.clear();for(const e of t.pods)this.pods.set(e.uid,e);break;case"added":case"updated":this.pods.set(t.pod.uid,t.pod);break;case"deleted":this.pods.delete(t.uid);break}this.onChange?.()}}const Ui=new URLSearchParams(location.search).has("demo"),qA=[["bench-web",42],["bench-payments",58],["kube-system",18],["observability",34],["platform",26],["data",24]],Cl=["","","","","","CrashLoopBackOff","ImagePullBackOff","Pending"];class Qa{constructor(t){this.handler=t}handler;onConnectionChange;stopped=!1;timer;pods=Ll();generation=0;handles=new Set;pending=new Set;start(){this.stopped=!1;const t=++this.generation;window.setTimeout(()=>{this.stopped||t!==this.generation||(this.onConnectionChange?.(!0),this.handler({type:"snapshot",pods:this.pods}),this.timer=window.setInterval(()=>this.tick(),1300))},120)}stop(){this.stopped=!0,++this.generation;for(const t of this.handles)window.clearTimeout(t);this.handles.clear(),this.pending.clear(),this.timer!==void 0&&window.clearInterval(this.timer),this.timer=void 0,this.onConnectionChange?.(!1)}async deletePod(t){if(this.stopped||this.pending.has(t.uid)||!this.pods.some(o=>o.uid===t.uid))throw new Error("Pod is no longer available");this.pending.add(t.uid);const e=t.controller;if(this.schedule(400,()=>this.emit({type:"deleted",uid:t.uid})),!e)return{accepted:!0,uid:t.uid};const n=t.uid==="demo-mission-old",s=n?"demo-mission-new":`demo-replacement-${t.uid}-${this.generation}`,r=n?"checkout-demo-new":`${t.name}-replacement`;return this.schedule(1200,()=>this.emit({type:"added",pod:{...t,uid:s,name:r,phase:"Pending",ready:!1,reason:"",restartCount:0,deletionTimestamp:"",createdAt:new Date().toISOString()}})),this.schedule(3200,()=>{const o=this.pods.find(a=>a.uid===s);o&&this.emit({type:"updated",pod:{...o,phase:"Running",ready:!0}}),this.pending.delete(t.uid)}),{accepted:!0,uid:t.uid}}resetMission(){++this.generation;for(const t of this.handles)window.clearTimeout(t);this.handles.clear(),this.pending.clear(),this.pods=Ll(),this.stopped||this.handler({type:"snapshot",pods:this.pods})}schedule(t,e){const n=this.generation,s=window.setTimeout(()=>{this.handles.delete(s),!this.stopped&&n===this.generation&&e()},t);this.handles.add(s)}emit(t){if(t.type==="added"||t.type==="updated"){const e=this.pods.findIndex(n=>n.uid===t.pod.uid);e<0?this.pods.push(t.pod):this.pods[e]=t.pod}else t.type==="deleted"&&(this.pods=this.pods.filter(e=>e.uid!==t.uid));this.handler(t)}tick(){if(this.stopped||this.pods.length===0)return;const t=this.pods.map((s,r)=>({p:s,i:r})).filter(({p:s})=>!s.uid.startsWith("demo-mission-"));if(!t.length)return;const e=t[Math.floor(Math.random()*t.length)].i,n={...this.pods[e]};n.restartCount+=n.reason?1:0,n.cpuMillis=Math.max(20,n.cpuMillis+Math.round((Math.random()-.45)*70)),n.memMib=Math.max(24,n.memMib+Math.round((Math.random()-.45)*32)),this.pods[e]=n,this.handler({type:"updated",pod:n})}}function YA(){return[{name:"demo-github-pages",cluster:"static-demo",namespace:"",current:!0}]}function ZA(i){const t=new Date,e=i.reason||i.phase==="Pending";return[{lastSeen:new Date(t.getTime()-32e3).toISOString(),type:e?"Warning":"Normal",reason:i.reason||"Ready",message:e?`Demo pod ${i.name} is showing ${i.reason||i.phase} so it stands out in the aquarium.`:`Demo pod ${i.name} is running and ready.`,source:"kubeaquarium-demo",count:e?i.restartCount+2:1},{lastSeen:new Date(t.getTime()-24e4).toISOString(),type:"Normal",reason:"Scheduled",message:`Assigned ${i.namespace}/${i.name} to ${i.node}.`,source:"default-scheduler",count:1}]}function jA(i){return["apiVersion: v1","kind: Pod","metadata:",`  name: ${i.name}`,`  namespace: ${i.namespace}`,"  labels:","    app.kubernetes.io/part-of: kubeaquarium-demo","spec:",`  nodeName: ${i.node}`,"  containers:",...Ih(i).flatMap((t,e)=>[`    - name: ${t}`,"      image: ghcr.io/gabriel-dantas98/kubeaquarium-demo:latest","      resources:","        requests:",`          cpu: ${Pl(i.cpuMillis,i.containerCount,e)}m`,`          memory: ${Pl(i.memMib,i.containerCount,e)}Mi`]),"status:",`  phase: ${i.phase}`,`  reason: ${i.reason||"Ready"}`,`  ready: ${i.ready}`,""].join(`
`)}function Pl(i,t,e){return Math.floor(i/t)+ +(e<i%t)}function Ih(i){const t=["app","sidecar","metrics","proxy","logger"];return Array.from({length:i.containerCount},(e,n)=>t[n]??`worker-${n}`)}function JA(i,t){return[`[demo] streaming logs for ${i.namespace}/${i.name}`,`[demo] container=${t||"app"} node=${i.node}`,`[demo] cpu=${i.cpuMillis}m mem=${i.memMib}Mi restarts=${i.restartCount}`,i.reason?`[warn] current reason=${i.reason}`:"[info] request handled in 42ms","[info] aquarium telemetry heartbeat ok",""].join(`
`)}function Ll(){const i=[{uid:"demo-mission-old",name:"checkout-demo-old",namespace:"bench-payments",node:"demo-node-1",phase:"Running",ready:!1,restartCount:5,reason:"CrashLoopBackOff",containerCount:3,resourceSource:"simulated",cpuMillis:2e3,memMib:4096,createdAt:new Date(Date.now()-12e4).toISOString(),deletionTimestamp:"",controller:{apiVersion:"apps/v1",kind:"ReplicaSet",name:"checkout-demo",uid:"demo-rs-checkout"}}];let t=0;for(const[e,n]of qA)for(let s=0;s<n;s++){const r=Cl[(t*7+s)%Cl.length],o=r==="Pending",a=o?"Pending":"Running";i.push({uid:`demo-${e}-${s}`,name:`${Dl(e,s)}-${KA(t)}`,namespace:e,node:`demo-node-${t%5+1}`,phase:a,ready:!r,restartCount:r&&!o?t%6+1:0,reason:o?"":r,containerCount:[1,2,1,3,1,1,2,4,1,5,2][t%11],resourceSource:"simulated",cpuMillis:t%31===0?8e3:25+t*37%550,memMib:t%23===0?8192:32+t*53%768,createdAt:new Date(Date.now()-(t+1)*97e3).toISOString(),deletionTimestamp:"",controller:{apiVersion:"apps/v1",kind:"ReplicaSet",name:Dl(e,s),uid:`demo-controller-${e}-${s}`}}),t++}return i}function Dl(i,t){const e=i.replace(/^bench-/,""),n=["api","worker","scheduler","cache","sleeper","gateway"];return`${e}-${n[t%n.length]}`}function KA(i){return(i*2654435761>>>0).toString(16).slice(0,8)}class QA{root=document.getElementById("detail");expandButton=this.root.querySelector("[data-expand]");currentUid;currentPod;activeTab="overview";logsAbort;logsBuf="";autoscroll=!0;expanded=!1;loaded={overview:!0,events:!1,yaml:!1,logs:!1};constructor(){this.bindTabs(),this.bindLogsControls(),this.root.querySelector("[data-close]")?.addEventListener("click",()=>this.hide()),this.root.addEventListener("keydown",t=>{t.key==="Escape"&&(t.preventDefault(),t.stopPropagation(),this.hide())}),this.expandButton.addEventListener("click",()=>this.setExpanded(!this.expanded)),this.setExpanded(!1)}show(t){const e=this.currentUid!==t.uid;this.currentUid=t.uid,this.currentPod=t,this.root.classList.remove("hidden"),e&&(this.loaded={overview:!0,events:!1,yaml:!1,logs:!1},this.stopLogs(),this.logsBuf="",this.setActiveTab("overview")),this.renderOverview(t),this.refreshActiveTab()}hide(){this.root.classList.add("hidden"),this.stopLogs(),this.currentUid=void 0,this.currentPod=void 0}get isOpen(){return this.currentUid!==void 0}isOpenFor(t){return this.currentUid===t}setExpanded(t){this.expanded=t,this.root.classList.toggle("expanded",t),this.expandButton.textContent=t?"↙":"⛶",this.expandButton.title=t?"Collapse detail panel":"Expand detail panel",this.expandButton.setAttribute("aria-label",this.expandButton.title)}bindTabs(){this.root.querySelectorAll(".tab").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.tab;this.setActiveTab(e),this.refreshActiveTab()})})}setActiveTab(t){this.activeTab=t,this.root.querySelectorAll(".tab").forEach(e=>e.classList.toggle("active",e.dataset.tab===t)),this.root.querySelectorAll(".tabpane").forEach(e=>e.classList.toggle("active",e.dataset.pane===t))}refreshActiveTab(){if(!this.currentPod)return;const t=this.currentPod;switch(this.activeTab){case"overview":break;case"events":this.loadEvents(t);break;case"yaml":this.loaded.yaml||this.loadYaml(t);break;case"logs":this.loaded.logs||this.initLogs(t);break}}renderOverview(t){on("d-name",t.name),on("d-ns-pill",t.namespace);const e=document.getElementById("d-phase-pill");e.textContent=t.reason||t.phase,e.className="pill "+$A(t),on("d-node",t.node||"—"),on("d-ready",t.ready?"yes":"no"),on("d-restarts",String(t.restartCount)),on("d-count",String(t.containerCount)),on("d-source",{usage:"Measured usage",configured:"Requests / limits",simulated:"Simulated"}[t.resourceSource]);const n=t.resourceSource==="configured",s=t.cpuMillis/1e3;on("d-cpu",n&&!s?"—":s>=1?`${s} ${s===1?"core":"cores"}`:`${t.cpuMillis}m`),on("d-mem",n&&!t.memMib?"—":t.memMib>=1024?`${+(t.memMib/1024).toFixed(2)} GiB`:`${t.memMib} MiB`),on("d-created",t.createdAt)}async loadEvents(t){const e=document.getElementById("d-events");e.innerHTML='<div class="empty">loading…</div>';try{const n=Ui?ZA(t):await(await fetch(`/api/pod/${t.namespace}/${t.name}/events`)).json();if(this.loaded.events=!0,!n.length){e.innerHTML='<div class="empty">no events</div>';return}e.innerHTML=n.map(s=>`
        <div class="event ${s.type==="Warning"?"warn":""}">
          <div class="event-head">
            <span class="reason">${jn(s.reason)}</span>
            <span class="when">${jn(s.lastSeen)} · ×${s.count}</span>
          </div>
          <div class="msg">${jn(s.message)}</div>
          <div class="src">${jn(s.source||"")}</div>
        </div>
      `).join("")}catch(n){e.innerHTML=`<div class="empty">error: ${jn(String(n))}</div>`}}async loadYaml(t){const e=document.getElementById("d-yaml");e.textContent="loading…";try{e.textContent=Ui?jA(t):await(await fetch(`/api/pod/${t.namespace}/${t.name}/yaml`)).text(),this.loaded.yaml=!0}catch(n){e.textContent=`error: ${n}`}}async initLogs(t){const e=document.getElementById("d-container");e.innerHTML='<option value="">loading…</option>';try{const n=Ui?Ih(t):await(await fetch(`/api/pod/${t.namespace}/${t.name}/containers`)).json();e.innerHTML=n.map(s=>`<option value="${jn(s)}">${jn(s)}</option>`).join(""),this.loaded.logs=!0,this.startLogs(t,e.value)}catch(n){const s=document.getElementById("d-logs");s.textContent=`error: ${n}`}}bindLogsControls(){const t=document.getElementById("d-container"),e=document.getElementById("d-follow"),n=document.getElementById("d-clear");t.addEventListener("change",()=>{this.currentPod&&this.startLogs(this.currentPod,t.value)}),e.addEventListener("change",()=>{this.currentPod&&this.startLogs(this.currentPod,t.value)}),n.addEventListener("click",()=>{this.logsBuf="";const r=document.getElementById("d-logs");r.textContent=""});const s=document.getElementById("d-logs");s.addEventListener("scroll",()=>{const r=s.scrollTop+s.clientHeight>=s.scrollHeight-4;this.autoscroll=r})}stopLogs(){this.logsAbort?.abort(),this.logsAbort=void 0}async startLogs(t,e){this.stopLogs();const n=document.getElementById("d-follow").checked,s=document.getElementById("d-logs");s.textContent="",this.logsBuf="";const r=new AbortController;this.logsAbort=r;const o=`/api/pod/${encodeURIComponent(t.namespace)}/${encodeURIComponent(t.name)}/logs?container=${encodeURIComponent(e)}&tail=200&follow=${n?1:0}`;try{if(Ui){this.appendLogChunk(JA(t,e));return}const a=await fetch(o,{signal:r.signal});if(!a.body){s.textContent="(no body)";return}const c=a.body.getReader(),l=new TextDecoder;for(;;){const{value:h,done:u}=await c.read();if(u)break;const d=l.decode(h,{stream:!0});this.appendLogChunk(d)}}catch(a){a?.name!=="AbortError"&&this.appendLogChunk(`
[stream error: ${a}]`)}}appendLogChunk(t){const e=document.getElementById("d-logs");this.logsBuf+=t,this.logsBuf.length>256*1024?(this.logsBuf=this.logsBuf.slice(this.logsBuf.length-200*1024),e.textContent=this.logsBuf):e.append(t),this.autoscroll&&(e.scrollTop=e.scrollHeight)}}function on(i,t){const e=document.getElementById(i);e&&(e.textContent=t)}function $A(i){const t=i.reason;return t==="CrashLoopBackOff"||t==="Error"||t==="ImagePullBackOff"||t==="ErrImagePull"?"err":i.phase==="Running"&&i.ready?"ok":i.phase==="Pending"?"warn":i.phase==="Failed"?"err":i.phase==="Succeeded"?"ok":""}function jn(i){return i.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function tv(i,t,e){const n=Math.hypot(t.forward.x,t.forward.z),s=n>1e-6?t.forward.x/n:0,r=n>1e-6?t.forward.z/n:-1,o=i.x-t.position.x,a=i.z-t.position.z;let c=(o*-r+a*s)/e,l=-(o*s+a*r)/e;const h=Math.hypot(c,l),u=h>1;return u&&(c/=h,l/=h),{x:c,y:l,outside:u,altitude:i.y-t.position.y}}const ev=50;function mr(i){return i.toLowerCase().trim()}function nv(i){return mr(i).split(/\s+/).filter(Boolean)}function iv(i,t){if(t.length===0)return 1;let e=0;const n=mr(i.name),s=mr(i.namespace??""),r=mr(i.kind);for(const o of t){let a=0;for(const c of i.tokens)c===o?a=Math.max(a,100):c.startsWith(o)?a=Math.max(a,50):c.includes(o)&&(a=Math.max(a,20));if(a===0)return null;e+=a}for(const o of t)n===o?e+=80:n.startsWith(o)&&(e+=35),s===o&&(e+=24),r===o&&(e+=12);return e}function Il(i,t){const e=nv(t),n=[];for(const s of i){const r=iv(s,e);r!==null&&n.push({item:s,score:r})}return n.sort((s,r)=>{if(r.score!==s.score)return r.score-s.score;const o=(s.item.namespace??"").localeCompare(r.item.namespace??"");return o!==0?o:s.item.name.localeCompare(r.item.name)}),n.slice(0,ev).map(s=>s.item)}function sv(i){const t=i;return!!t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable)}function as(i){return i.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}class rv{constructor(t){this.handlers=t,window.addEventListener("keydown",n=>this.onGlobalKey(n));const e=document.createElement("select");e.setAttribute("aria-label","Radar range"),e.className="radar-range",e.innerHTML=[50,100,250,500].map(n=>`<option value="${n}">${n} units</option>`).join(""),e.value=String(this.range),this.root.querySelector(".radar-console").querySelector(".radar-head").append(e),e.addEventListener("change",()=>{this.range=Number(e.value),this.renderScope()}),this.input.addEventListener("input",()=>{this.query=this.input.value,this.activeIndex=0,this.render()}),this.input.addEventListener("keydown",n=>this.onInputKey(n))}handlers;root=document.getElementById("radar");input=document.getElementById("radar-input");results=document.getElementById("radar-results");count=document.getElementById("radar-count");scope=document.getElementById("radar-scope");empty=document.getElementById("radar-empty");openState=!1;query="";activeIndex=0;visibleItems=[];range=100;get isOpen(){return this.openState}open(){this.openState=!0,this.query="",this.activeIndex=0,this.input.value="",this.root.classList.remove("hidden"),this.render(),this.input.focus()}close(){this.openState=!1,this.root.classList.add("hidden"),this.input.blur()}toggle(){this.openState?this.close():this.open()}refresh(){if(!this.openState)return;const t=this.visibleItems[this.activeIndex]?.id,e=JSON.stringify(this.visibleItems.map(o=>[o.id,o.name,o.status,o.meta,o.namespace,!!o.position])),n=this.handlers.getItems();this.visibleItems=Il(n,this.query);const s=t?this.visibleItems.findIndex(o=>o.id===t):-1;this.activeIndex=s>=0?s:Math.min(this.activeIndex,Math.max(0,this.visibleItems.length-1)),this.count.textContent=`${this.visibleItems.length} / ${n.length}`;const r=JSON.stringify(this.visibleItems.map(o=>[o.id,o.name,o.status,o.meta,o.namespace,!!o.position]));if(e!==r){const o=this.results.contains(document.activeElement);this.renderResults(),o&&this.results.querySelector(".radar-row.active")?.focus({preventScroll:!0})}this.renderScope()}render(){const t=this.handlers.getItems();this.visibleItems=Il(t,this.query),this.activeIndex>=this.visibleItems.length&&(this.activeIndex=Math.max(0,this.visibleItems.length-1)),this.count.textContent=`${this.visibleItems.length} / ${t.length}`,this.renderResults(),this.renderScope()}renderResults(){const t=this.visibleItems.length>0;if(this.empty.classList.toggle("hidden",t),!t){this.results.innerHTML="";return}this.results.innerHTML=this.visibleItems.map((e,n)=>{const s=n===this.activeIndex?" active":"",r=e.status?`<span class="radar-status">${as(e.status)}</span>`:"",o=`<span>${as(e.meta??"")}${e.position?"":" · Position unavailable"}</span>`,a=e.namespace?`<span>${as(e.namespace)}</span>`:"";return`
        <button class="radar-row${s}" type="button" role="option" aria-selected="${n===this.activeIndex}" data-index="${n}">
          <span class="radar-kind">${as(e.kind)}</span>
          <span class="radar-name">${as(e.name)}</span>
          <span class="radar-meta">${a}${r}${o}</span>
        </button>
      `}).join(""),this.results.querySelectorAll(".radar-row").forEach(e=>{const n=Number(e.dataset.index);e.addEventListener("mouseenter",()=>{this.activeIndex=n,this.updateActiveRows(),this.renderScope()}),e.addEventListener("click",()=>{this.activeIndex=n,this.selectActive()})}),this.results.querySelector(".radar-row.active")?.scrollIntoView({block:"nearest"})}updateActiveRows(){this.results.querySelectorAll(".radar-row").forEach(t=>{const e=Number(t.dataset.index)===this.activeIndex;t.classList.toggle("active",e),t.setAttribute("aria-selected",String(e))})}renderScope(){const t=this.handlers.getPose();this.scope.querySelector(".radar-heading")||(this.scope.innerHTML='<span class="radar-ring r1"></span><span class="radar-ring r2"></span><span class="radar-ring r3"></span><span class="radar-cross x"></span><span class="radar-cross y"></span><span class="radar-heading"></span><span class="radar-status-line"></span>'),this.scope.querySelector(".radar-heading").textContent=`Ahead ↑ · ${this.range}u`;const e=this.scope.querySelector(".radar-status-line");e.textContent="";const n=new Map([...this.scope.querySelectorAll(".radar-blip")].map(r=>[r.dataset.uid,r])),s=this.visibleItems[this.activeIndex]?.id;for(const r of this.visibleItems){if(!r.position)continue;let o=n.get(r.id);n.delete(r.id),o||(o=document.createElement("button"),o.type="button",o.dataset.uid=r.id,o.addEventListener("click",()=>{const f=this.visibleItems.findIndex(g=>g.id===r.id);f<0||(this.activeIndex=f,this.selectActive())}),this.scope.append(o));const a=tv(r.position,t,this.range),c=a.altitude>2?" ↑":a.altitude<-2?" ↓":"",l=Math.hypot(r.position.x-t.position.x,r.position.y-t.position.y,r.position.z-t.position.z),h=a.altitude>2?`${Math.round(a.altitude)} units above`:a.altitude<-2?`${Math.round(-a.altitude)} units below`:"level",u=a.outside?`${Math.round(l)} units away`:`${Math.round(l)} units`,d=`${Math.round(l)}u · ${a.altitude>2?`${Math.round(a.altitude)}↑`:a.altitude<-2?`${Math.round(-a.altitude)}↓`:"level"}`;o.className=`radar-blip${r.id===s?" active":""}${a.outside?" outside":""}`,o.setAttribute("aria-label",`${r.name}${c}${a.outside?` · ${Math.round(l)} units`:""}`),o.title=`${r.name} · ${u} · ${h}`,o.style.left=`${50+a.x*44}%`,o.style.top=`${50+a.y*44}%`,r.id===s&&(e.textContent=d)}for(const r of n.values())r.remove()}move(t){if(this.visibleItems.length===0)return;const e=this.activeIndex+t;this.activeIndex=(e+this.visibleItems.length)%this.visibleItems.length,this.renderResults(),this.renderScope()}selectActive(){const t=this.visibleItems[this.activeIndex];!t||!this.handlers.getItems().some(e=>e.id===t.id)||(this.handlers.onSelect(t),this.close())}onGlobalKey(t){(t.metaKey||t.ctrlKey)&&t.key.toLowerCase()==="k"&&(!this.openState&&sv(t.target)||(t.preventDefault(),this.toggle()))}onInputKey(t){t.key==="Escape"?(t.preventDefault(),t.stopPropagation(),this.close()):t.key==="ArrowDown"?(t.preventDefault(),this.move(1)):t.key==="ArrowUp"?(t.preventDefault(),this.move(-1)):t.key==="Enter"&&(t.preventDefault(),this.selectActive())}}const or=4,Ul=16,Nl=12;class ov{root;pods;namespaces;viewport="";constructor(){const t=document.getElementById("labels");if(!(t instanceof HTMLDivElement))throw new Error("Missing #labels layer");this.root=t,this.pods=this.createPool(Ul,"pod-label"),this.namespaces=this.createPool(Nl,"namespace-label")}render(t,e){if(this.updateViewport(),this.hide(this.pods),e.modalOpen)return;const n=e.filterActive?Ul:e.mode==="overview"?4:8,s=[...t].sort(av).slice(0,n),r=e.blockedRects.map(va);s.forEach((o,a)=>{const c=this.pods[a],l=o.focused?`${o.name} · ${o.status}`:`${cv(o.namespace)} · ${o.status}`;this.updatePod(c,o,l);const u=(o.focused?lv(o,c):[Aa(o.screen.x,o.screen.y-o.screen.offsetY,c)]).find(d=>Fl(d,r));u&&(this.place(c,u),r.push(Mo(u,or)))})}renderNamespaces(t,e){if(this.updateViewport(),this.hide(this.namespaces),e.modalOpen)return;const n=e.mode==="overview"?Nl:4,s=[...t].sort((o,a)=>o.depth-a.depth||o.namespace.localeCompare(a.namespace)).slice(0,n),r=e.blockedRects.map(va);for(const o of this.pods)o.element.classList.contains("visible")&&r.push(Mo(dv(o.element),or));s.forEach((o,a)=>{const c=this.namespaces[a],l=`${o.namespace} · ${o.total} pods · ${o.dense?"Dense":`${o.unhealthy} unhealthy`}`;this.updateNamespace(c,o,l);const u=Array.from({length:8},(d,f)=>Aa(o.x,o.y-f*(c.height+or*2),c)).find(d=>Fl(d,r));u&&(this.place(c,u),r.push(Mo(u,or)))})}hideAll(){this.hide(this.pods),this.hide(this.namespaces)}createPool(t,e){return Array.from({length:t},()=>{const n=document.createElement("div");return n.className=e,this.root.appendChild(n),{element:n,content:"",width:0,height:0}})}updateViewport(){const t=`${window.innerWidth}x${window.innerHeight}`;if(t!==this.viewport){this.viewport=t;for(const e of[...this.pods,...this.namespaces])e.width=0,e.height=0}}updatePod(t,e,n){t.content!==n&&(t.element.textContent=n,t.element.title=`${e.namespace}/${e.name}`,t.content=n,t.width=0),t.element.className=`pod-label ${e.statusClass}${e.focused?" focused":""}${e.matched?" match":""}`,this.measure(t)}updateNamespace(t,e,n){t.content!==n&&(t.element.textContent=n,t.element.title=e.namespace,t.content=n,t.width=0),t.element.className="namespace-label",this.measure(t)}measure(t){t.width>0&&t.height>0||(t.width=t.element.offsetWidth,t.height=t.element.offsetHeight)}hide(t){for(const e of t)e.element.classList.remove("visible")}place(t,e){t.element.style.transform=`translate3d(${e.left}px, ${e.top}px, 0)`,t.element.classList.add("visible")}}function av(i,t){return Number(t.focused)-Number(i.focused)||Number(t.matched)-Number(i.matched)||i.screen.depth-t.screen.depth||i.uid.localeCompare(t.uid)}function cv(i){return i.length>18?`${i.slice(0,15)}…`:i}function Aa(i,t,e){return{left:i-e.width/2,right:i+e.width/2,top:t-e.height,bottom:t}}function lv(i,t){const{x:e,y:n,offsetY:s}=i.screen;return[Aa(e,n-s,t),{left:e-t.width/2,right:e+t.width/2,top:n+s,bottom:n+s+t.height},{left:e-s-t.width,right:e-s,top:n-t.height/2,bottom:n+t.height/2},{left:e+s,right:e+s+t.width,top:n-t.height/2,bottom:n+t.height/2}]}function Fl(i,t){return hv(i)&&!t.some(e=>uv(e,i))}function hv(i){return i.left>=8&&i.right<=window.innerWidth-8&&i.top>=8&&i.bottom<=window.innerHeight-8}function uv(i,t){return i.left<t.right&&i.right>t.left&&i.top<t.bottom&&i.bottom>t.top}function Mo(i,t){return{left:i.left-t,right:i.right+t,top:i.top-t,bottom:i.bottom+t}}function va(i){return{left:i.left,right:i.right,top:i.top,bottom:i.bottom}}function dv(i){return va(i.getBoundingClientRect())}const ar=new Set(["ready","failed","unknown","ambiguous","standalone"]),fv=new Set(["ReplicaSet","ReplicationController","StatefulSet","DaemonSet","Job","CronJob"]);function xa(i,t){return!!i.controller&&!!t.controller&&i.namespace===t.namespace&&i.controller.uid===t.controller.uid}function pv(i,t){const e=Date.parse(i.createdAt),n=Date.parse(t.createdAt);return!Number.isFinite(e)||!Number.isFinite(n)||n>=e}function mv(i,t){if(!xa(i,t)||i.uid===t.uid||t.deletionTimestamp||!pv(i,t))return!1;switch(i.controller.kind){case"StatefulSet":return i.name===t.name;case"DaemonSet":return!!i.node&&i.node===t.node;case"ReplicaSet":case"ReplicationController":case"Job":case"CronJob":return!0;default:return!1}}class gv{constructor(t){this.now=t}now;states=[];disconnected=!1;get operations(){return this.refreshWaiting(),this.states.map(t=>t.operation)}begin(t,e){const n=this.states.find(o=>o.operation.target.uid===t.uid&&!ar.has(o.operation.phase));if(n)return n.operation;const s=new Set([...e].filter(o=>xa(t,o)).map(o=>o.uid)),r={id:crypto.randomUUID(),target:t,phase:"requesting",startedAt:this.now(),baselineUids:s,candidateUids:new Set,observationIncomplete:this.disconnected,message:"Sending delete request"};return this.states.push({operation:r,absent:!1,candidates:new Map,seenAdded:new Set,gap:this.disconnected,ambiguous:!1,restartObserved:!1}),this.recompute(),this.prune(),r}accepted(t){const e=this.find(t);!e||["failed","unknown","ambiguous","standalone"].includes(e.operation.phase)||(e.operation.acceptedAt=this.now(),this.recompute())}failed(t,e,n){const s=this.find(t);s&&(s.operation.phase=n?"unknown":"failed",s.operation.message=n?"Request outcome unknown: "+e:"Delete failed: "+e,this.prune())}connection(t){if(this.disconnected=!t,!t)for(const e of this.states)ar.has(e.operation.phase)||(e.gap=!0,e.operation.observationIncomplete=!0)}observe(t){if(t.type==="snapshot")for(const e of this.states){e.candidates.clear(),t.pods.some(n=>n.uid===e.operation.target.uid)?(e.absent=!1,e.operation.absentAt=void 0,e.operation.readyObservedAt=void 0):e.absent=!0;for(const n of t.pods)this.consider(e,n,!1)}else if(t.type==="deleted")for(const e of this.states)e.candidates.delete(t.uid),e.operation.target.uid===t.uid&&(e.absent=!0,e.gap||(e.operation.absentAt??=this.now()));else for(const e of this.states)t.type==="updated"&&e.operation.target.uid===t.pod.uid&&t.pod.restartCount>e.operation.target.restartCount&&(e.restartObserved=!0),this.consider(e,t.pod,t.type==="added");this.recompute(),this.prune()}dismiss(t){this.states=this.states.filter(e=>e.operation.id!==t)}find(t){return this.states.find(e=>e.operation.id===t)}consider(t,e,n){const s=t.operation;if(!mv(s.target,e)||s.baselineUids.has(e.uid)){t.candidates.delete(e.uid);return}n&&t.seenAdded.add(e.uid),t.gap&&!t.seenAdded.has(e.uid)&&(s.observationIncomplete=!0),t.candidates.set(e.uid,e),s.candidateUids.add(e.uid)}recompute(){for(const t of this.states){const e=t.operation;if(e.phase==="failed"||e.phase==="unknown"||e.phase==="standalone")continue;if(!e.target.controller){e.phase="standalone",e.message="Standalone pod: no controller-managed replacement expected";continue}const n=e.target.controller.kind;if(!fv.has(n)){e.phase="unknown",e.message="Controller activity observed; replacement is not identified for this kind";continue}if(t.ambiguous||this.states.some(r=>r!==t&&this.overlaps(t,r))||e.candidateUids.size>1){t.ambiguous=!0,e.phase="ambiguous",e.readyObservedAt=void 0,e.message="Multiple targets or candidate pods; replacement is ambiguous";continue}const s=[...t.candidates.values()][0];e.candidateUid=s?.uid,e.candidate=s,(!s||!t.absent||!s.ready||s.deletionTimestamp||n==="Job"||n==="CronJob")&&(e.readyObservedAt=void 0),s&&t.absent&&s.ready&&!s.deletionTimestamp&&n!=="Job"&&n!=="CronJob"?(e.phase="ready",!e.observationIncomplete&&t.seenAdded.has(s.uid)&&e.absentAt!==void 0?(e.readyObservedAt??=this.now(),e.message="New pod observed for the same controller; Ready observed after "+((e.readyObservedAt-e.startedAt)/1e3).toFixed(1)+"s from request"):(e.readyObservedAt=void 0,e.message="Ready in latest snapshot; exact recovery timing unavailable")):s&&t.absent?(e.phase="candidate",e.message=n==="Job"||n==="CronJob"?"New pod observed for the same controller; completion is not guaranteed":"New pod observed: "+s.namespace+"/"+s.name+"; waiting for Ready"):t.absent?(e.phase="absent",e.message=e.absentAt===void 0?"Pod absent in latest snapshot":"Pod deletion observed; waiting for a new pod"):e.acceptedAt!==void 0?(e.phase="accepted",e.message=t.restartObserved?"Restart observed; target UID is unchanged":"Delete accepted; waiting for observation"):(e.phase="requesting",e.message="Sending delete request")}}overlaps(t,e){const n=t.operation.target,s=e.operation.target;return!xa(n,s)||["failed","unknown","standalone"].includes(e.operation.phase)?!1:n.controller.kind==="StatefulSet"?n.name===s.name:n.controller.kind==="DaemonSet"?n.node===s.node:!0}refreshWaiting(){for(const t of this.states)!ar.has(t.operation.phase)&&this.now()-t.operation.startedAt>=6e4&&(t.operation.message="Still waiting; recovery is not confirmed")}prune(){const t=this.states.filter(n=>ar.has(n.operation.phase));if(t.length<=20)return;const e=new Set(t.slice(0,t.length-20));this.states=this.states.filter(n=>!e.has(n))}}class Av{constructor(t,e=()=>{},n=()=>{},s=()=>!0){this.root=t,this.onFocus=e,this.onDismiss=n,this.podExists=s,t.setAttribute("role","status"),t.setAttribute("aria-live","polite")}root;onFocus;onDismiss;podExists;expanded=!1;signature="";render(t){const e=`${this.expanded}:${t.map(s=>`${s.id}:${s.phase}:${s.message}:${s.candidateUid??""}:${s.target.controller?.uid??""}:${s.candidate?.controller?.uid??""}`).join("|")}`;if(e===this.signature)return;this.signature=e,this.root.replaceChildren();const n=this.expanded?t:t.slice(-5);for(const s of n){const r=document.createElement("article");r.dataset.operationPhase=s.phase,r.dataset.targetUid=s.target.uid,s.candidateUid&&(r.dataset.candidateUid=s.candidateUid),s.target.controller&&(r.dataset.targetControllerUid=s.target.controller.uid,r.dataset.targetControllerKind=s.target.controller.kind,r.dataset.targetControllerName=s.target.controller.name),s.candidate?.controller&&(r.dataset.candidateControllerUid=s.candidate.controller.uid,r.dataset.candidateControllerKind=s.candidate.controller.kind,r.dataset.candidateControllerName=s.candidate.controller.name);const o=document.createElement("strong");o.textContent=`${s.target.namespace}/${s.target.name}`;const a=document.createElement("p");if(a.textContent=s.message,r.append(o,a),s.candidateUid){const l=document.createElement("button");l.type="button",l.textContent="Focus pod",l.disabled=!this.podExists(s.candidateUid),l.onclick=()=>this.onFocus(s.candidateUid),r.append(l)}const c=document.createElement("button");c.type="button",c.textContent="Dismiss",c.onclick=()=>this.onDismiss(s.id),r.append(c),this.root.append(r)}if(t.length>5){const s=document.createElement("button");s.type="button",s.textContent=this.expanded?"Show fewer":`Show ${t.length-5} more`,s.onclick=()=>{this.expanded=!this.expanded,this.signature="",this.render(t)},this.root.append(s)}}}class Uh extends Error{constructor(t,e){super(e),this.status=t,this.name="ApiDeleteError"}status}class vv{async deletePod(t){const e=`/api/pod/${encodeURIComponent(t.namespace)}/${encodeURIComponent(t.name)}`,n=await fetch(`${e}?uid=${encodeURIComponent(t.uid)}`,{method:"DELETE"});if(!n.ok)throw new Uh(n.status,await n.text());const s=await n.json();if(s.accepted!==!0||s.uid!==t.uid)throw new Error("Unexpected DELETE response");return s}}class xv{constructor(t,e,n,s=()=>{}){this.onFocus=t,this.onInspect=e,this.onRestart=n,this.onPrepareFire=s}onFocus;onInspect;onRestart;onPrepareFire;state="find";root;closed=!1;mount(t){this.root=t,this.closed=!1,this.render()}selected(t){t!=="demo-mission-old"||this.closed||this.state==="inspect"&&(this.state="fire",this.render())}update(t){if(this.closed)return;const e=t.find(n=>n.target.uid==="demo-mission-old");e?.acceptedAt!==void 0&&this.state==="fire"&&(this.state="observe"),e?.phase==="ready"&&this.state==="observe"&&(this.state="complete"),this.render()}dispose(){this.root?.replaceChildren(),this.root=void 0}render(){if(!this.root)return;this.root.dataset.missionStep=this.state,this.root.replaceChildren();const t=document.createElement("strong");t.textContent="SIMULATED · No cluster changes";const e=document.createElement("p");if(e.textContent={find:"Find the unhealthy pod",inspect:"Inspect the failure",fire:"Fire a simulated request",observe:"Watch the new pod become Ready",complete:"Recovery observed"}[this.state],this.root.append(t,e),this.state==="find"){const s=document.createElement("button");s.textContent="Find pod",s.onclick=()=>{this.onFocus("demo-mission-old"),this.state="inspect",this.render()},this.root.append(s)}if(this.state==="inspect"){const s=document.createElement("button");s.textContent="Inspect failure",s.onclick=()=>this.onInspect("demo-mission-old"),this.root.append(s)}if(this.state==="fire"){const s=document.createElement("button");s.textContent="Prepare submarine",s.onclick=()=>this.onPrepareFire(),this.root.append(s)}if(this.state==="complete"){const s=document.createElement("button");s.textContent="Restart mission",s.onclick=()=>{this.onRestart(),this.state="find",this.render()},this.root.append(s)}const n=document.createElement("button");n.textContent="Explore freely",n.onclick=()=>{this.closed=!0,this.root?.replaceChildren()},this.root.append(n)}}const Mv="data:image/webp;base64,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",yv="data:image/webp;base64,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",_v="data:image/webp;base64,UklGRj4qAABXRUJQVlA4WAoAAAAwAAAA/wAAnwAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZBTFBI5wcAAAGghv+fojb6L5ClEBIiB3GrW6Tu7u7ec7+6u7u7u7ucWz1nddekbiENCREom4WdFxk2hMzOvLsnIiYA/vejRh8cHhlmCtZzbGaoO/ngrQJ3zusbh/ol6tiL77DvBfLsTN9fh7kW57mRbMkyQsdSXOw/qPjingCcukxgcFCAXsMyXKVUtxdQ4WQdAIS2GL727LWLZ3aPaRzGLgE/uZFXHfP1pqGn37kR1p2ROt3EKuNF5OW8rc/eI9mF/9TimKRCAcIXvpjfMLJcr21WN86btqFaBlFvRnjH4jjAVj8leg2hiTx7hL/G2YfqAM9VOO/2nu1Tnjm+eY/brAfPXCOb91BWG9bg9iNsRhOQ/asMKf/qqs8/35Zml3DoewNj6L/H/R0pr7MnMbU7DwBgHHTLjbPXY4ygP3DHtfLKeToaqwKsqvoTHDrJGDGXcPs4eSkeLBHgmUv0YGWMkFO4P4LljcRJ3UD2Phyqxhbq3RImPUmWehcuO0xeZReuO1vA5EKMOJuXUzMTdylInvktbipj1LdhkDVZRtQpCXdAL8/0BjeEMYxncMjS1Z8rwsefRx4vBsmLyMV1ZQwY5AE59/auWzmpzfwXyPO7OHk9EL45a+guekAo/+X9xzYJyV0oy3gT5wxkDYhP8+RFR305ayXccWBOrmuW99DzBloMFzzGjrBiN/YA/tOX3kOWebXDQ0IS2p8QEP5iEIMA3/D3Qq8h17PUU6euZyOPlp5qFgEIGmX1WnFd2/XAqtoe32fm5OYV5GTec5SA9CgGGFYVU7N56161osrZcXleEL4vDyz8OcI6e1xzFcexJRSYeCfuJhexUZD3oLsemJi7idsOAImzn+e+F1xuITfrTH9g5SgnrgcAABfS9ovxyzZOaFZOB8zcGWHtMUWYfAXu2Rffzt19YO+CBUO+6tO1Xs1wJlL5B4TGdHyOK7b48siYJHOQTsUufHyTL4+dfmhHJel6e3Hn54k6NjF13nk1Q0C+6Ezf397EHinLLflu5LNS3r2xZpbgTX3/cSCfLzjUOEjNBpqk2W9Q6XRcHVJezQAx69NFVGrFG9NjOcoLnf7ahUq18HKiP8WpjB1vIAK+HRamojNN5YF/I0Lea0plxvX3HYiYz4b50VfTdBciqX2ejrKMI62IsOK6UJpSV/nejsj7R3l64j+6jYh8sbGakgw7CxCZpYx+ahrik24jcts6U5Bx3BtEcls89Win2BDZj+ppp6sDET6vG91w1SyI+DcrUE3CXUR+YXUZijHvExUAWZvTCz9dQIp4V/lUaj8/tcoL6s42pJCDVEoWnNS6/3dj5sweM6Rnk4oGeXw/G1LKJ1UVy9B87p/pOW6EFTJun/y2ogz1R1lIMcW1vDI1WPUwV0TypfdZV8ZU4Ipw7d4iBX1eR3m4kG9fIW87b3bVcxD1Ainq9wal4bueRyXp3FZNtQApq72ZwkQsz0YlK94ZZVUYdMuoKIlphajEnUhppYnKwQXOQlSaGeenEFzlX0U6ES9NaROnVgLzKRHRqst6+VOdAmxzIZq1bzGQjp+BaPdJYy3R+I8LqAdlz4nhyKVq9liiH+RMbUmuxOcSomHJNphQupmImvMHaUgUMMdJT+h5Y448ms+yEUW7U2PJk/gKUbX7lj9pIp4g2l5Shizmw4i6HcM1JFHPF+hLOmMmSfmbiMJt7Qii/lakMfS9gRyBZxGV25PI0SifztAqchxElO4wk8JcQGvoI1IMQdS+hBTL6e1PUlygtxeEUL2mt8woMkRm0lt2Chlq59BbXmsydMqnN/tAMgy001tuczK0zqM3a2UyVLPSW8YHZIjMpLeHKjLAC3o7CYT8k97mkGI1vQ0mxRB6q04Ks0BrLn9SwElauwTErGens8Lu5DCep7MLQeRQfyvSmPs7NTmg0l0aS08Ggmr3uOlLXK0lCcQ8oS9bfSBrazttieOBtMMEX3MonLBdSxz/XS6fss/ZoGyuYyYgb8VbvpTWjK+pbPcSOQJBmwyfkX4yApheKZmlKZC5zT2Xj1w1A0DgeQVL6w+kTjwm+MS9OgAA2mXKda8BEJszbRdLznUoSlWEa/JaqfJ6qcgFAN/kSSXjtn2nBbxugaBMwgIdkL3DL1apBIRzjUBm0C1l+jMICM+FdDjh9NrbeXGcnLh7inQxHsjPGeKXW73h+OczsxbkBp90K5GlHChk3IaHmTl2F04qdOZZllaGYuqXikh5pbf91EoBoIqs3X/Fkb//OfPjga3TRrUyQbFH2pHyiuca8qCwfHhkqL8KvBpsRcprnx4JFNkYEdlmK5G0ZjzQ5FAyPQiZ9FrwkpD9vRnociWZ7gHEzLha4IWMM1OTgTa7OIk0CQBUcb1W//JIkCNcmtrEpALq5AelifIsBSTYo4OinNYQmtBm2ol/f96zbNSg+vFBGqDUuL4XChwFYhHpeUL4lvelTdxrAOou0/urrvN/uGrJudZUBYYxGaXL9Us00DnnH9+kbWUNAPDtb5Wq85WA/rnwBdZSYv13fy8jxwAAYByS5pB8LH9TnWBgyqCvUh0+JFoufKkH1lRFdTvxzlcuTmsWDkzqX3Wv4ANZW1sH+QG7Ju7MyLaLkteEnKsfG4FxuZAa/efuPX39lVAcKe/dy7MTa2uAjTWhZev1Gbfr4ltX7pMHqad3L53y3YAOLeqagak5jS7IHBn+QagxQK/1U8H/bgQAVlA4IGAgAABQbACdASoAAaAAPiEQhkIhoQp1tpgMAQJaG7hc0D+kP/O/wz16npf5S/1L9a/kipr86/rf5Y/t3/v/ynyS/lf2Z9xXLH+y84blD/Uf3/93v8z79v8x7Bv0L/wfcA/SX/H/2n/E/9P/Pf/////Vd6tP7X/2PUL/Lv79/1v8b7wX97/6H9S92X9h/2HsBfz3/F/9X2vPUR/eH2C/5t/mP+97OH/K/+H+/+Cf9uP2t+BH+ef4D/mfn/8gH/69QD/zcJL+AH61+Tn928Hfx/5d+7fk1/ff/T/nfjf/wvEBE7+Rfdf8N+Vf5b/Lnfj8kf8r1Dvxn+U/3H8rv75+4H1ExRNMv+F6insl9T/0v5z/4X1G9XfxB7Af8z/pH+2/M3++9AF6h7Af8x/tX/G/z/5P/TD/X/9//Lf4v9nvbd+e/5f/wf6D4Cf5R/Vv95/iv3j/zn///933kexP9zvYz/ZH/5MzL5eBT5jPPDQ1nDdTEmZD4BgVe/N4Tw93/0kUgo1Yzh4q9e3JgElkDfkTDzgvd4XYMiH3wTsuLoHrXBczLyRw6/5tcukaf3fdwA0xpakEAM1fs7vzFwzL5eEEtxYwJyWvXK/BugZ6Al7VIJJz8TrnAp8IFTrnviRfcCyqQUWctda8smvHiilOOxOg0m9RH1DJ3XiCs5exTRMEJOwkdG1p/MWnWCVhVJ95Muk9FzZJHuTCmB3DEE4X1UgG7JKRDC5DMP//qPtttlWGHq5N97FVEyddO+obZJGtuH4OLjo2TJmzdT1iM46esTvrM2Lxac/fIVrDSxS3sNu4AQK+vh0QZEhyRi7sKlXfsUF2WhWuzQEKuG3TxQxdQkCx1WghYI2wbG+DCDutHqzRI0HWkl0L7yFgus0tsmzZhr6k845uI/dO3elD9gIwM1VXy3/TtIiezkFxsyDe4ruXRMoREbYzJq0d1VGuuz7/4twJFdl4NBkzXwVMw8LY4wuRrSUPp2JK9ArFl5tEr+PEO/t/ToNbrwvwlzoLkdTuL9Ahln59lbB5/Z4JrF4Gd/XYGWc4FGnwQBCpa5/3EOmcyy8L74E0L9mDd11dJ2JBQmX5jULj2QjAvhJcaV6U+87mDDmf9TljEyCHIKocYC8kI+ZeXhOzBd2OoB59Lbh/6UnJY/P2FqfQZ90TMcKLsxMxwAD+//VqER/8wMsN1kyylcIgCvZ/N+dpr3j8M3xD3jzfPpzoxsHL4CCjSq102InQGsawTZhHYwtjv52xPTxj0Ha3GgVdxM9VTsfd36rfZZsWFw0rFHOVnXgMHnDdB1J76HYGZ5OISV6u7upXe7SAXTs4saJ8VlxZcI1XMvviK+GoAw1WwQx3P5c+/O9sawIBTmJXm5m9OGmUtDu4CpgxrW8sYl9KhmSKCWjyjY+RTBa1AGpReElwvBEFo9xSN1h0BOnkAqP18NALDDAAwFlCmvDJHeVwuNzWnrEJtGPpCknvMEYemP0e0COIWNGP+/EDdaYae/5iwLmi70J1co3SrhpTpm1mfFllbsheox4QL+eLwQ8Kuv1DaHRsikQRTKjZAFvgmdraQl1CoUTsoJLo6Vao3jESnirZYOlNUjPVewqKWEfCh1VVhrnebmKqU2wMW4RH+QvgGnRuqykP0kD96g49dwZfvNfx33USY3f4xzeY/8MzCU7yoqg3cMMIRST6AzMUtsVHPQtn74x47ciwF/EV+NFtrxKNpZwBrSbG49DZhxCXdnfHPQMcgzde0LSv6GIlAsUVoPCqcmjVHL3cV9vsf88KOgu/lq3PqlY2PbgsTx+JNKYMsrnDX4X1OiOk6FhCBwQNsox6VGdOjcP5s02OWgYIEWZ156cDzuPalyIGIx9GaBZQuGDqzP83M50pMmy/zQOZD5ukwJYJiIMh2TxI/zWr6CMHxn3rJhBvmQQ+MhiQAxYo3wycNKLsa8wKU7GdcKaZRAtIlh7j7J3891bQ2fw504dMSX8ccJ+1H83p6jeOblwF52cU3mWBUe8iluLxJUIvaUFqAgvdNG6q34bLksHFr1zr0g0L0TqaPSdm+yhQVwbrPeGuVET6/HBqCYGtatSYNrtFzpEfSXNa1JW44PXxhgm7UH9nVqRXfzxO1CDGW8QQ4FdInygpjtKFTLA3Qj5fYT0IbXSV0H1omuLmu6rl3Zx2GoMfe+UHWq+z+5Cz6a4b32IDaVOFALvdNHM4bvxgvs8CbNRnrMBgqk/r6flXIGchGbdKVBIIXgCfkeLhiDUnpkdufvWkgyD/1GF1dDskmFxhrwNTwF9pS1m+yeHD6BIA2ZgO8EMwzQKnDgzJvMuZbsx9VSlQ3rpTQPlEqiykCkzIIEcc1Tad9DuFAMULtjfV3SolKo0rBXlU7RrilgRDrABx20u23NFb7XbgOUwevSWRG+P530E05Kv2RbJeNjhSlMCuH7uB+O2eHsk+IfWz0QBhdPsWYbMNjhkVj/WEb06w6rmc6rFFOXa5SVTzvKPLtlHtkCSN4yJ5pf7Q6OV7BVn1wPrJcPBfXiAiIsZI6rMnAlm+M/Ih6dqwpyONXzSPAzkpVSU2AfZj/96xNd+352ohX4EXWpXvP9f9dGtKnkHbyRVCazhtWgyL0X8DelWKlcT6U2i6wEgtla0Hu8GY2HpmfIf6hZd+qbxqQ153/pkAeQLs4/9l6l6VDC2o/NP+PGL4cjvJo18fArDimq3kDzyzMexEZrIOWDgZfHFpy9hhBuQQ9YqN6vNvwm+Nigk7BbxXjFWrnW7YNL50xu9tLErD93m/i/ZBos07MFRDCIr0W+KNROGYRUFmLyKz87+zb9argVXwtrsmZuovnaxDrCJJ5MVNdCQmIgAmR2DgJXoIBtq0bgbiiO5WXiUvi62IYf5/V64VoVs6JiGAT+4T3qDw8YIve3PBpUbV5uzJJ2Ca+6hqMKC045whOvSeZVtzWA+cJYE5zUx5c8/2ueWKIrNaaFTyxvoCJZoJa6pNW4pOvnNTQmb+RlTcF9tU3AihvJ739AGC7fXerBC16Q/CK46hrwBsAgm2jrtbzKhn06p80yqIxc1hYpCkRmwFgSrwPmNK10dNWepcE5dBOGfXRb58xEw0YiEeQMrTOA0WayYqzlqS66tXtpP29fWz4+267/7cpUfc6IpQd+ZkDvqia37zHcCZzCoUf6q1/51DYdo8jDRaP57fUlFv+pg9LxM0jwiJosmh3Rz+6sg5mL1mIhb87d5z5DBQNa/U6DS7Af/vHc+l5WQJp6YbpEPqKgucr5KR3R+g/jbrbWOxbV9zkzIz60yo6eHMAKVxux71JEluqcOQ43kz2X/M/9hdiQ0V7jYN992C++qx6TzH4U8pdOebouhjXDy9aSRTogJuB58gxkKj2R2Kc+Ra4j7+yTf8bixOTEM+8u44G4Mv2xxcMdqbGjzGz/tOOAtqi8w0efl2l0HT3bCqvj8FbE+MMrQaQGrY2OFvDqcP8oidsHgejYZsFHDgTE13+57FNtVbTYJT+e3taFlD6zzRyScwwaj+Q+M9Qw0QxySzYz40/92RzaqH4QM6x+/lItY0Mqtb0lYXd18fwFROfmzeoGByUuEY7zBe1/fg2lCKeyz8wZMhmQOfkRTmbj7TkGoThJO+f9UFFDSAyD3lWsX2aFrxymlVonuYl5Kgg1WORfYB4gLwT2RxbzocT6hqjQ2m3aoCggUmi+R7B5+i12wS8rSslCxweF4VHkB0mQnp4+hALVHZeDOv0j1Vp6+dPd/dY3UStk940mSex74PX8rMAfpBp9TPSwyriyYnBHE38SakxCjxuT4i5oTzW93F8Myb7OX0faBF3YL53TB4koquY3lE66QCbzD5cViHwA5px6Yxfpcod+hRwFybZ8XrMb1ey+OT4Ghfmnf5ODMgRFFzJ1Yxy1qfm9ghV2Hju1q5wYO7U+zBOt4Wlr4T/fzcZbSEDntayYlFGs4WBVzCpvvfi/E35fOuzJ/dqOaGxjznYcr942pmLaHCd1ocZSSWqj1rJvvtvmKBLalEPkE3PZu+8poUxtuWW0MWKErfnlXuU2qOKT9wTqDCinGcP5Btcxlo+fHNr4jo27BTA5Iv/wUQNrs2/pe74xXbDAnLjtJG3W9KyJDzjb0zbk7I6OxOaOawTiE2JtMx7vtI8ggPwPkjnAlZ3gWmaJmR8ARbHQy+XUwwesnTooC6oIO/smBuegNFL4HPfr/T1IqUBT5wUVMMNxd5M3wuZPig78Nnx/oFjV6bOxxHG0ynQajlL3lDViNaR1cIYtkNFJGCSJGEI4PLuDQIRAPrsAzIwNI3XTtMGUMDE1Mo0kiJt5p1iU+GACbF+HBIG4EI6updLBXy9C0N7tqWrecDYhGJjilXmvSE1+i7nxm/mIQ1LqOVfc3lLS9QX/1Hua1klJl5delP9Z1NrcKutggbSEavOL01/Z05Lz4S2uCZmoPRv7xNddwLjM6iTo76+8OGWwx3i3wpRg1To0iItIpY57ZYnHIbTAISTkuJuI2H1WL7+yTXHUBai7nm+aO6surJLmacuq/87XElzVZipu2yfiZQUCtMl4MYfKxJO8o0qsKFxrVhDnz7TPkfvMYBkrOV/AO5hWEuHLOmePXlRG7NMGZWuJ1hekAzn3oCcUyG8/SDCOdNHILAJhSusMgg894Ey4z3Jk4DQvJma/22lIQgodJr2PNlRa+A/vTeBqSbXksSSsUqTuBNOC9t48u44ncZ42GePGw3fprDe+IbPvacJDA6Fsiof1vgfhY5eFKnhWcnvvQfu5x+dcC6USIyTnZe9gAJ4SujY4Gnhft+JASY41bvjCFGjpHAGm0avbPmRy6TAz8d0JFG+SkRyNsaAgk7YLeVMywnSwqG+JeOV0ytzKeG4hFmB7LwBQMvTt9kaoUSoNwp9tkgAIbO8exW2SXeI+6/jixuTWHnAQTyOqwz/8VM/E3LAdepeUAOIrVAfSxdoe4OfFpTmFYHfJnW0fo/7Konl3+cCeAZhxfI7nndXTbI3p62ZqsLSGDkhkCx4Fw8ruC6PGofJlMq6nEZUYtYfmZUbyzm/pPANQd5wsBhgtFW855Jy3MkhTqI4mGCRd9gz48NQTfQpwwQttRPm2sznZ+sYLUbC2kkt6Df2l3bBMjGiFKPs91qcjWou5WjzV5J0Z9Ck8u5d6mMFJc/umO3SuZdM3/ng7O4/DXDmTPd6dvfMI6MR2Ddv/itJx9A/AE5hL/Y0PDFLRPywNdJ+eIbMB6j7Y3Cq8D5mZIcxdtynUfHHrUydtyxwsjjG4vyv+5/+x6gGD3Qh0Xz9nQp3lCnYn3du2mrOXiGEzfNDMyILMUmkGxBy5dEaPiGzp3MarFGQGaUWEXfGZkBfo3RwXkG2/pHkeBLdmjyesLzBGPctUs24+R7AAld3fG0XPqDoCP+rUG70XGFADjJz6G/m7rrPCpYR90K6MnCC72hOzv+252HKgoSfZDfbnnOMf2kES/V5KqeNwH6LsvXX16Y+whe1h7sjpzxVkp2EkdZ+rAj8hp76arqUOSfzFWDuxaoSERYWmFPUg3l+r6bB4MoDfdFAraDFkSDtmJHgTnlnXmrw5A7JGGsXuJiJK+i7ix6vuBI8go3T3H6YpE5e+PrnINY9s5dqgbfjLyWNU5Uls5IGggSu3ZFU405W0tw3P0KGrOsWhgt5fBsuCcvaqTWzQIUwWtIfjFmHw4HKr3c6FFjKAEDTaF61Mzuh9ySCRh/vYSFGL1CNh6G1hxHrpKaLCpFmHgZLhtRn8ug9TOJqLhEsrhRsunUauSvI9UlCnWC79wDm5r6eA52mnCzVsvAs+SVWM+TMTWlBsMIw6vrUzU42VvVagWEA9dmOOnISIL3AJ7o282q9qRPfXdtscpdaBNgBxm1UluNHbtCTT9o9oSn3isCezo9YXCnGUQQFBpK7+3EJJrbmqiOXRh1JmwB+nyBLhfQCi7tni5Y4S5SCM+G3mMevO44S3cV7LVaJyVd34RZ7IiTLKAhGCnhwsbumEMSPUqmePeQPQE2ittjWW7H+hjVozI5vvwbL9lZlXau+A3n+SwmEgCDfH9OPTxnJBpsSzf1nl1R1ggu85FtpwJpjk+o58/j7nsJbcfhCPBNpbceeMRsO6w7bFmatgeqjwnheCGrK7AdN97llirQjUq3CfT5O7RhSGJgnA33oADY+EnsHaawMhXzD2H0jea35syV07yTE8pTfpM1QXUiLuV4IXuMLf2EJUJ2RWPwIsAv+ihUhbbWiQdeuEbbmjDsKrvgPlaGQvAEJoD47gsbimZIBs604Lc37J8U0dWmCreigN+L2/aPcG11YaZPUYN/QMgT8MFSiLkpfTqPPL7Hy+LQaQByg4Dkxu5W08eNSiTaVYITiDt+p9ImwaZaKKxkrKmFDs3pAi7H/ZomwOxVQp8trib+QeE9Hd1StQWrgoIyYVWxrEyf1OE3/MKNsEKL+uy/iahqTzsSGDHQDxmYX5pU+e7IHFICyoxa93c1mkODZ2IIr/FIevZqPZIfTXey3BIOZ4JibFLMIi9jrrS000uxYuXJjMBEqNrxImCcrJhQdW3uiDkBaph8ih15WWBWuMkx7n5WbAI+HhuWVeG6f3twjj5IhfwZTUegencDrurI9o33YSPx1GNektDOmtp2Se/6UeRDGsIZy+JNn3jtydZfmUF5bJdShsWkmOoaZLmPRi5KykwdCbXOFzLxuD42vvWzcFlzwojCMy+ubehMRppXli1Ha1iTf/zcTV1ZBeCzlry4hO8JDOIgYt0eFHPytgxe3ozGhaqOYClbabtEFsA3qCyixAkFBhvzP1AGQ1GW+IjHuuXYJUnnJJakOpR/3W75lu/fl/lhAZSgwRJZa86fpj99q4pbG4iq8nRtHB4op31K0rv+Hiln/VkP+W3SG57SiKEOc2kaebTNyad8vpHu1PFgynj5Li77UqcM6cbyzIzR3s6rA8sQu+vWZY7reu2VIZYPTgGy2juttCr3RscUXuduyZ4Mpnjz5QSGuIqWxHvVPB57a8KZh5wVx8bRgLjXxaVvVND67TUpoXAPURXbBsD3eq/ExTWQFoIwyIZR/KpCGvoF2KtKlSKZ8jPbUwg31T2euJHi+LWUVeheuPsDZtorlxeIS/0UIfbjcjnqc3Zqt7ojQZJvzXJoH8DHi7l+PnA1/EW/KEYJlJzs3oCDnj29sXVzVSA0mUon/P/bp36kEZaxP58OXy2NtP90Ffc4sl6DQ5/jkYKOin0ijRRHL0pfxi5P4eTyAgylP4ctA1eaZ3+4w8BX3dMB5JDleem1+aTmSY9mcuVk7cJOHYcoX5SgiJIDP00w4WBvB+n8fBPwZVtO17EdVXAiAsDJHKmbUyghF0yXi5pkz6vfFCoUxDFWgO2ko1wZhUL4eTEaa1Qt+fwTZI9Ribe36i6ds9BJsGm5tkNr4JLEn6NQ5D3xGRitfLI8OUKyXLbi+mVbjs0R0B0Z/K14w7C1EYXbmEAu6KDKoffnjH+LvBe2QJS3QpRXwN6AwezQYM7m5/fL+/yxW+AdMVNJMMzUIKnj1ZRtjWtcXV5t9B7nlycU2J+oFdcEY/FkJCy/alZp8qRB2Hsv138cPOvAroCCrE2oG93GbONNeeA91JPf8U5xQug3XngiGdRjblRQ3kvIA5f8lWNeNKnV4onAMwRjU9Rbjh7HWwaFrlmI+EnB1JPy3nFQa5c+7f6U6A1jPn5jNh+rW05tMFJUW8ntu9FZuOR70VCBf1X7yKLiisWj6s9ul3Ps1nsmoTdZccNz02cWY7QVll3CEXpvvo4LXw4uM+iQU3XrJeaNfhFBDIdkMQqLY/EwyviJs+7OVSpiFHBlOP6ujjZMi7Doxgq99IyUDuSpgT1b1eKSI4G434OKN5qIrqBv4k7/rxVK5l/JQbw3KnvdlqvyWhcG2prEEnSmBr2tXfUNQTTYncThBoDnptCz4zm/wJXputTD8pjlKaHJdwEmSV7AUO954jYeFoOv9xLsTR3ZxaRfqlUEC9whNjl2v773r44xiVPfhPvoYQaAQbfDhaoYA5T2ZPly8yswx22UzhH0JIVvQkT8WoBJs7ZEl5WporaenRQomTb+lsuSVulcmHbV61HxHYKJ8ixr/LtLVo7VGb5lU9gTwO+9D8jki/eOU5UrS5KLqTlWVI3SfqqVebjdmTl5ODcKvFJJ1aNdBLyPTJbBjJ3LWOHQoYBzv6ACYeSOXu2H4ONz0afVXU81L87sfy324Gi7EAEvFgVIe6SNnc05PGVCOTbTtbSiabZSKPfd7SgNnmKve17vemE4LlP/dGNIhIC44Zxy7pZ1FXTan2BTBU+bArBQ8j0I16fNCxkgGL3lum0RNt+OFEi62UTxi5U/5SqX+PFz7J+fP3hmmSdRZwqTvHV3gHHbpmrm9ZgaUlNhOR9rlYpfhisqjdR/gfpFC+Jyyev2+cHz8PjVV4Z5VVcaH/m3GyI3kudV4c23rvtD2mI9oobL/kVzil0g9RC26FmXCmbTaTk60azAkaFWzGnXeHlOeUW0gx3KfCZyZPVGie67KbzRDkKzn3O2MM91x/SMU46gfPbFEd5xCquU5x4ljTIB/F2PxvvO3res5/Bq59y8SPArpGLdSNtSSlYd4gPtFTsHdMEEkC4CPe40qnMwZcBueokSYcpD/tpmnpP4lFIVB7ev8YYMuLEL7vTaes8+AQaXnKaN080qqU8PSJic/l6M5tTTuotmOU2OtpVjr6xJb0YYtk63dq36IFq59KXDF7PcjrAR/Q5H/TFLSmfYrCfYHAb6hZnRj8OGftq6F3ZNxEPtwFNmznHYu/0O5EjPbM1rgU8tmHQ60p3lcl4p2kLqK72lSMPj3VS1YPNKHNrn54XRJtdD1Ui2HNLm4yynvi6u6Z5fQ2igDhf8sP0ykaBUIep1b/pTX7W/4pIiQ5+/9KP+o0s8UiytL6U+UeTT+Svxfo7pzyCsghVgDwgPr/7+2iPPm4r51MaXN7m7QAL0chhC8WcEo20PCzFZxTzxkRSePJxknY1jZb0tcQk0Se0sLIzJnSMUyzZGxIAzk/LKxWz5TG+XLi57OOsS3Z79vJ6xe9r9y02S9vLgjNUCZZ8Zkab0ACYDKYfT5f+Sl34hOE9LrlkR3RQhhEkAOQ8+1ZRZR1egts15m2d25WUaGbjszmqiUvG/0HbrlRvh+CggUCYUGTDpfVirp+boIX8AxVAtjiewyzv7nn/HcwNLfer9+3CZwTIAQGrxYGIf8hp75dBbPawq1LxBg9ju+8IMjShRDdlbQFDR0Sjzxff/QdPHNaBvf5WsKHHgQBf1cWB+/K3U3swBm9H/6jZmP6OB8Sq5f/gtTYb2cIzqOETlILmwr5JTkNd+M1b1rWRNYI/+xR7DHxC9sn1UNVNqoMkeiMLhR0jdSWBWiu+kelA4im0IlCsBBgNuUlIqN6R+GpT9i4ILNabgUF5xaz2XGBGscYjI/RYod8IA/SRt4TwO0xmGr4bpf3OcEwvizOf459VxO+lDYCc4otWQ2ck+YgJeCkn/SvSedT0wxcEJfMSqov648wT58dG3NSQvhnDxkqy+9gI3jFIB7uumVyOJ8Bi51KsBeYocPagYMeN9KUONWIZ3vu9fW41iVamow2wm8HGFnTgamNPEvOM0u7wWBrisfNQnJxELcyWRw1P2RYYasG3rv1jMCABhU0Xyx2IzwbaTaZQloLJ0fg3JxyX5TZ8mb+wVhZo6a6nKuk5XI/DQoRRZDhfAZjIiBnTUBjVPv1k+bUtgcKfSUqTVGAc3U+ZAYJKLdgIGZw08FFX2FBv7uJ2fR8ETBDa2Y/uFC8bxhEm5IbByGSWpfpPBV38GSVqWlP+vNRphznV2ezKGF2tdzS7N9XOJRcWAUEw2BOn03wkXQ7iw0vMW7bJhhkFcFNRutJxqCqvYc7nBMHa8beUxr/No3s1+eLMgckASY9qW0pAuGnzkZq6iIsbpvDrTR7RckIdLVAIhX0NLAe4VmcbMe9sX/9lzVqNvyKeRwwpgUVtDJdddcpp+DF9p+De79RTfls3xuMFcnu7qq5YjK0dA7e96wh4kVMSIH0Gwt8n7cFBs3oUsZc1IVWou/nDgMSCC8ty5Rzdpx/VpgO/E463T/rguQmnqRNgOD8+i+mOCV7KUh7BHOiGOfzdShJl3K0aKqC+zborAWrsG3uls9LXHjkwfcC4Ku3vQ8p+e8NarNQxmwc7/7IBBffEzc0CT6U6ADGHTHHluXBYXpx5pGHtgoEXp/g0QoOTm16/4j1O/YZ6n4/EJSAzq/0dLjAAtv/8mMlbiICsxmJy1dmXAyL4VFXOlyDuPkV0cOGM8QEwC6DDoLVqxdyEaHo1O6Z/DhZ9x6gLjlQt6kHhiKkTiDZ2iaRi8Fl6zoGsAvvggGABIodGy/FlLftKFA5djLzlIn2TI0fDsE/PzuyrpvkGOcsV/sVgrDyJZDQ/+qSfB+vsyLBIv0vLw48o02EZ3s6MWaUvTy5mEoDmewT7BhrF+C0IO90CtGu+toyeUYxqS1PyvXbKlTnMTC186O6ZFnzgHjpEzUJpklnjUINA3wKMgmViTv6wOApALntXc/jM+00/k2gS+Sd82XIXys6SVb0bWYeijj8di1/yonJihloB+aabrhNba4GahMIMxa2tw6I+/yp3bEi4WrqL/Mnq7hnvc6HGG0O98oLoxtkJkQN4mrZhg3+ajQQ6PlBmwyaLAIaVrXlmUGer+8fv4IV7oRpxGR8EDV54dH9/NA/QwDzQwMZUxhoQmeCVo91XzkuxFBEMLSlYVhODWgwV3ucJ310Kl7NGKPCSQJDpm81jz2SfCv66ZlOa2GmDdQMCL//HD//9vx//t6T//26mizWH2d2drP0RrpcGpmSt+sqPKT2J6gwAKGzoBzmhLvBBX31JkE0CuGEfXnae+YmDuVjI1EImYfbX9L/wuBJ46UdsIjtO3h/dQ4eSs/4ZLU6V6KPzN8L3PRKEh0DHnDdjLzLRk/++i9oixFAsoV11sU2VyOdTFEXnvGDA+7HTDiA0y8CQSwpLm/5dy6ArvrAIqamhMx5j/dDbVuP00GjpoAgnBfTBYsIOSYgAAAAAAAA==",Sv="data:image/webp;base64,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",bv="data:image/webp;base64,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",Ev="data:image/webp;base64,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",wv=Object.assign({"./fleet/argo-squid.webp":Mv,"./fleet/atlas.webp":yv,"./fleet/chaos-chimp.webp":_v,"./fleet/manta.webp":Sv,"./fleet/nautilus.webp":bv,"./fleet/prometoast.webp":Ev});function Tv(i,t){const e=document.createElement("fieldset");e.className="vehicle-settings";const n=document.createElement("legend");n.textContent="YOUR SUBMARINE";const s=document.createElement("div");s.id="submarine-model";const r=document.createElement("p");r.setAttribute("aria-live","polite");const o=document.createElement("small");o.textContent="Select Dive to pilot your vessel.",e.append(n,s,r,o),i.prepend(e);let a="nautilus";try{const c=localStorage.getItem("kubeaquarium.submarine");bA(c)&&(a=c)}catch{}for(const c of Lh){let l=function(){u.checked=!0,r.textContent=c.description,e.style.setProperty("--vessel-color",c.color),t(c.id)};const h=document.createElement("label");h.style.setProperty("--paint",c.color);const u=document.createElement("input");u.type="radio",u.name="submarine",u.value=c.id;const d=document.createElement("img");d.alt="",d.src=wv["./fleet/"+c.id+".webp"],h.append(u,d,c.name),s.append(h),u.addEventListener("change",()=>{l();try{localStorage.setItem("kubeaquarium.submarine",c.id)}catch{}}),c.id===a&&l()}}const je=new GA,Ma=document.getElementById("sound-toggle");let en=!1;try{en=localStorage.getItem("kubeaquarium.sound")==="on"}catch{}function _r(){Ma.textContent=en?"Sound: on":"Sound: off",Ma.setAttribute("aria-pressed",String(en)),je.setMuted(!en)}_r();Ma.addEventListener("click",()=>{en=!en,_r();try{localStorage.setItem("kubeaquarium.sound",en?"on":"off")}catch{}en&&je.enableFromGesture().then(()=>je.play("select")).catch(()=>{en=!1,_r()})});for(const i of["pointerdown","keydown"])document.addEventListener(i,()=>{en&&!document.hidden&&je.enableFromGesture().catch(()=>{en=!1,_r()})});document.addEventListener("visibilitychange",()=>{document.hidden&&je.suspend()});window.addEventListener("pagehide",()=>je.dispose());const Nh=document.getElementById("scene"),Pt=new BA(Nh),ve=new QA,Ol=new ov,Rv=document.querySelector(".topbar"),Cv=document.getElementById("search"),Pv=document.getElementById("radar"),Lv=document.getElementById("detail"),Bl=document.getElementById("recovery-panel"),zl=document.getElementById("demo-mission"),Dv=document.getElementById("attack-frame"),gr=document.getElementById("attack-toggle"),le=new XA,sn=new IA({onChange:(i,t)=>Uv(i,t),onSubmit:()=>{const i=Pt.firstMatchUid();i&&le.pods.get(i)&&Cs(i)}}),pn=new rv({getItems:Fv,getPose:()=>Pt.getRadarPose(),onSelect:Ov});let Fh=Pr,$a="",ri=new Map,Ar=[],ya=!1,Ki=!1,tc=null,Lr=!1,Dr=!1,_a=!1,Sr;const yo=new Set,dn=new gv(()=>performance.now()),Iv=new Av(document.getElementById("recovery-panel"),i=>Cs(i),i=>{dn.dismiss(i),ui()},i=>le.pods.has(i));let Sa="";const cs=new Set;function ui(){const i=dn.operations,t=new Set(i.map(n=>n.id));for(const n of cs)t.has(n)||cs.delete(n);for(const n of i)cs.has(n.id)||(n.phase==="ready"&&!n.observationIncomplete?(je.play("recovery"),cs.add(n.id)):(n.phase==="failed"||n.phase==="unknown")&&(je.play("error"),cs.add(n.id)));const e=JSON.stringify(i.map(n=>[n.id,n.phase,n.message,n.candidateUid,n.acceptedAt]));e!==Sa&&(Sa=e,Iv.render(i),Sr?.update(i))}function Cs(i,t=!0){const e=le.pods.get(i);e&&(je.play("select"),ve.show(e),Pt.setFocused(i),Pt.focusOnPod(i),t&&Sr?.selected(i),fi())}function Uv(i,t){Fh=i,$a=t,Pt.setFilter(i,t.trim().length>0,le.pods),sn.setCount(Pt.countMatched(),le.pods.size,t.trim().length>0)}function Nv(i){const t=i.reason||i.phase;return{id:i.uid,kind:"pod",name:i.name,namespace:i.namespace,status:t,meta:i.node,position:Pt.getPodPosition(i.uid),tokens:["pod",i.name,i.namespace,t,i.phase,i.reason,i.node].filter(Boolean).map(e=>e.toLowerCase())}}function Fv(){return[...le.pods.values()].map(Nv)}function Ov(i){i.kind!=="pod"||!le.pods.get(i.id)||Cs(i.id)}function Bv(i){const t=i;return!!t&&(t.tagName==="INPUT"||t.tagName==="SELECT"||t.tagName==="TEXTAREA"||t.isContentEditable)}function br(i){Ki=i,Pt.setAttackMode(i),document.body.classList.toggle("attack",i),Dv.classList.toggle("hidden",!i),gr.classList.toggle("active",i),gr.setAttribute("aria-pressed",String(i)),gr.title=i?"Disarm attack mode":"Arm attack mode"}async function zv(i){const t=le.pods.get(i);if(!t||!Lr||!Dr||yo.has(i)){Pt.clearTargeted(i);return}if(dn.operations.some(n=>n.target.uid===i&&!["failed","ready","standalone"].includes(n.phase))){Pt.clearTargeted(i);return}yo.add(i);const e=dn.begin(t,le.pods.values());ui();try{await kv.deletePod(t),dn.accepted(e.id)}catch(n){dn.failed(e.id,n instanceof Error?n.message:String(n),!(n instanceof Uh)),Pt.clearTargeted(i)}finally{yo.delete(i),ui()}}const Yi=new(Ui?Qa:WA)(i=>{Ar.push(i),Xv()}),kv=Yi instanceof Qa?Yi:new vv;Yi.onConnectionChange=i=>{dn.connection(i),i||(Dr=!1),ui(),document.getElementById("ws-dot")?.classList.toggle("live",i),Lr=i,kh()};document.getElementById("ws-dot").classList.remove("live");Pt.onImpact=()=>je.play("impact");Pt.onFire=()=>je.play("fire");let kl=!1;Pt.onSelect=i=>Cs(i);Pt.onAttackHit=i=>{tc=i,zv(i)};gr.addEventListener("click",()=>br(!Ki));const Hv=ve.hide.bind(ve);ve.hide=()=>{Hv(),Pt.setFocused(null),fi()};const wn=document.getElementById("camera-settings"),Oh=wn.querySelector(".settings-panel");Tv(Oh,i=>Pt.setSubmarineModel(i));function Jn(i,t){if(!t)return;const e=i.getBoundingClientRect();return e.width>0&&e.height>0?e:void 0}function Vv(){const i=[Jn(Rv,!0),Jn(Cv,sn.isOpen),Jn(Pv,pn.isOpen),Jn(Lv,ve.isOpen),Jn(Oh,wn.open),Jn(Bl,Bl.childElementCount>0),Jn(zl,zl.childElementCount>0)].filter(t=>t!==void 0);return{mode:Pt.isDiving?"dive":"overview",filterActive:$a.trim().length>0,modalOpen:pn.isOpen,blockedRects:i}}function fi(){Pt.setInputBlocked(pn.isOpen||sn.isOpen||ve.isOpen||wn.open)}const Gv=new MutationObserver(fi);for(const i of["radar","search","detail","camera-settings"])Gv.observe(document.getElementById(i),{attributes:!0,attributeFilter:["class","open"]});function Bh(){pn.close(),sn.close(),ve.hide(),wn.open=!1,Pt.showOverview(),fi()}window.addEventListener("keydown",i=>{if(!i.defaultPrevented){if(i.key==="Escape"){i.preventDefault(),pn.isOpen?pn.close():sn.isOpen?sn.close():wn.open?wn.open=!1:ve.isOpen?ve.hide():Pt.exitDive(),fi();return}Bv(i.target)||i.repeat||((i.metaKey||i.ctrlKey)&&i.key.toLowerCase()==="l"?(i.preventDefault(),br(!Ki)):i.code==="KeyO"&&!i.metaKey&&!i.ctrlKey&&Bh())}});document.getElementById("overview-toggle").addEventListener("click",Bh);document.getElementById("dive-toggle").addEventListener("click",()=>{pn.close(),sn.close(),ve.hide(),wn.open=!1,Pt.toggleDive(),fi()});const ba=matchMedia("(prefers-reduced-motion: reduce)");let ec=!1,Sn={lookSensitivity:1,invertY:!1,reducedMotion:ba.matches};try{const i=JSON.parse(localStorage.getItem("kubeaquarium.camera.v1")??"null");i&&Number.isFinite(i.lookSensitivity)&&i.lookSensitivity>=.25&&i.lookSensitivity<=2&&typeof i.invertY=="boolean"&&typeof i.reducedMotion=="boolean"&&(Sn=i,ec=!0)}catch{}const Ea=document.getElementById("look-sensitivity"),wa=document.getElementById("invert-look"),Ta=document.getElementById("reduce-motion");function nc(){Ea.value=String(Sn.lookSensitivity),wa.checked=Sn.invertY,Ta.checked=Sn.reducedMotion,document.body.classList.toggle("reduced-motion",Sn.reducedMotion),Pt.setPreferences(Sn)}for(const i of[Ea,wa,Ta])i.addEventListener("input",()=>{Sn={lookSensitivity:Number(Ea.value),invertY:wa.checked,reducedMotion:Ta.checked},ec=!0,nc();try{localStorage.setItem("kubeaquarium.camera.v1",JSON.stringify(Sn))}catch{}});ba.addEventListener("change",()=>{ec||(Sn.reducedMotion=ba.matches,nc())});nc();if(Yi instanceof Qa){const i=Yi,t=document.getElementById("demo-mission");Sr=new xv(e=>Pt.focusOnPod(e),e=>Cs(e),()=>{for(const e of dn.operations)dn.dismiss(e.id);ve.hide(),br(!1),i.resetMission(),_a=!1,Sa="",ui()},()=>{pn.close(),sn.close(),ve.hide(),wn.open=!1,fi(),Pt.prepareDiveOnPod("demo-mission-old"),br(!0)}),Sr.mount(t)}Pt.start();Yi.start();let Hl=0;function zh(i){Pt.isDiving&&Ir(window.innerWidth/2,window.innerHeight/2),i-Hl>100&&(pn.refresh(),ui(),Hl=i);const t=Vv();Pt.isDiving&&!kl&&je.play("dive"),kl=Pt.isDiving,Ol.render(Pt.getLabelTargets(),t),Ol.renderNamespaces(Pt.getNamespaceLabelTargets(),t),requestAnimationFrame(zh)}requestAnimationFrame(zh);const Wv=Ui?Promise.resolve(YA()):fetch("/api/contexts").then(i=>i.json());Wv.then(i=>{const t=i.find(e=>e.current);document.getElementById("ctx-name").textContent=t?t.name:i[0]?.name??"—"}).catch(()=>{document.getElementById("ctx-name").textContent="Context unavailable"});function Xv(){ya||(ya=!0,requestAnimationFrame(qv))}function qv(){if(ya=!1,Ar.length===0)return;const i=Ar;Ar=[];const t=new Set;let e=!1,n=!1;for(const r of i){if(dn.observe(r),r.type==="snapshot"){Pt.reconcilePods(new Set(r.pods.map(a=>a.uid))),Dr=!0,le.apply(r),ri=Yv(le.pods.values()),e=!0,n=!0,t.clear();continue}if(r.type==="deleted"){const a=le.pods.get(r.uid);le.apply(r),a&&(Gl(a.namespace),n=!0),t.delete(r.uid),Pt.removePod(r.uid),ve.isOpenFor(r.uid)&&(ve.hide(),Pt.setFocused(null));continue}const o=le.pods.get(r.pod.uid);le.apply(r),o?o.namespace!==r.pod.namespace?(Gl(o.namespace),Vl(r.pod.namespace),n=!0):(o.cpuMillis!==r.pod.cpuMillis||o.memMib!==r.pod.memMib)&&(n=!0):(Vl(r.pod.namespace),n=!0),t.add(r.pod.uid),ve.isOpenFor(r.pod.uid)&&ve.show(r.pod)}n&&Pt.rebuildNamespaceBubbles(ri,le.pods.values());const s=new Map;if(e)for(const r of le.pods.values())Pt.upsertPod(r,s),ve.isOpenFor(r.uid)&&ve.show(r);else for(const r of t){const o=le.pods.get(r);o&&Pt.upsertPod(o,s)}document.getElementById("pod-count").textContent=`${le.pods.size} pods`,$a.trim().length>0?(Pt.setFilter(Fh,!0,le.pods),sn.setCount(Pt.countMatched(),le.pods.size,!0)):sn.setCount(0,le.pods.size,!1),!_a&&le.pods.size&&(Pt.showOverview(),_a=!0),ui(),kh()}function Yv(i){const t=new Map;for(const e of i)t.set(e.namespace,(t.get(e.namespace)??0)+1);return t}function Vl(i){ri.set(i,(ri.get(i)??0)+1)}function Gl(i){const t=(ri.get(i)??0)-1;t>0?ri.set(i,t):ri.delete(i)}function kh(){const i=document.getElementById("empty-state"),t=document.getElementById("empty-msg");if(le.pods.size>0){i.classList.add("hidden"),i.style.display="none";return}i.style.display="",i.classList.remove("hidden"),t.textContent=Lr?"No pods to show in this context. Once workloads are created they will swim in.":"Connecting to your cluster…"}const Hh=document.createElement("div");Hh.className="crosshair";document.body.appendChild(Hh);function Ir(i,t){const e=Math.max(24,Math.min(window.innerWidth-24,i)),n=Math.max(52,Math.min(window.innerHeight-56,t));document.body.style.setProperty("--aim-x",`${e}px`),document.body.style.setProperty("--aim-y",`${n}px`),Pt.setAimClientPoint(e,n)}Ir(window.innerWidth/2,window.innerHeight/2);window.addEventListener("pointermove",i=>{Pt.isDiving||Ir(i.clientX,i.clientY)});window.addEventListener("pointerdown",i=>{i.target!==Nh||i.button!==0||!Ki||!Pt.isDiving||!Lr||!Dr||pn.isOpen||sn.isOpen||ve.isOpen||wn.open||(Ir(window.innerWidth/2,window.innerHeight/2),i.preventDefault(),i.stopPropagation(),Pt.fireAttack())},!0);window.__kubeaquarium={get fps(){return Math.round(Pt.fpsAvg)},get pods(){return le.pods.size},get matched(){return Pt.countMatched()},get attackMode(){return Ki},get diveMode(){return Pt.isDiving},get projectiles(){return Pt.projectileCount},get lastAttackHitUid(){return tc},submarineDebug(){return Pt.getSubmarineDebug()},slotsDebug(){return Pt.getSlotsDebug()},navigationDebug(){return Pt.getNavigationDebug()},frameMetrics(){return Pt.getFrameMetrics()},pause(){Pt.paused=!0},resume(){Pt.paused=!1}};window.render_game_to_text=()=>JSON.stringify({mode:Pt.isDiving?"dive":"orbit",attackMode:Ki,pods:le.pods.size,fps:Math.round(Pt.fpsAvg),projectiles:Pt.projectileCount,lastAttackHitUid:tc,aim:{x:getComputedStyle(document.body).getPropertyValue("--aim-x").trim()||"50vw",y:getComputedStyle(document.body).getPropertyValue("--aim-y").trim()||"50vh"}});console.log("[kubeaquarium] ready");
