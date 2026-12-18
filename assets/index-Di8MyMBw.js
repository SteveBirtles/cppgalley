(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Pa="172",Th=0,ja=1,Ah=2,Cl=1,Pl=2,Pn=3,On=0,Ie=1,_e=2,ei=0,ns=1,Oo=2,Qa=3,tc=4,Rh=5,xi=100,Ch=101,Ph=102,Lh=103,Ih=104,Dh=200,Uh=201,Nh=202,Fh=203,zo=204,Bo=205,Oh=206,zh=207,Bh=208,kh=209,Hh=210,Vh=211,Gh=212,Wh=213,Xh=214,ko=0,Ho=1,Vo=2,rs=3,Go=4,Wo=5,Xo=6,qo=7,Ll=0,qh=1,$h=2,ni=0,Yh=1,Zh=2,Jh=3,Kh=4,jh=5,Qh=6,Il=7,Dl=300,os=301,as=302,$o=303,Yo=304,Br=306,cs=1e3,yi=1001,Zo=1002,Je=1003,tu=1004,Zs=1005,pn=1006,Yr=1007,_n=1008,zn=1009,Ul=1010,Nl=1011,Ns=1012,La=1013,Ei=1014,vn=1015,Vs=1016,Ia=1017,Da=1018,ls=1020,Fl=35902,Ol=1021,zl=1022,nn=1023,Bl=1024,kl=1025,is=1026,hs=1027,Ua=1028,Na=1029,Hl=1030,Fa=1031,Oa=1033,br=33776,Tr=33777,Ar=33778,Rr=33779,Jo=35840,Ko=35841,jo=35842,Qo=35843,ta=36196,ea=37492,na=37496,ia=37808,sa=37809,ra=37810,oa=37811,aa=37812,ca=37813,la=37814,ha=37815,ua=37816,fa=37817,da=37818,pa=37819,ma=37820,ga=37821,Cr=36492,xa=36494,_a=36495,Vl=36283,va=36284,ya=36285,Ma=36286,eu=3200,nu=3201,Gl=0,iu=1,jn="",pe="srgb",us="srgb-linear",Ur="linear",ae="srgb",Li=7680,ec=519,su=512,ru=513,ou=514,Wl=515,au=516,cu=517,lu=518,hu=519,nc=35044,ic="300 es",In=2e3,Nr=2001;class ps{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let sc=1234567;const Cs=Math.PI/180,Fs=180/Math.PI;function Ri(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[i&255]+Pe[i>>8&255]+Pe[i>>16&255]+Pe[i>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function za(i,t){return(i%t+t)%t}function uu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function fu(i,t,e){return i!==t?(e-i)/(t-i):0}function Ps(i,t,e){return(1-e)*i+e*t}function du(i,t,e,n){return Ps(i,t,1-Math.exp(-e*n))}function pu(i,t=1){return t-Math.abs(za(i,t*2)-t)}function mu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function gu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function xu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function _u(i,t){return i+Math.random()*(t-i)}function vu(i){return i*(.5-Math.random())}function yu(i){i!==void 0&&(sc=i);let t=sc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Mu(i){return i*Cs}function Su(i){return i*Fs}function wu(i){return(i&i-1)===0&&i!==0}function Eu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function bu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tu(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ki(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Qn={DEG2RAD:Cs,RAD2DEG:Fs,generateUUID:Ri,clamp:Jt,euclideanModulo:za,mapLinear:uu,inverseLerp:fu,lerp:Ps,damp:du,pingpong:pu,smoothstep:mu,smootherstep:gu,randInt:xu,randFloat:_u,randFloatSpread:vu,seededRandom:yu,degToRad:Mu,radToDeg:Su,isPowerOfTwo:wu,ceilPowerOfTwo:Eu,floorPowerOfTwo:bu,setQuaternionFromProperEuler:Tu,normalize:Ne,denormalize:Ki};class lt{constructor(t=0,e=0){lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,n,s,r,o,a,l,c){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],_=s[0],x=s[3],p=s[6],y=s[1],g=s[4],v=s[7],S=s[2],E=s[5],b=s[8];return r[0]=o*_+a*y+l*S,r[3]=o*x+a*g+l*E,r[6]=o*p+a*v+l*b,r[1]=c*_+u*y+h*S,r[4]=c*x+u*g+h*E,r[7]=c*p+u*v+h*b,r[2]=d*_+f*y+m*S,r[5]=d*x+f*g+m*E,r[8]=d*p+f*v+m*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,m=e*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=h*_,t[1]=(s*c-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Zr.makeScale(t,e)),this}rotate(t){return this.premultiply(Zr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Zr=new qt;function Xl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Au(){const i=Os("canvas");return i.style.display="block",i}const rc={};function ji(i){i in rc||(rc[i]=!0,console.warn(i))}function Ru(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Cu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Pu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const oc=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ac=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lu(){const i={enabled:!0,workingColorSpace:us,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(s.r=Un(s.r),s.g=Un(s.g),s.b=Un(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?Ur:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[us]:{primaries:t,whitePoint:n,transfer:Ur,toXYZ:oc,fromXYZ:ac,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pe},outputColorSpaceConfig:{drawingBufferColorSpace:pe}},[pe]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:oc,fromXYZ:ac,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pe}}}),i}const ne=Lu();function Un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ii;class Iu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ii===void 0&&(Ii=Os("canvas")),Ii.width=t.width,Ii.height=t.height;const n=Ii.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ii}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Os("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Un(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Un(e[n]/255)*255):e[n]=Un(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Du=0;class ql{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=Ri(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jr(s[o].image)):r.push(Jr(s[o]))}else r=Jr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Jr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Iu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Uu=0;class Re extends ps{constructor(t=Re.DEFAULT_IMAGE,e=Re.DEFAULT_MAPPING,n=yi,s=yi,r=pn,o=_n,a=nn,l=zn,c=Re.DEFAULT_ANISOTROPY,u=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=Ri(),this.name="",this.source=new ql(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case cs:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case Zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case cs:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case Zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Re.DEFAULT_IMAGE=null;Re.DEFAULT_MAPPING=Dl;Re.DEFAULT_ANISOTROPY=1;class ce{constructor(t=0,e=0,n=0,s=1){ce.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],_=l[2],x=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(m+x)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const g=(c+1)/2,v=(f+1)/2,S=(p+1)/2,E=(u+d)/4,b=(h+_)/4,A=(m+x)/4;return g>v&&g>S?g<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(g),s=E/n,r=b/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=A/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=b/r,s=A/r),this.set(n,s,r,e),this}let y=Math.sqrt((x-m)*(x-m)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(x-m)/y,this.y=(h-_)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nu extends ps{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Re(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new ql(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bi extends Nu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class $l extends Re{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fu extends Re{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(h!==_||l!==d||c!==f||u!==m){let x=1-a;const p=l*d+c*f+u*m+h*_,y=p>=0?1:-1,g=1-p*p;if(g>Number.EPSILON){const S=Math.sqrt(g),E=Math.atan2(S,p*y);x=Math.sin(x*E)/S,a=Math.sin(a*E)/S}const v=a*y;if(l=l*x+d*v,c=c*x+f*v,u=u*x+m*v,h=h*x+_*v,x===1-a){const S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+u*h+l*f-c*d,t[e+1]=l*m+u*d+c*h-a*f,t[e+2]=c*m+u*f+a*d-l*h,t[e+3]=u*m-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kr.copy(this).projectOnVector(t),this.sub(Kr)}reflect(t){return this.sub(Kr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Kr=new I,cc=new mn;class kn{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hn):hn.fromBufferAttribute(r,o),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Js.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Js.copy(n.boundingBox)),Js.applyMatrix4(t.matrixWorld),this.union(Js)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_s),Ks.subVectors(this.max,_s),Di.subVectors(t.a,_s),Ui.subVectors(t.b,_s),Ni.subVectors(t.c,_s),Gn.subVectors(Ui,Di),Wn.subVectors(Ni,Ui),ai.subVectors(Di,Ni);let e=[0,-Gn.z,Gn.y,0,-Wn.z,Wn.y,0,-ai.z,ai.y,Gn.z,0,-Gn.x,Wn.z,0,-Wn.x,ai.z,0,-ai.x,-Gn.y,Gn.x,0,-Wn.y,Wn.x,0,-ai.y,ai.x,0];return!jr(e,Di,Ui,Ni,Ks)||(e=[1,0,0,0,1,0,0,0,1],!jr(e,Di,Ui,Ni,Ks))?!1:(js.crossVectors(Gn,Wn),e=[js.x,js.y,js.z],jr(e,Di,Ui,Ni,Ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const bn=[new I,new I,new I,new I,new I,new I,new I,new I],hn=new I,Js=new kn,Di=new I,Ui=new I,Ni=new I,Gn=new I,Wn=new I,ai=new I,_s=new I,Ks=new I,js=new I,ci=new I;function jr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ci.fromArray(i,r);const a=s.x*Math.abs(ci.x)+s.y*Math.abs(ci.y)+s.z*Math.abs(ci.z),l=t.dot(ci),c=e.dot(ci),u=n.dot(ci);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Ou=new kn,vs=new I,Qr=new I;class Gs{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ou.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);const e=vs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(Qr)),this.expandByPoint(vs.copy(t.center).sub(Qr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Tn=new I,to=new I,Qs=new I,Xn=new I,eo=new I,tr=new I,no=new I;class Pr{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){to.copy(t).add(e).multiplyScalar(.5),Qs.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(to);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Qs),a=Xn.dot(this.direction),l=-Xn.dot(Qs),c=Xn.lengthSq(),u=Math.abs(1-o*o);let h,d,f,m;if(u>0)if(h=o*l-a,d=o*a-l,m=r*u,h>=0)if(d>=-m)if(d<=m){const _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(to).addScaledVector(Qs,d),f}intersectSphere(t,e){Tn.subVectors(t.center,this.origin);const n=Tn.dot(this.direction),s=Tn.dot(Tn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,s,r){eo.subVectors(e,t),tr.subVectors(n,t),no.crossVectors(eo,tr);let o=this.direction.dot(no),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xn.subVectors(this.origin,t);const l=a*this.direction.dot(tr.crossVectors(Xn,tr));if(l<0)return null;const c=a*this.direction.dot(eo.cross(Xn));if(c<0||l+c>o)return null;const u=-a*Xn.dot(no);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,s,r,o,a,l,c,u,h,d,f,m,_,x){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,f,m,_,x)}set(t,e,n,s,r,o,a,l,c,u,h,d,f,m,_,x){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Fi.setFromMatrixColumn(t,0).length(),r=1/Fi.setFromMatrixColumn(t,1).length(),o=1/Fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=o*u,f=o*h,m=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+m*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*u,f=l*h,m=c*u,_=c*h;e[0]=d+_*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-m,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*u,f=l*h,m=c*u,_=c*h;e[0]=d-_*a,e[4]=-o*h,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*u,f=o*h,m=a*u,_=a*h;e[0]=l*u,e[4]=m*c-f,e[8]=d*c+_,e[1]=l*h,e[5]=_*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*u,e[4]=_-d*h,e[8]=m*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+m,e[10]=d-_*h}else if(t.order==="XZY"){const d=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+_,e[5]=o*u,e[9]=f*h-m,e[2]=m*h-f,e[6]=a*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zu,t,Bu)}lookAt(t,e,n){const s=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),qn.crossVectors(n,$e),qn.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),qn.crossVectors(n,$e)),qn.normalize(),er.crossVectors($e,qn),s[0]=qn.x,s[4]=er.x,s[8]=$e.x,s[1]=qn.y,s[5]=er.y,s[9]=$e.y,s[2]=qn.z,s[6]=er.z,s[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],_=n[6],x=n[10],p=n[14],y=n[3],g=n[7],v=n[11],S=n[15],E=s[0],b=s[4],A=s[8],w=s[12],M=s[1],T=s[5],z=s[9],k=s[13],V=s[2],W=s[6],q=s[10],R=s[14],N=s[3],P=s[7],U=s[11],B=s[15];return r[0]=o*E+a*M+l*V+c*N,r[4]=o*b+a*T+l*W+c*P,r[8]=o*A+a*z+l*q+c*U,r[12]=o*w+a*k+l*R+c*B,r[1]=u*E+h*M+d*V+f*N,r[5]=u*b+h*T+d*W+f*P,r[9]=u*A+h*z+d*q+f*U,r[13]=u*w+h*k+d*R+f*B,r[2]=m*E+_*M+x*V+p*N,r[6]=m*b+_*T+x*W+p*P,r[10]=m*A+_*z+x*q+p*U,r[14]=m*w+_*k+x*R+p*B,r[3]=y*E+g*M+v*V+S*N,r[7]=y*b+g*T+v*W+S*P,r[11]=y*A+g*z+v*q+S*U,r[15]=y*w+g*k+v*R+S*B,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],m=t[3],_=t[7],x=t[11],p=t[15];return m*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+_*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+x*(+e*c*h-e*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-e*l*h+e*a*d+s*o*h-n*o*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],m=t[12],_=t[13],x=t[14],p=t[15],y=h*x*c-_*d*c+_*l*f-a*x*f-h*l*p+a*d*p,g=m*d*c-u*x*c-m*l*f+o*x*f+u*l*p-o*d*p,v=u*_*c-m*h*c+m*a*f-o*_*f-u*a*p+o*h*p,S=m*h*l-u*_*l-m*a*d+o*_*d+u*a*x-o*h*x,E=e*y+n*g+s*v+r*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/E;return t[0]=y*b,t[1]=(_*d*r-h*x*r-_*s*f+n*x*f+h*s*p-n*d*p)*b,t[2]=(a*x*r-_*l*r+_*s*c-n*x*c-a*s*p+n*l*p)*b,t[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*b,t[4]=g*b,t[5]=(u*x*r-m*d*r+m*s*f-e*x*f-u*s*p+e*d*p)*b,t[6]=(m*l*r-o*x*r-m*s*c+e*x*c+o*s*p-e*l*p)*b,t[7]=(o*d*r-u*l*r+u*s*c-e*d*c-o*s*f+e*l*f)*b,t[8]=v*b,t[9]=(m*h*r-u*_*r-m*n*f+e*_*f+u*n*p-e*h*p)*b,t[10]=(o*_*r-m*a*r+m*n*c-e*_*c-o*n*p+e*a*p)*b,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*f-e*a*f)*b,t[12]=S*b,t[13]=(u*_*s-m*h*s+m*n*d-e*_*d-u*n*x+e*h*x)*b,t[14]=(m*a*s-o*_*s-m*n*l+e*_*l+o*n*x-e*a*x)*b,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*d+e*a*d)*b,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,m=r*h,_=o*u,x=o*h,p=a*h,y=l*c,g=l*u,v=l*h,S=n.x,E=n.y,b=n.z;return s[0]=(1-(_+p))*S,s[1]=(f+v)*S,s[2]=(m-g)*S,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(d+p))*E,s[6]=(x+y)*E,s[7]=0,s[8]=(m+g)*b,s[9]=(x-y)*b,s[10]=(1-(d+_))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Fi.set(s[0],s[1],s[2]).length();const o=Fi.set(s[4],s[5],s[6]).length(),a=Fi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],un.copy(this);const c=1/r,u=1/o,h=1/a;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=u,un.elements[5]*=u,un.elements[6]*=u,un.elements[8]*=h,un.elements[9]*=h,un.elements[10]*=h,e.setFromRotationMatrix(un),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=In){const l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s);let f,m;if(a===In)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Nr)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=In){const l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(o-r),d=(e+t)*c,f=(n+s)*u;let m,_;if(a===In)m=(o+r)*h,_=-2*h;else if(a===Nr)m=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Fi=new I,un=new le,zu=new I(0,0,0),Bu=new I(1,1,1),qn=new I,er=new I,$e=new I,lc=new le,hc=new mn;class Ke{constructor(t=0,e=0,n=0,s=Ke.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hc.setFromEuler(this),this.setFromQuaternion(hc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ke.DEFAULT_ORDER="XYZ";class Yl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ku=0;const uc=new I,Oi=new mn,An=new le,nr=new I,ys=new I,Hu=new I,Vu=new mn,fc=new I(1,0,0),dc=new I(0,1,0),pc=new I(0,0,1),mc={type:"added"},Gu={type:"removed"},zi={type:"childadded",child:null},io={type:"childremoved",child:null};class Ce extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DEFAULT_UP.clone();const t=new I,e=new Ke,n=new mn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new qt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.premultiply(Oi),this}rotateX(t){return this.rotateOnAxis(fc,t)}rotateY(t){return this.rotateOnAxis(dc,t)}rotateZ(t){return this.rotateOnAxis(pc,t)}translateOnAxis(t,e){return uc.copy(t).applyQuaternion(this.quaternion),this.position.add(uc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fc,t)}translateY(t){return this.translateOnAxis(dc,t)}translateZ(t){return this.translateOnAxis(pc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?nr.copy(t):nr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(ys,nr,this.up):An.lookAt(nr,ys,this.up),this.quaternion.setFromRotationMatrix(An),s&&(An.extractRotation(s.matrixWorld),Oi.setFromRotationMatrix(An),this.quaternion.premultiply(Oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mc),zi.child=t,this.dispatchEvent(zi),zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gu),io.child=t,this.dispatchEvent(io),io.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mc),zi.child=t,this.dispatchEvent(zi),zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,Hu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,Vu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ce.DEFAULT_UP=new I(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fn=new I,Rn=new I,so=new I,Cn=new I,Bi=new I,ki=new I,gc=new I,ro=new I,oo=new I,ao=new I,co=new ce,lo=new ce,ho=new ce;class dn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fn.subVectors(t,e),s.cross(fn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fn.subVectors(s,e),Rn.subVectors(n,e),so.subVectors(t,e);const o=fn.dot(fn),a=fn.dot(Rn),l=fn.dot(so),c=Rn.dot(Rn),u=Rn.dot(so),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-a*u)*d,m=(o*u-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Cn.x),l.addScaledVector(o,Cn.y),l.addScaledVector(a,Cn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return co.setScalar(0),lo.setScalar(0),ho.setScalar(0),co.fromBufferAttribute(t,e),lo.fromBufferAttribute(t,n),ho.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(co,r.x),o.addScaledVector(lo,r.y),o.addScaledVector(ho,r.z),o}static isFrontFacing(t,e,n,s){return fn.subVectors(n,e),Rn.subVectors(t,e),fn.cross(Rn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),fn.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return dn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Bi.subVectors(s,n),ki.subVectors(r,n),ro.subVectors(t,n);const l=Bi.dot(ro),c=ki.dot(ro);if(l<=0&&c<=0)return e.copy(n);oo.subVectors(t,s);const u=Bi.dot(oo),h=ki.dot(oo);if(u>=0&&h<=u)return e.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Bi,o);ao.subVectors(t,r);const f=Bi.dot(ao),m=ki.dot(ao);if(m>=0&&f<=m)return e.copy(r);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(ki,a);const x=u*m-f*h;if(x<=0&&h-u>=0&&f-m>=0)return gc.subVectors(r,s),a=(h-u)/(h-u+(f-m)),e.copy(s).addScaledVector(gc,a);const p=1/(x+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Bi,o).addScaledVector(ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Zl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},ir={h:0,s:0,l:0};function uo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=za(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=uo(o,r,t+1/3),this.g=uo(o,r,t),this.b=uo(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pe){const n=Zl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pe){return ne.fromWorkingColorSpace(Le.copy(this),t),Math.round(Jt(Le.r*255,0,255))*65536+Math.round(Jt(Le.g*255,0,255))*256+Math.round(Jt(Le.b*255,0,255))}getHexString(t=pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Le.copy(this),e);const n=Le.r,s=Le.g,r=Le.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=pe){ne.fromWorkingColorSpace(Le.copy(this),t);const e=Le.r,n=Le.g,s=Le.b;return t!==pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(ir);const n=Ps($n.h,ir.h,e),s=Ps($n.s,ir.s,e),r=Ps($n.l,ir.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Le=new zt;zt.NAMES=Zl;let Wu=0;class Ws extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=ns,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=Bo,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zo&&(n.blendSrc=this.blendSrc),this.blendDst!==Bo&&(n.blendDst=this.blendDst),this.blendEquation!==xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ec&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Dn extends Ws{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ye=new I,sr=new lt;class sn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nc,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sr.fromBufferAttribute(this,e),sr.applyMatrix3(t),this.setXY(e,sr.x,sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nc&&(t.usage=this.usage),t}}class Jl extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Kl extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ut extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Xu=0;const tn=new le,fo=new Ce,Hi=new I,Ye=new kn,Ms=new kn,be=new I;class ue extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xl(t)?Kl:Jl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return fo.lookAt(t),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ut(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ms.setFromBufferAttribute(a),this.morphTargetsRelative?(be.addVectors(Ye.min,Ms.min),Ye.expandByPoint(be),be.addVectors(Ye.max,Ms.max),Ye.expandByPoint(be)):(Ye.expandByPoint(Ms.min),Ye.expandByPoint(Ms.max))}Ye.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(be));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)be.fromBufferAttribute(a,c),l&&(Hi.fromBufferAttribute(t,c),be.add(Hi)),s=Math.max(s,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new I,l[A]=new I;const c=new I,u=new I,h=new I,d=new lt,f=new lt,m=new lt,_=new I,x=new I;function p(A,w,M){c.fromBufferAttribute(n,A),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,M),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,M),u.sub(c),h.sub(c),f.sub(d),m.sub(d);const T=1/(f.x*m.y-m.x*f.y);isFinite(T)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(T),x.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(T),a[A].add(_),a[w].add(_),a[M].add(_),l[A].add(x),l[w].add(x),l[M].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,w=y.length;A<w;++A){const M=y[A],T=M.start,z=M.count;for(let k=T,V=T+z;k<V;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const g=new I,v=new I,S=new I,E=new I;function b(A){S.fromBufferAttribute(s,A),E.copy(S);const w=a[A];g.copy(w),g.sub(S.multiplyScalar(S.dot(w))).normalize(),v.crossVectors(E,w);const T=v.dot(l[A])<0?-1:1;o.setXYZW(A,g.x,g.y,g.z,T)}for(let A=0,w=y.length;A<w;++A){const M=y[A],T=M.start,z=M.count;for(let k=T,V=T+z;k<V;k+=3)b(t.getX(k+0)),b(t.getX(k+1)),b(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,u=new I,h=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,x),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,m=0;for(let _=0,x=l.length;_<x;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new sn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ue,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xc=new le,li=new Pr,rr=new Gs,_c=new I,or=new I,ar=new I,cr=new I,po=new I,lr=new I,vc=new I,hr=new I;class $t extends Ce{constructor(t=new ue,e=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){lr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(po.fromBufferAttribute(h,t),o?lr.addScaledVector(po,u):lr.addScaledVector(po.sub(e),u))}e.add(lr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(r),li.copy(t.ray).recast(t.near),!(rr.containsPoint(li.origin)===!1&&(li.intersectSphere(rr,_c)===null||li.origin.distanceToSquared(_c)>(t.far-t.near)**2))&&(xc.copy(r).invert(),li.copy(t.ray).applyMatrix4(xc),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,li)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const x=d[m],p=o[x.materialIndex],y=Math.max(x.start,f.start),g=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let v=y,S=g;v<S;v+=3){const E=a.getX(v),b=a.getX(v+1),A=a.getX(v+2);s=ur(this,p,t,n,c,u,h,E,b,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let x=m,p=_;x<p;x+=3){const y=a.getX(x),g=a.getX(x+1),v=a.getX(x+2);s=ur(this,o,t,n,c,u,h,y,g,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const x=d[m],p=o[x.materialIndex],y=Math.max(x.start,f.start),g=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let v=y,S=g;v<S;v+=3){const E=v,b=v+1,A=v+2;s=ur(this,p,t,n,c,u,h,E,b,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let x=m,p=_;x<p;x+=3){const y=x,g=x+1,v=x+2;s=ur(this,o,t,n,c,u,h,y,g,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}}function qu(i,t,e,n,s,r,o,a){let l;if(t.side===Ie?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===On,a),l===null)return null;hr.copy(a),hr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(hr);return c<e.near||c>e.far?null:{distance:c,point:hr.clone(),object:i}}function ur(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,or),i.getVertexPosition(l,ar),i.getVertexPosition(c,cr);const u=qu(i,t,e,n,or,ar,cr,vc);if(u){const h=new I;dn.getBarycoord(vc,or,ar,cr,h),s&&(u.uv=dn.getInterpolatedAttribute(s,a,l,c,h,new lt)),r&&(u.uv1=dn.getInterpolatedAttribute(r,a,l,c,h,new lt)),o&&(u.normal=dn.getInterpolatedAttribute(o,a,l,c,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new I,materialIndex:0};dn.getNormal(or,ar,cr,d.normal),u.face=d,u.barycoord=h}return u}class ke extends ue{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(h,2));function m(_,x,p,y,g,v,S,E,b,A,w){const M=v/b,T=S/A,z=v/2,k=S/2,V=E/2,W=b+1,q=A+1;let R=0,N=0;const P=new I;for(let U=0;U<q;U++){const B=U*T-k;for(let H=0;H<W;H++){const $=H*M-z;P[_]=$*y,P[x]=B*g,P[p]=V,c.push(P.x,P.y,P.z),P[_]=0,P[x]=0,P[p]=E>0?1:-1,u.push(P.x,P.y,P.z),h.push(H/b),h.push(1-U/A),R+=1}}for(let U=0;U<A;U++)for(let B=0;B<b;B++){const H=d+B+W*U,$=d+B+W*(U+1),G=d+(B+1)+W*(U+1),X=d+(B+1)+W*U;l.push(H,$,X),l.push($,G,X),N+=6}a.addGroup(f,N,w),f+=N,d+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function fs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Oe(i){const t={};for(let e=0;e<i.length;e++){const n=fs(i[e]);for(const s in n)t[s]=n[s]}return t}function $u(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const Yu={clone:fs,merge:Oe};var Zu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ju=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bn extends Ws{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zu,this.fragmentShader=Ju,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=$u(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ql extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=In}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Yn=new I,yc=new lt,Mc=new lt;class Ze extends Ql{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,yc,Mc),e.subVectors(Mc,yc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Cs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Vi=-90,Gi=1;class Ku extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ze(Vi,Gi,t,e);s.layers=this.layers,this.add(s);const r=new Ze(Vi,Gi,t,e);r.layers=this.layers,this.add(r);const o=new Ze(Vi,Gi,t,e);o.layers=this.layers,this.add(o);const a=new Ze(Vi,Gi,t,e);a.layers=this.layers,this.add(a);const l=new Ze(Vi,Gi,t,e);l.layers=this.layers,this.add(l);const c=new Ze(Vi,Gi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class th extends Re{constructor(t,e,n,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:os,super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ju extends bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new th(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ie,blending:ei});r.uniforms.tEquirect.value=e;const o=new $t(s,r),a=e.minFilter;return e.minFilter===_n&&(e.minFilter=pn),new Ku(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Ba{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new Ba(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class eh extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ke,this.environmentIntensity=1,this.environmentRotation=new Ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class kr extends Re{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Je,u=Je,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sc extends sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wi=new le,wc=new le,fr=[],Ec=new kn,Qu=new le,Ss=new $t,ws=new Gs;class Xi extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),Ec.copy(t.boundingBox).applyMatrix4(Wi),this.boundingBox.union(Ec)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),ws.copy(t.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),t.ray.intersectsSphere(ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wi),wc.multiplyMatrices(n,Wi),Ss.matrixWorld=wc,Ss.raycast(t,fr);for(let o=0,a=fr.length;o<a;o++){const l=fr[o];l.instanceId=r,l.object=this,e.push(l)}fr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Sc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new kr(new Float32Array(s*this.count),s,this.count,Ua,vn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const mo=new I,tf=new I,ef=new qt;class Jn{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=mo.subVectors(n,e).cross(tf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(mo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ef.getNormalMatrix(t),s=this.coplanarPoint(mo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hi=new Gs,dr=new I;class ka{constructor(t=new Jn,e=new Jn,n=new Jn,s=new Jn,r=new Jn,o=new Jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],m=s[9],_=s[10],x=s[11],p=s[12],y=s[13],g=s[14],v=s[15];if(n[0].setComponents(l-r,d-c,x-f,v-p).normalize(),n[1].setComponents(l+r,d+c,x+f,v+p).normalize(),n[2].setComponents(l+o,d+u,x+m,v+y).normalize(),n[3].setComponents(l-o,d-u,x-m,v-y).normalize(),n[4].setComponents(l-a,d-h,x-_,v-g).normalize(),e===In)n[5].setComponents(l+a,d+h,x+_,v+g).normalize();else if(e===Nr)n[5].setComponents(a,h,_,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(t){return hi.center.set(0,0,0),hi.radius=.7071067811865476,hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(dr.x=s.normal.x>0?t.max.x:t.min.x,dr.y=s.normal.y>0?t.max.y:t.min.y,dr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(dr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class re extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}class si extends Re{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nh extends Re{constructor(t,e,n,s,r,o,a,l,c,u=is){if(u!==is&&u!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===is&&(n=Ei),n===void 0&&u===hs&&(n=ls),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Je,this.minFilter=l!==void 0?l:Je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Mn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new lt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,s=[],r=[],o=[],a=new I,l=new le;for(let f=0;f<=t;f++){const m=f/t;s[f]=this.getTangentAt(m,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Jt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ha extends Mn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new lt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class nf extends Ha{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Va(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const pr=new I,go=new Va,xo=new Va,_o=new Va;class Sa extends Mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(pr.subVectors(s[0],s[1]).add(s[0]),c=pr);const h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(pr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=pr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),m<1e-4&&(m=_),x<1e-4&&(x=_),go.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,_,x),xo.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,_,x),_o.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,_,x)}else this.curveType==="catmullrom"&&(go.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),xo.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),_o.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(go.calc(l),xo.calc(l),_o.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function bc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function sf(i,t){const e=1-i;return e*e*t}function rf(i,t){return 2*(1-i)*i*t}function of(i,t){return i*i*t}function Ls(i,t,e,n){return sf(i,t)+rf(i,e)+of(i,n)}function af(i,t){const e=1-i;return e*e*e*t}function cf(i,t){const e=1-i;return 3*e*e*i*t}function lf(i,t){return 3*(1-i)*i*i*t}function hf(i,t){return i*i*i*t}function Is(i,t,e,n,s){return af(i,t)+cf(i,e)+lf(i,n)+hf(i,s)}class ih extends Mn{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Is(t,s.x,r.x,o.x,a.x),Is(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class uf extends Mn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Is(t,s.x,r.x,o.x,a.x),Is(t,s.y,r.y,o.y,a.y),Is(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sh extends Mn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ff extends Mn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rh extends Mn{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ls(t,s.x,r.x,o.x),Ls(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class oh extends Mn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ls(t,s.x,r.x,o.x),Ls(t,s.y,r.y,o.y),Ls(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ah extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(bc(a,l.x,c.x,u.x,h.x),bc(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new lt().fromArray(s))}return this}}var Fr=Object.freeze({__proto__:null,ArcCurve:nf,CatmullRomCurve3:Sa,CubicBezierCurve:ih,CubicBezierCurve3:uf,EllipseCurve:Ha,LineCurve:sh,LineCurve3:ff,QuadraticBezierCurve:rh,QuadraticBezierCurve3:oh,SplineCurve:ah});class df extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Fr[s.type]().fromJSON(s))}return this}}class ii extends df{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new sh(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new rh(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new ih(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ah(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Ha(t,e,n,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ti extends ue{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Jt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/e,h=new I,d=new lt,f=new I,m=new I,_=new I;let x=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:x=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-x,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:x=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-x,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let y=0;y<=e;y++){const g=n+y*u*s,v=Math.sin(g),S=Math.cos(g);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*v,h.y=t[E].y,h.z=t[E].x*S,o.push(h.x,h.y,h.z),d.x=y/e,d.y=E/(t.length-1),a.push(d.x,d.y);const b=l[3*E+0]*v,A=l[3*E+1],w=l[3*E+0]*S;c.push(b,A,w)}}for(let y=0;y<e;y++)for(let g=0;g<t.length-1;g++){const v=g+y*t.length,S=v,E=v+t.length,b=v+t.length+1,A=v+1;r.push(S,E,A),r.push(b,A,E)}this.setIndex(r),this.setAttribute("position",new Ut(o,3)),this.setAttribute("uv",new Ut(a,2)),this.setAttribute("normal",new Ut(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ti(t.points,t.segments,t.phiStart,t.phiLength)}}class zs extends ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new I,u=new lt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(a,3)),this.setAttribute("uv",new Ut(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class rn extends ue{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let m=0;const _=[],x=n/2;let p=0;y(),o===!1&&(t>0&&g(!0),e>0&&g(!1)),this.setIndex(u),this.setAttribute("position",new Ut(h,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(f,2));function y(){const v=new I,S=new I;let E=0;const b=(e-t)/n;for(let A=0;A<=r;A++){const w=[],M=A/r,T=M*(e-t)+t;for(let z=0;z<=s;z++){const k=z/s,V=k*l+a,W=Math.sin(V),q=Math.cos(V);S.x=T*W,S.y=-M*n+x,S.z=T*q,h.push(S.x,S.y,S.z),v.set(W,b,q).normalize(),d.push(v.x,v.y,v.z),f.push(k,1-M),w.push(m++)}_.push(w)}for(let A=0;A<s;A++)for(let w=0;w<r;w++){const M=_[w][A],T=_[w+1][A],z=_[w+1][A+1],k=_[w][A+1];(t>0||w!==0)&&(u.push(M,T,k),E+=3),(e>0||w!==r-1)&&(u.push(T,z,k),E+=3)}c.addGroup(p,E,0),p+=E}function g(v){const S=m,E=new lt,b=new I;let A=0;const w=v===!0?t:e,M=v===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,x*M,0),d.push(0,M,0),f.push(.5,.5),m++;const T=m;for(let z=0;z<=s;z++){const V=z/s*l+a,W=Math.cos(V),q=Math.sin(V);b.x=w*q,b.y=x*M,b.z=w*W,h.push(b.x,b.y,b.z),d.push(0,M,0),E.x=W*.5+.5,E.y=q*.5*M+.5,f.push(E.x,E.y),m++}for(let z=0;z<s;z++){const k=S+z,V=T+z;v===!0?u.push(V,V+1,k):u.push(V+1,V,k),A+=3}c.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ga extends ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(r.slice(),3)),this.setAttribute("uv",new Ut(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const g=new I,v=new I,S=new I;for(let E=0;E<e.length;E+=3)f(e[E+0],g),f(e[E+1],v),f(e[E+2],S),l(g,v,S,y)}function l(y,g,v,S){const E=S+1,b=[];for(let A=0;A<=E;A++){b[A]=[];const w=y.clone().lerp(v,A/E),M=g.clone().lerp(v,A/E),T=E-A;for(let z=0;z<=T;z++)z===0&&A===E?b[A][z]=w:b[A][z]=w.clone().lerp(M,z/T)}for(let A=0;A<E;A++)for(let w=0;w<2*(E-A)-1;w++){const M=Math.floor(w/2);w%2===0?(d(b[A][M+1]),d(b[A+1][M]),d(b[A][M])):(d(b[A][M+1]),d(b[A+1][M+1]),d(b[A+1][M]))}}function c(y){const g=new I;for(let v=0;v<r.length;v+=3)g.x=r[v+0],g.y=r[v+1],g.z=r[v+2],g.normalize().multiplyScalar(y),r[v+0]=g.x,r[v+1]=g.y,r[v+2]=g.z}function u(){const y=new I;for(let g=0;g<r.length;g+=3){y.x=r[g+0],y.y=r[g+1],y.z=r[g+2];const v=x(y)/2/Math.PI+.5,S=p(y)/Math.PI+.5;o.push(v,1-S)}m(),h()}function h(){for(let y=0;y<o.length;y+=6){const g=o[y+0],v=o[y+2],S=o[y+4],E=Math.max(g,v,S),b=Math.min(g,v,S);E>.9&&b<.1&&(g<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,g){const v=y*3;g.x=t[v+0],g.y=t[v+1],g.z=t[v+2]}function m(){const y=new I,g=new I,v=new I,S=new I,E=new lt,b=new lt,A=new lt;for(let w=0,M=0;w<r.length;w+=9,M+=6){y.set(r[w+0],r[w+1],r[w+2]),g.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),E.set(o[M+0],o[M+1]),b.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),S.copy(y).add(g).add(v).divideScalar(3);const T=x(S);_(E,M+0,y,T),_(b,M+2,g,T),_(A,M+4,v,T)}}function _(y,g,v,S){S<0&&y.x===1&&(o[g]=y.x-1),v.x===0&&v.z===0&&(o[g]=S/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ga(t.vertices,t.indices,t.radius,t.details)}}class Mi extends ii{constructor(t){super(t),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new ii().fromJSON(s))}return this}}const pf={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=ch(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,d,f;if(n&&(r=vf(i,t,r,e)),i.length>80*e){a=c=i[0],l=u=i[1];for(let m=e;m<s;m+=e)h=i[m],d=i[m+1],h<a&&(a=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return Bs(r,o,e,a,l,f,0),o}};function ch(i,t,e,n,s){let r,o;if(s===Pf(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Tc(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Tc(r,i[r],i[r+1],o);return o&&Hr(o,o.next)&&(Hs(o),o=o.next),o}function Ti(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Hr(e,e.next)||ge(e.prev,e,e.next)===0)){if(Hs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Bs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Ef(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?gf(i,n,s,r):mf(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Hs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=xf(Ti(i),t,e),Bs(i,t,e,n,s,r,2)):o===2&&_f(i,t,e,n,s,r):Bs(Ti(i),t,e,n,s,r,1);break}}}function mf(i){const t=i.prev,e=i,n=i.next;if(ge(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&ts(s,a,r,l,o,c,m.x,m.y)&&ge(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function gf(i,t,e,n){const s=i.prev,r=i,o=i.next;if(ge(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,m=u<h?u<d?u:d:h<d?h:d,_=a>l?a>c?a:c:l>c?l:c,x=u>h?u>d?u:d:h>d?h:d,p=wa(f,m,t,e,n),y=wa(_,x,t,e,n);let g=i.prevZ,v=i.nextZ;for(;g&&g.z>=p&&v&&v.z<=y;){if(g.x>=f&&g.x<=_&&g.y>=m&&g.y<=x&&g!==s&&g!==o&&ts(a,u,l,h,c,d,g.x,g.y)&&ge(g.prev,g,g.next)>=0||(g=g.prevZ,v.x>=f&&v.x<=_&&v.y>=m&&v.y<=x&&v!==s&&v!==o&&ts(a,u,l,h,c,d,v.x,v.y)&&ge(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;g&&g.z>=p;){if(g.x>=f&&g.x<=_&&g.y>=m&&g.y<=x&&g!==s&&g!==o&&ts(a,u,l,h,c,d,g.x,g.y)&&ge(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=x&&v!==s&&v!==o&&ts(a,u,l,h,c,d,v.x,v.y)&&ge(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function xf(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Hr(s,r)&&lh(s,n,n.next,r)&&ks(s,r)&&ks(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Hs(n),Hs(n.next),n=i=r),n=n.next}while(n!==i);return Ti(n)}function _f(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Af(o,a)){let l=hh(o,a);o=Ti(o,o.next),l=Ti(l,l.next),Bs(o,t,e,n,s,r,0),Bs(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function vf(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=ch(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Tf(c));for(s.sort(yf),r=0;r<s.length;r++)e=Mf(s[r],e);return e}function yf(i,t){return i.x-t.x}function Mf(i,t){const e=Sf(i,t);if(!e)return t;const n=hh(e,i);return Ti(n,n.next),Ti(e,e.next)}function Sf(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let u=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ts(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),ks(e,i)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&wf(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function wf(i,t){return ge(i.prev,i,t.prev)<0&&ge(t.next,i,i.next)<0}function Ef(i,t,e,n){let s=i;do s.z===0&&(s.z=wa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,bf(s)}function bf(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function wa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Tf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ts(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Af(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Rf(i,t)&&(ks(i,t)&&ks(t,i)&&Cf(i,t)&&(ge(i.prev,i,t.prev)||ge(i,t.prev,t))||Hr(i,t)&&ge(i.prev,i,i.next)>0&&ge(t.prev,t,t.next)>0)}function ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Hr(i,t){return i.x===t.x&&i.y===t.y}function lh(i,t,e,n){const s=gr(ge(i,t,e)),r=gr(ge(i,t,n)),o=gr(ge(e,n,i)),a=gr(ge(e,n,t));return!!(s!==r&&o!==a||s===0&&mr(i,e,t)||r===0&&mr(i,n,t)||o===0&&mr(e,i,n)||a===0&&mr(e,t,n))}function mr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function gr(i){return i>0?1:i<0?-1:0}function Rf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&lh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ks(i,t){return ge(i.prev,i,i.next)<0?ge(i,t,i.next)>=0&&ge(i,i.prev,t)>=0:ge(i,t,i.prev)<0||ge(i,i.next,t)<0}function Cf(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hh(i,t){const e=new Ea(i.i,i.x,i.y),n=new Ea(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Tc(i,t,e,n){const s=new Ea(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Hs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ea(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Pf(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Nn{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Nn.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Ac(t),Rc(n,t);let o=t.length;e.forEach(Ac);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Rc(n,e[l]);const a=pf.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Ac(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Rc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Or extends ue{constructor(t=new Mi([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Ut(s,3)),this.setAttribute("uv",new Ut(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Lf;let g,v=!1,S,E,b,A;p&&(g=p.getSpacedPoints(u),v=!0,d=!1,S=p.computeFrenetFrames(u,!1),E=new I,b=new I,A=new I),d||(x=0,f=0,m=0,_=0);const w=a.extractPoints(c);let M=w.shape;const T=w.holes;if(!Nn.isClockWise(M)){M=M.reverse();for(let K=0,st=T.length;K<st;K++){const D=T[K];Nn.isClockWise(D)&&(T[K]=D.reverse())}}const k=Nn.triangulateShape(M,T),V=M;for(let K=0,st=T.length;K<st;K++){const D=T[K];M=M.concat(D)}function W(K,st,D){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(st,D)}const q=M.length,R=k.length;function N(K,st,D){let _t,ht,vt;const mt=K.x-st.x,Ft=K.y-st.y,Mt=D.x-K.x,F=D.y-K.y,C=mt*mt+Ft*Ft,j=mt*F-Ft*Mt;if(Math.abs(j)>Number.EPSILON){const at=Math.sqrt(C),dt=Math.sqrt(Mt*Mt+F*F),ct=st.x-Ft/at,It=st.y+mt/at,Et=D.x-F/dt,Rt=D.y+Mt/dt,Yt=((Et-ct)*F-(Rt-It)*Mt)/(mt*F-Ft*Mt);_t=ct+mt*Yt-K.x,ht=It+Ft*Yt-K.y;const gt=_t*_t+ht*ht;if(gt<=2)return new lt(_t,ht);vt=Math.sqrt(gt/2)}else{let at=!1;mt>Number.EPSILON?Mt>Number.EPSILON&&(at=!0):mt<-Number.EPSILON?Mt<-Number.EPSILON&&(at=!0):Math.sign(Ft)===Math.sign(F)&&(at=!0),at?(_t=-Ft,ht=mt,vt=Math.sqrt(C)):(_t=mt,ht=Ft,vt=Math.sqrt(C/2))}return new lt(_t/vt,ht/vt)}const P=[];for(let K=0,st=V.length,D=st-1,_t=K+1;K<st;K++,D++,_t++)D===st&&(D=0),_t===st&&(_t=0),P[K]=N(V[K],V[D],V[_t]);const U=[];let B,H=P.concat();for(let K=0,st=T.length;K<st;K++){const D=T[K];B=[];for(let _t=0,ht=D.length,vt=ht-1,mt=_t+1;_t<ht;_t++,vt++,mt++)vt===ht&&(vt=0),mt===ht&&(mt=0),B[_t]=N(D[_t],D[vt],D[mt]);U.push(B),H=H.concat(B)}for(let K=0;K<x;K++){const st=K/x,D=f*Math.cos(st*Math.PI/2),_t=m*Math.sin(st*Math.PI/2)+_;for(let ht=0,vt=V.length;ht<vt;ht++){const mt=W(V[ht],P[ht],_t);J(mt.x,mt.y,-D)}for(let ht=0,vt=T.length;ht<vt;ht++){const mt=T[ht];B=U[ht];for(let Ft=0,Mt=mt.length;Ft<Mt;Ft++){const F=W(mt[Ft],B[Ft],_t);J(F.x,F.y,-D)}}}const $=m+_;for(let K=0;K<q;K++){const st=d?W(M[K],H[K],$):M[K];v?(b.copy(S.normals[0]).multiplyScalar(st.x),E.copy(S.binormals[0]).multiplyScalar(st.y),A.copy(g[0]).add(b).add(E),J(A.x,A.y,A.z)):J(st.x,st.y,0)}for(let K=1;K<=u;K++)for(let st=0;st<q;st++){const D=d?W(M[st],H[st],$):M[st];v?(b.copy(S.normals[K]).multiplyScalar(D.x),E.copy(S.binormals[K]).multiplyScalar(D.y),A.copy(g[K]).add(b).add(E),J(A.x,A.y,A.z)):J(D.x,D.y,h/u*K)}for(let K=x-1;K>=0;K--){const st=K/x,D=f*Math.cos(st*Math.PI/2),_t=m*Math.sin(st*Math.PI/2)+_;for(let ht=0,vt=V.length;ht<vt;ht++){const mt=W(V[ht],P[ht],_t);J(mt.x,mt.y,h+D)}for(let ht=0,vt=T.length;ht<vt;ht++){const mt=T[ht];B=U[ht];for(let Ft=0,Mt=mt.length;Ft<Mt;Ft++){const F=W(mt[Ft],B[Ft],_t);v?J(F.x,F.y+g[u-1].y,g[u-1].x+D):J(F.x,F.y,h+D)}}}G(),X();function G(){const K=s.length/3;if(d){let st=0,D=q*st;for(let _t=0;_t<R;_t++){const ht=k[_t];rt(ht[2]+D,ht[1]+D,ht[0]+D)}st=u+x*2,D=q*st;for(let _t=0;_t<R;_t++){const ht=k[_t];rt(ht[0]+D,ht[1]+D,ht[2]+D)}}else{for(let st=0;st<R;st++){const D=k[st];rt(D[2],D[1],D[0])}for(let st=0;st<R;st++){const D=k[st];rt(D[0]+q*u,D[1]+q*u,D[2]+q*u)}}n.addGroup(K,s.length/3-K,0)}function X(){const K=s.length/3;let st=0;Q(V,st),st+=V.length;for(let D=0,_t=T.length;D<_t;D++){const ht=T[D];Q(ht,st),st+=ht.length}n.addGroup(K,s.length/3-K,1)}function Q(K,st){let D=K.length;for(;--D>=0;){const _t=D;let ht=D-1;ht<0&&(ht=K.length-1);for(let vt=0,mt=u+x*2;vt<mt;vt++){const Ft=q*vt,Mt=q*(vt+1),F=st+_t+Ft,C=st+ht+Ft,j=st+ht+Mt,at=st+_t+Mt;pt(F,C,j,at)}}}function J(K,st,D){l.push(K),l.push(st),l.push(D)}function rt(K,st,D){ot(K),ot(st),ot(D);const _t=s.length/3,ht=y.generateTopUV(n,s,_t-3,_t-2,_t-1);tt(ht[0]),tt(ht[1]),tt(ht[2])}function pt(K,st,D,_t){ot(K),ot(st),ot(_t),ot(st),ot(D),ot(_t);const ht=s.length/3,vt=y.generateSideWallUV(n,s,ht-6,ht-3,ht-2,ht-1);tt(vt[0]),tt(vt[1]),tt(vt[3]),tt(vt[1]),tt(vt[2]),tt(vt[3])}function ot(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function tt(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return If(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Fr[s.type]().fromJSON(s)),new Or(n,t.options)}}const Lf={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new lt(r,o),new lt(a,l),new lt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],_=t[r*3],x=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new lt(o,1-l),new lt(c,1-h),new lt(d,1-m),new lt(_,1-p)]:[new lt(a,1-l),new lt(u,1-h),new lt(f,1-m),new lt(x,1-p)]}};function If(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Wa extends Ga{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wa(t.radius,t.detail)}}class yn extends ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,f=[],m=[],_=[],x=[];for(let p=0;p<u;p++){const y=p*d-o;for(let g=0;g<c;g++){const v=g*h-r;m.push(v,-y,0),_.push(0,0,1),x.push(g/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const g=y+c*p,v=y+c*(p+1),S=y+1+c*(p+1),E=y+1+c*p;f.push(g,v,E),f.push(v,S,E)}this.setIndex(f),this.setAttribute("position",new Ut(m,3)),this.setAttribute("normal",new Ut(_,3)),this.setAttribute("uv",new Ut(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Vr extends ue{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let h=t;const d=(e-t)/s,f=new I,m=new lt;for(let _=0;_<=s;_++){for(let x=0;x<=n;x++){const p=r+x/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,u.push(m.x,m.y)}h+=d}for(let _=0;_<s;_++){const x=_*(n+1);for(let p=0;p<n;p++){const y=p+x,g=y,v=y+n+1,S=y+n+2,E=y+1;a.push(g,v,E),a.push(v,S,E)}}this.setIndex(a),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Xa extends ue{constructor(t=new Mi([new lt(0,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ut(s,3)),this.setAttribute("normal",new Ut(r,3)),this.setAttribute("uv",new Ut(o,2));function c(u){const h=s.length/3,d=u.extractPoints(e);let f=d.shape;const m=d.holes;Nn.isClockWise(f)===!1&&(f=f.reverse());for(let x=0,p=m.length;x<p;x++){const y=m[x];Nn.isClockWise(y)===!0&&(m[x]=y.reverse())}const _=Nn.triangulateShape(f,m);for(let x=0,p=m.length;x<p;x++){const y=m[x];f=f.concat(y)}for(let x=0,p=f.length;x<p;x++){const y=f[x];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let x=0,p=_.length;x<p;x++){const y=_[x],g=y[0]+h,v=y[1]+h,S=y[2]+h;n.push(g,v,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Df(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new Xa(n,t.curveSegments)}}function Df(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class on extends ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new I,d=new I,f=[],m=[],_=[],x=[];for(let p=0;p<=n;p++){const y=[],g=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){const E=S/e;h.x=-t*Math.cos(s+E*r)*Math.sin(o+g*a),h.y=t*Math.cos(o+g*a),h.z=t*Math.sin(s+E*r)*Math.sin(o+g*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),x.push(E+v,1-g),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const g=u[p][y+1],v=u[p][y],S=u[p+1][y],E=u[p+1][y+1];(p!==0||o>0)&&f.push(g,v,E),(p!==n-1||l<Math.PI)&&f.push(v,S,E)}this.setIndex(f),this.setAttribute("position",new Ut(m,3)),this.setAttribute("normal",new Ut(_,3)),this.setAttribute("uv",new Ut(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ds extends ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new I,h=new I,d=new I;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){const _=m/s*r,x=f/n*Math.PI*2;h.x=(t+e*Math.cos(x))*Math.cos(_),h.y=(t+e*Math.cos(x))*Math.sin(_),h.z=e*Math.sin(x),a.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){const _=(s+1)*f+m-1,x=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,y=(s+1)*f+m;o.push(_,x,y),o.push(x,p,y)}this.setIndex(o),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ds(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class qa extends ue{constructor(t=new oh(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,l=new I,c=new lt;let u=new I;const h=[],d=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Ut(h,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(f,2));function _(){for(let g=0;g<e;g++)x(g);x(r===!1?e:0),y(),p()}function x(g){u=t.getPointAt(g/e,u);const v=o.normals[g],S=o.binormals[g];for(let E=0;E<=s;E++){const b=E/s*Math.PI*2,A=Math.sin(b),w=-Math.cos(b);l.x=w*v.x+A*S.x,l.y=w*v.y+A*S.y,l.z=w*v.z+A*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let g=1;g<=e;g++)for(let v=1;v<=s;v++){const S=(s+1)*(g-1)+(v-1),E=(s+1)*g+(v-1),b=(s+1)*g+v,A=(s+1)*(g-1)+v;m.push(S,E,A),m.push(E,b,A)}}function y(){for(let g=0;g<=e;g++)for(let v=0;v<=s;v++)c.x=g/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new qa(new Fr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class me extends Ws{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Uf extends Ws{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Nf extends Ws{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Cc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Ff{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null}}}const Of=new Ff;class $a{constructor(t){this.manager=t!==void 0?t:Of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}$a.DEFAULT_MATERIAL_NAME="__DEFAULT";class zf extends $a{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Cc.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=Os("img");function l(){u(),Cc.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class uh extends $a{constructor(t){super(t)}load(t,e,n,s){const r=new Re,o=new zf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Ya extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Bf extends Ya{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const vo=new le,Pc=new I,Lc=new I;class fh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ka,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Pc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pc),Lc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lc),e.updateMatrixWorld(),vo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ic=new le,Es=new I,yo=new I;class kf extends fh{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Es.setFromMatrixPosition(t.matrixWorld),n.position.copy(Es),yo.copy(n.position),yo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(yo),n.updateMatrixWorld(),s.makeTranslation(-Es.x,-Es.y,-Es.z),Ic.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ic)}}class Hf extends Ya{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class dh extends Ql{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Vf extends fh{constructor(){super(new dh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gf extends Ya{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Vf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Wf extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Xf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Dc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Dc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Dc(){return performance.now()}function Uc(i,t,e,n){const s=qf(n);switch(e){case Ol:return i*t;case Bl:return i*t;case kl:return i*t*2;case Ua:return i*t/s.components*s.byteLength;case Na:return i*t/s.components*s.byteLength;case Hl:return i*t*2/s.components*s.byteLength;case Fa:return i*t*2/s.components*s.byteLength;case zl:return i*t*3/s.components*s.byteLength;case nn:return i*t*4/s.components*s.byteLength;case Oa:return i*t*4/s.components*s.byteLength;case br:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ar:case Rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:case Qo:return Math.max(i,16)*Math.max(t,8)/4;case Jo:case jo:return Math.max(i,8)*Math.max(t,8)/2;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ra:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case oa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case aa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ca:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case la:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ha:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ua:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case da:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ma:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ga:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Cr:case xa:case _a:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vl:case va:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ya:case Ma:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qf(i){switch(i){case zn:case Ul:return{byteLength:1,components:1};case Ns:case Nl:case Vs:return{byteLength:2,components:1};case Ia:case Da:return{byteLength:2,components:4};case Ei:case La:case vn:return{byteLength:4,components:1};case Fl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pa);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ph(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $f(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){const m=h[d],_=h[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){const _=h[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zf=`#ifdef USE_ALPHAHASH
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
#endif`,Jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,td=`#ifdef USE_AOMAP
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
#endif`,ed=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nd=`#ifdef USE_BATCHING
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
#endif`,id=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,od=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ad=`#ifdef USE_IRIDESCENCE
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
#endif`,cd=`#ifdef USE_BUMPMAP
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
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xd=`#define PI 3.141592653589793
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
} // validated`,_d=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vd=`vec3 transformedNormal = objectNormal;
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
#endif`,yd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Md=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ed="gl_FragColor = linearToOutputTexel( gl_FragColor );",bd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Td=`#ifdef USE_ENVMAP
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
#endif`,Ad=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rd=`#ifdef USE_ENVMAP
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
#endif`,Cd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pd=`#ifdef USE_ENVMAP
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
#endif`,Ld=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Id=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ud=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nd=`#ifdef USE_GRADIENTMAP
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
}`,Fd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Od=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bd=`uniform bool receiveShadow;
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
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xd=`PhysicalMaterial material;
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
#endif`,qd=`struct PhysicalMaterial {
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
}`,$d=`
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
#endif`,Yd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ip=`#if defined( USE_POINTS_UV )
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
#endif`,sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ap=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`#ifdef USE_MORPHTARGETS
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
#endif`,hp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gp=`#ifdef USE_NORMALMAP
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
#endif`,xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ip=`float getShadowMask() {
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
}`,Dp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fp=`#ifdef USE_SKINNING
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
#endif`,Op=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $p=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yp=`uniform sampler2D t2D;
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`#include <common>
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
}`,tm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,em=`#define DISTANCE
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
}`,nm=`#define DISTANCE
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`uniform float scale;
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
}`,om=`uniform vec3 diffuse;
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
}`,am=`#include <common>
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
}`,cm=`uniform vec3 diffuse;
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
}`,lm=`#define LAMBERT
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
}`,hm=`#define LAMBERT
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
}`,um=`#define MATCAP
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
}`,fm=`#define MATCAP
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
}`,dm=`#define NORMAL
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
}`,pm=`#define NORMAL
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
}`,mm=`#define PHONG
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
}`,gm=`#define PHONG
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
}`,xm=`#define STANDARD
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
}`,_m=`#define STANDARD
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
}`,vm=`#define TOON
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
}`,ym=`#define TOON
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
}`,Mm=`uniform float size;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,wm=`#include <common>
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
}`,Em=`uniform vec3 color;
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
}`,bm=`uniform float rotation;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Yf,alphahash_pars_fragment:Zf,alphamap_fragment:Jf,alphamap_pars_fragment:Kf,alphatest_fragment:jf,alphatest_pars_fragment:Qf,aomap_fragment:td,aomap_pars_fragment:ed,batching_pars_vertex:nd,batching_vertex:id,begin_vertex:sd,beginnormal_vertex:rd,bsdfs:od,iridescence_fragment:ad,bumpmap_pars_fragment:cd,clipping_planes_fragment:ld,clipping_planes_pars_fragment:hd,clipping_planes_pars_vertex:ud,clipping_planes_vertex:fd,color_fragment:dd,color_pars_fragment:pd,color_pars_vertex:md,color_vertex:gd,common:xd,cube_uv_reflection_fragment:_d,defaultnormal_vertex:vd,displacementmap_pars_vertex:yd,displacementmap_vertex:Md,emissivemap_fragment:Sd,emissivemap_pars_fragment:wd,colorspace_fragment:Ed,colorspace_pars_fragment:bd,envmap_fragment:Td,envmap_common_pars_fragment:Ad,envmap_pars_fragment:Rd,envmap_pars_vertex:Cd,envmap_physical_pars_fragment:kd,envmap_vertex:Pd,fog_vertex:Ld,fog_pars_vertex:Id,fog_fragment:Dd,fog_pars_fragment:Ud,gradientmap_pars_fragment:Nd,lightmap_pars_fragment:Fd,lights_lambert_fragment:Od,lights_lambert_pars_fragment:zd,lights_pars_begin:Bd,lights_toon_fragment:Hd,lights_toon_pars_fragment:Vd,lights_phong_fragment:Gd,lights_phong_pars_fragment:Wd,lights_physical_fragment:Xd,lights_physical_pars_fragment:qd,lights_fragment_begin:$d,lights_fragment_maps:Yd,lights_fragment_end:Zd,logdepthbuf_fragment:Jd,logdepthbuf_pars_fragment:Kd,logdepthbuf_pars_vertex:jd,logdepthbuf_vertex:Qd,map_fragment:tp,map_pars_fragment:ep,map_particle_fragment:np,map_particle_pars_fragment:ip,metalnessmap_fragment:sp,metalnessmap_pars_fragment:rp,morphinstance_vertex:op,morphcolor_vertex:ap,morphnormal_vertex:cp,morphtarget_pars_vertex:lp,morphtarget_vertex:hp,normal_fragment_begin:up,normal_fragment_maps:fp,normal_pars_fragment:dp,normal_pars_vertex:pp,normal_vertex:mp,normalmap_pars_fragment:gp,clearcoat_normal_fragment_begin:xp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:vp,iridescence_pars_fragment:yp,opaque_fragment:Mp,packing:Sp,premultiplied_alpha_fragment:wp,project_vertex:Ep,dithering_fragment:bp,dithering_pars_fragment:Tp,roughnessmap_fragment:Ap,roughnessmap_pars_fragment:Rp,shadowmap_pars_fragment:Cp,shadowmap_pars_vertex:Pp,shadowmap_vertex:Lp,shadowmask_pars_fragment:Ip,skinbase_vertex:Dp,skinning_pars_vertex:Up,skinning_vertex:Np,skinnormal_vertex:Fp,specularmap_fragment:Op,specularmap_pars_fragment:zp,tonemapping_fragment:Bp,tonemapping_pars_fragment:kp,transmission_fragment:Hp,transmission_pars_fragment:Vp,uv_pars_fragment:Gp,uv_pars_vertex:Wp,uv_vertex:Xp,worldpos_vertex:qp,background_vert:$p,background_frag:Yp,backgroundCube_vert:Zp,backgroundCube_frag:Jp,cube_vert:Kp,cube_frag:jp,depth_vert:Qp,depth_frag:tm,distanceRGBA_vert:em,distanceRGBA_frag:nm,equirect_vert:im,equirect_frag:sm,linedashed_vert:rm,linedashed_frag:om,meshbasic_vert:am,meshbasic_frag:cm,meshlambert_vert:lm,meshlambert_frag:hm,meshmatcap_vert:um,meshmatcap_frag:fm,meshnormal_vert:dm,meshnormal_frag:pm,meshphong_vert:mm,meshphong_frag:gm,meshphysical_vert:xm,meshphysical_frag:_m,meshtoon_vert:vm,meshtoon_frag:ym,points_vert:Mm,points_frag:Sm,shadow_vert:wm,shadow_frag:Em,sprite_vert:bm,sprite_frag:Tm},bt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},gn={basic:{uniforms:Oe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Oe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Oe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Oe([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Oe([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Oe([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Oe([bt.points,bt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Oe([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Oe([bt.common,bt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Oe([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Oe([bt.sprite,bt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Oe([bt.common,bt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Oe([bt.lights,bt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};gn.physical={uniforms:Oe([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const xr={r:0,b:0,g:0},ui=new Ke,Am=new le;function Rm(i,t,e,n,s,r,o){const a=new zt(0);let l=r===!0?0:1,c,u,h=null,d=0,f=null;function m(g){let v=g.isScene===!0?g.background:null;return v&&v.isTexture&&(v=(g.backgroundBlurriness>0?e:t).get(v)),v}function _(g){let v=!1;const S=m(g);S===null?p(a,l):S&&S.isColor&&(p(S,1),v=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(g,v){const S=m(v);S&&(S.isCubeTexture||S.mapping===Br)?(u===void 0&&(u=new $t(new ke(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:fs(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ui.copy(v.backgroundRotation),ui.x*=-1,ui.y*=-1,ui.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Am.makeRotationFromEuler(ui)),u.material.toneMapped=ne.getTransfer(S.colorSpace)!==ae,(h!==S||d!==S.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=S,d=S.version,f=i.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new $t(new yn(2,2),new Bn({name:"BackgroundMaterial",uniforms:fs(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ne.getTransfer(S.colorSpace)!==ae,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,f=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function p(g,v){g.getRGB(xr,jl(i)),n.buffers.color.setClear(xr.r,xr.g,xr.b,v,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(g,v=1){a.set(g),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,p(a,l)},render:_,addToRenderList:x,dispose:y}}function Cm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(M,T,z,k,V){let W=!1;const q=h(k,z,T);r!==q&&(r=q,c(r.object)),W=f(M,k,z,V),W&&m(M,k,z,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(M,T,z,k),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,T,z){const k=z.wireframe===!0;let V=n[M.id];V===void 0&&(V={},n[M.id]=V);let W=V[T.id];W===void 0&&(W={},V[T.id]=W);let q=W[k];return q===void 0&&(q=d(l()),W[k]=q),q}function d(M){const T=[],z=[],k=[];for(let V=0;V<e;V++)T[V]=0,z[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:z,attributeDivisors:k,object:M,attributes:{},index:null}}function f(M,T,z,k){const V=r.attributes,W=T.attributes;let q=0;const R=z.getAttributes();for(const N in R)if(R[N].location>=0){const U=V[N];let B=W[N];if(B===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(B=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(B=M.instanceColor)),U===void 0||U.attribute!==B||B&&U.data!==B.data)return!0;q++}return r.attributesNum!==q||r.index!==k}function m(M,T,z,k){const V={},W=T.attributes;let q=0;const R=z.getAttributes();for(const N in R)if(R[N].location>=0){let U=W[N];U===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(U=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(U=M.instanceColor));const B={};B.attribute=U,U&&U.data&&(B.data=U.data),V[N]=B,q++}r.attributes=V,r.attributesNum=q,r.index=k}function _(){const M=r.newAttributes;for(let T=0,z=M.length;T<z;T++)M[T]=0}function x(M){p(M,0)}function p(M,T){const z=r.newAttributes,k=r.enabledAttributes,V=r.attributeDivisors;z[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),V[M]!==T&&(i.vertexAttribDivisor(M,T),V[M]=T)}function y(){const M=r.newAttributes,T=r.enabledAttributes;for(let z=0,k=T.length;z<k;z++)T[z]!==M[z]&&(i.disableVertexAttribArray(z),T[z]=0)}function g(M,T,z,k,V,W,q){q===!0?i.vertexAttribIPointer(M,T,z,V,W):i.vertexAttribPointer(M,T,z,k,V,W)}function v(M,T,z,k){_();const V=k.attributes,W=z.getAttributes(),q=T.defaultAttributeValues;for(const R in W){const N=W[R];if(N.location>=0){let P=V[R];if(P===void 0&&(R==="instanceMatrix"&&M.instanceMatrix&&(P=M.instanceMatrix),R==="instanceColor"&&M.instanceColor&&(P=M.instanceColor)),P!==void 0){const U=P.normalized,B=P.itemSize,H=t.get(P);if(H===void 0)continue;const $=H.buffer,G=H.type,X=H.bytesPerElement,Q=G===i.INT||G===i.UNSIGNED_INT||P.gpuType===La;if(P.isInterleavedBufferAttribute){const J=P.data,rt=J.stride,pt=P.offset;if(J.isInstancedInterleavedBuffer){for(let ot=0;ot<N.locationSize;ot++)p(N.location+ot,J.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ot=0;ot<N.locationSize;ot++)x(N.location+ot);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ot=0;ot<N.locationSize;ot++)g(N.location+ot,B/N.locationSize,G,U,rt*X,(pt+B/N.locationSize*ot)*X,Q)}else{if(P.isInstancedBufferAttribute){for(let J=0;J<N.locationSize;J++)p(N.location+J,P.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let J=0;J<N.locationSize;J++)x(N.location+J);i.bindBuffer(i.ARRAY_BUFFER,$);for(let J=0;J<N.locationSize;J++)g(N.location+J,B/N.locationSize,G,U,B*X,B/N.locationSize*J*X,Q)}}else if(q!==void 0){const U=q[R];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(N.location,U);break;case 3:i.vertexAttrib3fv(N.location,U);break;case 4:i.vertexAttrib4fv(N.location,U);break;default:i.vertexAttrib1fv(N.location,U)}}}}y()}function S(){A();for(const M in n){const T=n[M];for(const z in T){const k=T[z];for(const V in k)u(k[V].object),delete k[V];delete T[z]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;const T=n[M.id];for(const z in T){const k=T[z];for(const V in k)u(k[V].object),delete k[V];delete T[z]}delete n[M.id]}function b(M){for(const T in n){const z=n[T];if(z[M.id]===void 0)continue;const k=z[M.id];for(const V in k)u(k[V].object),delete k[V];delete z[M.id]}}function A(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:x,disableUnusedAttributes:y}}function Pm(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_]*d[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Lm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==nn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const A=b===Vs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==zn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==vn&&!A)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:y,maxVaryings:g,maxFragmentUniforms:v,vertexTextures:S,maxSamples:E}}function Im(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Jn,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const m=h.clippingPlanes,_=h.clipIntersection,x=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!x)r?u(null):c();else{const y=r?0:n,g=y*4;let v=p.clippingState||null;l.value=v,v=u(m,d,g,f);for(let S=0;S!==g;++S)v[S]=e[S];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,m){const _=h!==null?h.length:0;let x=null;if(_!==0){if(x=l.value,m!==!0||x===null){const p=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(x===null||x.length<p)&&(x=new Float32Array(p));for(let g=0,v=f;g!==_;++g,v+=4)o.copy(h[g]).applyMatrix4(y,a),o.normal.toArray(x,v),x[v+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}function Dm(i){let t=new WeakMap;function e(o,a){return a===$o?o.mapping=os:a===Yo&&(o.mapping=as),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===$o||a===Yo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new ju(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const es=4,Nc=[.125,.215,.35,.446,.526,.582],_i=20,Mo=new dh,Fc=new zt;let So=null,wo=0,Eo=0,bo=!1;const mi=(1+Math.sqrt(5))/2,qi=1/mi,Oc=[new I(-mi,qi,0),new I(mi,qi,0),new I(-qi,0,mi),new I(qi,0,mi),new I(0,mi,-qi),new I(0,mi,qi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class ba{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){So=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Eo=this._renderer.getActiveMipmapLevel(),bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(So,wo,Eo),this._renderer.xr.enabled=bo,t.scissorTest=!1,_r(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===os||t.mapping===as?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),So=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Eo=this._renderer.getActiveMipmapLevel(),bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:Vs,format:nn,colorSpace:us,depthBuffer:!1},s=zc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Um(r)),this._blurMaterial=Nm(r,t,e)}return s}_compileMaterial(t){const e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,Mo)}_sceneToCubeUV(t,e,n,s){const a=new Ze(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Fc),u.toneMapping=ni,u.autoClear=!1;const f=new Dn({name:"PMREM.Background",side:Ie,depthWrite:!1,depthTest:!1}),m=new $t(new ke,f);let _=!1;const x=t.background;x?x.isColor&&(f.color.copy(x),t.background=null,_=!0):(f.color.copy(Fc),_=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const g=this._cubeSize;_r(s,y*g,p>2?g:0,g,g),u.setRenderTarget(s),_&&u.render(m,a),u.render(t,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===os||t.mapping===as;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;_r(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Mo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Oc[(s-r-1)%Oc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new $t(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*_i-1),_=r/m,x=isFinite(r)?1+Math.floor(u*_):_i;x>_i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${_i}`);const p=[];let y=0;for(let b=0;b<_i;++b){const A=b/_,w=Math.exp(-A*A/2);p.push(w),b===0?y+=w:b<x&&(y+=2*w)}for(let b=0;b<p.length;b++)p[b]=p[b]/y;d.envMap.value=t.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:g}=this;d.dTheta.value=m,d.mipInt.value=g-n;const v=this._sizeLods[s],S=3*v*(s>g-es?s-g+es:0),E=4*(this._cubeSize-v);_r(e,S,E,3*v,2*v),l.setRenderTarget(e),l.render(h,Mo)}}function Um(i){const t=[],e=[],n=[];let s=i;const r=i-es+1+Nc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-es?l=Nc[o-i+es-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,_=3,x=2,p=1,y=new Float32Array(_*m*f),g=new Float32Array(x*m*f),v=new Float32Array(p*m*f);for(let E=0;E<f;E++){const b=E%3*2/3-1,A=E>2?0:-1,w=[b,A,0,b+2/3,A,0,b+2/3,A+1,0,b,A,0,b+2/3,A+1,0,b,A+1,0];y.set(w,_*m*E),g.set(d,x*m*E);const M=[E,E,E,E,E,E];v.set(M,p*m*E)}const S=new ue;S.setAttribute("position",new sn(y,_)),S.setAttribute("uv",new sn(g,x)),S.setAttribute("faceIndex",new sn(v,p)),t.push(S),s>es&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function zc(i,t,e){const n=new bi(i,t,e);return n.texture.mapping=Br,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _r(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Nm(i,t,e){const n=new Float32Array(_i),s=new I(0,1,0);return new Bn({name:"SphericalGaussianBlur",defines:{n:_i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Za(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Bc(){return new Bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Za(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function kc(){return new Bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Za(){return`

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
	`}function Fm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===$o||l===Yo,u=l===os||l===as;if(c||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ba(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new ba(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Om(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ji("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function zm(i,t,e,n){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(h){const d=[],f=h.index,m=h.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let g=0,v=y.length;g<v;g+=3){const S=y[g+0],E=y[g+1],b=y[g+2];d.push(S,E,E,b,b,S)}}else if(m!==void 0){const y=m.array;_=m.version;for(let g=0,v=y.length/3-1;g<v;g+=3){const S=g+0,E=g+1,b=g+2;d.push(S,E,E,b,b,S)}}else return;const x=new(Xl(d)?Kl:Jl)(d,1);x.version=_;const p=r.get(h);p&&t.remove(p),r.set(h,x)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Bm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function u(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let x=0;for(let p=0;p<m;p++)x+=f[p];e.update(x,n,1)}function h(d,f,m,_){if(m===0)return;const x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*_[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function km(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hm(i,t,e){const n=new WeakMap,s=new ce;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],g=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),x===!0&&(v=3);let S=a.attributes.position.count*v,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const b=new Float32Array(S*E*4*h),A=new $l(b,S,E,h);A.type=vn,A.needsUpdate=!0;const w=v*4;for(let T=0;T<h;T++){const z=p[T],k=y[T],V=g[T],W=S*E*4*T;for(let q=0;q<z.count;q++){const R=q*w;m===!0&&(s.fromBufferAttribute(z,q),b[W+R+0]=s.x,b[W+R+1]=s.y,b[W+R+2]=s.z,b[W+R+3]=0),_===!0&&(s.fromBufferAttribute(k,q),b[W+R+4]=s.x,b[W+R+5]=s.y,b[W+R+6]=s.z,b[W+R+7]=0),x===!0&&(s.fromBufferAttribute(V,q),b[W+R+8]=s.x,b[W+R+9]=s.y,b[W+R+10]=s.z,b[W+R+11]=V.itemSize===4?s.w:1)}}d={count:h,texture:A,size:new lt(S,E)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Vm(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const mh=new Re,Hc=new nh(1,1),gh=new $l,xh=new Fu,_h=new th,Vc=[],Gc=[],Wc=new Float32Array(16),Xc=new Float32Array(9),qc=new Float32Array(4);function ms(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Vc[s];if(r===void 0&&(r=new Float32Array(s),Vc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Se(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function we(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Gr(i,t){let e=Gc[t];e===void 0&&(e=new Int32Array(t),Gc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Gm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2fv(this.addr,t),we(e,t)}}function Xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;i.uniform3fv(this.addr,t),we(e,t)}}function qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4fv(this.addr,t),we(e,t)}}function $m(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(Se(e,n))return;qc.set(n),i.uniformMatrix2fv(this.addr,!1,qc),we(e,n)}}function Ym(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(Se(e,n))return;Xc.set(n),i.uniformMatrix3fv(this.addr,!1,Xc),we(e,n)}}function Zm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(Se(e,n))return;Wc.set(n),i.uniformMatrix4fv(this.addr,!1,Wc),we(e,n)}}function Jm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Km(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2iv(this.addr,t),we(e,t)}}function jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3iv(this.addr,t),we(e,t)}}function Qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4iv(this.addr,t),we(e,t)}}function t0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function e0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2uiv(this.addr,t),we(e,t)}}function n0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3uiv(this.addr,t),we(e,t)}}function i0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4uiv(this.addr,t),we(e,t)}}function s0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hc.compareFunction=Wl,r=Hc):r=mh,e.setTexture2D(t||r,s)}function r0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xh,s)}function o0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_h,s)}function a0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gh,s)}function c0(i){switch(i){case 5126:return Gm;case 35664:return Wm;case 35665:return Xm;case 35666:return qm;case 35674:return $m;case 35675:return Ym;case 35676:return Zm;case 5124:case 35670:return Jm;case 35667:case 35671:return Km;case 35668:case 35672:return jm;case 35669:case 35673:return Qm;case 5125:return t0;case 36294:return e0;case 36295:return n0;case 36296:return i0;case 35678:case 36198:case 36298:case 36306:case 35682:return s0;case 35679:case 36299:case 36307:return r0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return a0}}function l0(i,t){i.uniform1fv(this.addr,t)}function h0(i,t){const e=ms(t,this.size,2);i.uniform2fv(this.addr,e)}function u0(i,t){const e=ms(t,this.size,3);i.uniform3fv(this.addr,e)}function f0(i,t){const e=ms(t,this.size,4);i.uniform4fv(this.addr,e)}function d0(i,t){const e=ms(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function p0(i,t){const e=ms(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function m0(i,t){const e=ms(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function g0(i,t){i.uniform1iv(this.addr,t)}function x0(i,t){i.uniform2iv(this.addr,t)}function _0(i,t){i.uniform3iv(this.addr,t)}function v0(i,t){i.uniform4iv(this.addr,t)}function y0(i,t){i.uniform1uiv(this.addr,t)}function M0(i,t){i.uniform2uiv(this.addr,t)}function S0(i,t){i.uniform3uiv(this.addr,t)}function w0(i,t){i.uniform4uiv(this.addr,t)}function E0(i,t,e){const n=this.cache,s=t.length,r=Gr(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||mh,r[o])}function b0(i,t,e){const n=this.cache,s=t.length,r=Gr(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||xh,r[o])}function T0(i,t,e){const n=this.cache,s=t.length,r=Gr(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_h,r[o])}function A0(i,t,e){const n=this.cache,s=t.length,r=Gr(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||gh,r[o])}function R0(i){switch(i){case 5126:return l0;case 35664:return h0;case 35665:return u0;case 35666:return f0;case 35674:return d0;case 35675:return p0;case 35676:return m0;case 5124:case 35670:return g0;case 35667:case 35671:return x0;case 35668:case 35672:return _0;case 35669:case 35673:return v0;case 5125:return y0;case 36294:return M0;case 36295:return S0;case 36296:return w0;case 35678:case 36198:case 36298:case 36306:case 35682:return E0;case 35679:case 36299:case 36307:return b0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return A0}}class C0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=c0(e.type)}}class P0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=R0(e.type)}}class L0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const To=/(\w+)(\])?(\[|\.)?/g;function $c(i,t){i.seq.push(t),i.map[t.id]=t}function I0(i,t,e){const n=i.name,s=n.length;for(To.lastIndex=0;;){const r=To.exec(n),o=To.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){$c(e,c===void 0?new C0(a,i,t):new P0(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new L0(a),$c(e,h)),e=h}}}class Lr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);I0(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Yc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const D0=37297;let U0=0;function N0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Zc=new qt;function F0(i){ne._getMatrix(Zc,ne.workingColorSpace,i);const t=`mat3( ${Zc.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Ur:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+N0(i.getShaderSource(t),o)}else return s}function O0(i,t){const e=F0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function z0(i,t){let e;switch(t){case Yh:e="Linear";break;case Zh:e="Reinhard";break;case Jh:e="Cineon";break;case Kh:e="ACESFilmic";break;case Qh:e="AgX";break;case Il:e="Neutral";break;case jh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const vr=new I;function B0(){ne.getLuminanceCoefficients(vr);const i=vr.x.toFixed(4),t=vr.y.toFixed(4),e=vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(As).join(`
`)}function H0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function V0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function As(i){return i!==""}function Kc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const G0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ta(i){return i.replace(G0,X0)}const W0=new Map;function X0(i,t){let e=Zt[t];if(e===void 0){const n=W0.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ta(e)}const q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qc(i){return i.replace(q0,$0)}function $0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Y0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pn&&(t="SHADOWMAP_TYPE_VSM"),t}function Z0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case os:case as:t="ENVMAP_TYPE_CUBE";break;case Br:t="ENVMAP_TYPE_CUBE_UV";break}return t}function J0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case as:t="ENVMAP_MODE_REFRACTION";break}return t}function K0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ll:t="ENVMAP_BLENDING_MULTIPLY";break;case qh:t="ENVMAP_BLENDING_MIX";break;case $h:t="ENVMAP_BLENDING_ADD";break}return t}function j0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Q0(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Y0(e),c=Z0(e),u=J0(e),h=K0(e),d=j0(e),f=k0(e),m=H0(r),_=s.createProgram();let x,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(As).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(As).join(`
`),p.length>0&&(p+=`
`)):(x=[tl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),p=[tl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?Zt.tonemapping_pars_fragment:"",e.toneMapping!==ni?z0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,O0("linearToOutputTexel",e.outputColorSpace),B0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(As).join(`
`)),o=Ta(o),o=Kc(o,e),o=jc(o,e),a=Ta(a),a=Kc(a,e),a=jc(a,e),o=Qc(o),a=Qc(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const g=y+x+o,v=y+p+a,S=Yc(s,s.VERTEX_SHADER,g),E=Yc(s,s.FRAGMENT_SHADER,v);s.attachShader(_,S),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(T){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(_).trim(),k=s.getShaderInfoLog(S).trim(),V=s.getShaderInfoLog(E).trim();let W=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,E);else{const R=Jc(s,S,"vertex"),N=Jc(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+z+`
`+R+`
`+N)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(k===""||V==="")&&(q=!1);q&&(T.diagnostics={runnable:W,programLog:z,vertexShader:{log:k,prefix:x},fragmentShader:{log:V,prefix:p}})}s.deleteShader(S),s.deleteShader(E),A=new Lr(s,_),w=V0(s,_)}let A;this.getUniforms=function(){return A===void 0&&b(this),A};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,D0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=E,this}let tg=0;class eg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ng(t),e.set(t,n)),n}}class ng{constructor(t){this.id=tg++,this.code=t,this.usedTimes=0}}function ig(i,t,e,n,s,r,o){const a=new Yl,l=new eg,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function x(w,M,T,z,k){const V=z.fog,W=k.geometry,q=w.isMeshStandardMaterial?z.environment:null,R=(w.isMeshStandardMaterial?e:t).get(w.envMap||q),N=R&&R.mapping===Br?R.image.height:null,P=m[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const U=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,B=U!==void 0?U.length:0;let H=0;W.morphAttributes.position!==void 0&&(H=1),W.morphAttributes.normal!==void 0&&(H=2),W.morphAttributes.color!==void 0&&(H=3);let $,G,X,Q;if(P){const Xt=gn[P];$=Xt.vertexShader,G=Xt.fragmentShader}else $=w.vertexShader,G=w.fragmentShader,l.update(w),X=l.getVertexShaderID(w),Q=l.getFragmentShaderID(w);const J=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),pt=k.isInstancedMesh===!0,ot=k.isBatchedMesh===!0,tt=!!w.map,K=!!w.matcap,st=!!R,D=!!w.aoMap,_t=!!w.lightMap,ht=!!w.bumpMap,vt=!!w.normalMap,mt=!!w.displacementMap,Ft=!!w.emissiveMap,Mt=!!w.metalnessMap,F=!!w.roughnessMap,C=w.anisotropy>0,j=w.clearcoat>0,at=w.dispersion>0,dt=w.iridescence>0,ct=w.sheen>0,It=w.transmission>0,Et=C&&!!w.anisotropyMap,Rt=j&&!!w.clearcoatMap,Yt=j&&!!w.clearcoatNormalMap,gt=j&&!!w.clearcoatRoughnessMap,Tt=dt&&!!w.iridescenceMap,Ot=dt&&!!w.iridescenceThicknessMap,kt=ct&&!!w.sheenColorMap,Ct=ct&&!!w.sheenRoughnessMap,Kt=!!w.specularMap,Gt=!!w.specularColorMap,oe=!!w.specularIntensityMap,O=It&&!!w.transmissionMap,ft=It&&!!w.thicknessMap,et=!!w.gradientMap,ut=!!w.alphaMap,St=w.alphaTest>0,yt=!!w.alphaHash,Nt=!!w.extensions;let Qt=ni;w.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Qt=i.toneMapping);const he={shaderID:P,shaderType:w.type,shaderName:w.name,vertexShader:$,fragmentShader:G,defines:w.defines,customVertexShaderID:X,customFragmentShaderID:Q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:ot,batchingColor:ot&&k._colorsTexture!==null,instancing:pt,instancingColor:pt&&k.instanceColor!==null,instancingMorph:pt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:us,alphaToCoverage:!!w.alphaToCoverage,map:tt,matcap:K,envMap:st,envMapMode:st&&R.mapping,envMapCubeUVHeight:N,aoMap:D,lightMap:_t,bumpMap:ht,normalMap:vt,displacementMap:d&&mt,emissiveMap:Ft,normalMapObjectSpace:vt&&w.normalMapType===iu,normalMapTangentSpace:vt&&w.normalMapType===Gl,metalnessMap:Mt,roughnessMap:F,anisotropy:C,anisotropyMap:Et,clearcoat:j,clearcoatMap:Rt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:gt,dispersion:at,iridescence:dt,iridescenceMap:Tt,iridescenceThicknessMap:Ot,sheen:ct,sheenColorMap:kt,sheenRoughnessMap:Ct,specularMap:Kt,specularColorMap:Gt,specularIntensityMap:oe,transmission:It,transmissionMap:O,thicknessMap:ft,gradientMap:et,opaque:w.transparent===!1&&w.blending===ns&&w.alphaToCoverage===!1,alphaMap:ut,alphaTest:St,alphaHash:yt,combine:w.combine,mapUv:tt&&_(w.map.channel),aoMapUv:D&&_(w.aoMap.channel),lightMapUv:_t&&_(w.lightMap.channel),bumpMapUv:ht&&_(w.bumpMap.channel),normalMapUv:vt&&_(w.normalMap.channel),displacementMapUv:mt&&_(w.displacementMap.channel),emissiveMapUv:Ft&&_(w.emissiveMap.channel),metalnessMapUv:Mt&&_(w.metalnessMap.channel),roughnessMapUv:F&&_(w.roughnessMap.channel),anisotropyMapUv:Et&&_(w.anisotropyMap.channel),clearcoatMapUv:Rt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&_(w.sheenRoughnessMap.channel),specularMapUv:Kt&&_(w.specularMap.channel),specularColorMapUv:Gt&&_(w.specularColorMap.channel),specularIntensityMapUv:oe&&_(w.specularIntensityMap.channel),transmissionMapUv:O&&_(w.transmissionMap.channel),thicknessMapUv:ft&&_(w.thicknessMap.channel),alphaMapUv:ut&&_(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(vt||C),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!W.attributes.uv&&(tt||ut),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:rt,skinning:k.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:H,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qt,decodeVideoTexture:tt&&w.map.isVideoTexture===!0&&ne.getTransfer(w.map.colorSpace)===ae,decodeVideoTextureEmissive:Ft&&w.emissiveMap.isVideoTexture===!0&&ne.getTransfer(w.emissiveMap.colorSpace)===ae,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===_e,flipSided:w.side===Ie,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Nt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&w.extensions.multiDraw===!0||ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function p(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const T in w.defines)M.push(T),M.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(y(M,w),g(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function g(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){const M=m[w.type];let T;if(M){const z=gn[M];T=Yu.clone(z.uniforms)}else T=w.uniforms;return T}function S(w,M){let T;for(let z=0,k=u.length;z<k;z++){const V=u[z];if(V.cacheKey===M){T=V,++T.usedTimes;break}}return T===void 0&&(T=new Q0(i,M,w,r),u.push(T)),T}function E(w){if(--w.usedTimes===0){const M=u.indexOf(w);u[M]=u[u.length-1],u.pop(),w.destroy()}}function b(w){l.remove(w)}function A(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:v,acquireProgram:S,releaseProgram:E,releaseShaderCache:b,programs:u,dispose:A}}function sg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function rg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function el(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,f,m,_,x){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:_,group:x},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=_,p.group=x),t++,p}function a(h,d,f,m,_,x){const p=o(h,d,f,m,_,x);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(h,d,f,m,_,x){const p=o(h,d,f,m,_,x);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||rg),n.length>1&&n.sort(d||el),s.length>1&&s.sort(d||el)}function u(){for(let h=t,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function og(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new nl,i.set(n,[o])):s>=r.length?(o=new nl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ag(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new zt};break;case"SpotLight":e={position:new I,direction:new I,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function cg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let lg=0;function hg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ug(i){const t=new ag,e=cg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const s=new I,r=new le,o=new le;function a(c){let u=0,h=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,m=0,_=0,x=0,p=0,y=0,g=0,v=0,S=0,E=0,b=0;c.sort(hg);for(let w=0,M=c.length;w<M;w++){const T=c[w],z=T.color,k=T.intensity,V=T.distance,W=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=z.r*k,h+=z.g*k,d+=z.b*k;else if(T.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(T.sh.coefficients[q],k);b++}else if(T.isDirectionalLight){const q=t.get(T);if(q.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const R=T.shadow,N=e.get(T);N.shadowIntensity=R.intensity,N.shadowBias=R.bias,N.shadowNormalBias=R.normalBias,N.shadowRadius=R.radius,N.shadowMapSize=R.mapSize,n.directionalShadow[f]=N,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=T.shadow.matrix,y++}n.directional[f]=q,f++}else if(T.isSpotLight){const q=t.get(T);q.position.setFromMatrixPosition(T.matrixWorld),q.color.copy(z).multiplyScalar(k),q.distance=V,q.coneCos=Math.cos(T.angle),q.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),q.decay=T.decay,n.spot[_]=q;const R=T.shadow;if(T.map&&(n.spotLightMap[S]=T.map,S++,R.updateMatrices(T),T.castShadow&&E++),n.spotLightMatrix[_]=R.matrix,T.castShadow){const N=e.get(T);N.shadowIntensity=R.intensity,N.shadowBias=R.bias,N.shadowNormalBias=R.normalBias,N.shadowRadius=R.radius,N.shadowMapSize=R.mapSize,n.spotShadow[_]=N,n.spotShadowMap[_]=W,v++}_++}else if(T.isRectAreaLight){const q=t.get(T);q.color.copy(z).multiplyScalar(k),q.halfWidth.set(T.width*.5,0,0),q.halfHeight.set(0,T.height*.5,0),n.rectArea[x]=q,x++}else if(T.isPointLight){const q=t.get(T);if(q.color.copy(T.color).multiplyScalar(T.intensity),q.distance=T.distance,q.decay=T.decay,T.castShadow){const R=T.shadow,N=e.get(T);N.shadowIntensity=R.intensity,N.shadowBias=R.bias,N.shadowNormalBias=R.normalBias,N.shadowRadius=R.radius,N.shadowMapSize=R.mapSize,N.shadowCameraNear=R.camera.near,N.shadowCameraFar=R.camera.far,n.pointShadow[m]=N,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=T.shadow.matrix,g++}n.point[m]=q,m++}else if(T.isHemisphereLight){const q=t.get(T);q.skyColor.copy(T.color).multiplyScalar(k),q.groundColor.copy(T.groundColor).multiplyScalar(k),n.hemi[p]=q,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const A=n.hash;(A.directionalLength!==f||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==x||A.hemiLength!==p||A.numDirectionalShadows!==y||A.numPointShadows!==g||A.numSpotShadows!==v||A.numSpotMaps!==S||A.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=v+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=b,A.directionalLength=f,A.pointLength=m,A.spotLength=_,A.rectAreaLength=x,A.hemiLength=p,A.numDirectionalShadows=y,A.numPointShadows=g,A.numSpotShadows=v,A.numSpotMaps=S,A.numLightProbes=b,n.version=lg++)}function l(c,u){let h=0,d=0,f=0,m=0,_=0;const x=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const g=c[p];if(g.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),h++}else if(g.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(x),v.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),f++}else if(g.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(x),o.identity(),r.copy(g.matrixWorld),r.premultiply(x),o.extractRotation(r),v.halfWidth.set(g.width*.5,0,0),v.halfHeight.set(0,g.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(g.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(x),d++}else if(g.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(x),_++}}}return{setup:a,setupView:l,state:n}}function il(i){const t=new ug(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function fg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new il(i),t.set(s,[a])):r>=o.length?(a=new il(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pg=`uniform sampler2D shadow_pass;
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
}`;function mg(i,t,e){let n=new ka;const s=new lt,r=new lt,o=new ce,a=new Uf({depthPacking:nu}),l=new Nf,c={},u=e.maxTextureSize,h={[On]:Ie,[Ie]:On,[_e]:_e},d=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:dg,fragmentShader:pg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new ue;m.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new $t(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cl;let p=this.type;this.render=function(E,b,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;const w=i.getRenderTarget(),M=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),z=i.state;z.setBlending(ei),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const k=p!==Pn&&this.type===Pn,V=p===Pn&&this.type!==Pn;for(let W=0,q=E.length;W<q;W++){const R=E[W],N=R.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",R,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const P=N.getFrameExtents();if(s.multiply(P),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/P.x),s.x=r.x*P.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/P.y),s.y=r.y*P.y,N.mapSize.y=r.y)),N.map===null||k===!0||V===!0){const B=this.type!==Pn?{minFilter:Je,magFilter:Je}:{};N.map!==null&&N.map.dispose(),N.map=new bi(s.x,s.y,B),N.map.texture.name=R.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();const U=N.getViewportCount();for(let B=0;B<U;B++){const H=N.getViewport(B);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),z.viewport(o),N.updateMatrices(R,B),n=N.getFrustum(),v(b,A,N.camera,R,this.type)}N.isPointLightShadow!==!0&&this.type===Pn&&y(N,A),N.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(w,M,T)};function y(E,b){const A=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new bi(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(b,null,A,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(b,null,A,f,_,null)}function g(E,b,A,w){let M=null;const T=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)M=T;else if(M=A.isPointLight===!0?l:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const z=M.uuid,k=b.uuid;let V=c[z];V===void 0&&(V={},c[z]=V);let W=V[k];W===void 0&&(W=M.clone(),V[k]=W,b.addEventListener("dispose",S)),M=W}if(M.visible=b.visible,M.wireframe=b.wireframe,w===Pn?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:h[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const z=i.properties.get(M);z.light=A}return M}function v(E,b,A,w,M){if(E.visible===!1)return;if(E.layers.test(b.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Pn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const k=t.update(E),V=E.material;if(Array.isArray(V)){const W=k.groups;for(let q=0,R=W.length;q<R;q++){const N=W[q],P=V[N.materialIndex];if(P&&P.visible){const U=g(E,P,w,M);E.onBeforeShadow(i,E,b,A,k,U,N),i.renderBufferDirect(A,null,k,U,E,N),E.onAfterShadow(i,E,b,A,k,U,N)}}}else if(V.visible){const W=g(E,V,w,M);E.onBeforeShadow(i,E,b,A,k,W,null),i.renderBufferDirect(A,null,k,W,E,null),E.onAfterShadow(i,E,b,A,k,W,null)}}const z=E.children;for(let k=0,V=z.length;k<V;k++)v(z[k],b,A,w,M)}function S(E){E.target.removeEventListener("dispose",S);for(const A in c){const w=c[A],M=E.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const gg={[ko]:Ho,[Vo]:Xo,[Go]:qo,[rs]:Wo,[Ho]:ko,[Xo]:Vo,[qo]:Go,[Wo]:rs};function xg(i,t){function e(){let O=!1;const ft=new ce;let et=null;const ut=new ce(0,0,0,0);return{setMask:function(St){et!==St&&!O&&(i.colorMask(St,St,St,St),et=St)},setLocked:function(St){O=St},setClear:function(St,yt,Nt,Qt,he){he===!0&&(St*=Qt,yt*=Qt,Nt*=Qt),ft.set(St,yt,Nt,Qt),ut.equals(ft)===!1&&(i.clearColor(St,yt,Nt,Qt),ut.copy(ft))},reset:function(){O=!1,et=null,ut.set(-1,0,0,0)}}}function n(){let O=!1,ft=!1,et=null,ut=null,St=null;return{setReversed:function(yt){if(ft!==yt){const Nt=t.get("EXT_clip_control");ft?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);const Qt=St;St=null,this.setClear(Qt)}ft=yt},getReversed:function(){return ft},setTest:function(yt){yt?J(i.DEPTH_TEST):rt(i.DEPTH_TEST)},setMask:function(yt){et!==yt&&!O&&(i.depthMask(yt),et=yt)},setFunc:function(yt){if(ft&&(yt=gg[yt]),ut!==yt){switch(yt){case ko:i.depthFunc(i.NEVER);break;case Ho:i.depthFunc(i.ALWAYS);break;case Vo:i.depthFunc(i.LESS);break;case rs:i.depthFunc(i.LEQUAL);break;case Go:i.depthFunc(i.EQUAL);break;case Wo:i.depthFunc(i.GEQUAL);break;case Xo:i.depthFunc(i.GREATER);break;case qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=yt}},setLocked:function(yt){O=yt},setClear:function(yt){St!==yt&&(ft&&(yt=1-yt),i.clearDepth(yt),St=yt)},reset:function(){O=!1,et=null,ut=null,St=null,ft=!1}}}function s(){let O=!1,ft=null,et=null,ut=null,St=null,yt=null,Nt=null,Qt=null,he=null;return{setTest:function(Xt){O||(Xt?J(i.STENCIL_TEST):rt(i.STENCIL_TEST))},setMask:function(Xt){ft!==Xt&&!O&&(i.stencilMask(Xt),ft=Xt)},setFunc:function(Xt,Ee,He){(et!==Xt||ut!==Ee||St!==He)&&(i.stencilFunc(Xt,Ee,He),et=Xt,ut=Ee,St=He)},setOp:function(Xt,Ee,He){(yt!==Xt||Nt!==Ee||Qt!==He)&&(i.stencilOp(Xt,Ee,He),yt=Xt,Nt=Ee,Qt=He)},setLocked:function(Xt){O=Xt},setClear:function(Xt){he!==Xt&&(i.clearStencil(Xt),he=Xt)},reset:function(){O=!1,ft=null,et=null,ut=null,St=null,yt=null,Nt=null,Qt=null,he=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],m=null,_=!1,x=null,p=null,y=null,g=null,v=null,S=null,E=null,b=new zt(0,0,0),A=0,w=!1,M=null,T=null,z=null,k=null,V=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,R=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(R=parseFloat(/^WebGL (\d)/.exec(N)[1]),q=R>=1):N.indexOf("OpenGL ES")!==-1&&(R=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),q=R>=2);let P=null,U={};const B=i.getParameter(i.SCISSOR_BOX),H=i.getParameter(i.VIEWPORT),$=new ce().fromArray(B),G=new ce().fromArray(H);function X(O,ft,et,ut){const St=new Uint8Array(4),yt=i.createTexture();i.bindTexture(O,yt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<et;Nt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(ft+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return yt}const Q={};Q[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(rs),ht(!1),vt(ja),J(i.CULL_FACE),D(ei);function J(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function rt(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function pt(O,ft){return h[O]!==ft?(i.bindFramebuffer(O,ft),h[O]=ft,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ft),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function ot(O,ft){let et=f,ut=!1;if(O){et=d.get(ft),et===void 0&&(et=[],d.set(ft,et));const St=O.textures;if(et.length!==St.length||et[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Nt=St.length;yt<Nt;yt++)et[yt]=i.COLOR_ATTACHMENT0+yt;et.length=St.length,ut=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,ut=!0);ut&&i.drawBuffers(et)}function tt(O){return m!==O?(i.useProgram(O),m=O,!0):!1}const K={[xi]:i.FUNC_ADD,[Ch]:i.FUNC_SUBTRACT,[Ph]:i.FUNC_REVERSE_SUBTRACT};K[Lh]=i.MIN,K[Ih]=i.MAX;const st={[Dh]:i.ZERO,[Uh]:i.ONE,[Nh]:i.SRC_COLOR,[zo]:i.SRC_ALPHA,[Hh]:i.SRC_ALPHA_SATURATE,[Bh]:i.DST_COLOR,[Oh]:i.DST_ALPHA,[Fh]:i.ONE_MINUS_SRC_COLOR,[Bo]:i.ONE_MINUS_SRC_ALPHA,[kh]:i.ONE_MINUS_DST_COLOR,[zh]:i.ONE_MINUS_DST_ALPHA,[Vh]:i.CONSTANT_COLOR,[Gh]:i.ONE_MINUS_CONSTANT_COLOR,[Wh]:i.CONSTANT_ALPHA,[Xh]:i.ONE_MINUS_CONSTANT_ALPHA};function D(O,ft,et,ut,St,yt,Nt,Qt,he,Xt){if(O===ei){_===!0&&(rt(i.BLEND),_=!1);return}if(_===!1&&(J(i.BLEND),_=!0),O!==Rh){if(O!==x||Xt!==w){if((p!==xi||v!==xi)&&(i.blendEquation(i.FUNC_ADD),p=xi,v=xi),Xt)switch(O){case ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oo:i.blendFunc(i.ONE,i.ONE);break;case Qa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,g=null,S=null,E=null,b.set(0,0,0),A=0,x=O,w=Xt}return}St=St||ft,yt=yt||et,Nt=Nt||ut,(ft!==p||St!==v)&&(i.blendEquationSeparate(K[ft],K[St]),p=ft,v=St),(et!==y||ut!==g||yt!==S||Nt!==E)&&(i.blendFuncSeparate(st[et],st[ut],st[yt],st[Nt]),y=et,g=ut,S=yt,E=Nt),(Qt.equals(b)===!1||he!==A)&&(i.blendColor(Qt.r,Qt.g,Qt.b,he),b.copy(Qt),A=he),x=O,w=!1}function _t(O,ft){O.side===_e?rt(i.CULL_FACE):J(i.CULL_FACE);let et=O.side===Ie;ft&&(et=!et),ht(et),O.blending===ns&&O.transparent===!1?D(ei):D(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const ut=O.stencilWrite;a.setTest(ut),ut&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ft(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(O){M!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),M=O)}function vt(O){O!==Th?(J(i.CULL_FACE),O!==T&&(O===ja?i.cullFace(i.BACK):O===Ah?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):rt(i.CULL_FACE),T=O}function mt(O){O!==z&&(q&&i.lineWidth(O),z=O)}function Ft(O,ft,et){O?(J(i.POLYGON_OFFSET_FILL),(k!==ft||V!==et)&&(i.polygonOffset(ft,et),k=ft,V=et)):rt(i.POLYGON_OFFSET_FILL)}function Mt(O){O?J(i.SCISSOR_TEST):rt(i.SCISSOR_TEST)}function F(O){O===void 0&&(O=i.TEXTURE0+W-1),P!==O&&(i.activeTexture(O),P=O)}function C(O,ft,et){et===void 0&&(P===null?et=i.TEXTURE0+W-1:et=P);let ut=U[et];ut===void 0&&(ut={type:void 0,texture:void 0},U[et]=ut),(ut.type!==O||ut.texture!==ft)&&(P!==et&&(i.activeTexture(et),P=et),i.bindTexture(O,ft||Q[O]),ut.type=O,ut.texture=ft)}function j(){const O=U[P];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function at(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Et(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Yt(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function gt(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ot(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function kt(O){$.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),$.copy(O))}function Ct(O){G.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),G.copy(O))}function Kt(O,ft){let et=c.get(ft);et===void 0&&(et=new WeakMap,c.set(ft,et));let ut=et.get(O);ut===void 0&&(ut=i.getUniformBlockIndex(ft,O.name),et.set(O,ut))}function Gt(O,ft){const ut=c.get(ft).get(O);l.get(ft)!==ut&&(i.uniformBlockBinding(ft,ut,O.__bindingPointIndex),l.set(ft,ut))}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},P=null,U={},h={},d=new WeakMap,f=[],m=null,_=!1,x=null,p=null,y=null,g=null,v=null,S=null,E=null,b=new zt(0,0,0),A=0,w=!1,M=null,T=null,z=null,k=null,V=null,$.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:rt,bindFramebuffer:pt,drawBuffers:ot,useProgram:tt,setBlending:D,setMaterial:_t,setFlipSided:ht,setCullFace:vt,setLineWidth:mt,setPolygonOffset:Ft,setScissorTest:Mt,activeTexture:F,bindTexture:C,unbindTexture:j,compressedTexImage2D:at,compressedTexImage3D:dt,texImage2D:Tt,texImage3D:Ot,updateUBOMapping:Kt,uniformBlockBinding:Gt,texStorage2D:Yt,texStorage3D:gt,texSubImage2D:ct,texSubImage3D:It,compressedTexSubImage2D:Et,compressedTexSubImage3D:Rt,scissor:kt,viewport:Ct,reset:oe}}function _g(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,C){return f?new OffscreenCanvas(F,C):Os("canvas")}function _(F,C,j){let at=1;const dt=Mt(F);if((dt.width>j||dt.height>j)&&(at=j/Math.max(dt.width,dt.height)),at<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const ct=Math.floor(at*dt.width),It=Math.floor(at*dt.height);h===void 0&&(h=m(ct,It));const Et=C?m(ct,It):h;return Et.width=ct,Et.height=It,Et.getContext("2d").drawImage(F,0,0,ct,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+ct+"x"+It+")."),Et}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),F;return F}function x(F){return F.generateMipmaps}function p(F){i.generateMipmap(F)}function y(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(F,C,j,at,dt=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ct=C;if(C===i.RED&&(j===i.FLOAT&&(ct=i.R32F),j===i.HALF_FLOAT&&(ct=i.R16F),j===i.UNSIGNED_BYTE&&(ct=i.R8)),C===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(ct=i.R8UI),j===i.UNSIGNED_SHORT&&(ct=i.R16UI),j===i.UNSIGNED_INT&&(ct=i.R32UI),j===i.BYTE&&(ct=i.R8I),j===i.SHORT&&(ct=i.R16I),j===i.INT&&(ct=i.R32I)),C===i.RG&&(j===i.FLOAT&&(ct=i.RG32F),j===i.HALF_FLOAT&&(ct=i.RG16F),j===i.UNSIGNED_BYTE&&(ct=i.RG8)),C===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(ct=i.RG8UI),j===i.UNSIGNED_SHORT&&(ct=i.RG16UI),j===i.UNSIGNED_INT&&(ct=i.RG32UI),j===i.BYTE&&(ct=i.RG8I),j===i.SHORT&&(ct=i.RG16I),j===i.INT&&(ct=i.RG32I)),C===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),j===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),j===i.UNSIGNED_INT&&(ct=i.RGB32UI),j===i.BYTE&&(ct=i.RGB8I),j===i.SHORT&&(ct=i.RGB16I),j===i.INT&&(ct=i.RGB32I)),C===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),j===i.UNSIGNED_INT&&(ct=i.RGBA32UI),j===i.BYTE&&(ct=i.RGBA8I),j===i.SHORT&&(ct=i.RGBA16I),j===i.INT&&(ct=i.RGBA32I)),C===i.RGB&&j===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),C===i.RGBA){const It=dt?Ur:ne.getTransfer(at);j===i.FLOAT&&(ct=i.RGBA32F),j===i.HALF_FLOAT&&(ct=i.RGBA16F),j===i.UNSIGNED_BYTE&&(ct=It===ae?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function v(F,C){let j;return F?C===null||C===Ei||C===ls?j=i.DEPTH24_STENCIL8:C===vn?j=i.DEPTH32F_STENCIL8:C===Ns&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ei||C===ls?j=i.DEPTH_COMPONENT24:C===vn?j=i.DEPTH_COMPONENT32F:C===Ns&&(j=i.DEPTH_COMPONENT16),j}function S(F,C){return x(F)===!0||F.isFramebufferTexture&&F.minFilter!==Je&&F.minFilter!==pn?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function E(F){const C=F.target;C.removeEventListener("dispose",E),A(C),C.isVideoTexture&&u.delete(C)}function b(F){const C=F.target;C.removeEventListener("dispose",b),M(C)}function A(F){const C=n.get(F);if(C.__webglInit===void 0)return;const j=F.source,at=d.get(j);if(at){const dt=at[C.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&w(F),Object.keys(at).length===0&&d.delete(j)}n.remove(F)}function w(F){const C=n.get(F);i.deleteTexture(C.__webglTexture);const j=F.source,at=d.get(j);delete at[C.__cacheKey],o.memory.textures--}function M(F){const C=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(C.__webglFramebuffer[at]))for(let dt=0;dt<C.__webglFramebuffer[at].length;dt++)i.deleteFramebuffer(C.__webglFramebuffer[at][dt]);else i.deleteFramebuffer(C.__webglFramebuffer[at]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[at])}else{if(Array.isArray(C.__webglFramebuffer))for(let at=0;at<C.__webglFramebuffer.length;at++)i.deleteFramebuffer(C.__webglFramebuffer[at]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let at=0;at<C.__webglColorRenderbuffer.length;at++)C.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[at]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const j=F.textures;for(let at=0,dt=j.length;at<dt;at++){const ct=n.get(j[at]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),o.memory.textures--),n.remove(j[at])}n.remove(F)}let T=0;function z(){T=0}function k(){const F=T;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),T+=1,F}function V(F){const C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function W(F,C){const j=n.get(F);if(F.isVideoTexture&&mt(F),F.isRenderTargetTexture===!1&&F.version>0&&j.__version!==F.version){const at=F.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(j,F,C);return}}e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+C)}function q(F,C){const j=n.get(F);if(F.version>0&&j.__version!==F.version){G(j,F,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+C)}function R(F,C){const j=n.get(F);if(F.version>0&&j.__version!==F.version){G(j,F,C);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+C)}function N(F,C){const j=n.get(F);if(F.version>0&&j.__version!==F.version){X(j,F,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+C)}const P={[cs]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[Zo]:i.MIRRORED_REPEAT},U={[Je]:i.NEAREST,[tu]:i.NEAREST_MIPMAP_NEAREST,[Zs]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[Yr]:i.LINEAR_MIPMAP_NEAREST,[_n]:i.LINEAR_MIPMAP_LINEAR},B={[su]:i.NEVER,[hu]:i.ALWAYS,[ru]:i.LESS,[Wl]:i.LEQUAL,[ou]:i.EQUAL,[lu]:i.GEQUAL,[au]:i.GREATER,[cu]:i.NOTEQUAL};function H(F,C){if(C.type===vn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===pn||C.magFilter===Yr||C.magFilter===Zs||C.magFilter===_n||C.minFilter===pn||C.minFilter===Yr||C.minFilter===Zs||C.minFilter===_n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,P[C.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,P[C.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,P[C.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,U[C.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,U[C.minFilter]),C.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,B[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Je||C.minFilter!==Zs&&C.minFilter!==_n||C.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function $(F,C){let j=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",E));const at=C.source;let dt=d.get(at);dt===void 0&&(dt={},d.set(at,dt));const ct=V(C);if(ct!==F.__cacheKey){dt[ct]===void 0&&(dt[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),dt[ct].usedTimes++;const It=dt[F.__cacheKey];It!==void 0&&(dt[F.__cacheKey].usedTimes--,It.usedTimes===0&&w(C)),F.__cacheKey=ct,F.__webglTexture=dt[ct].texture}return j}function G(F,C,j){let at=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(at=i.TEXTURE_3D);const dt=$(F,C),ct=C.source;e.bindTexture(at,F.__webglTexture,i.TEXTURE0+j);const It=n.get(ct);if(ct.version!==It.__version||dt===!0){e.activeTexture(i.TEXTURE0+j);const Et=ne.getPrimaries(ne.workingColorSpace),Rt=C.colorSpace===jn?null:ne.getPrimaries(C.colorSpace),Yt=C.colorSpace===jn||Et===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let gt=_(C.image,!1,s.maxTextureSize);gt=Ft(C,gt);const Tt=r.convert(C.format,C.colorSpace),Ot=r.convert(C.type);let kt=g(C.internalFormat,Tt,Ot,C.colorSpace,C.isVideoTexture);H(at,C);let Ct;const Kt=C.mipmaps,Gt=C.isVideoTexture!==!0,oe=It.__version===void 0||dt===!0,O=ct.dataReady,ft=S(C,gt);if(C.isDepthTexture)kt=v(C.format===hs,C.type),oe&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,kt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,kt,gt.width,gt.height,0,Tt,Ot,null));else if(C.isDataTexture)if(Kt.length>0){Gt&&oe&&e.texStorage2D(i.TEXTURE_2D,ft,kt,Kt[0].width,Kt[0].height);for(let et=0,ut=Kt.length;et<ut;et++)Ct=Kt[et],Gt?O&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Ct.width,Ct.height,Tt,Ot,Ct.data):e.texImage2D(i.TEXTURE_2D,et,kt,Ct.width,Ct.height,0,Tt,Ot,Ct.data);C.generateMipmaps=!1}else Gt?(oe&&e.texStorage2D(i.TEXTURE_2D,ft,kt,gt.width,gt.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt.width,gt.height,Tt,Ot,gt.data)):e.texImage2D(i.TEXTURE_2D,0,kt,gt.width,gt.height,0,Tt,Ot,gt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Gt&&oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,kt,Kt[0].width,Kt[0].height,gt.depth);for(let et=0,ut=Kt.length;et<ut;et++)if(Ct=Kt[et],C.format!==nn)if(Tt!==null)if(Gt){if(O)if(C.layerUpdates.size>0){const St=Uc(Ct.width,Ct.height,C.format,C.type);for(const yt of C.layerUpdates){const Nt=Ct.data.subarray(yt*St/Ct.data.BYTES_PER_ELEMENT,(yt+1)*St/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,yt,Ct.width,Ct.height,1,Tt,Nt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Ct.width,Ct.height,gt.depth,Tt,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,kt,Ct.width,Ct.height,gt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Ct.width,Ct.height,gt.depth,Tt,Ot,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,kt,Ct.width,Ct.height,gt.depth,0,Tt,Ot,Ct.data)}else{Gt&&oe&&e.texStorage2D(i.TEXTURE_2D,ft,kt,Kt[0].width,Kt[0].height);for(let et=0,ut=Kt.length;et<ut;et++)Ct=Kt[et],C.format!==nn?Tt!==null?Gt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,Ct.width,Ct.height,Tt,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,et,kt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?O&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Ct.width,Ct.height,Tt,Ot,Ct.data):e.texImage2D(i.TEXTURE_2D,et,kt,Ct.width,Ct.height,0,Tt,Ot,Ct.data)}else if(C.isDataArrayTexture)if(Gt){if(oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,kt,gt.width,gt.height,gt.depth),O)if(C.layerUpdates.size>0){const et=Uc(gt.width,gt.height,C.format,C.type);for(const ut of C.layerUpdates){const St=gt.data.subarray(ut*et/gt.data.BYTES_PER_ELEMENT,(ut+1)*et/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,gt.width,gt.height,1,Tt,Ot,St)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Tt,Ot,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,gt.width,gt.height,gt.depth,0,Tt,Ot,gt.data);else if(C.isData3DTexture)Gt?(oe&&e.texStorage3D(i.TEXTURE_3D,ft,kt,gt.width,gt.height,gt.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Tt,Ot,gt.data)):e.texImage3D(i.TEXTURE_3D,0,kt,gt.width,gt.height,gt.depth,0,Tt,Ot,gt.data);else if(C.isFramebufferTexture){if(oe)if(Gt)e.texStorage2D(i.TEXTURE_2D,ft,kt,gt.width,gt.height);else{let et=gt.width,ut=gt.height;for(let St=0;St<ft;St++)e.texImage2D(i.TEXTURE_2D,St,kt,et,ut,0,Tt,Ot,null),et>>=1,ut>>=1}}else if(Kt.length>0){if(Gt&&oe){const et=Mt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,ft,kt,et.width,et.height)}for(let et=0,ut=Kt.length;et<ut;et++)Ct=Kt[et],Gt?O&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Tt,Ot,Ct):e.texImage2D(i.TEXTURE_2D,et,kt,Tt,Ot,Ct);C.generateMipmaps=!1}else if(Gt){if(oe){const et=Mt(gt);e.texStorage2D(i.TEXTURE_2D,ft,kt,et.width,et.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Ot,gt)}else e.texImage2D(i.TEXTURE_2D,0,kt,Tt,Ot,gt);x(C)&&p(at),It.__version=ct.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function X(F,C,j){if(C.image.length!==6)return;const at=$(F,C),dt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+j);const ct=n.get(dt);if(dt.version!==ct.__version||at===!0){e.activeTexture(i.TEXTURE0+j);const It=ne.getPrimaries(ne.workingColorSpace),Et=C.colorSpace===jn?null:ne.getPrimaries(C.colorSpace),Rt=C.colorSpace===jn||It===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const Yt=C.isCompressedTexture||C.image[0].isCompressedTexture,gt=C.image[0]&&C.image[0].isDataTexture,Tt=[];for(let ut=0;ut<6;ut++)!Yt&&!gt?Tt[ut]=_(C.image[ut],!0,s.maxCubemapSize):Tt[ut]=gt?C.image[ut].image:C.image[ut],Tt[ut]=Ft(C,Tt[ut]);const Ot=Tt[0],kt=r.convert(C.format,C.colorSpace),Ct=r.convert(C.type),Kt=g(C.internalFormat,kt,Ct,C.colorSpace),Gt=C.isVideoTexture!==!0,oe=ct.__version===void 0||at===!0,O=dt.dataReady;let ft=S(C,Ot);H(i.TEXTURE_CUBE_MAP,C);let et;if(Yt){Gt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Kt,Ot.width,Ot.height);for(let ut=0;ut<6;ut++){et=Tt[ut].mipmaps;for(let St=0;St<et.length;St++){const yt=et[St];C.format!==nn?kt!==null?Gt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,St,0,0,yt.width,yt.height,kt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,St,Kt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,St,0,0,yt.width,yt.height,kt,Ct,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,St,Kt,yt.width,yt.height,0,kt,Ct,yt.data)}}}else{if(et=C.mipmaps,Gt&&oe){et.length>0&&ft++;const ut=Mt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Kt,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(gt){Gt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Tt[ut].width,Tt[ut].height,kt,Ct,Tt[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Kt,Tt[ut].width,Tt[ut].height,0,kt,Ct,Tt[ut].data);for(let St=0;St<et.length;St++){const Nt=et[St].image[ut].image;Gt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,St+1,0,0,Nt.width,Nt.height,kt,Ct,Nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,St+1,Kt,Nt.width,Nt.height,0,kt,Ct,Nt.data)}}else{Gt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,kt,Ct,Tt[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Kt,kt,Ct,Tt[ut]);for(let St=0;St<et.length;St++){const yt=et[St];Gt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,St+1,0,0,kt,Ct,yt.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,St+1,Kt,kt,Ct,yt.image[ut])}}}x(C)&&p(i.TEXTURE_CUBE_MAP),ct.__version=dt.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function Q(F,C,j,at,dt,ct){const It=r.convert(j.format,j.colorSpace),Et=r.convert(j.type),Rt=g(j.internalFormat,It,Et,j.colorSpace),Yt=n.get(C),gt=n.get(j);if(gt.__renderTarget=C,!Yt.__hasExternalTextures){const Tt=Math.max(1,C.width>>ct),Ot=Math.max(1,C.height>>ct);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,ct,Rt,Tt,Ot,C.depth,0,It,Et,null):e.texImage2D(dt,ct,Rt,Tt,Ot,0,It,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),vt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,dt,gt.__webglTexture,0,ht(C)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,dt,gt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function J(F,C,j){if(i.bindRenderbuffer(i.RENDERBUFFER,F),C.depthBuffer){const at=C.depthTexture,dt=at&&at.isDepthTexture?at.type:null,ct=v(C.stencilBuffer,dt),It=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=ht(C);vt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,ct,C.width,C.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,ct,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ct,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,F)}else{const at=C.textures;for(let dt=0;dt<at.length;dt++){const ct=at[dt],It=r.convert(ct.format,ct.colorSpace),Et=r.convert(ct.type),Rt=g(ct.internalFormat,It,Et,ct.colorSpace),Yt=ht(C);j&&vt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,Rt,C.width,C.height):vt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt,Rt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function rt(F,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const at=n.get(C.depthTexture);at.__renderTarget=C,(!at.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),W(C.depthTexture,0);const dt=at.__webglTexture,ct=ht(C);if(C.depthTexture.format===is)vt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(C.depthTexture.format===hs)vt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function pt(F){const C=n.get(F),j=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){const at=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),at){const dt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,at.removeEventListener("dispose",dt)};at.addEventListener("dispose",dt),C.__depthDisposeCallback=dt}C.__boundDepthTexture=at}if(F.depthTexture&&!C.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");rt(C.__webglFramebuffer,F)}else if(j){C.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[at]),C.__webglDepthbuffer[at]===void 0)C.__webglDepthbuffer[at]=i.createRenderbuffer(),J(C.__webglDepthbuffer[at],F,!1);else{const dt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=C.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),J(C.__webglDepthbuffer,F,!1);else{const at=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(F,C,j){const at=n.get(F);C!==void 0&&Q(at.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&pt(F)}function tt(F){const C=F.texture,j=n.get(F),at=n.get(C);F.addEventListener("dispose",b);const dt=F.textures,ct=F.isWebGLCubeRenderTarget===!0,It=dt.length>1;if(It||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=C.version,o.memory.textures++),ct){j.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer[Et]=[];for(let Rt=0;Rt<C.mipmaps.length;Rt++)j.__webglFramebuffer[Et][Rt]=i.createFramebuffer()}else j.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer=[];for(let Et=0;Et<C.mipmaps.length;Et++)j.__webglFramebuffer[Et]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(It)for(let Et=0,Rt=dt.length;Et<Rt;Et++){const Yt=n.get(dt[Et]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&vt(F)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Et=0;Et<dt.length;Et++){const Rt=dt[Et];j.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[Et]);const Yt=r.convert(Rt.format,Rt.colorSpace),gt=r.convert(Rt.type),Tt=g(Rt.internalFormat,Yt,gt,Rt.colorSpace,F.isXRRenderTarget===!0),Ot=ht(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,Tt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,j.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),J(j.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),H(i.TEXTURE_CUBE_MAP,C);for(let Et=0;Et<6;Et++)if(C.mipmaps&&C.mipmaps.length>0)for(let Rt=0;Rt<C.mipmaps.length;Rt++)Q(j.__webglFramebuffer[Et][Rt],F,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Rt);else Q(j.__webglFramebuffer[Et],F,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);x(C)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let Et=0,Rt=dt.length;Et<Rt;Et++){const Yt=dt[Et],gt=n.get(Yt);e.bindTexture(i.TEXTURE_2D,gt.__webglTexture),H(i.TEXTURE_2D,Yt),Q(j.__webglFramebuffer,F,Yt,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,0),x(Yt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Et=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,at.__webglTexture),H(Et,C),C.mipmaps&&C.mipmaps.length>0)for(let Rt=0;Rt<C.mipmaps.length;Rt++)Q(j.__webglFramebuffer[Rt],F,C,i.COLOR_ATTACHMENT0,Et,Rt);else Q(j.__webglFramebuffer,F,C,i.COLOR_ATTACHMENT0,Et,0);x(C)&&p(Et),e.unbindTexture()}F.depthBuffer&&pt(F)}function K(F){const C=F.textures;for(let j=0,at=C.length;j<at;j++){const dt=C[j];if(x(dt)){const ct=y(F),It=n.get(dt).__webglTexture;e.bindTexture(ct,It),p(ct),e.unbindTexture()}}}const st=[],D=[];function _t(F){if(F.samples>0){if(vt(F)===!1){const C=F.textures,j=F.width,at=F.height;let dt=i.COLOR_BUFFER_BIT;const ct=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(F),Et=C.length>1;if(Et)for(let Rt=0;Rt<C.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Rt=0;Rt<C.length;Rt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Rt]);const Yt=n.get(C[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Yt,0)}i.blitFramebuffer(0,0,j,at,0,0,j,at,dt,i.NEAREST),l===!0&&(st.length=0,D.length=0,st.push(i.COLOR_ATTACHMENT0+Rt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(st.push(ct),D.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let Rt=0;Rt<C.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Rt]);const Yt=n.get(C[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){const C=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function ht(F){return Math.min(s.maxSamples,F.samples)}function vt(F){const C=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function mt(F){const C=o.render.frame;u.get(F)!==C&&(u.set(F,C),F.update())}function Ft(F,C){const j=F.colorSpace,at=F.format,dt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||j!==us&&j!==jn&&(ne.getTransfer(j)===ae?(at!==nn||dt!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),C}function Mt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=z,this.setTexture2D=W,this.setTexture2DArray=q,this.setTexture3D=R,this.setTextureCube=N,this.rebindTextures=ot,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=vt}function vg(i,t){function e(n,s=jn){let r;const o=ne.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===Ia)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Da)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ul)return i.BYTE;if(n===Nl)return i.SHORT;if(n===Ns)return i.UNSIGNED_SHORT;if(n===La)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===Vs)return i.HALF_FLOAT;if(n===Ol)return i.ALPHA;if(n===zl)return i.RGB;if(n===nn)return i.RGBA;if(n===Bl)return i.LUMINANCE;if(n===kl)return i.LUMINANCE_ALPHA;if(n===is)return i.DEPTH_COMPONENT;if(n===hs)return i.DEPTH_STENCIL;if(n===Ua)return i.RED;if(n===Na)return i.RED_INTEGER;if(n===Hl)return i.RG;if(n===Fa)return i.RG_INTEGER;if(n===Oa)return i.RGBA_INTEGER;if(n===br||n===Tr||n===Ar||n===Rr)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jo||n===Ko||n===jo||n===Qo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ta||n===ea||n===na)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ta||n===ea)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===na)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ia||n===sa||n===ra||n===oa||n===aa||n===ca||n===la||n===ha||n===ua||n===fa||n===da||n===pa||n===ma||n===ga)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ia)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ra)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===aa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ca)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===la)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ha)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ua)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===da)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ma)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ga)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cr||n===xa||n===_a)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Cr)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_a)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===va||n===ya||n===Ma)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ma)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const yg={type:"move"};class Ao{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const x=e.getJointPose(_,n),p=this._getHandJoint(c,_);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Mg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sg=`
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

}`;class wg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Re,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Bn({vertexShader:Mg,fragmentShader:Sg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Eg extends ps{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null;const _=new wg,x=e.getContextAttributes();let p=null,y=null;const g=[],v=[],S=new lt;let E=null;const b=new Ze;b.viewport=new ce;const A=new Ze;A.viewport=new ce;const w=[b,A],M=new Wf;let T=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let X=g[G];return X===void 0&&(X=new Ao,g[G]=X),X.getTargetRaySpace()},this.getControllerGrip=function(G){let X=g[G];return X===void 0&&(X=new Ao,g[G]=X),X.getGripSpace()},this.getHand=function(G){let X=g[G];return X===void 0&&(X=new Ao,g[G]=X),X.getHandSpace()};function k(G){const X=v.indexOf(G.inputSource);if(X===-1)return;const Q=g[X];Q!==void 0&&(Q.update(G.inputSource,G.frame,c||o),Q.dispatchEvent({type:G.type,data:G.inputSource}))}function V(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",W);for(let G=0;G<g.length;G++){const X=v[G];X!==null&&(v[G]=null,g[G].disconnect(X))}T=null,z=null,_.reset(),t.setRenderTarget(p),f=null,d=null,h=null,s=null,y=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",V),s.addEventListener("inputsourceschange",W),x.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(S),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let Q=null,J=null,rt=null;x.depth&&(rt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=x.stencil?hs:is,J=x.stencil?ls:Ei);const pt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new bi(d.textureWidth,d.textureHeight,{format:nn,type:zn,depthTexture:new nh(d.textureWidth,d.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const Q={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new bi(f.framebufferWidth,f.framebufferHeight,{format:nn,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(G){for(let X=0;X<G.removed.length;X++){const Q=G.removed[X],J=v.indexOf(Q);J>=0&&(v[J]=null,g[J].disconnect(Q))}for(let X=0;X<G.added.length;X++){const Q=G.added[X];let J=v.indexOf(Q);if(J===-1){for(let pt=0;pt<g.length;pt++)if(pt>=v.length){v.push(Q),J=pt;break}else if(v[pt]===null){v[pt]=Q,J=pt;break}if(J===-1)break}const rt=g[J];rt&&rt.connect(Q)}}const q=new I,R=new I;function N(G,X,Q){q.setFromMatrixPosition(X.matrixWorld),R.setFromMatrixPosition(Q.matrixWorld);const J=q.distanceTo(R),rt=X.projectionMatrix.elements,pt=Q.projectionMatrix.elements,ot=rt[14]/(rt[10]-1),tt=rt[14]/(rt[10]+1),K=(rt[9]+1)/rt[5],st=(rt[9]-1)/rt[5],D=(rt[8]-1)/rt[0],_t=(pt[8]+1)/pt[0],ht=ot*D,vt=ot*_t,mt=J/(-D+_t),Ft=mt*-D;if(X.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ft),G.translateZ(mt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),rt[10]===-1)G.projectionMatrix.copy(X.projectionMatrix),G.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{const Mt=ot+mt,F=tt+mt,C=ht-Ft,j=vt+(J-Ft),at=K*tt/F*Mt,dt=st*tt/F*Mt;G.projectionMatrix.makePerspective(C,j,at,dt,Mt,F),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function P(G,X){X===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(X.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let X=G.near,Q=G.far;_.texture!==null&&(_.depthNear>0&&(X=_.depthNear),_.depthFar>0&&(Q=_.depthFar)),M.near=A.near=b.near=X,M.far=A.far=b.far=Q,(T!==M.near||z!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),T=M.near,z=M.far),b.layers.mask=G.layers.mask|2,A.layers.mask=G.layers.mask|4,M.layers.mask=b.layers.mask|A.layers.mask;const J=G.parent,rt=M.cameras;P(M,J);for(let pt=0;pt<rt.length;pt++)P(rt[pt],J);rt.length===2?N(M,b,A):M.projectionMatrix.copy(b.projectionMatrix),U(G,M,J)};function U(G,X,Q){Q===null?G.matrix.copy(X.matrixWorld):(G.matrix.copy(Q.matrixWorld),G.matrix.invert(),G.matrix.multiply(X.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(X.projectionMatrix),G.projectionMatrixInverse.copy(X.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Fs*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let B=null;function H(G,X){if(u=X.getViewerPose(c||o),m=X,u!==null){const Q=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let J=!1;Q.length!==M.cameras.length&&(M.cameras.length=0,J=!0);for(let pt=0;pt<Q.length;pt++){const ot=Q[pt];let tt=null;if(f!==null)tt=f.getViewport(ot);else{const st=h.getViewSubImage(d,ot);tt=st.viewport,pt===0&&(t.setRenderTargetTextures(y,st.colorTexture,d.ignoreDepthValues?void 0:st.depthStencilTexture),t.setRenderTarget(y))}let K=w[pt];K===void 0&&(K=new Ze,K.layers.enable(pt),K.viewport=new ce,w[pt]=K),K.matrix.fromArray(ot.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(ot.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(tt.x,tt.y,tt.width,tt.height),pt===0&&(M.matrix.copy(K.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),J===!0&&M.cameras.push(K)}const rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")){const pt=h.getDepthInformation(Q[0]);pt&&pt.isValid&&pt.texture&&_.init(t,pt,s.renderState)}}for(let Q=0;Q<g.length;Q++){const J=v[Q],rt=g[Q];J!==null&&rt!==void 0&&rt.update(J,X,c||o)}B&&B(G,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),m=null}const $=new ph;$.setAnimationLoop(H),this.setAnimationLoop=function(G){B=G},this.dispose=function(){}}}const fi=new Ke,bg=new le;function Tg(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,jl(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,y,g,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),h(x,p)):p.isMeshPhongMaterial?(r(x,p),u(x,p)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&f(x,p,v)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),_(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,y,g):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Ie&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Ie&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const y=t.get(p),g=y.envMap,v=y.envMapRotation;g&&(x.envMap.value=g,fi.copy(v),fi.x*=-1,fi.y*=-1,fi.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),x.envMapRotation.value.setFromMatrix4(bg.makeRotationFromEuler(fi)),x.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,y,g){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*y,x.scale.value=g*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function h(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,y){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ie&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function _(x,p){const y=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ag(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,g){const v=g.program;n.uniformBlockBinding(y,v)}function c(y,g){let v=s[y.id];v===void 0&&(m(y),v=u(y),s[y.id]=v,y.addEventListener("dispose",x));const S=g.program;n.updateUBOMapping(y,S);const E=t.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function u(y){const g=h();y.__bindingPointIndex=g;const v=i.createBuffer(),S=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,v),v}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const g=s[y.id],v=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let E=0,b=v.length;E<b;E++){const A=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,M=A.length;w<M;w++){const T=A[w];if(f(T,E,w,S)===!0){const z=T.__offset,k=Array.isArray(T.value)?T.value:[T.value];let V=0;for(let W=0;W<k.length;W++){const q=k[W],R=_(q);typeof q=="number"||typeof q=="boolean"?(T.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,z+V,T.__data)):q.isMatrix3?(T.__data[0]=q.elements[0],T.__data[1]=q.elements[1],T.__data[2]=q.elements[2],T.__data[3]=0,T.__data[4]=q.elements[3],T.__data[5]=q.elements[4],T.__data[6]=q.elements[5],T.__data[7]=0,T.__data[8]=q.elements[6],T.__data[9]=q.elements[7],T.__data[10]=q.elements[8],T.__data[11]=0):(q.toArray(T.__data,V),V+=R.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,g,v,S){const E=y.value,b=g+"_"+v;if(S[b]===void 0)return typeof E=="number"||typeof E=="boolean"?S[b]=E:S[b]=E.clone(),!0;{const A=S[b];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return S[b]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function m(y){const g=y.uniforms;let v=0;const S=16;for(let b=0,A=g.length;b<A;b++){const w=Array.isArray(g[b])?g[b]:[g[b]];for(let M=0,T=w.length;M<T;M++){const z=w[M],k=Array.isArray(z.value)?z.value:[z.value];for(let V=0,W=k.length;V<W;V++){const q=k[V],R=_(q),N=v%S,P=N%R.boundary,U=N+P;v+=P,U!==0&&S-U<R.storage&&(v+=S-U),z.__data=new Float32Array(R.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=R.storage}}}const E=v%S;return E>0&&(v+=S-E),y.__size=v,y.__cache={},this}function _(y){const g={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(g.boundary=4,g.storage=4):y.isVector2?(g.boundary=8,g.storage=8):y.isVector3||y.isColor?(g.boundary=16,g.storage=12):y.isVector4?(g.boundary=16,g.storage=16):y.isMatrix3?(g.boundary=48,g.storage=48):y.isMatrix4?(g.boundary=64,g.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),g}function x(y){const g=y.target;g.removeEventListener("dispose",x);const v=o.indexOf(g.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[g.id]),delete s[g.id],delete r[g.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Rg{constructor(t={}){const{canvas:e=Au(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),_=new Int32Array(4);let x=null,p=null;const y=[],g=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pe,this.toneMapping=ni,this.toneMappingExposure=1;const v=this;let S=!1,E=0,b=0,A=null,w=-1,M=null;const T=new ce,z=new ce;let k=null;const V=new zt(0);let W=0,q=e.width,R=e.height,N=1,P=null,U=null;const B=new ce(0,0,q,R),H=new ce(0,0,q,R);let $=!1;const G=new ka;let X=!1,Q=!1;this.transmissionResolutionScale=1;const J=new le,rt=new le,pt=new I,ot=new ce,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let K=!1;function st(){return A===null?N:1}let D=n;function _t(L,Y){return e.getContext(L,Y)}try{const L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Pa}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",yt,!1),D===null){const Y="webgl2";if(D=_t(Y,L),D===null)throw _t(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let ht,vt,mt,Ft,Mt,F,C,j,at,dt,ct,It,Et,Rt,Yt,gt,Tt,Ot,kt,Ct,Kt,Gt,oe,O;function ft(){ht=new Om(D),ht.init(),Gt=new vg(D,ht),vt=new Lm(D,ht,t,Gt),mt=new xg(D,ht),vt.reverseDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),Ft=new km(D),Mt=new sg,F=new _g(D,ht,mt,Mt,vt,Gt,Ft),C=new Dm(v),j=new Fm(v),at=new $f(D),oe=new Cm(D,at),dt=new zm(D,at,Ft,oe),ct=new Vm(D,dt,at,Ft),kt=new Hm(D,vt,F),gt=new Im(Mt),It=new ig(v,C,j,ht,vt,oe,gt),Et=new Tg(v,Mt),Rt=new og,Yt=new fg(ht),Ot=new Rm(v,C,j,mt,ct,f,l),Tt=new mg(v,ct,vt),O=new Ag(D,Ft,vt,mt),Ct=new Pm(D,ht,Ft),Kt=new Bm(D,ht,Ft),Ft.programs=It.programs,v.capabilities=vt,v.extensions=ht,v.properties=Mt,v.renderLists=Rt,v.shadowMap=Tt,v.state=mt,v.info=Ft}ft();const et=new Eg(v,D);this.xr=et,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const L=ht.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=ht.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(L){L!==void 0&&(N=L,this.setSize(q,R,!1))},this.getSize=function(L){return L.set(q,R)},this.setSize=function(L,Y,nt=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=L,R=Y,e.width=Math.floor(L*N),e.height=Math.floor(Y*N),nt===!0&&(e.style.width=L+"px",e.style.height=Y+"px"),this.setViewport(0,0,L,Y)},this.getDrawingBufferSize=function(L){return L.set(q*N,R*N).floor()},this.setDrawingBufferSize=function(L,Y,nt){q=L,R=Y,N=nt,e.width=Math.floor(L*nt),e.height=Math.floor(Y*nt),this.setViewport(0,0,L,Y)},this.getCurrentViewport=function(L){return L.copy(T)},this.getViewport=function(L){return L.copy(B)},this.setViewport=function(L,Y,nt,it){L.isVector4?B.set(L.x,L.y,L.z,L.w):B.set(L,Y,nt,it),mt.viewport(T.copy(B).multiplyScalar(N).round())},this.getScissor=function(L){return L.copy(H)},this.setScissor=function(L,Y,nt,it){L.isVector4?H.set(L.x,L.y,L.z,L.w):H.set(L,Y,nt,it),mt.scissor(z.copy(H).multiplyScalar(N).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(L){mt.setScissorTest($=L)},this.setOpaqueSort=function(L){P=L},this.setTransparentSort=function(L){U=L},this.getClearColor=function(L){return L.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(L=!0,Y=!0,nt=!0){let it=0;if(L){let Z=!1;if(A!==null){const xt=A.texture.format;Z=xt===Oa||xt===Fa||xt===Na}if(Z){const xt=A.texture.type,At=xt===zn||xt===Ei||xt===Ns||xt===ls||xt===Ia||xt===Da,Lt=Ot.getClearColor(),Dt=Ot.getClearAlpha(),Vt=Lt.r,Wt=Lt.g,Bt=Lt.b;At?(m[0]=Vt,m[1]=Wt,m[2]=Bt,m[3]=Dt,D.clearBufferuiv(D.COLOR,0,m)):(_[0]=Vt,_[1]=Wt,_[2]=Bt,_[3]=Dt,D.clearBufferiv(D.COLOR,0,_))}else it|=D.COLOR_BUFFER_BIT}Y&&(it|=D.DEPTH_BUFFER_BIT),nt&&(it|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Ot.dispose(),Rt.dispose(),Yt.dispose(),Mt.dispose(),C.dispose(),j.dispose(),ct.dispose(),oe.dispose(),O.dispose(),It.dispose(),et.dispose(),et.removeEventListener("sessionstart",te),et.removeEventListener("sessionend",Ve),an.stop()};function ut(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const L=Ft.autoReset,Y=Tt.enabled,nt=Tt.autoUpdate,it=Tt.needsUpdate,Z=Tt.type;ft(),Ft.autoReset=L,Tt.enabled=Y,Tt.autoUpdate=nt,Tt.needsUpdate=it,Tt.type=Z}function yt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Nt(L){const Y=L.target;Y.removeEventListener("dispose",Nt),Qt(Y)}function Qt(L){he(L),Mt.remove(L)}function he(L){const Y=Mt.get(L).programs;Y!==void 0&&(Y.forEach(function(nt){It.releaseProgram(nt)}),L.isShaderMaterial&&It.releaseShaderCache(L))}this.renderBufferDirect=function(L,Y,nt,it,Z,xt){Y===null&&(Y=tt);const At=Z.isMesh&&Z.matrixWorld.determinant()<0,Lt=Ci(L,Y,nt,it,Z);mt.setMaterial(it,At);let Dt=nt.index,Vt=1;if(it.wireframe===!0){if(Dt=dt.getWireframeAttribute(nt),Dt===void 0)return;Vt=2}const Wt=nt.drawRange,Bt=nt.attributes.position;let jt=Wt.start*Vt,ie=(Wt.start+Wt.count)*Vt;xt!==null&&(jt=Math.max(jt,xt.start*Vt),ie=Math.min(ie,(xt.start+xt.count)*Vt)),Dt!==null?(jt=Math.max(jt,0),ie=Math.min(ie,Dt.count)):Bt!=null&&(jt=Math.max(jt,0),ie=Math.min(ie,Bt.count));const ve=ie-jt;if(ve<0||ve===1/0)return;oe.setup(Z,it,Lt,nt,Dt);let xe,ee=Ct;if(Dt!==null&&(xe=at.get(Dt),ee=Kt,ee.setIndex(xe)),Z.isMesh)it.wireframe===!0?(mt.setLineWidth(it.wireframeLinewidth*st()),ee.setMode(D.LINES)):ee.setMode(D.TRIANGLES);else if(Z.isLine){let Ht=it.linewidth;Ht===void 0&&(Ht=1),mt.setLineWidth(Ht*st()),Z.isLineSegments?ee.setMode(D.LINES):Z.isLineLoop?ee.setMode(D.LINE_LOOP):ee.setMode(D.LINE_STRIP)}else Z.isPoints?ee.setMode(D.POINTS):Z.isSprite&&ee.setMode(D.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)ee.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))ee.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const Ht=Z._multiDrawStarts,Te=Z._multiDrawCounts,se=Z._multiDrawCount,ln=Dt?at.get(Dt).bytesPerElement:1,Pi=Mt.get(it).currentProgram.getUniforms();for(let qe=0;qe<se;qe++)Pi.setValue(D,"_gl_DrawID",qe),ee.render(Ht[qe]/ln,Te[qe])}else if(Z.isInstancedMesh)ee.renderInstances(jt,ve,Z.count);else if(nt.isInstancedBufferGeometry){const Ht=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Te=Math.min(nt.instanceCount,Ht);ee.renderInstances(jt,ve,Te)}else ee.render(jt,ve)};function Xt(L,Y,nt){L.transparent===!0&&L.side===_e&&L.forceSinglePass===!1?(L.side=Ie,L.needsUpdate=!0,En(L,Y,nt),L.side=On,L.needsUpdate=!0,En(L,Y,nt),L.side=_e):En(L,Y,nt)}this.compile=function(L,Y,nt=null){nt===null&&(nt=L),p=Yt.get(nt),p.init(Y),g.push(p),nt.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),L!==nt&&L.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();const it=new Set;return L.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const xt=Z.material;if(xt)if(Array.isArray(xt))for(let At=0;At<xt.length;At++){const Lt=xt[At];Xt(Lt,nt,Z),it.add(Lt)}else Xt(xt,nt,Z),it.add(xt)}),g.pop(),p=null,it},this.compileAsync=function(L,Y,nt=null){const it=this.compile(L,Y,nt);return new Promise(Z=>{function xt(){if(it.forEach(function(At){Mt.get(At).currentProgram.isReady()&&it.delete(At)}),it.size===0){Z(L);return}setTimeout(xt,10)}ht.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Ee=null;function He(L){Ee&&Ee(L)}function te(){an.stop()}function Ve(){an.start()}const an=new ph;an.setAnimationLoop(He),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(L){Ee=L,et.setAnimationLoop(L),L===null?an.stop():an.start()},et.addEventListener("sessionstart",te),et.addEventListener("sessionend",Ve),this.render=function(L,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(Y),Y=et.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,Y,A),p=Yt.get(L,g.length),p.init(Y),g.push(p),rt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G.setFromProjectionMatrix(rt),Q=this.localClippingEnabled,X=gt.init(this.clippingPlanes,Q),x=Rt.get(L,y.length),x.init(),y.push(x),et.enabled===!0&&et.isPresenting===!0){const xt=v.xr.getDepthSensingMesh();xt!==null&&De(xt,Y,-1/0,v.sortObjects)}De(L,Y,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(P,U),K=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,K&&Ot.addToRenderList(x,L),this.info.render.frame++,X===!0&&gt.beginShadows();const nt=p.state.shadowsArray;Tt.render(nt,L,Y),X===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const it=x.opaque,Z=x.transmissive;if(p.setupLights(),Y.isArrayCamera){const xt=Y.cameras;if(Z.length>0)for(let At=0,Lt=xt.length;At<Lt;At++){const Dt=xt[At];Vn(it,Z,L,Dt)}K&&Ot.render(L);for(let At=0,Lt=xt.length;At<Lt;At++){const Dt=xt[At];Hn(x,L,Dt,Dt.viewport)}}else Z.length>0&&Vn(it,Z,L,Y),K&&Ot.render(L),Hn(x,L,Y);A!==null&&b===0&&(F.updateMultisampleRenderTarget(A),F.updateRenderTargetMipmap(A)),L.isScene===!0&&L.onAfterRender(v,L,Y),oe.resetDefaultState(),w=-1,M=null,g.pop(),g.length>0?(p=g[g.length-1],X===!0&&gt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?x=y[y.length-1]:x=null};function De(L,Y,nt,it){if(L.visible===!1)return;if(L.layers.test(Y.layers)){if(L.isGroup)nt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Y);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||G.intersectsSprite(L)){it&&ot.setFromMatrixPosition(L.matrixWorld).applyMatrix4(rt);const At=ct.update(L),Lt=L.material;Lt.visible&&x.push(L,At,Lt,nt,ot.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||G.intersectsObject(L))){const At=ct.update(L),Lt=L.material;if(it&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ot.copy(L.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),ot.copy(At.boundingSphere.center)),ot.applyMatrix4(L.matrixWorld).applyMatrix4(rt)),Array.isArray(Lt)){const Dt=At.groups;for(let Vt=0,Wt=Dt.length;Vt<Wt;Vt++){const Bt=Dt[Vt],jt=Lt[Bt.materialIndex];jt&&jt.visible&&x.push(L,At,jt,nt,ot.z,Bt)}}else Lt.visible&&x.push(L,At,Lt,nt,ot.z,null)}}const xt=L.children;for(let At=0,Lt=xt.length;At<Lt;At++)De(xt[At],Y,nt,it)}function Hn(L,Y,nt,it){const Z=L.opaque,xt=L.transmissive,At=L.transparent;p.setupLightsView(nt),X===!0&&gt.setGlobalState(v.clippingPlanes,nt),it&&mt.viewport(T.copy(it)),Z.length>0&&wn(Z,Y,nt),xt.length>0&&wn(xt,Y,nt),At.length>0&&wn(At,Y,nt),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Vn(L,Y,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[it.id]===void 0&&(p.state.transmissionRenderTarget[it.id]=new bi(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?Vs:zn,minFilter:_n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const xt=p.state.transmissionRenderTarget[it.id],At=it.viewport||T;xt.setSize(At.z*v.transmissionResolutionScale,At.w*v.transmissionResolutionScale);const Lt=v.getRenderTarget();v.setRenderTarget(xt),v.getClearColor(V),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),K&&Ot.render(nt);const Dt=v.toneMapping;v.toneMapping=ni;const Vt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),p.setupLightsView(it),X===!0&&gt.setGlobalState(v.clippingPlanes,it),wn(L,nt,it),F.updateMultisampleRenderTarget(xt),F.updateRenderTargetMipmap(xt),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Bt=0,jt=Y.length;Bt<jt;Bt++){const ie=Y[Bt],ve=ie.object,xe=ie.geometry,ee=ie.material,Ht=ie.group;if(ee.side===_e&&ve.layers.test(it.layers)){const Te=ee.side;ee.side=Ie,ee.needsUpdate=!0,ri(ve,nt,it,xe,ee,Ht),ee.side=Te,ee.needsUpdate=!0,Wt=!0}}Wt===!0&&(F.updateMultisampleRenderTarget(xt),F.updateRenderTargetMipmap(xt))}v.setRenderTarget(Lt),v.setClearColor(V,W),Vt!==void 0&&(it.viewport=Vt),v.toneMapping=Dt}function wn(L,Y,nt){const it=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,xt=L.length;Z<xt;Z++){const At=L[Z],Lt=At.object,Dt=At.geometry,Vt=it===null?At.material:it,Wt=At.group;Lt.layers.test(nt.layers)&&ri(Lt,Y,nt,Dt,Vt,Wt)}}function ri(L,Y,nt,it,Z,xt){L.onBeforeRender(v,Y,nt,it,Z,xt),L.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Z.onBeforeRender(v,Y,nt,it,L,xt),Z.transparent===!0&&Z.side===_e&&Z.forceSinglePass===!1?(Z.side=Ie,Z.needsUpdate=!0,v.renderBufferDirect(nt,Y,it,Z,L,xt),Z.side=On,Z.needsUpdate=!0,v.renderBufferDirect(nt,Y,it,Z,L,xt),Z.side=_e):v.renderBufferDirect(nt,Y,it,Z,L,xt),L.onAfterRender(v,Y,nt,it,Z,xt)}function En(L,Y,nt){Y.isScene!==!0&&(Y=tt);const it=Mt.get(L),Z=p.state.lights,xt=p.state.shadowsArray,At=Z.state.version,Lt=It.getParameters(L,Z.state,xt,Y,nt),Dt=It.getProgramCacheKey(Lt);let Vt=it.programs;it.environment=L.isMeshStandardMaterial?Y.environment:null,it.fog=Y.fog,it.envMap=(L.isMeshStandardMaterial?j:C).get(L.envMap||it.environment),it.envMapRotation=it.environment!==null&&L.envMap===null?Y.environmentRotation:L.envMapRotation,Vt===void 0&&(L.addEventListener("dispose",Nt),Vt=new Map,it.programs=Vt);let Wt=Vt.get(Dt);if(Wt!==void 0){if(it.currentProgram===Wt&&it.lightsStateVersion===At)return cn(L,Lt),Wt}else Lt.uniforms=It.getUniforms(L),L.onBeforeCompile(Lt,v),Wt=It.acquireProgram(Lt,Dt),Vt.set(Dt,Wt),it.uniforms=Lt.uniforms;const Bt=it.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Bt.clippingPlanes=gt.uniform),cn(L,Lt),it.needsLights=Xs(L),it.lightsStateVersion=At,it.needsLights&&(Bt.ambientLightColor.value=Z.state.ambient,Bt.lightProbe.value=Z.state.probe,Bt.directionalLights.value=Z.state.directional,Bt.directionalLightShadows.value=Z.state.directionalShadow,Bt.spotLights.value=Z.state.spot,Bt.spotLightShadows.value=Z.state.spotShadow,Bt.rectAreaLights.value=Z.state.rectArea,Bt.ltc_1.value=Z.state.rectAreaLTC1,Bt.ltc_2.value=Z.state.rectAreaLTC2,Bt.pointLights.value=Z.state.point,Bt.pointLightShadows.value=Z.state.pointShadow,Bt.hemisphereLights.value=Z.state.hemi,Bt.directionalShadowMap.value=Z.state.directionalShadowMap,Bt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Bt.spotShadowMap.value=Z.state.spotShadowMap,Bt.spotLightMatrix.value=Z.state.spotLightMatrix,Bt.spotLightMap.value=Z.state.spotLightMap,Bt.pointShadowMap.value=Z.state.pointShadowMap,Bt.pointShadowMatrix.value=Z.state.pointShadowMatrix),it.currentProgram=Wt,it.uniformsList=null,Wt}function gs(L){if(L.uniformsList===null){const Y=L.currentProgram.getUniforms();L.uniformsList=Lr.seqWithValue(Y.seq,L.uniforms)}return L.uniformsList}function cn(L,Y){const nt=Mt.get(L);nt.outputColorSpace=Y.outputColorSpace,nt.batching=Y.batching,nt.batchingColor=Y.batchingColor,nt.instancing=Y.instancing,nt.instancingColor=Y.instancingColor,nt.instancingMorph=Y.instancingMorph,nt.skinning=Y.skinning,nt.morphTargets=Y.morphTargets,nt.morphNormals=Y.morphNormals,nt.morphColors=Y.morphColors,nt.morphTargetsCount=Y.morphTargetsCount,nt.numClippingPlanes=Y.numClippingPlanes,nt.numIntersection=Y.numClipIntersection,nt.vertexAlphas=Y.vertexAlphas,nt.vertexTangents=Y.vertexTangents,nt.toneMapping=Y.toneMapping}function Ci(L,Y,nt,it,Z){Y.isScene!==!0&&(Y=tt),F.resetTextureUnits();const xt=Y.fog,At=it.isMeshStandardMaterial?Y.environment:null,Lt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:us,Dt=(it.isMeshStandardMaterial?j:C).get(it.envMap||At),Vt=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Wt=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Bt=!!nt.morphAttributes.position,jt=!!nt.morphAttributes.normal,ie=!!nt.morphAttributes.color;let ve=ni;it.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ve=v.toneMapping);const xe=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,ee=xe!==void 0?xe.length:0,Ht=Mt.get(it),Te=p.state.lights;if(X===!0&&(Q===!0||L!==M)){const Ue=L===M&&it.id===w;gt.setState(it,L,Ue)}let se=!1;it.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Te.state.version||Ht.outputColorSpace!==Lt||Z.isBatchedMesh&&Ht.batching===!1||!Z.isBatchedMesh&&Ht.batching===!0||Z.isBatchedMesh&&Ht.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Ht.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Ht.instancing===!1||!Z.isInstancedMesh&&Ht.instancing===!0||Z.isSkinnedMesh&&Ht.skinning===!1||!Z.isSkinnedMesh&&Ht.skinning===!0||Z.isInstancedMesh&&Ht.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ht.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ht.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ht.instancingMorph===!1&&Z.morphTexture!==null||Ht.envMap!==Dt||it.fog===!0&&Ht.fog!==xt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==gt.numPlanes||Ht.numIntersection!==gt.numIntersection)||Ht.vertexAlphas!==Vt||Ht.vertexTangents!==Wt||Ht.morphTargets!==Bt||Ht.morphNormals!==jt||Ht.morphColors!==ie||Ht.toneMapping!==ve||Ht.morphTargetsCount!==ee)&&(se=!0):(se=!0,Ht.__version=it.version);let ln=Ht.currentProgram;se===!0&&(ln=En(it,Y,Z));let Pi=!1,qe=!1,xs=!1;const de=ln.getUniforms(),je=Ht.uniforms;if(mt.useProgram(ln.program)&&(Pi=!0,qe=!0,xs=!0),it.id!==w&&(w=it.id,qe=!0),Pi||M!==L){mt.buffers.depth.getReversed()?(J.copy(L.projectionMatrix),Cu(J),Pu(J),de.setValue(D,"projectionMatrix",J)):de.setValue(D,"projectionMatrix",L.projectionMatrix),de.setValue(D,"viewMatrix",L.matrixWorldInverse);const Ge=de.map.cameraPosition;Ge!==void 0&&Ge.setValue(D,pt.setFromMatrixPosition(L.matrixWorld)),vt.logarithmicDepthBuffer&&de.setValue(D,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&de.setValue(D,"isOrthographic",L.isOrthographicCamera===!0),M!==L&&(M=L,qe=!0,xs=!0)}if(Z.isSkinnedMesh){de.setOptional(D,Z,"bindMatrix"),de.setOptional(D,Z,"bindMatrixInverse");const Ue=Z.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),de.setValue(D,"boneTexture",Ue.boneTexture,F))}Z.isBatchedMesh&&(de.setOptional(D,Z,"batchingTexture"),de.setValue(D,"batchingTexture",Z._matricesTexture,F),de.setOptional(D,Z,"batchingIdTexture"),de.setValue(D,"batchingIdTexture",Z._indirectTexture,F),de.setOptional(D,Z,"batchingColorTexture"),Z._colorsTexture!==null&&de.setValue(D,"batchingColorTexture",Z._colorsTexture,F));const Qe=nt.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&kt.update(Z,nt,ln),(qe||Ht.receiveShadow!==Z.receiveShadow)&&(Ht.receiveShadow=Z.receiveShadow,de.setValue(D,"receiveShadow",Z.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(je.envMap.value=Dt,je.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&Y.environment!==null&&(je.envMapIntensity.value=Y.environmentIntensity),qe&&(de.setValue(D,"toneMappingExposure",v.toneMappingExposure),Ht.needsLights&&qr(je,xs),xt&&it.fog===!0&&Et.refreshFogUniforms(je,xt),Et.refreshMaterialUniforms(je,it,N,R,p.state.transmissionRenderTarget[L.id]),Lr.upload(D,gs(Ht),je,F)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Lr.upload(D,gs(Ht),je,F),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&de.setValue(D,"center",Z.center),de.setValue(D,"modelViewMatrix",Z.modelViewMatrix),de.setValue(D,"normalMatrix",Z.normalMatrix),de.setValue(D,"modelMatrix",Z.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){const Ue=it.uniformsGroups;for(let Ge=0,$r=Ue.length;Ge<$r;Ge++){const oi=Ue[Ge];O.update(oi,ln),O.bind(oi,ln)}}return ln}function qr(L,Y){L.ambientLightColor.needsUpdate=Y,L.lightProbe.needsUpdate=Y,L.directionalLights.needsUpdate=Y,L.directionalLightShadows.needsUpdate=Y,L.pointLights.needsUpdate=Y,L.pointLightShadows.needsUpdate=Y,L.spotLights.needsUpdate=Y,L.spotLightShadows.needsUpdate=Y,L.rectAreaLights.needsUpdate=Y,L.hemisphereLights.needsUpdate=Y}function Xs(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(L,Y,nt){Mt.get(L.texture).__webglTexture=Y,Mt.get(L.depthTexture).__webglTexture=nt;const it=Mt.get(L);it.__hasExternalTextures=!0,it.__autoAllocateDepthBuffer=nt===void 0,it.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,Y){const nt=Mt.get(L);nt.__webglFramebuffer=Y,nt.__useDefaultFramebuffer=Y===void 0};const qs=D.createFramebuffer();this.setRenderTarget=function(L,Y=0,nt=0){A=L,E=Y,b=nt;let it=!0,Z=null,xt=!1,At=!1;if(L){const Dt=Mt.get(L);if(Dt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(D.FRAMEBUFFER,null),it=!1;else if(Dt.__webglFramebuffer===void 0)F.setupRenderTarget(L);else if(Dt.__hasExternalTextures)F.rebindTextures(L,Mt.get(L.texture).__webglTexture,Mt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Bt=L.depthTexture;if(Dt.__boundDepthTexture!==Bt){if(Bt!==null&&Mt.has(Bt)&&(L.width!==Bt.image.width||L.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(L)}}const Vt=L.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(At=!0);const Wt=Mt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Wt[Y])?Z=Wt[Y][nt]:Z=Wt[Y],xt=!0):L.samples>0&&F.useMultisampledRTT(L)===!1?Z=Mt.get(L).__webglMultisampledFramebuffer:Array.isArray(Wt)?Z=Wt[nt]:Z=Wt,T.copy(L.viewport),z.copy(L.scissor),k=L.scissorTest}else T.copy(B).multiplyScalar(N).floor(),z.copy(H).multiplyScalar(N).floor(),k=$;if(nt!==0&&(Z=qs),mt.bindFramebuffer(D.FRAMEBUFFER,Z)&&it&&mt.drawBuffers(L,Z),mt.viewport(T),mt.scissor(z),mt.setScissorTest(k),xt){const Dt=Mt.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Dt.__webglTexture,nt)}else if(At){const Dt=Mt.get(L.texture),Vt=Y;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Dt.__webglTexture,nt,Vt)}else if(L!==null&&nt!==0){const Dt=Mt.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Dt.__webglTexture,nt)}w=-1},this.readRenderTargetPixels=function(L,Y,nt,it,Z,xt,At){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Mt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&At!==void 0&&(Lt=Lt[At]),Lt){mt.bindFramebuffer(D.FRAMEBUFFER,Lt);try{const Dt=L.texture,Vt=Dt.format,Wt=Dt.type;if(!vt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=L.width-it&&nt>=0&&nt<=L.height-Z&&D.readPixels(Y,nt,it,Z,Gt.convert(Vt),Gt.convert(Wt),xt)}finally{const Dt=A!==null?Mt.get(A).__webglFramebuffer:null;mt.bindFramebuffer(D.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(L,Y,nt,it,Z,xt,At){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Mt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&At!==void 0&&(Lt=Lt[At]),Lt){const Dt=L.texture,Vt=Dt.format,Wt=Dt.type;if(!vt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=L.width-it&&nt>=0&&nt<=L.height-Z){mt.bindFramebuffer(D.FRAMEBUFFER,Lt);const Bt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Bt),D.bufferData(D.PIXEL_PACK_BUFFER,xt.byteLength,D.STREAM_READ),D.readPixels(Y,nt,it,Z,Gt.convert(Vt),Gt.convert(Wt),0);const jt=A!==null?Mt.get(A).__webglFramebuffer:null;mt.bindFramebuffer(D.FRAMEBUFFER,jt);const ie=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Ru(D,ie,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Bt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,xt),D.deleteBuffer(Bt),D.deleteSync(ie),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,Y=null,nt=0){L.isTexture!==!0&&(ji("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,L=arguments[1]);const it=Math.pow(2,-nt),Z=Math.floor(L.image.width*it),xt=Math.floor(L.image.height*it),At=Y!==null?Y.x:0,Lt=Y!==null?Y.y:0;F.setTexture2D(L,0),D.copyTexSubImage2D(D.TEXTURE_2D,nt,0,0,At,Lt,Z,xt),mt.unbindTexture()};const $s=D.createFramebuffer(),Ys=D.createFramebuffer();this.copyTextureToTexture=function(L,Y,nt=null,it=null,Z=0,xt=null){L.isTexture!==!0&&(ji("WebGLRenderer: copyTextureToTexture function signature has changed."),it=arguments[0]||null,L=arguments[1],Y=arguments[2],xt=arguments[3]||0,nt=null),xt===null&&(Z!==0?(ji("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xt=Z,Z=0):xt=0);let At,Lt,Dt,Vt,Wt,Bt,jt,ie,ve;const xe=L.isCompressedTexture?L.mipmaps[xt]:L.image;if(nt!==null)At=nt.max.x-nt.min.x,Lt=nt.max.y-nt.min.y,Dt=nt.isBox3?nt.max.z-nt.min.z:1,Vt=nt.min.x,Wt=nt.min.y,Bt=nt.isBox3?nt.min.z:0;else{const Qe=Math.pow(2,-Z);At=Math.floor(xe.width*Qe),Lt=Math.floor(xe.height*Qe),L.isDataArrayTexture?Dt=xe.depth:L.isData3DTexture?Dt=Math.floor(xe.depth*Qe):Dt=1,Vt=0,Wt=0,Bt=0}it!==null?(jt=it.x,ie=it.y,ve=it.z):(jt=0,ie=0,ve=0);const ee=Gt.convert(Y.format),Ht=Gt.convert(Y.type);let Te;Y.isData3DTexture?(F.setTexture3D(Y,0),Te=D.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(F.setTexture2DArray(Y,0),Te=D.TEXTURE_2D_ARRAY):(F.setTexture2D(Y,0),Te=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,Y.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,Y.unpackAlignment);const se=D.getParameter(D.UNPACK_ROW_LENGTH),ln=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Pi=D.getParameter(D.UNPACK_SKIP_PIXELS),qe=D.getParameter(D.UNPACK_SKIP_ROWS),xs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Vt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Wt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Bt);const de=L.isDataArrayTexture||L.isData3DTexture,je=Y.isDataArrayTexture||Y.isData3DTexture;if(L.isDepthTexture){const Qe=Mt.get(L),Ue=Mt.get(Y),Ge=Mt.get(Qe.__renderTarget),$r=Mt.get(Ue.__renderTarget);mt.bindFramebuffer(D.READ_FRAMEBUFFER,Ge.__webglFramebuffer),mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,$r.__webglFramebuffer);for(let oi=0;oi<Dt;oi++)de&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.get(L).__webglTexture,Z,Bt+oi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.get(Y).__webglTexture,xt,ve+oi)),D.blitFramebuffer(Vt,Wt,At,Lt,jt,ie,At,Lt,D.DEPTH_BUFFER_BIT,D.NEAREST);mt.bindFramebuffer(D.READ_FRAMEBUFFER,null),mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Z!==0||L.isRenderTargetTexture||Mt.has(L)){const Qe=Mt.get(L),Ue=Mt.get(Y);mt.bindFramebuffer(D.READ_FRAMEBUFFER,$s),mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ys);for(let Ge=0;Ge<Dt;Ge++)de?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Qe.__webglTexture,Z,Bt+Ge):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Qe.__webglTexture,Z),je?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ue.__webglTexture,xt,ve+Ge):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ue.__webglTexture,xt),Z!==0?D.blitFramebuffer(Vt,Wt,At,Lt,jt,ie,At,Lt,D.COLOR_BUFFER_BIT,D.NEAREST):je?D.copyTexSubImage3D(Te,xt,jt,ie,ve+Ge,Vt,Wt,At,Lt):D.copyTexSubImage2D(Te,xt,jt,ie,Vt,Wt,At,Lt);mt.bindFramebuffer(D.READ_FRAMEBUFFER,null),mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else je?L.isDataTexture||L.isData3DTexture?D.texSubImage3D(Te,xt,jt,ie,ve,At,Lt,Dt,ee,Ht,xe.data):Y.isCompressedArrayTexture?D.compressedTexSubImage3D(Te,xt,jt,ie,ve,At,Lt,Dt,ee,xe.data):D.texSubImage3D(Te,xt,jt,ie,ve,At,Lt,Dt,ee,Ht,xe):L.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,xt,jt,ie,At,Lt,ee,Ht,xe.data):L.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,xt,jt,ie,xe.width,xe.height,ee,xe.data):D.texSubImage2D(D.TEXTURE_2D,xt,jt,ie,At,Lt,ee,Ht,xe);D.pixelStorei(D.UNPACK_ROW_LENGTH,se),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ln),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Pi),D.pixelStorei(D.UNPACK_SKIP_ROWS,qe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,xs),xt===0&&Y.generateMipmaps&&D.generateMipmap(Te),mt.unbindTexture()},this.copyTextureToTexture3D=function(L,Y,nt=null,it=null,Z=0){return L.isTexture!==!0&&(ji("WebGLRenderer: copyTextureToTexture3D function signature has changed."),nt=arguments[0]||null,it=arguments[1]||null,L=arguments[2],Y=arguments[3],Z=arguments[4]||0),ji('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,Y,nt,it,Z)},this.initRenderTarget=function(L){Mt.get(L).__webglFramebuffer===void 0&&F.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?F.setTextureCube(L,0):L.isData3DTexture?F.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?F.setTexture2DArray(L,0):F.setTexture2D(L,0),mt.unbindTexture()},this.resetState=function(){E=0,b=0,A=null,mt.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}class Cg extends eh{constructor(){super();const t=new ke;t.deleteAttribute("uv");const e=new me({side:Ie}),n=new me,s=new Hf(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new $t(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new $t(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new $t(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new $t(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new $t(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const u=new $t(t,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);const h=new $t(t,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);const d=new $t(t,$i(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new $t(t,$i(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const m=new $t(t,$i(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);const _=new $t(t,$i(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const x=new $t(t,$i(20));x.position.set(3.235,11.486,-12.541),x.scale.set(2.5,2,.1),this.add(x);const p=new $t(t,$i(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function $i(i){const t=new Dn;return t.color.setScalar(i),t}class Pg{constructor(t,e){this.level=t,this.syllabus=e,this.S=t.recommended_world_scale||1.5;for(const n of t.spaces)this.spaceById.set(n.id,n);for(const n of t.outdoor)this.outdoorById.set(n.id,n);for(const n of t.wings)this.wingById.set(n.id,n);for(const n of t.exhibits)this.exhibitById.set(n.id,n);for(const n of t.doors)this.doorById.set(n.id,n);for(const n of t.walls)this.wallById.set(n.id,n);for(const n of e.sections)for(const s of n.categories){this.categoryTitle.set(s.id,s.title);for(const r of s.items)this.itemById.set(r.id,r)}this.rooms=t.navigation.syllabus_order.map(n=>this.spaceById.get(n)).filter(n=>!!n)}S;spaceById=new Map;outdoorById=new Map;wingById=new Map;exhibitById=new Map;itemById=new Map;categoryTitle=new Map;doorById=new Map;wallById=new Map;rooms;placeName(t){if(t==="outside")return"Forecourt";const e=this.spaceById.get(t);return e?e.kind==="room"?`${e.id} ${e.name}`:e.name:this.outdoorById.get(t)?.name??t}wingDeep(t){return this.level.colours.deep[t]??"#6c5a3f"}wingFloor(t){return this.level.colours.floor[t]??"#eee"}spaceAt(t,e){for(const n of this.level.spaces){const[s,r,o,a]=n.rect;if(t>=s&&t<=s+o&&e>=r&&e<=r+a)return n}}outdoorAt(t,e){for(const n of this.level.outdoor){const[s,r,o,a]=n.rect;if(t>=s&&t<=s+o&&e>=r&&e<=r+a)return n}}}async function Lg(i){let t=0;const e=async r=>{const o=await fetch(r);if(!o.ok)throw new Error(`Could not load ${r} (HTTP ${o.status})`);const a=await o.json();return i(++t/2),a},[n,s]=await Promise.all([e("data/gallery-level.json"),e("data/syllabus.json")]);return new Pg(n,s)}function Aa(i){return i.replace(/`([^`]*)`/g,"$1").replace(/\*\*([^*]+)\*\*/g,"$1").replace(/\*([^*]+)\*/g,"$1")}const Ig={1:"Foundation",2:"Intermediate",3:"Advanced"};class Dg{colliders=[];grid=new Map;cell=4;bounds={x0:-1/0,z0:-1/0,x1:1/0,z1:1/0};add(t){this.colliders.push(t);const[e,n,s,r]=Ug(t);for(let o=Math.floor(e/this.cell);o<=Math.floor(s/this.cell);o++)for(let a=Math.floor(n/this.cell);a<=Math.floor(r/this.cell);a++){const l=`${o},${a}`;let c=this.grid.get(l);c||this.grid.set(l,c=[]),c.push(t)}}box(t,e,n,s){this.add({kind:"box",x0:Math.min(t,n),z0:Math.min(e,s),x1:Math.max(t,n),z1:Math.max(e,s)})}circle(t,e,n){this.add({kind:"circle",x:t,z:e,r:n})}resolve(t,e,n){for(let s=0;s<4;s++){let r=!1;const o=new Set;for(let a=Math.floor((t-n)/this.cell);a<=Math.floor((t+n)/this.cell);a++)for(let l=Math.floor((e-n)/this.cell);l<=Math.floor((e+n)/this.cell);l++){const c=this.grid.get(`${a},${l}`);if(c)for(const u of c){if(o.has(u))continue;o.add(u);const h=Ng(u,t,e,n);h&&(t=h[0],e=h[1],r=!0)}}if(!r)break}return t=Math.min(Math.max(t,this.bounds.x0+n),this.bounds.x1-n),e=Math.min(Math.max(e,this.bounds.z0+n),this.bounds.z1-n),[t,e]}free(t,e,n){const[s,r]=this.resolve(t,e,n);return Math.hypot(s-t,r-e)<1e-4}}function Ug(i){switch(i.kind){case"box":return[i.x0,i.z0,i.x1,i.z1];case"circle":return[i.x-i.r,i.z-i.r,i.x+i.r,i.z+i.r];case"ellipse":return[i.x-i.rx,i.z-i.rz,i.x+i.rx,i.z+i.rz]}}function Ng(i,t,e,n){if(i.kind==="box"){const c=Math.min(Math.max(t,i.x0),i.x1),u=Math.min(Math.max(e,i.z0),i.z1),h=t-c,d=e-u,f=h*h+d*d;if(f>=n*n)return null;if(f>1e-9){const y=Math.sqrt(f);return[c+h/y*n,u+d/y*n]}const m=[[t-i.x0,i.x0-n,e],[i.x1-t,i.x1+n,e]],_=[[e-i.z0,t,i.z0-n],[i.z1-e,t,i.z1+n]];let x=[m[0][1],e],p=m[0][0];return m[1][0]<p&&(p=m[1][0],x=[m[1][1],e]),_[0][0]<p&&(p=_[0][0],x=[t,_[0][2]]),_[1][0]<p&&(x=[t,_[1][2]]),x}if(i.kind==="circle"){const c=t-i.x,u=e-i.z,h=Math.hypot(c,u),d=i.r+n;return h>=d?null:h<1e-6?[i.x+d,e]:[i.x+c/h*d,i.z+u/h*d]}const s=i.rx+n,r=i.rz+n,o=(t-i.x)/s,a=(e-i.z)/r,l=Math.hypot(o,a);return l>=1?null:l<1e-6?[i.x+s,e]:[i.x+o/l*s,i.z+a/l*r]}function Fn(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ue;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(e){let u=0;const h=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(const u in r){const h=sl(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let _=0;_<o[u].length;++_)f.push(o[u][_][d]);const m=sl(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function sl(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new sn(o,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let d=0,f=u.count;d<f;d++)for(let m=0;m<e;m++){const _=u.getComponent(d,m);a.setComponent(d+h,m,_)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}class Fg{parts=new Map;add(t,e,n){const s=zg(e,n);let r=this.parts.get(t);r||this.parts.set(t,r=[]),r.push(s)}box(t,e,n,s={}){const r=Bg(e,n,s.skip??[]);r&&this.add(t,r,s.tint)}quad(t,e,n,s){const r=new ue,o=[e[0],e[1],e[2],e[0],e[2],e[3]].flatMap(u=>[u.x,u.y,u.z]),a=new I().subVectors(e[1],e[0]).cross(new I().subVectors(e[2],e[0])).normalize(),l=new Array(6).fill(0).flatMap(()=>[a.x,a.y,a.z]),c=[n[0],n[1],n[2],n[0],n[2],n[3]].flat();r.setAttribute("position",new Ut(o,3)),r.setAttribute("normal",new Ut(l,3)),r.setAttribute("uv",new Ut(c,2)),this.add(t,r,s)}build(t,e={}){const n=new re;for(const[s,r]of this.parts){const o=t[s];if(!o){console.warn("No material for",s);continue}const a=Fn(r,!1);if(!a)continue;a.computeBoundingSphere();const l=new $t(a,o);l.name=s,l.castShadow=e.cast?e.cast.has(s):!0,l.receiveShadow=e.receive??!0,l.matrixAutoUpdate=!1,n.add(l)}return this.parts.clear(),n}}const Og=new zt(1,1,1);function zg(i,t){let e=i.index?i.toNonIndexed():i;for(const r of Object.keys(e.attributes))["position","normal","uv","color"].includes(r)||e.deleteAttribute(r);e.attributes.normal||e.computeVertexNormals();const n=e.attributes.position.count;e.attributes.uv||e.setAttribute("uv",new Ut(new Float32Array(n*2),2));const s=t??Og;if(!e.attributes.color){const r=new Float32Array(n*3);for(let o=0;o<n;o++)r.set([s.r,s.g,s.b],o*3);e.setAttribute("color",new Ut(r,3))}return e.morphAttributes={},e.clearGroups(),e}function Bg(i,t,e=[]){const n=[],s=[],r=[],o=(m,_,x,p)=>{if(e.includes(m))return;const[y,g,v,S]=x;for(const E of[y,g,v,y,v,S])n.push(...E),s.push(..._),r.push(...p(E))},[a,l,c]=[i.x,i.y,i.z],[u,h,d]=[t.x,t.y,t.z];if(o("px",[1,0,0],[[u,l,d],[u,l,c],[u,h,c],[u,h,d]],m=>[-m[2],m[1]]),o("nx",[-1,0,0],[[a,l,c],[a,l,d],[a,h,d],[a,h,c]],m=>[m[2],m[1]]),o("py",[0,1,0],[[a,h,d],[u,h,d],[u,h,c],[a,h,c]],m=>[m[0],-m[2]]),o("ny",[0,-1,0],[[a,l,c],[u,l,c],[u,l,d],[a,l,d]],m=>[m[0],m[2]]),o("pz",[0,0,1],[[a,l,d],[u,l,d],[u,h,d],[a,h,d]],m=>[m[0],m[1]]),o("nz",[0,0,-1],[[u,l,c],[a,l,c],[a,h,c],[u,h,c]],m=>[-m[0],m[1]]),!n.length)return null;const f=new ue;return f.setAttribute("position",new Ut(n,3)),f.setAttribute("normal",new Ut(s,3)),f.setAttribute("uv",new Ut(r,2)),f}function Be(i,t,e){const n=i.attributes.uv;for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*t,n.getY(s)*e);return i}function Ds(i){const t=i.attributes.position,e=new Float32Array(t.count*2);for(let n=0;n<t.count;n++)e[n*2]=t.getX(n),e[n*2+1]=-t.getZ(n);return i.setAttribute("uv",new Ut(e,2)),i}function Me(i,t,e=!1,n=24){const s=new Xa(i,n);if(s.rotateX(Math.PI/2),e){const r=s.attributes.normal;for(let o=0;o<r.count;o++)r.setXYZ(o,0,-1,0)}else{const r=s.index;for(let a=0;a<r.count;a+=3){const l=r.getX(a+1);r.setX(a+1,r.getX(a+2)),r.setX(a+2,l)}const o=s.attributes.normal;for(let a=0;a<o.count;a++)o.setXYZ(a,0,1,0)}return s.translate(0,t,0),Ds(s)}function Xe(i,t,e,n){const s=new Mi;return s.moveTo(i,t),s.lineTo(i+e,t),s.lineTo(i+e,t+n),s.lineTo(i,t+n),s.closePath(),s}function bs(i,t,e,n,s,r){r=Math.min(r,n/2,s/2),i.moveTo(t+r,e),i.lineTo(t+n-r,e),i.quadraticCurveTo(t+n,e,t+n,e+r),i.lineTo(t+n,e+s-r),i.quadraticCurveTo(t+n,e+s,t+n-r,e+s),i.lineTo(t+r,e+s),i.quadraticCurveTo(t,e+s,t,e+s-r),i.lineTo(t,e+r),i.quadraticCurveTo(t,e,t+r,e)}function kg(i){let t=i>>>0;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)%1e5/1e5)}const Ja=new I(0,1,0);function Hg(i=1024){const t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d"),n=i/2;let s=7;const r=()=>(s=s*16807%2147483647)/2147483647,o=(_,x,p,y,g,v)=>{e.save(),e.translate(_,x),e.rotate(p);const S=78+r()*22,E=24+r()*16,b=e.createLinearGradient(0,-g,0,g);b.addColorStop(0,`hsl(${S}, ${E}%, ${v+9}%)`),b.addColorStop(.5,`hsl(${S}, ${E}%, ${v+3}%)`),b.addColorStop(1,`hsl(${S+4}, ${E-6}%, ${v-6}%)`),e.fillStyle=b,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(y*.25,-g*1.05,y*.72,-g*.85,y,0),e.bezierCurveTo(y*.7,g*.9,y*.25,g*1,0,0),e.fill(),e.strokeStyle=`hsla(${S-10}, 30%, ${v+16}%, 0.55)`,e.lineWidth=Math.max(1,g*.08),e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(y*.5,-g*.08,y*.96,0),e.stroke(),e.lineWidth=Math.max(.6,g*.04);for(let A=1;A<5;A++){const w=A/5.5;for(const M of[-1,1])e.beginPath(),e.moveTo(y*w,0),e.lineTo(y*(w+.12),M*g*.55*Math.sin(Math.PI*(w+.1))),e.stroke()}e.restore()};for(let _=0;_<4;_++){const x=_%2*n,p=Math.floor(_/2)*n;e.save(),e.beginPath(),e.rect(x+2,p+2,n-4,n-4),e.clip();const y=[];let g=x+n/2,v=p+4,S=Math.PI/2+(r()-.5)*.3;const E=n/14;for(let M=0;M<12;M++)y.push([g,v]),S+=(r()-.5)*.35,g+=Math.cos(S)*E,v+=Math.sin(S)*E;const b=[];for(let M=1;M<y.length;M++){const[T,z]=y[M],[k,V]=y[M-1],W=Math.atan2(z-V,T-k),q=M/y.length,R=n*(.17+.08*Math.sin(Math.PI*q))*(.85+r()*.3);for(const N of[-1,1]){if(r()<.12)continue;const P=W+N*(.55+r()*.5);b.push([T,z,P,R,R*(.32+r()*.08),r()<.45?0:1])}}const[A,w]=y[y.length-1];b.push([A,w,S,n*.2,n*.07,1]);for(const[M,T,z,k,V,W]of b)W||o(M,T,z,k,V,24+r()*6);e.strokeStyle="#5b4a36",e.lineCap="round";for(let M=1;M<y.length;M++)e.lineWidth=7*(1-M/y.length)+2,e.beginPath(),e.moveTo(y[M-1][0],y[M-1][1]),e.lineTo(y[M][0],y[M][1]),e.stroke();for(const[M,T,z,k,V,W]of b)W&&o(M,T,z,k,V,31+r()*8);e.restore()}const a=e.getImageData(0,0,i,i).data,l=new Uint8Array(a.length);let c=0,u=0,h=0,d=0;for(let _=0;_<a.length;_+=4)a[_+3]>200&&(c+=a[_],u+=a[_+1],h+=a[_+2],d++);const f=[c/d,u/d,h/d];for(let _=0;_<a.length;_+=4){const x=a[_+3],p=x/255;for(let y=0;y<3;y++)l[_+y]=Math.round(a[_+y]*p+f[y]*(1-p));l[_+3]=x}const m=new kr(l,i,i,nn);return m.colorSpace=pe,m.mipmaps=Vg(l,i),m.generateMipmaps=!1,m.minFilter=_n,m.magFilter=pn,m.anisotropy=4,m.needsUpdate=!0,m}function Vg(i,t){const e=(a,l)=>{let c=0;for(let u=3;u<a.length;u+=4)a[u]*l>=127.5&&c++;return c/(a.length/4)},n=e(i,1),s=[{data:i,width:t,height:t}];let r=i,o=t;for(;o>1;){const a=o/2,l=new Uint8Array(a*a*4);for(let f=0;f<a;f++)for(let m=0;m<a;m++)for(let _=0;_<4;_++){const x=(p,y)=>r[(y*o+p)*4+_];l[(f*a+m)*4+_]=(x(2*m,2*f)+x(2*m+1,2*f)+x(2*m,2*f+1)+x(2*m+1,2*f+1))/4}let c=.5,u=8;for(let f=0;f<18;f++){const m=(c+u)/2;e(l,m)<n?c=m:u=m}const h=(c+u)/2,d=new Uint8Array(l);for(let f=3;f<d.length;f+=4)d[f]=Math.min(255,Math.round(l[f]*h));s.push({data:d,width:a,height:a}),r=l,o=a}return s}function Gg(){const i=new me({map:Hg(),vertexColors:!0,roughness:.72,envMapIntensity:.45,alphaTest:.5,alphaToCoverage:!0});return i.name="leaves",i}function rl(i,t,e,n,s,r,o=!1){const a=new I().subVectors(e,t),l=a.length(),c=new rn(s,n,l+s*.8,r,1,!o);c.translate(0,l/2,0),c.applyQuaternion(new mn().setFromUnitVectors(Ja,a.normalize())),c.translate(t.x,t.y,t.z),i.add("bark",Be(c,Math.max(.15,2*Math.PI*n),l))}function ol(i,t,e){const n=Math.abs(i.y)>.95?new I(1,0,0):Ja,s=new I().crossVectors(i,n).normalize();return s.applyAxisAngle(i,e),i.clone().applyAxisAngle(s,t).normalize()}function Wg(i,t,e,n,s,r){const o=!!r.far,a=new I(t,n+r.trunk+r.crown*.62,e),l=r.crown,c=r.crown*.82,u=S=>Math.hypot((S.x-a.x)/l,(S.y-a.y)/c,(S.z-a.z)/l),h=[],d=[],f=[],m=[],_=new zt,x=new zt().setHSL(.2+s()*.06,.12+s()*.1,.42+s()*.05),p=(S,E)=>{const b=r.sprig*(.75+s()*.5),A=new I().subVectors(S,a).normalize(),w=E.clone().multiplyScalar(.5).add(A).add(new I(0,-.35-s()*.3,0)).normalize(),M=new I().crossVectors(w,new I(s()-.5,s()-.5,s()-.5)).normalize(),T=S.clone().addScaledVector(M,-b/2),z=S.clone().addScaledVector(M,b/2),k=z.clone().addScaledVector(w,b),V=T.clone().addScaledVector(w,b),W=Math.floor(s()*4),q=W%2*.5,R=Math.floor(W/2)*.5,N=[[q+.5,R],[q,R],[q,R+.5],[q+.5,R+.5]],P=$=>new I(($.x-a.x)/l,($.y-a.y)/c+.35,($.z-a.z)/l).normalize(),U=Qn.clamp(u(S),0,1),B=.55+.45*U*U;_.copy(x).offsetHSL((s()-.5)*.03,0,(s()-.5)*.08),_.setRGB(_.r*2*B,_.g*2*B,_.b*2*B);const H=[T,z,k,V];for(const $ of[[0,1,2,0,2,3],[0,2,1,0,3,2]])for(const G of $){const X=H[G],Q=P(X);h.push(X.x,X.y,X.z),d.push(Q.x,Q.y,Q.z),f.push(N[G][0],N[G][1]),m.push(_.r,_.g,_.b)}},y=(S,E,b,A,w)=>{const M=o?2:3,T=w===0?5:w===1?4:3,z=w===0?12:w===1?8:w===2?6:4,k=[S.clone()],V=[A],W=E.clone(),q=w===0?A*.55:A*.35;for(let U=1;U<=T;U++){W.add(new I(s()-.5,s()-.5,s()-.5).multiplyScalar(w===0?.12:.35)),W.addScaledVector(Ja,w===0?.08:.1).normalize();const B=k[U-1].clone().addScaledVector(W,b/T);if(w>0&&u(B)>1){const H=new I().subVectors(a,B).normalize();W.addScaledVector(H,.6).normalize(),B.copy(k[U-1]).addScaledVector(W,b/T)}k.push(B),V.push(A+(q-A)*(U/T))}if(w<M)for(let U=0;U<T;U++)(V[U]>.012||w<2)&&rl(i,k[U],k[U+1],V[U],V[U+1],z,!0);if(w===0&&rl(i,S.clone().setY(S.y-.05),S.clone().setY(S.y+.45),A*1.55,A,12),w===M){for(let B=0;B<6;B++){const H=.25+.75*(B/5),$=Math.min(T-1,Math.floor(H*T)),G=H*T-$,X=k[$].clone().lerp(k[$+1],G);p(X,W)}return}const R=w===0?6+Math.floor(s()*2):w===1?(o?6:5)+Math.floor(s()*2):5,N=w===0?.55:.25;let P=s()*Math.PI*2;for(let U=0;U<R;U++){const B=N+(1-N)*(U+.5)/R,H=Math.min(T-1,Math.floor(B*T)),$=B*T-H,G=k[H].clone().lerp(k[H+1],$),X=V[H]+(V[H+1]-V[H])*$;P+=2.39996+(s()-.5)*.4;let Q,J;w===0?(Q=ol(W,.6+s()*.45+(1-B)*.5,P),J=l*(.85+s()*.3)*(1.1-.4*B)):(Q=ol(W,.5+s()*.45,P),J=b*(.5+s()*.2)*(1.1-.5*B)),y(G,Q,J,X*(w===0?.62:.6),w+1)}w===0&&y(k[T],W.clone(),l*.9,q,1)},g=new I((s()-.5)*.12,1,(s()-.5)*.12).normalize();y(new I(t,n,e),g,r.trunk+l*.45,r.radius,0);const v=new ue;v.setAttribute("position",new Ut(h,3)),v.setAttribute("normal",new Ut(d,3)),v.setAttribute("uv",new Ut(f,2)),v.setAttribute("color",new Ut(m,3)),i.add("leaves",v)}const al=["ashlar","plaster","linen","parquet","travertine","marble","walnut","bronze","lawn","gravel","paving","bark","foliage","sandstone","wall_1","wall_2","wall_3","wall_4","wall_5","wall_6","wall_7","wall_8","floor_1","floor_2","floor_3","floor_4","floor_5","floor_6","floor_7","floor_8","ceil_1","ceil_2","ceil_3","ceil_4","ceil_5","ceil_6","ceil_7","ceil_8","cherry","greymarble","oak","rosewood","ebony","verde"],Ra={1:{trim:"cherry",glazing:"cross",bars:"#7a4a2e",pane:.9},2:{trim:"greymarble",glazing:"grid",bars:"#8c949a",pane:.6},3:{trim:"oak",glazing:"oblong",bars:"#9a8462",pane:.55},4:{trim:"rosewood",glazing:"lozenge",bars:"#6e3a35",pane:.9},5:{trim:"ebony",glazing:"cross",bars:"#3a3440",pane:.8},6:{trim:"walnut",glazing:"grid",bars:"#9b7a3c",pane:.75},7:{trim:"verde",glazing:"lozenge",bars:"#4d5f58",pane:.8},8:{trim:"oak",glazing:"oblong",bars:"#5e4a36",pane:.6}},Us={ashlar:{tex:"ashlar",tile:3.4,color:"#e9e2d6",rough:.92,normal:.9},plaster:{tex:"plaster",tile:3.2,color:"#fbf6ec",rough:.95,normal:.5},ceiling:{tex:"plaster",tile:4,color:"#fffaf2",rough:.97,normal:.3,side:_e},linen:{tex:"linen",tile:1.1,color:"#ffffff",rough:.96,normal:.6,vertexColors:!0},parquet:{tex:"parquet",tile:1.7,color:"#c4b29e",rough:.55,normal:.6,env:.7},travertine:{tex:"travertine",tile:3,color:"#f5eee2",rough:.6,normal:.6,env:.6},marble:{tex:"marble",tile:2.6,rough:.28,normal:.3,env:.9},walnut:{tex:"walnut",tile:1.4,color:"#e0d2c4",rough:.5,normal:.5},bronze:{tex:"bronze",tile:.8,color:"#f3e2c4",rough:.4,metal:.45,normal:.6,env:1.1},lawn:{tex:"lawn",tile:2,color:"#97a081",rough:.97,normal:.8,vertexColors:!0},gravel:{tex:"gravel",tile:1.4,color:"#e6dccb",rough:.95,normal:1},paving:{tex:"paving",tile:3,color:"#ece2d0",rough:.88,normal:.9},bark:{tex:"bark",tile:1,color:"#d8d2c8",rough:.95,normal:1},foliage:{tex:"foliage",tile:.9,color:"#c3cba9",rough:.85,normal:1,vertexColors:!0},sandstone:{tex:"sandstone",tile:2.2,color:"#f2ebe1",rough:.85,normal:.7},frame:{tex:"bronze",tile:.6,color:"#d9c09a",rough:.38,metal:.55,normal:.3,env:1},roof:{tex:"sandstone",tile:3,color:"#a9a39a",rough:.9,normal:.5},cherry:{tex:"cherry",tile:1.4,color:"#eadbd0",rough:.45,normal:.4,env:.7},greymarble:{tex:"greymarble",tile:2.2,rough:.3,normal:.3,env:.9},oak:{tex:"oak",tile:1.4,rough:.6,normal:.5},rosewood:{tex:"rosewood",tile:1.4,color:"#eadbd0",rough:.45,normal:.4,env:.7},ebony:{tex:"ebony",tile:1.2,color:"#d8d0c8",rough:.4,normal:.3,env:.8},verde:{tex:"verde",tile:2,rough:.3,normal:.3,env:.9}},Xg={1:[{tile:1.7},{tile:1.8,rough:.55,env:.7},{tile:2.4,normal:1.1,relief:2.2}],2:[{tile:1.2},{tile:2.4,rough:.35,env:.9},{tile:2}],3:[{tile:1.4,normal:.8},{tile:2.2,rough:.6},{tile:1.6}],4:[{tile:1.5},{tile:2.6,rough:.5,env:.7},{tile:2,normal:1.1,relief:2.2}],5:[{tile:1.2},{tile:1.8,rough:.5,env:.7},{tile:2.4}],6:[{tile:2.6,rough:.6,env:.7},{tile:1.8,rough:.35,env:.9},{tile:2.4,normal:1,relief:2}],7:[{tile:1.1},{tile:2.4,rough:.5,env:.7},{tile:2}],8:[{tile:1.1,normal:.8},{tile:1.4,rough:.8,normal:.9},{tile:2.8,color:"#fff1da"}]};for(const[i,[t,e,n]]of Object.entries(Xg))Us[`wall_${i}`]={tex:`wall_${i}`,rough:.92,normal:.6,...t},Us[`floor_${i}`]={tex:`floor_${i}`,rough:.55,normal:.6,env:.6,...e},Us[`ceil_${i}`]={tex:`ceil_${i}`,rough:.95,normal:.5,side:_e,...n};const vh={};function yh(i){const t=Us[i];if(!t)return[1,1];const e=vh[t.tex]??{scale:1,aspect:1},n=t.tile*e.scale;return[n,n*e.aspect]}const Rs=.5;async function qg(i,t){const e=new uh,n=Math.min(8,i.capabilities.getMaxAnisotropy());let s=0;const r=al.length*2,o=(m,_)=>new Promise(x=>{e.load(m,p=>{p.wrapS=p.wrapT=cs,p.anisotropy=n,_&&(p.colorSpace=pe),t(++s/r),x(p)},void 0,()=>{console.warn("Texture missing:",m);const p=new kr(new Uint8Array(_?[235,228,214,255]:[128,128,255,255]),1,1);p.needsUpdate=!0,t(++s/r),x(p)})});Object.assign(vh,await fetch("textures/layout.json").then(m=>m.ok?m.json():{}).catch(()=>({})));const a={},l={};await Promise.all(al.map(async m=>{const[_,x]=await Promise.all([o(`textures/${m}.jpg`,!0),o(`textures/${m}_n.jpg`,!1)]);a[m]=_,l[m]=x}));const c={};for(const[m,_]of Object.entries(Us)){const x=a[_.tex].clone(),[p,y]=yh(m);x.repeat.set(1/p,1/y);const g=l[_.tex].clone();g.repeat.copy(x.repeat);const v=new me({map:x,normalMap:g,normalScale:new lt(_.normal??.6,_.normal??.6),color:new zt(_.color??"#ffffff"),roughness:_.rough,metalness:_.metal??0,envMapIntensity:_.env??.55,vertexColors:!0,side:_.side??On});v.name=m,(m==="ceiling"||m.startsWith("ceil_"))&&(v.emissive=new zt("#5c5345"),v.emissiveIntensity=.55,v.emissiveMap=x),_.side===_e&&(v.shadowSide=_e),_.relief&&$g(v,_.relief),c[m]=v}const u=new me({color:"#e9f1f2",transparent:!0,opacity:.12,roughness:.05,metalness:0,envMapIntensity:1.2,side:_e,depthWrite:!1});c.glass=u;const h=Jg(),d=new me({color:"#5f7d7c",roughness:.08,metalness:.15,envMapIntensity:1.4,normalMap:h,normalScale:new lt(.25,.25)});h.repeat.set(.5,.5),c.water=d;const f=(m,_,x)=>new me({color:"#000000",emissive:"#fff4e2",emissiveIntensity:x,emissiveMap:Yg(m,_),roughness:1});c.laylight=f("grid","#8f7f69",1.05);for(const[m,_]of Object.entries(Ra))c[`ceil_${m}`].emissiveIntensity*=Rs,c[`laylight_${m}`]=f(_.glazing,_.bars,1.05*.62);return c.leaves=Gg(),c.lamp=new me({color:"#1c160f",emissive:"#ffe9c4",emissiveIntensity:1.4}),c.coffers=new me({map:Zg(),color:"#fffaf1",roughness:.95,side:_e,envMapIntensity:.6}),c.coffers.shadowSide=_e,{mats:c,textures:a,water:d,glass:u,update(m){h.offset.set(m*.006,m*.004)}}}function $g(i,t){i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      {
        float facing = clamp(dot(normal, nonPerturbedNormal), 0.0, 1.0);
        float lean = dot(normal - nonPerturbedNormal, normalize(vViewPosition));
        float k = pow(facing, ${t.toFixed(2)}) * (1.0 + 0.6 * lean);
        totalEmissiveRadiance *= k;
        diffuseColor.rgb *= mix(1.0, k, 0.6);
      }`)},i.customProgramCacheKey=()=>`relief${t}`}function Yg(i,t){const n=document.createElement("canvas");n.width=n.height=256;const s=n.getContext("2d"),r=s.createRadialGradient(256/2,256/2,256*.1,256/2,256/2,256*.75);r.addColorStop(0,"#fffaf1"),r.addColorStop(1,"#e9dfcf"),s.fillStyle=r,s.fillRect(0,0,256,256);for(let l=0;l<1600;l++)s.fillStyle=`rgba(190,178,158,${Math.random()*.07})`,s.fillRect(Math.random()*256,Math.random()*256,2,2);s.strokeStyle=t,s.fillStyle=t;const o=10;s.fillRect(0,0,256,o/2),s.fillRect(0,256-o/2,256,o/2),s.fillRect(0,0,o/2,256),s.fillRect(256-o/2,0,o/2,256),s.lineCap="square",i==="cross"?(s.lineWidth=o*.45,s.beginPath(),s.moveTo(256/2,0),s.lineTo(256/2,256),s.moveTo(0,256/2),s.lineTo(256,256/2),s.stroke()):i==="lozenge"&&(s.lineWidth=o*.4,s.beginPath(),s.moveTo(256/2,0),s.lineTo(256,256/2),s.lineTo(256/2,256),s.lineTo(0,256/2),s.closePath(),s.stroke());const a=new si(n);return a.colorSpace=pe,a.wrapS=a.wrapT=cs,a.anisotropy=8,a}function Zg(){const i=document.createElement("canvas");i.width=2048,i.height=512;const t=i.getContext("2d");t.fillStyle="#efe7d8",t.fillRect(0,0,i.width,i.height);const e=24,n=5,s=i.width/e,r=i.height/n;for(let a=0;a<n;a++)for(let l=0;l<e;l++){const c=l*s,u=a*r,h=9+a*1.5;for(let f=0;f<4;f++){const m=h+f*5;t.fillStyle=`rgba(120,100,75,${.06+f*.04})`,t.fillRect(c+m,u+m,s-2*m,r-2*m)}t.fillStyle="#e6dccb";const d=h+20;t.fillRect(c+d,u+d,s-2*d,r-2*d),t.fillStyle="rgba(180,150,90,0.55)",t.beginPath(),t.arc(c+s/2,u+r/2,Math.min(s,r)*.08,0,Math.PI*2),t.fill()}const o=new si(i);return o.colorSpace=pe,o.anisotropy=8,o}function Jg(){const t=new Uint8Array(262144),e=(s,r)=>{const o=Math.PI*2/256;return Math.sin(s*o*3+Math.sin(r*o*2)*1.5)*.5+Math.sin(r*o*4+s*o*1)*.35+Math.sin((s+r)*o*5)*.2};for(let s=0;s<256;s++)for(let r=0;r<256;r++){const o=e(r+1,s)-e(r-1,s),a=e(r,s+1)-e(r,s-1),l=new I(-o*2,-a*2,1).normalize(),c=(s*256+r)*4;t[c]=(l.x*.5+.5)*255,t[c+1]=(l.y*.5+.5)*255,t[c+2]=(l.z*.5+.5)*255,t[c+3]=255}const n=new kr(t,256,256);return n.wrapS=n.wrapT=cs,n.generateMipmaps=!0,n.minFilter=_n,n.needsUpdate=!0,n}function Ln(i=new I(0,0,0),t=10,e=1,n=0,s=1,r=2,o=3,a=4,l=5,c=6,u=7){const h=t/2,d=[new I(i.x-h,i.y+h,i.z-h),new I(i.x-h,i.y+h,i.z+h),new I(i.x-h,i.y-h,i.z+h),new I(i.x-h,i.y-h,i.z-h),new I(i.x+h,i.y-h,i.z-h),new I(i.x+h,i.y-h,i.z+h),new I(i.x+h,i.y+h,i.z+h),new I(i.x+h,i.y+h,i.z-h)],f=[d[n],d[s],d[r],d[o],d[a],d[l],d[c],d[u]];return--e>=0?[...Ln(f[0],h,e,n,o,a,u,c,l,r,s),...Ln(f[1],h,e,n,u,c,s,r,l,a,o),...Ln(f[2],h,e,n,u,c,s,r,l,a,o),...Ln(f[3],h,e,r,o,n,s,c,u,a,l),...Ln(f[4],h,e,r,o,n,s,c,u,a,l),...Ln(f[5],h,e,a,o,r,l,c,s,n,u),...Ln(f[6],h,e,a,o,r,l,c,s,n,u),...Ln(f[7],h,e,c,l,r,s,n,o,a,u)]:f}const Ai=new I(0,1,0);let Kg=null;const Sn=()=>Kg??={mirror:new me({color:"#eef0f3",metalness:1,roughness:.04,envMapIntensity:1.8}),silver:new me({color:"#d4d6da",metalness:1,roughness:.2,envMapIntensity:1.4}),chrome:new me({color:"#767c85",metalness:1,roughness:.08,envMapIntensity:1.6}),obsidian:new me({color:"#0d0b10",metalness:0,roughness:.06,envMapIntensity:1.4}),bronze:new me({color:"#8a6a45",metalness:.85,roughness:.36,envMapIntensity:1.2}),dark:new me({color:"#4f3d2c",metalness:.75,roughness:.42,envMapIntensity:1}),gilt:new me({color:"#d2a950",metalness:1,roughness:.24,envMapIntensity:1.5})},Ae=(i,t,e=!0)=>{const n=new $t(i,t);return n.castShadow=e,n.receiveShadow=!0,n};function Wr(i,t=0){i.updateMatrixWorld(!0);const e=new kn().setFromObject(i,!0);i.position.y+=t-e.min.y}function jg(i,t,e){const n=Math.abs(i.y)>.95?new I(1,0,0):Ai,s=new I().crossVectors(i,n).normalize();return s.applyAxisAngle(i,e),i.clone().applyAxisAngle(s,t).normalize()}function Ka(i,t,e,n,s=8){const r=new I().subVectors(t,i),o=r.length(),a=new rn(n,e,o,s,1,!1);return a.translate(0,o/2,0),a.applyQuaternion(new mn().setFromUnitVectors(Ai,r.normalize())),a.translate(i.x,i.y,i.z),a}function Xr(i,t,e){const n=[[t*1.6,0],[t*1.6,t*.5],[t*.9,t*.9],[t*.55,t*1.4],[t*.5,i-t*.5],[t*.9,i-t*.2],[t*.9,i],[0,i]].map(([s,r])=>new lt(s,r));return Ae(new ti(n,32),e)}function Qg(i){const n=i*.95,s=n/27,r=(x,p,y)=>{if(x<0||p<0||y<0||x>=27||p>=27||y>=27)return!1;for(let g=0;g<3;g++){if(+(x%3===1)+ +(p%3===1)+ +(y%3===1)>=2)return!1;x=Math.floor(x/3),p=Math.floor(p/3),y=Math.floor(y/3)}return!0},o=[],a=[],l=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],c=x=>{const[p,y,g]=x;let v,S;return p?[v,S]=[new I(0,1,0),new I(0,0,1)]:y?[v,S]=[new I(0,0,1),new I(1,0,0)]:[v,S]=[new I(1,0,0),new I(0,1,0)],p+y+g>0?[v,S]:[S,v]},u=s/2;for(let x=0;x<27;x++)for(let p=0;p<27;p++)for(let y=0;y<27;y++){if(!r(x,p,y))continue;const g=new I((x+.5)*s-n/2,(p+.5)*s-n/2,(y+.5)*s-n/2);for(const v of l){if(r(x+v[0],p+v[1],y+v[2]))continue;const[S,E]=c(v),b=g.clone().add(new I(...v).multiplyScalar(u)),A=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([w,M])=>b.clone().addScaledVector(S,w*u).addScaledVector(E,M*u));for(const w of[0,1,2,0,2,3])o.push(A[w].x,A[w].y,A[w].z),a.push(...v)}}const h=new ue;h.setAttribute("position",new Ut(o,3)),h.setAttribute("normal",new Ut(a,3)),h.applyQuaternion(new mn().setFromUnitVectors(new I(1,1,1).normalize(),Ai)),h.rotateY(.3);const d=Sn(),f=new re,m=Ae(h,d.bronze);f.add(m);const _=Ae(new rn(i*.09,i*.06,i*.05,24),d.gilt);return _.position.y=i*.025,Wr(m,i*.035),f.add(_),{obj:f}}function tx(i){const e=i*1.45/(2*Math.SQRT2),n=[new I(1,1,1),new I(1,-1,-1),new I(-1,1,-1),new I(-1,-1,1)].map(h=>h.multiplyScalar(e)),s=[],r=[],o=h=>{const d=h.reduce((f,m)=>f.add(m),new I).multiplyScalar(.25);for(const[f,m,_]of[[0,1,2],[0,1,3],[0,2,3],[1,2,3]]){let x=[h[f],h[m],h[_]];const p=new I().subVectors(x[1],x[0]).cross(new I().subVectors(x[2],x[0])).normalize(),y=x[0].clone().sub(d);p.dot(y)<0&&(x=[x[0],x[2],x[1]],p.negate());for(const g of x)s.push(g.x,g.y,g.z),r.push(p.x,p.y,p.z)}},a=(h,d)=>{if(d===0)return o(h);for(let f=0;f<4;f++)a(h.map(m=>m.clone().add(h[f]).multiplyScalar(.5)),d-1)};a(n,4);const l=new ue;l.setAttribute("position",new Ut(s,3)),l.setAttribute("normal",new Ut(r,3)),l.applyQuaternion(new mn().setFromUnitVectors(new I(1,1,1).normalize(),Ai)),l.rotateY(.5);const c=new re,u=Ae(l,Sn().gilt);return c.add(u),Wr(u,.004),{obj:c}}function ex(i){const t=[],e=(s,r,o)=>{if(o===0){t.push(s);return}const a=r.clone().sub(s),l=s.clone().addScaledVector(a,1/3),c=s.clone().addScaledVector(a,2/3),u=s.clone().addScaledVector(a,.5).add(new lt(a.y,-a.x).multiplyScalar(Math.sqrt(3)/6));e(s,l,o-1),e(l,u,o-1),e(u,c,o-1),e(c,r,o-1)},n=[0,1,2].map(s=>new lt(Math.cos(-Math.PI/2+s*2*Math.PI/3),Math.sin(-Math.PI/2+s*2*Math.PI/3)));for(let s=0;s<3;s++)e(n[s],n[(s+1)%3],i);return t}function nx(i,t){const e=[],n=i.length;for(let r=0;r<n;r++){const o=i[r],a=i[(r+1)%n];e.push(o.x,o.y,-t,a.x,a.y,-t,o.x,o.y,t,a.x,a.y,-t,a.x,a.y,t,o.x,o.y,t)}for(const[r,o,a]of Nn.triangulateShape(i,[])){const c=(i[o].x-i[r].x)*(i[a].y-i[r].y)-(i[o].y-i[r].y)*(i[a].x-i[r].x)>0?[i[r],i[o],i[a]]:[i[r],i[a],i[o]];for(const u of c)e.push(u.x,u.y,t);for(const u of[c[0],c[2],c[1]])e.push(u.x,u.y,-t)}const s=new ue;return s.setAttribute("position",new Ut(e,3)),s.computeVertexNormals(),s}function ix(i,t){const e=i*.56,n=4,s=Sn(),r=new re;for(let c=0;c<=n;c++){const u=e*.995**(n-c),h=ex(c).map(f=>f.multiplyScalar(u)),d=i*(.012+.009*(n-c));r.add(Ae(nx(h,d),(n-c)%2?s.dark:s.gilt))}const o=i*.26;r.position.y=o+e-i*.08;const a=new re;a.position.y=o,a.rotation.x=-.2,r.position.y-=o,a.add(r),a.rotation.y=t,a.rotation.order="YXZ";const l=new re;return l.add(Xr(o,i*.05,s.dark),a),{obj:l}}function sx(i){const t=[];for(const h of[-1,1])for(const d of[-1,1])t.push(new I(h,d,0),new I(h,0,d),new I(0,h,d));t.forEach(h=>h.normalize());const e=[[6,4],[12,8],[24,16],[48,32]],n=[],s=(h,d,f,m)=>{const _=new on(d,e[m][0],e[m][1]);if(_.translate(h.x,h.y,h.z),n.push(_),m!==0)for(const x of t)f&&x.dot(f)<-.999||s(h.clone().addScaledVector(x,d*(1+1/3)),d/3,x,m-1)},r=i*.27;s(new I,r,null,3);const o=Fn(n,!1);o.rotateY(Math.PI/8);const a=Sn(),l=Ae(o,a.gilt),c=r*1.5+i*.02;l.position.y=c+r-.003;const u=new re;return u.add(Xr(c,i*.055,a.dark),l),{obj:u}}function rx(i){const t=[],e=[],n=(a,l,c,u,h,d)=>{const f=a.clone().addScaledVector(l,c);if(t.push(Ka(a,f,u,u*.7,h>3?10:6)),h===0){const m=new Wa(i*.022,1);m.translate(f.x,f.y,f.z),e.push(m);return}for(let m=0;m<3;m++){const _=jg(l,.52,d+m*2*Math.PI/3).lerp(Ai,.12).normalize();n(f,_,c*.7,u*.62,h-1,d+.9)}};n(new I(0,0,0),Ai,i*.5,i*.07,6,.2);const s=Sn(),r=new re;r.add(Ae(Fn(t.map(a=>a.toNonIndexed()),!1),s.dark)),r.add(Ae(Fn(e.map(a=>a.toNonIndexed()),!1),s.gilt));const o=Ae(new rn(i*.07,i*.13,i*.06,20),s.dark);return o.position.y=i*.03,r.add(o),{obj:r}}function ox(i){const t=i*.95,e=Ln(new I,1,2),n=new kn().setFromPoints(e),s=n.max.x-n.min.x,r=t/8,o=(t-r)/s,a=e.map(m=>m.clone().sub(n.getCenter(new I)).multiplyScalar(o)),l=r*.2,c=[];for(let m=1;m<a.length;m++)c.push(Ka(a[m-1],a[m],l,l,12).toNonIndexed());for(const m of a){const _=new on(l,12,8);_.translate(m.x,m.y,m.z),c.push(_.toNonIndexed())}const u=Sn(),h=new re,d=Ae(Fn(c,!1),u.bronze),f=new re;return f.add(d),f.rotation.y=.45,h.add(f),Wr(f,.002),{obj:h}}function ax(i){const t=i*.5,e=1e3,n=[];for(let h=0;h<e;h++){const d=h/e*2*Math.PI*2,f=Math.cos(3/2*d);n.push(new I(t*(2+f)*.5*Math.cos(d),t*(2+f)*.5*Math.sin(d),t*.5*Math.sin(3/2*d)))}const s=(h,d,f,m)=>{const _=new Sa(h,!0),x=h.length,p=_.computeFrenetFrames(x,!0);return h.map((y,g)=>{const v=m+g/x*f*2*Math.PI;return y.clone().addScaledVector(p.normals[g],d*Math.cos(v)).addScaledVector(p.binormals[g],d*Math.sin(v))})},r=Sn(),o=[r.gilt,r.bronze,r.dark],a=i*.05,l=a*.46,c=new re;for(let h=0;h<3;h++){const d=s(n,a,17,h*2*Math.PI/3);for(let f=0;f<3;f++){const m=s(d,l,51,f*2*Math.PI/3),_=new qa(new Sa(m,!0),1e3,l*.95,5,!0);c.add(Ae(_,o[h],!1))}}const u=new re;return c.position.y=i*.85,u.add(c),{obj:u,tick:(h,d)=>{c.rotation.y+=h*.12,c.position.y=i*.85+Math.sin(d*.6)*i*.02}}}function cx(i,t){let e=1/0;for(let s=0;s<i.length;s++)for(let r=s+1;r<i.length;r++)e=Math.min(e,i[s].distanceTo(i[r]));const n=[];for(let s=0;s<i.length;s++)for(let r=s+1;r<i.length;r++)i[s].distanceTo(i[r])<e*1.001&&n.push(Ka(i[s],i[r],t,t,10).toNonIndexed());for(const s of i){const r=new on(t*1.7,14,10);r.translate(s.x,s.y,s.z),n.push(r.toNonIndexed())}return Fn(n,!1)}function lx(i){const t=i*.62,e=t/Math.sqrt(3),n=(1+Math.sqrt(5))/2,s=(g,v,S)=>new I(g,v,S),r=[];for(const g of[-1,1])for(const v of[-1,1])for(const S of[-1,1])r.push(s(g*e,v*e,S*e));const o=[s(1,1,1),s(1,-1,-1),s(-1,1,-1),s(-1,-1,1)].map(g=>g.multiplyScalar(e)),a=[s(1,0,0),s(-1,0,0),s(0,1,0),s(0,-1,0),s(0,0,1),s(0,0,-1)].map(g=>g.multiplyScalar(e)),l=e/(1+n),c=[];for(const g of[-1,1])for(const v of[-1,1])c.push(s(0,g*l,v*n*l),s(g*l,v*n*l,0),s(v*n*l,0,g*l));let u=1/0;for(let g=0;g<12;g++)for(let v=g+1;v<12;v++)u=Math.min(u,c[g].distanceTo(c[v]));const h=(g,v)=>c[g].distanceTo(c[v])<u*1.001,d=[];for(let g=0;g<12;g++)for(let v=g+1;v<12;v++)for(let S=v+1;S<12;S++)h(g,v)&&h(v,S)&&h(g,S)&&d.push(c[g].clone().add(c[v]).add(c[S]).divideScalar(3));const f=Sn(),m=[[r,f.obsidian],[o,f.chrome],[a,f.bronze],[c,f.silver],[d,f.gilt]],_=new re;for(const[g,v]of m){const S=Math.max(.0028,g[0].length()*.022);_.add(Ae(cx(g,S),v,!1))}_.quaternion.setFromUnitVectors(s(1,1,1).normalize(),Ai);const x=i*.3;_.position.y=x+t-.004;const p=new re;p.add(Xr(x,i*.06,f.dark),_);const y=new re;return y.add(p),{obj:y,tick:g=>p.rotation.y+=g*.05}}function hx(i){const e=6*Math.PI,s=i*.52/Math.exp(.1759*e),r=.38,o=420,a=28,l=[],c=[],u=v=>new I(s*Math.exp(.1759*v)*Math.cos(v),s*Math.exp(.1759*v)*Math.sin(v),0);for(let v=0;v<=o;v++){const S=v/o*e,E=s*Math.exp(.1759*S),b=Math.pow(Math.abs(Math.cos(S*9/2)),24),A=r*E*(1+.07*b),w=u(S),M=u(S+.001).sub(w).normalize(),T=new I(0,0,1),z=new I().crossVectors(T,M).normalize();for(let k=0;k<a;k++){const V=k/a*2*Math.PI,W=w.clone().addScaledVector(z,A*Math.cos(V)).addScaledVector(T,A*.78*Math.sin(V));l.push(W.x,W.y,W.z)}}for(let v=0;v<o;v++)for(let S=0;S<a;S++){const E=v*a+S,b=v*a+(S+1)%a,A=E+a,w=b+a;c.push(E,A,b,b,A,w)}const h=new ue;h.setAttribute("position",new Ut(l,3)),h.setIndex(c),h.computeVertexNormals();const d=Sn(),f=d.gilt.clone();f.side=_e,f.shadowSide=_e;const m=Ae(h,f);m.rotation.set(0,.6,.35);const _=new re,x=Xr(i*.24,i*.07,d.dark);_.add(x,m),m.updateMatrixWorld(!0);const p=h.attributes.position,y=new I(0,1/0,0),g=new I;for(let v=0;v<p.count;v++)g.fromBufferAttribute(p,v).applyMatrix4(m.matrixWorld),g.y<y.y&&y.copy(g);return m.position.x-=y.x,m.position.z-=y.z,Wr(m,i*.24-.006),{obj:_}}function ux(){const i=Sn().mirror,t=1.15,e=new re;e.add(Ae(new rn(.05,.12,.5,20),i).translateY(.25));const n=.45*t,s=.014*t,r=new re;for(const[u,h,d]of[[Math.PI/2,0,.42],[Math.PI/2,Math.PI/3,.42],[Math.PI/2,-Math.PI/3,.42],[0,0,.45],[.41,0,.38]]){const f=Ae(new ds(d*t,s,8,96),i);f.rotation.set(u,h,0),r.add(f)}r.add(Ae(new on(.08*t,24,16),i)),r.rotation.z=.41;const o=[];let a=r;const l=[[.34,new Ke(.6,0,.3),new I(.09,0,0)],[.25,new Ke(0,.9,1.1),new I(0,0,-.13)],[.165,new Ke(1.2,.4,0),new I(0,.17,0)]];for(const[u,h,d]of l){const f=new re,m=Ae(new ds(u,s*.8,8,72),i,!1);m.rotation.copy(h),f.add(m),a.add(f),o.push([f,d]),a=f}const c=new re;return c.position.y=.5+n+s-.006,c.add(r),e.add(c),{obj:e,tick:u=>{c.rotation.y+=u*.06;for(const[h,d]of o)h.rotation.x+=u*d.x,h.rotation.y+=u*d.y,h.rotation.z+=u*d.z}}}function fx(i,t,e,n=0){const s=e*1.1;return i==="rotunda"?ux():i==="north_atrium"?[ax,lx,hx][t%3](s):[Qg,tx,ix,sx,rx,ox][t%6](s,n)}const dx=/\b(\d\.\d{1,2}\.\d{1,2})\b/g;function cl(i,t){const e=[],n=i.replace(/\r\n/g,`
`).split(`
`);let s=[];const r=()=>{s.length&&e.push({t:"p",runs:Ro(s.join(" "),t)}),s=[]};for(let o=0;o<n.length;o++){const a=n[o],l=a.match(/^\s*```(\w*)\s*$/);if(l){r();const h=[];for(o++;o<n.length&&!/^\s*```\s*$/.test(n[o]);)h.push(n[o++]);e.push({t:"code",lang:l[1]||"cpp",lines:h});continue}const c=a.match(/^\s*([-*+]|\d+\.)\s+(.*)$/);if(c){r(),e.push({t:"li",marker:/\d/.test(c[1])?c[1]:"•",runs:Ro(c[2],t)});continue}if(!a.trim()){r();continue}const u=e[e.length-1];if(!s.length&&u&&u.t==="li"&&/^\s{2,}/.test(a)){u.runs.push({t:"text",s:" "},...Ro(a.trim(),t));continue}s.push(a.trim())}return r(),e}function Ro(i,t){const e=[];let n=0,s=!1,r=!1,o="";const a=()=>{if(!o)return;let l=0;for(const c of o.matchAll(dx))t(c[1])&&(c.index>l&&e.push({t:"text",s:o.slice(l,c.index),bold:s,em:r}),e.push({t:"link",s:c[1],id:c[1]}),l=c.index+c[1].length);l<o.length&&e.push({t:"text",s:o.slice(l),bold:s,em:r}),o=""};for(;n<i.length;){const l=i[n];if(l==="\\"&&n+1<i.length){o+=i[n+1],n+=2;continue}if(l==="`"){let c=1;for(;i[n+c]==="`";)c++;const u="`".repeat(c),h=i.indexOf(u,n+c);if(h>0){a(),e.push({t:"code",s:i.slice(n+c,h).trim()||i.slice(n+c,h)}),n=h+c;continue}}if(i.startsWith("**",n)){a(),s=!s,n+=2;continue}if((l==="*"||l==="_")&&px(i,n)){a(),r=!r,n+=1;continue}o+=l,n++}return a(),e}function px(i,t){const e=i[t-1]??" ",n=i[t+1]??" ",s=/[\p{L}\p{N}]/u;if(i[t]==="_"&&s.test(e)&&s.test(n))return!1;const r=!/\s/.test(n)&&(/\s|[([{"'—–-]/.test(e)||t===0),o=!/\s/.test(e)&&(/\s|[)\]}.,;:!?"'—–-]/.test(n)||t===i.length-1);return r||o}const mx={plain:"#2b2620",kw:"#7a3b62",type:"#1d6a68",str:"#7a5a14",num:"#a14f1c",com:"#8a8173",pre:"#5d4f9c",fn:"#2f4f86",err:"#a33a2a"},gx=new Set("alignas alignof and asm auto break case catch class co_await co_return co_yield concept const consteval constexpr constinit const_cast continue decltype default delete do dynamic_cast else enum explicit export extern false final for friend goto if import inline module mutable namespace new noexcept not nullptr operator or override private protected public register reinterpret_cast requires return sizeof static static_assert static_cast struct switch template this thread_local throw true try typedef typeid typename union using virtual volatile while".split(" ")),xx=new Set("bool char char8_t char16_t char32_t double float int long short signed unsigned void wchar_t size_t ptrdiff_t int8_t int16_t int32_t int64_t uint8_t uint16_t uint32_t uint64_t intptr_t uintptr_t byte".split(" ")),_x=new Set("if then else fi for do done while case esac in function export return".split(" "));function vx(i,t){const e=[];let n=!1;for(const s of i){const r=[],o=/\/\/\s*error\b/.test(s);let a=0;const l=(c,u)=>{if(!u)return;const h=r[r.length-1];h&&h.k===c?h.s+=u:r.push({k:c,s:u})};if(t==="bash"||t==="cmake"||t==="sh"){const c=s.search(/(^|\s)#/),u=c>=0?s.slice(0,c):s;for(const h of u.matchAll(/("[^"]*"|'[^']*'|\$\{?\w+\}?|\b\w+\b|\s+|.)/g)){const d=h[0];/^["']/.test(d)?l("str",d):/^\$/.test(d)?l("type",d):_x.has(d)||t==="cmake"&&/^[a-z_]+$/.test(d)&&/\(/.test(u.slice(h.index+d.length,h.index+d.length+1))?l("kw",d):/^-{1,2}\w/.test(u.slice(h.index))&&/^-/.test(d)?l("num",d):l("plain",d)}c>=0&&l("com",s.slice(c)),e.push(r);continue}for(;a<s.length;){const c=s.slice(a);if(n){const h=c.indexOf("*/");if(h<0){l("com",c),a=s.length;break}l("com",c.slice(0,h+2)),a+=h+2,n=!1;continue}let u;if(c.startsWith("//")){l(o?"err":"com",c);break}if(c.startsWith("/*")){n=!0;continue}if(/^\s*#/.test(s)&&a===0){const h=s.match(/^(\s*#\s*\w+)(.*)$/);if(h){l("pre",h[1]);const d=h[2],f=d.indexOf("//"),m=f>=0?d.slice(0,f):d;l(/[<"]/.test(m)?"str":"plain",m),f>=0&&l("com",d.slice(f));break}}if(u=c.match(/^(u8|u|U|L)?R"([^(]*)\((.*?)\)\2"/)){l("str",u[0]),a+=u[0].length;continue}if(u=c.match(/^(u8|u|U|L)?"(\\.|[^"\\])*"(\w*)/)){l("str",u[0]),a+=u[0].length;continue}if(u=c.match(/^(u8|u|U|L)?'(\\.|[^'\\])+'/)){l("str",u[0]),a+=u[0].length;continue}if(u=c.match(/^(0[xX][\da-fA-F']+|0[bB][01']+|\d[\d']*\.?[\d']*([eE][+-]?\d+)?)[a-zA-Z_]*/)){l("num",u[0]),a+=u[0].length;continue}if(u=c.match(/^[A-Za-z_]\w*/)){const h=u[0],d=c.slice(h.length);gx.has(h)?l("kw",h):xx.has(h)||/_t$/.test(h)||/^std$/.test(h)||/^[A-Z]/.test(h)?l("type",h):/^\s*\(/.test(d)?l("fn",h):l("plain",h),a+=h.length;continue}l("plain",s[a]),a++}if(o)for(const c of r)c.k==="plain"&&(c.k="err");e.push(r)}return e}const Mh=1024,xn='"Source Serif 4", Georgia, serif',Sh='"JetBrains Mono", Menlo, monospace',Si='"Cormorant Garamond", "Source Serif 4", Georgia, serif',yx="#f8f2e6",yr="#2b2620",Co="#7d7264",Mx="#efe6d3",Sx="#e0d3ba";let Po=null;function wx(){return Po||(Po=document.createElement("canvas").getContext("2d")),Po}const Mr=new Map;function ze(i,t){const e=t+"|"+i;let n=Mr.get(e);if(n===void 0){const s=wx();s.font=t,n=s.measureText(i).width,Mr.size>4e4&&Mr.clear(),Mr.set(e,n)}return n}const gi=(i,t=400,e=!1)=>`${e?"italic ":""}${t} ${i}px ${xn}`,wi=(i,t=400)=>`${t} ${i}px ${Sh}`;function Lo(i,t,e,n,s,r,o,a){const l=[];for(const f of i){if(f.t==="code"){if(o.heading){const x=wi(Math.round(s*.82),600);for(const p of f.s.split(/(\s+)/))p&&l.push({text:/^\s+$/.test(p)?" ":p,font:x,color:"#5b3f26",space:/^\s+$/.test(p)});continue}const _=wi(Math.round(s*.84),400);l.push({text:f.s,font:_,color:"#4b3a2a",pill:!0,space:!1});continue}if(f.t==="link"){const _=o.linkColour(f.id);l.push({text:f.s,font:wi(Math.round(s*.84),600),color:_,link:f.id,underline:_,space:!1});continue}const m=gi(s,f.bold?600:o.weight??400,!!f.em);for(const _ of f.s.split(/(\s+)/))_&&(/^\s+$/.test(_)?l.push({text:" ",font:m,color:o.color,space:!0}):l.push({text:_,font:m,color:o.color,space:!1}))}let c=0,u=e+s;a.length;let h=0;const d=()=>{c=0,u+=r,h=0,a.length};for(const f of l){if(f.space){c>0&&(h=ze(" ",f.font));continue}const m=f.pill?s*.22:0;let _=ze(f.text,f.font)+m*2;if(c>0&&c+h+_>n&&d(),_>n){let x=f.text;for(;x.length;){let p=x.length;for(;p>1&&ze(x.slice(0,p),f.font)+m*2>n-c;)p--;const y=x.slice(0,p),g=ze(y,f.font)+m*2;a.push({...f,x:t+c+m,y:u,text:y,w:g-m*2}),c+=g,x=x.slice(p),x.length&&d()}continue}c+=h,h=0,a.push({x:t+c+m,y:u,text:f.text,font:f.font,color:f.color,pill:f.pill,link:f.link,underline:f.underline,w:_-m*2}),c+=_}return u-e+r-s}function Ex(i,t,e){const n=i.itemById.get(t.id),s=i.exhibitById.get(t.id),r=Mh,o=Math.round(r*t.aspect),a=64,l=r-a*2,c=i.wingDeep(s.wing),u=p=>i.itemById.has(p),h=cl(n.explanation,u),d=cl(n.heading,()=>!1)[0],f=p=>i.wingDeep(i.exhibitById.get(p)?.wing??s.wing);for(let p=40;p>=17;p--){const y=m(p);if(y.height<=o||p===17)return y}throw new Error("unreachable");function m(p){const y=[],g=[],v=[];g.push({kind:"rect",x:0,y:0,w:r,h:12,fill:c});let S=58;const E=25,b=wi(E,600);y.push({x:a,y:S+E,text:s.id,font:b,color:c,w:ze(s.id,b)});const A=i.categoryTitle.get(s.room)??"",w=gi(E,400,!0),M=ze(s.id+"   ",b);let T=A;const z=Ig[s.difficulty],k=gi(E,600),V=ze(z,k);for(;T.length>4&&ze(T,w)>l-M-V-24;)T=T.slice(0,-2).trimEnd()+"…";y.push({x:a+M,y:S+E,text:T,font:w,color:Co,w:ze(T,w)}),y.push({x:r-a-V,y:S+E,text:z,font:k,color:c,w:V}),S+=E+30;let W=Math.min(62,Math.round(p*1.75)),q=[],R=0;for(;W>=32&&(q=[],R=Lo(d.t==="code"?[]:d.runs,a,S,l,W,W*1.16,{color:yr,weight:600,linkColour:f,heading:!0},q),!(R<=W*1.16*3+2));W-=2);y.push(...q),S+=R+22,g.push({kind:"line",x:a,y:S,w:120,h:0,stroke:c,lw:3}),S+=30;const N=Math.round(p*1.45);for(const tt of h)if(S+=_(tt,p),tt.t==="p")S+=Lo(tt.runs,a,S,l,p,N,{color:yr,linkColour:f},y);else if(tt.t==="li"){const K=gi(p,600);y.push({x:a+6,y:S+p,text:tt.marker,font:K,color:c,w:ze(tt.marker,K)}),S+=Lo(tt.runs,a+38,S,l-38,p,N,{color:yr,linkColour:f},y)}else S+=x(tt,S,p,y,g);const P=n.see_also.filter(tt=>i.itemById.has(tt));let U=0;const B=[],H=[],$=[];if(P.length){const K=gi(23,400),st=wi(21,600),D=50,_t=12;let ht=0,vt=39;for(const mt of P){const Ft=i.itemById.get(mt),Mt=f(mt),F=ze(mt,st);let C=Aa(Ft.heading);const j=l-F-60;for(;C.length>3&&ze(C,K)>Math.min(j,l*.62);)C=C.slice(0,-2).trimEnd()+"…";const at=F+16+ze(C,K)+40;ht>0&&ht+at>l&&(ht=0,vt+=D+_t),H.push({kind:"rect",x:a+ht,y:vt,w:at,h:D,fill:"#fffaf0",stroke:Mt,r:25,lw:2,link:mt}),B.push({x:a+ht+20,y:vt+33,text:mt,font:st,color:Mt,w:F}),B.push({x:a+ht+20+F+16,y:vt+33,text:C,font:K,color:yr,w:0}),$.push({id:mt,x:a+ht,y:vt,w:at,h:D}),ht+=at+_t}U=vt+D,B.unshift({x:a,y:21,text:"SEE ALSO",font:`600 21px ${xn}`,color:Co,w:0})}const G=74,X=o-G-U-20,J=Math.max(S+34,X);for(const tt of B)y.push({...tt,y:tt.y+J});for(const tt of H)g.push({...tt,y:tt.y+J});for(const tt of $)v.push({...tt,y:tt.y+J});const rt=Math.max(J+U+20,o-G);g.push({kind:"line",x:a,y:rt+8,w:l,h:0,stroke:"#d9cdb7",lw:2});const pt=gi(21,400,!0),ot=`${s.order} of ${s.of} in room ${s.room}`;if(y.push({x:a,y:rt+46,text:ot,font:pt,color:Co,w:0}),e){const tt=gi(21,600),K="✓  Read";y.push({x:r-a-ze(K,tt),y:rt+46,text:K,font:tt,color:c,w:0})}for(const tt of y)tt.link&&v.push({id:tt.link,x:tt.x-4,y:tt.y-p,w:tt.w+8,h:p*1.35});return{pieces:y,shapes:g,links:v.map(tt=>({id:tt.id,x:tt.x/r,y:tt.y/o,w:tt.w/r,h:tt.h/o})),height:rt+G}}function _(p,y){return p.t==="code"?y*.55:p.t==="li"?y*.15:y*.5}function x(p,y,g,v,S){const b=l-44,A=p.lines.map(U=>U.replace(/\t/g,"    ")),w=ze("M",wi(100))/100,M=Math.max(8,...A.map(U=>U.length)),T=Math.min(21,Math.round(g*.8)),z=Math.max(T,Math.min(Math.round(g*.86),Math.floor(b/(M*w)))),k=wi(z),V=Math.round(z*1.42),W=Math.floor(b/(w*z)),q=vx(A,p.lang);let R=0;const N=y+22;q.forEach((U,B)=>{const H=[];for(const Q of U)for(const J of Q.s)H.push({c:J,k:Q.k});const $=Math.min((A[B].match(/^\s*/)?.[0].length??0)+4,Math.floor(W/3));let G=0,X=!0;for(;G<H.length||X;){const Q=X?0:$,J=W-Q;let rt=Math.min(H.length,G+J);if(rt<H.length){for(let tt=rt;tt>G+J*.5;tt--)if(H[tt-1].c===" "||H[tt-1].c===","){rt=tt;break}}let pt=Q,ot=G;for(;ot<rt;){let tt=ot;for(;tt<rt&&H[tt].k===H[ot].k;)tt++;const K=H.slice(ot,tt).map(st=>st.c).join("");v.push({x:a+22+pt*w*z,y:N+R*V+z,text:K,font:k,color:mx[H[ot].k],w:0}),pt+=tt-ot,ot=tt}for(X||v.push({x:a+22+(Q-2)*w*z,y:N+R*V+z,text:"↪",font:k,color:"#b4a88f",w:0}),G=rt;!X&&G<H.length&&H[G].c===" ";)G++;if(R++,X=!1,G>=H.length)break}});const P=R*V+44-(V-z)+6;return S.push({kind:"rect",x:a,y,w:l,h:P,fill:Mx,stroke:Sx,r:10,lw:2}),P}}function ll(i,t,e,n){const s=t.width,r=Math.round(s*e);t.height=r;const o=t.getContext("2d"),a=s/Mh;o.setTransform(1,0,0,1,0,0),o.fillStyle=yx,o.fillRect(0,0,s,r);const l=o.createRadialGradient(s/2,r*.45,s*.2,s/2,r/2,Math.max(s,r)*.75);l.addColorStop(0,"rgba(255,255,255,0.0)"),l.addColorStop(1,"rgba(150,120,80,0.10)"),o.fillStyle=l,o.fillRect(0,0,s,r),o.setTransform(a,0,0,a,0,0),o.textBaseline="alphabetic";for(const c of i.shapes){if(c.kind==="line"){o.strokeStyle=c.stroke,o.lineWidth=c.lw??1,o.beginPath(),o.moveTo(c.x,c.y),o.lineTo(c.x+c.w,c.y),o.stroke();continue}o.beginPath(),c.r?o.roundRect(c.x,c.y,c.w,c.h,c.r):o.rect(c.x,c.y,c.w,c.h),c.fill&&(o.fillStyle=c.fill,o.fill()),c.link&&c.link===n&&c.stroke&&(o.globalAlpha=.16,o.fillStyle=c.stroke,o.fill(),o.globalAlpha=1),c.stroke&&(o.strokeStyle=c.stroke,o.lineWidth=(c.lw??1)*(c.link&&c.link===n?2:1),o.stroke())}for(const c of i.pieces){if(o.font=c.font,c.pill){const u=parseFloat(c.font.split(" ")[1]);o.fillStyle="rgba(176,150,110,0.16)",o.beginPath(),o.roundRect(c.x-u*.2,c.y-u*.95,c.w+u*.4,u*1.3,u*.25),o.fill()}o.fillStyle=c.color,o.fillText(c.text,c.x,c.y),c.underline&&(o.strokeStyle=c.underline,o.globalAlpha=n===c.link?1:.55,o.lineWidth=2,o.beginPath(),o.moveTo(c.x,c.y+5),o.lineTo(c.x+c.w,c.y+5),o.stroke(),o.globalAlpha=1)}if(o.setTransform(1,0,0,1,0,0),s>=512){o.globalAlpha=.035;for(let c=0;c<2400;c++)o.fillStyle=c%2?"#6b5a40":"#ffffff",o.fillRect(Math.random()*s,Math.random()*r,1.5,1.5);o.globalAlpha=1}}const hl=i=>!!i&&i.kind==="room",Yi=i=>document.getElementById(i);class bx{constructor(t,e,n){this.data=t,this.progress=e,this.where=n,this.canvas.addEventListener("mousemove",s=>this.move(s)),this.canvas.addEventListener("mouseleave",()=>{this.hover=null,this.tip.hidden=!0,this.draw()}),this.canvas.addEventListener("click",s=>{this.move(s),this.hover&&this.onPlace&&this.onPlace(this.hover)}),Yi("map-close").addEventListener("click",()=>this.onClose?.()),addEventListener("resize",()=>this.isOpen&&this.draw())}root=Yi("map");canvas=Yi("map-canvas");tip=Yi("map-tip");hover=null;view={s:1,ox:0,oy:0};isOpen=!1;onPlace=null;onClose=null;overlay=null;open(){this.isOpen=!0,this.root.hidden=!1,this.root.classList.remove("closing"),this.side(),requestAnimationFrame(()=>this.draw())}close(){this.isOpen&&(this.isOpen=!1,this.root.classList.add("closing"),setTimeout(()=>{this.isOpen||(this.root.hidden=!0)},420))}side(){const t=this.data.level.exhibits.length,e=this.progress.count;Yi("map-summary").textContent=e===0?`${t} exhibits in ${this.data.rooms.length} rooms. None read yet.`:`You have read ${e} of ${t} exhibits.`;const n=Yi("map-wings");n.innerHTML="";for(const s of this.data.level.wings){const r=s.rooms.flatMap(c=>this.data.spaceById.get(c)?.exhibits??[]),o=this.progress.countIn(r),a=document.createElement("li"),l=this.data.wingDeep(s.id);a.innerHTML=`<div class="t"><span class="sw" style="background:${l}"></span><span>${s.id} · ${s.title}</span><span class="n">${o} / ${r.length}</span></div><div class="pb"><i style="width:${100*o/Math.max(1,r.length)}%;background:${l}"></i></div>`,n.appendChild(a)}}move(t){const e=this.canvas.getBoundingClientRect(),n=(t.clientX-e.left-this.view.ox)/this.view.s,s=(t.clientY-e.top-this.view.oy)/this.view.s,r=this.data.spaceAt(n,s)??this.data.outdoorAt(n,s)??null;if(r!==this.hover&&(this.hover=r,this.draw()),this.canvas.style.cursor=r?"pointer":"default",hl(r)){const o=r,a=o.exhibits??[],l=this.progress.countIn(a),c=this.data.wingById.get(o.wing);this.tip.innerHTML=`<div><b>${o.id}</b>${o.name}</div><div class="sub">Wing ${c.id} · ${c.title}</div><div class="sub">${l} of ${a.length} read${l===a.length?" · complete":""}</div>`}else if(r){const o=this.data.level.spaces.includes(r);this.tip.innerHTML=`<div>${r.name}</div><div class="sub">${o?"The C++23 Gallery":"Grounds"}</div>`}if(r){this.tip.hidden=!1;const o=Math.min(t.clientX-e.left+16,e.width-300);this.tip.style.left=`${o}px`,this.tip.style.top=`${t.clientY-e.top+16}px`}else this.tip.hidden=!0}draw(){if(!this.isOpen)return;const t=this.canvas,e=Math.min(devicePixelRatio||1,2),n=t.clientWidth,s=t.clientHeight;t.width=Math.round(n*e),t.height=Math.round(s*e);const r=t.getContext("2d");r.setTransform(e,0,0,e,0,0),r.clearRect(0,0,n,s);const{x0:o,y0:a,x1:l,y1:c}=this.data.level.coordinates.bounds,u=Math.min(46,Math.min(n,s)*.08),h=Math.min((n-u*2)/(l-o),(s-u*2)/(c-a));if(!(h>0))return;const d=(n-(l-o)*h)/2-o*h,f=(s-(c-a)*h)/2-a*h;this.view={s:h,ox:d,oy:f},r.setTransform(e*h,0,0,e*h,e*d,e*f);const m=1/h;r.fillStyle="#e1e7d3",r.beginPath(),r.roundRect(o-2,a-2,l-o+4,c-a+4,2),r.fill();for(const y of this.data.level.outdoor){const[g,v,S,E]=y.rect;r.fillStyle=y.id==="forecourt"?"#e8e0cf":y.id==="garth"?"#ebe3d1":"#d6e2c4",r.fillRect(g,v,S,E)}for(const y of this.data.level.props)y.kind==="lawn"&&(r.fillStyle="#d3dfc0",r.fillRect(y.x,y.y,y.w,y.h)),y.kind==="pond"&&(r.fillStyle="#c9dde0",r.beginPath(),r.ellipse(y.x,y.y,y.rx,y.ry,0,0,Math.PI*2),r.fill()),y.kind==="fountain"&&(r.fillStyle="#c9dde0",r.beginPath(),r.arc(y.x,y.y,y.r,0,Math.PI*2),r.fill()),y.kind==="tree"&&(r.fillStyle="rgba(120,150,95,0.55)",r.beginPath(),r.arc(y.x,y.y,y.r*1.2,0,Math.PI*2),r.fill());for(const y of this.data.level.spaces){const[g,v,S,E]=y.rect;y.kind==="room"?(r.fillStyle=this.data.wingFloor(y.wing),r.fillRect(g,v,S,E)):(r.fillStyle=y.kind==="rotunda"?"#f4eee2":"#faf6ee",r.fillRect(g,v,S,E))}for(const y of this.data.level.props)y.kind==="pool"&&wh(r,y);if(this.hover){const[y,g,v,S]=this.hover.rect;r.fillStyle="rgba(255,255,255,0.45)",r.fillRect(y,g,v,S)}r.lineCap="square";for(const y of this.data.level.walls)r.strokeStyle=y.kind==="exterior"?"#5d5044":"#8b7d6c",r.lineWidth=Math.max(y.thickness*1.1,(y.kind==="exterior"?2.2:1.3)*m),r.beginPath(),r.moveTo(y.a[0],y.a[1]),r.lineTo(y.b[0],y.b[1]),r.stroke();if(this.hover){const[y,g,v,S]=this.hover.rect;r.strokeStyle=hl(this.hover)?this.data.wingDeep(this.hover.wing):this.data.level.spaces.includes(this.hover)?"#8b7d6c":"#6f7d5c",r.lineWidth=2.5*m,r.strokeRect(y+1.5*m,g+1.5*m,v-3*m,S-3*m)}r.textAlign="center",r.textBaseline="middle";for(const y of this.data.level.spaces){const[g,v,S,E]=y.rect,b=g+S/2,A=v+E/2;if(y.kind==="room"){const w=this.data.wingDeep(y.wing),M=y.exhibits??[],T=M.length?this.progress.countIn(M)/M.length:0,z=Math.min(21,Math.min(S,E)*h/2-4)*m,k=Math.max(1.6,Math.min(2.6,z/m/8))*m;if(r.lineWidth=k,r.lineCap="round",T>=1){r.save();const W=r.createRadialGradient(b,A,z*.7,b,A,z+16*m);W.addColorStop(0,"rgba(255,214,120,0.85)"),W.addColorStop(.45,"rgba(255,214,120,0.35)"),W.addColorStop(1,"rgba(255,214,120,0)"),r.fillStyle=W,r.beginPath(),r.arc(b,A,z+16*m,0,Math.PI*2),r.fill(),r.shadowColor="rgba(255,196,80,0.95)",r.shadowBlur=10*e,r.fillStyle="#fffaf0",r.beginPath(),r.arc(b,A,z,0,Math.PI*2),r.fill(),r.strokeStyle=w,r.stroke(),r.restore()}else r.strokeStyle=w+"30",r.beginPath(),r.arc(b,A,z,0,Math.PI*2),r.stroke(),T>0&&(r.strokeStyle=w,r.beginPath(),r.arc(b,A,z,-Math.PI/2,-Math.PI/2+T*Math.PI*2),r.stroke());const V=Math.min(13,Math.max(8,z*1.55/m/Math.max(3,y.id.length)/.6))*m;r.fillStyle=w,r.font=`600 ${V}px "JetBrains Mono", monospace`,r.fillText(y.id,b,A+V*.04)}else{const w=12*m;r.font=`italic 400 ${w}px "Source Serif 4", Georgia, serif`,r.fillStyle="#8a7c6a";const M=E>S*1.6;r.save();const T=this.data.level.props.some(z=>z.kind==="pool"&&z.in===y.id)?S*.28:0;r.translate(b-T,A),M&&r.rotate(-Math.PI/2),r.fillText(y.name,0,0),r.restore()}}for(const y of this.data.level.outdoor){const[g,v,S,E]=y.rect,b=11*m;r.font=`italic 400 ${b}px "Source Serif 4", Georgia, serif`,r.fillStyle="#6f7d5c",r.save(),r.translate(g+S/2,y.id==="garth"?v+E*.18:v+E/2),E>S*1.8&&r.rotate(-Math.PI/2),r.fillText(y.name,0,0),r.restore()}this.overlay?.(r);const _=this.where(),x=_.x/this.data.S,p=_.z/this.data.S;r.save(),r.translate(x,p),r.fillStyle="rgba(138,106,69,0.18)",r.beginPath(),r.arc(0,0,16*m,0,Math.PI*2),r.fill(),r.rotate(-_.yaw),r.fillStyle="#6c3f24",r.strokeStyle="#fffaf0",r.lineWidth=2*m,r.beginPath(),r.moveTo(0,-10*m),r.lineTo(6.5*m,7*m),r.lineTo(0,3.5*m),r.lineTo(-6.5*m,7*m),r.closePath(),r.stroke(),r.fill(),r.restore()}}function wh(i,t,e=1){if(t.in!=="east_atrium"){i.fillStyle=`rgba(201,221,224,${e})`,i.beginPath(),i.roundRect(t.x,t.y,t.w,t.h,t.corner_radius??.5),i.fill();return}const n=t.x+t.w/2;for(const s of[.14,.5,.86]){const r=t.y+t.h*s;i.fillStyle=`rgba(150,180,120,${.55*e})`,i.beginPath(),i.arc(n,r,.62,0,Math.PI*2),i.fill(),i.fillStyle=`rgba(216,203,178,${e})`,i.fillRect(n-.27,r-.27,.54,.54),i.fillStyle=`rgba(190,172,140,${e})`,i.beginPath(),i.arc(n,r,.24,0,Math.PI*2),i.fill(),i.fillStyle=`rgba(110,145,85,${e})`,i.beginPath(),i.arc(n,r,.15,0,Math.PI*2),i.fill()}}function Tx(i,t,e=1.7){const n=i.level,{x0:s,y0:r,x1:o,y1:a}=n.coordinates.bounds,l=2048,c=74,u=150,h=(l-c*2)/(o-s),d=Math.round(u+c*2+(a-r)*h),f=e*d/l,m=document.createElement("canvas");m.width=l,m.height=d;const _=m.getContext("2d"),x="#3b2d20";_.fillStyle="rgba(255,255,255,0.07)",_.fillRect(0,0,l,d),_.textAlign="center",_.textBaseline="middle",_.fillStyle=x,_.font=`600 80px ${xn}`,_.fillText("The C++23 Gallery",l/2,c+40),_.font=`italic 400 38px ${xn}`;const p=n.spaces.filter(P=>P.kind==="room").length;_.fillText(`${n.exhibits.length} exhibits in ${p} rooms, across ${n.wings.length} wings`,l/2,c+108);const y=c-s*h,g=c+u-r*h;_.save(),_.setTransform(h,0,0,h,y,g);const v=1/h;for(const P of n.outdoor){const[U,B,H,$]=P.rect;_.fillStyle=P.id==="forecourt"||P.id==="garth"?"rgba(214,200,170,0.45)":"rgba(150,180,120,0.42)",_.fillRect(U,B,H,$)}for(const P of n.props)_.fillStyle="rgba(120,165,175,0.5)",P.kind==="pond"&&(_.beginPath(),_.ellipse(P.x,P.y,P.rx,P.ry,0,0,Math.PI*2),_.fill()),P.kind==="fountain"&&(_.beginPath(),_.arc(P.x,P.y,P.r,0,Math.PI*2),_.fill()),P.kind==="tree"&&(_.fillStyle="rgba(95,130,75,0.5)",_.beginPath(),_.arc(P.x,P.y,P.r*1.2,0,Math.PI*2),_.fill());for(const P of n.spaces){const[U,B,H,$]=P.rect;P.kind==="room"?(_.fillStyle=i.wingFloor(P.wing),_.globalAlpha=.62):(_.fillStyle="#f3ead8",_.globalAlpha=.45),_.fillRect(U,B,H,$)}_.globalAlpha=1;for(const P of n.props)P.kind==="pool"&&wh(_,P,.85);_.lineCap="square";for(const P of n.walls)_.strokeStyle=P.kind==="exterior"?"#3b2d20":"#5e4c3a",_.lineWidth=Math.max(P.thickness*1.1,(P.kind==="exterior"?4:2.4)*v),_.beginPath(),_.moveTo(P.a[0],P.a[1]),_.lineTo(P.b[0],P.b[1]),_.stroke();for(const P of n.spaces){const[U,B,H,$]=P.rect,G=U+H/2,X=B+$/2;if(P.kind==="room"){const Q=i.wingDeep(P.wing),J=Math.min(60,Math.min(H,$)*h/2-11)*v,rt=Math.min(38,Math.max(22,J*1.55/v/Math.max(3,P.id.length)/.6))*v;_.fillStyle=Q,_.font=`600 ${rt}px ${Sh}`,_.fillText(P.id,G,X+rt*.04)}else{_.font=`italic 400 ${24*v}px ${xn}`,_.fillStyle=x,_.save();const Q=n.props.some(J=>J.kind==="pool"&&J.in===P.id)?H*.28:0;_.translate(G-Q,X),$>H*1.6&&_.rotate(-Math.PI/2),_.fillText(P.name,0,0),_.restore()}}for(const P of n.outdoor){const[U,B,H,$]=P.rect;_.font=`italic 400 ${22*v}px ${xn}`,_.fillStyle="#3f5232",_.save(),_.translate(U+H/2,P.id==="garth"?B+$*.18:B+$/2),$>H*1.8&&_.rotate(-Math.PI/2),_.fillText(P.name,0,0),_.restore()}_.fillStyle="rgba(140,40,30,0.22)",_.beginPath(),_.arc(t.x,t.y,26*v,0,Math.PI*2),_.fill(),_.fillStyle="#8c2a1e",_.beginPath(),_.arc(t.x,t.y,10*v,0,Math.PI*2),_.fill(),_.font=`italic 600 ${24*v}px ${xn}`,_.textAlign="left",_.fillText("You are here",t.x+32*v,t.y),_.restore();const S=l-c-40,E=c+60;_.fillStyle=x,_.beginPath(),_.moveTo(S,E-40),_.lineTo(S+17,E+22),_.lineTo(S,E+10),_.lineTo(S-17,E+22),_.closePath(),_.fill(),_.font=`600 28px ${Si}`,_.textAlign="center",_.fillText("N",S,E+52);const b=new si(m);b.colorSpace=pe,b.anisotropy=8;const A=new re,w=.012,M=new $t(new ke(e,f,w),new me({color:"#dfeae6",transparent:!0,opacity:.12,roughness:.03,metalness:0,envMapIntensity:1.6,depthWrite:!1}));M.renderOrder=1;const T=new $t(new yn(e,f),new me({map:b,transparent:!0,roughness:.9,metalness:0,envMapIntensity:.35,side:_e,depthWrite:!1}));T.position.z=w/2+8e-4,T.renderOrder=2;const z=new me({color:"#8a6a45",metalness:.85,roughness:.36,envMapIntensity:1.2}),k=.045,V=.034,W=[],q=(P,U,B,H,$=V)=>{const G=new $t(new ke(P,U,$),z);G.position.set(B,H,0),G.castShadow=!0,G.receiveShadow=!0,W.push(G)};q(e+k*2,k,0,f/2+k/2),q(e+k*2,k,0,-f/2-k/2),q(k,f,-e/2-k/2,0),q(k,f,e/2+k/2,0);for(const P of[-1,1]){const U=(H,$,G,X)=>{const Q=new $t(new ke(H,$,.004),z);Q.position.set(G,X,P*(w/2+.002)),W.push(Q)};U(e,.012,0,f/2-.012/2),U(e,.012,0,-f/2+.012/2),U(.012,f-.012*2,-e/2+.012/2,0),U(.012,f-.012*2,e/2-.012/2,0)}const R=new re;R.add(M,T,...W);const N=.07;R.position.y=N+k+f/2,A.add(R);for(const P of[-1,1]){const U=new $t(new ke(.26,N,.24),z);U.position.set(P*(e/2-.2),N/2,0),U.castShadow=!0,U.receiveShadow=!0;const B=new $t(new ke(.3,.012,.28),z);B.position.set(P*(e/2-.2),.006,0),B.receiveShadow=!0,A.add(U,B)}return A}const Pt=(i,t,e)=>new I(i,t,e),Fe=-.45,Ts=new Set(["garth","fern_court"]);function Ax(i,t,e,n){const s=i.S,r=i.level,o=kg(23),a=[],l=[],c=[],u=new Map,h=[],{x0:d,y0:f,x1:m,y1:_}=r.coordinates.bounds,x=14,p={x0:d*s-x,z0:f*s-x,x1:m*s+x,z1:_*s+x},y=R=>Ts.has(R)||i.spaceById.has(R)?0:Fe,g=R=>R*s,v=[],S=(R,N)=>!!i.spaceAt(R/s,N/s),E=(R,N,P,U,B,H=!1,$=1)=>v.push({x:R,z:N,w:P,d:U,y:B,round:H,a:(S(R,N)?.5:.28)*$});{const N=Me(Xe(p.x0-70,p.z0-70,p.x1-p.x0+140,p.z1-p.z0+140),Fe,!1,1);t.add("lawn",N,new zt("#ffffff"));const P=1.05,U=(H,$,G,X)=>t.box("foliage",Pt(H,Fe,$),Pt(G,Fe+P,X),{skip:["ny"],tint:new zt("#dfe8d0")}),B=.7;U(p.x0-B,p.z0-B,p.x1+B,p.z0),U(p.x0-B,p.z1,p.x1+B,p.z1+B),U(p.x0-B,p.z0,p.x0,p.z1),U(p.x1,p.z0,p.x1+B,p.z1),e.bounds={x0:p.x0+.1,z0:p.z0+.1,x1:p.x1-.1,z1:p.z1-.1};for(let H=0;H<46;H++){const $=H%4,G=o(),X=4+o()*16;let Q=0,J=0;$===0&&(Q=p.x0+G*(p.x1-p.x0),J=p.z0-X),$===1&&(Q=p.x0+G*(p.x1-p.x0),J=p.z1+X),$===2&&(Q=p.x0-X,J=p.z0+G*(p.z1-p.z0)),$===3&&(Q=p.x1+X,J=p.z0+G*(p.z1-p.z0)),fl(t,Q,J,1.6+o()*1.4,Fe,o,1.25,!0)}}for(const R of r.outdoor){const[N,P,U,B]=R.rect;R.id==="fern_court"&&t.add("lawn",Me(Xe(g(N),g(P),g(U),g(B)),0),new zt("#b9c4a8")),R.id!=="forecourt"&&!Ts.has(R.id)&&l.push(Pt(g(R.centre[0]),Fe+1.5,g(R.centre[1]))),Ts.has(R.id)&&l.push(Pt(g(R.centre[0]),1.5,g(R.centre[1])))}for(const R of r.spaces){const[N,P,U,B]=R.rect;t.box("sandstone",Pt(g(N)-.25,Fe,g(P)-.25),Pt(g(N+U)+.25,-.004,g(P+B)+.25),{skip:["ny","py"]})}for(const R of r.doors){if(R.kind!=="garden")continue;const N=R.between.find(tt=>i.outdoorById.has(tt));if(Ts.has(N))continue;const P=R.between[0]===N?-1:1,U=R.normal[0]*P,B=R.normal[1]*P,H=g(R.centre[0]),$=g(R.centre[1]),G=g(R.width)/2+.3;for(let tt=0;tt<2;tt++){const K=-.15-tt*.15,st=R.wall_thickness/2+.25+tt*.38,D=st+.38+(tt===1?.2:0),_t=H+U*st,ht=$+B*st,vt=H+U*D,mt=$+B*D,Ft=Math.min(_t,vt)-(U===0?G:0),Mt=Math.max(_t,vt)+(U===0?G:0),F=Math.min(ht,mt)-(B===0?G:0),C=Math.max(ht,mt)+(B===0?G:0);t.box("sandstone",Pt(Ft,Fe,F),Pt(Mt,K,C),{skip:["ny"]}),h.push({x0:Ft,z0:F,x1:Mt,z1:C,y:K})}const X=0,Q=R.wall_thickness/2+.25,J=Math.min(H+U*X,H+U*Q)-(U===0?G:0),rt=Math.max(H+U*X,H+U*Q)+(U===0?G:0),pt=Math.min($+B*X,$+B*Q)-(B===0?G:0),ot=Math.max($+B*X,$+B*Q)+(B===0?G:0);t.box("sandstone",Pt(J,Fe,pt),Pt(rt,0,ot),{skip:["ny"]}),h.push({x0:J,z0:pt,x1:rt,z1:ot,y:0})}const b=new Map,A=R=>r.doors.some(N=>{if(!N.between.includes(R.in))return!1;const P=N.wall_axis==="x"?R.x-N.centre[0]:R.y-N.centre[1],U=N.wall_axis==="x"?R.y-N.centre[1]:R.x-N.centre[0];return Math.abs(P)<N.width/2+(R.r??.1)+.2&&Math.abs(U)<1.2});for(const R of r.props)if(R.kind==="column"&&!A(R)){let N=b.get(R.in);N||b.set(R.in,N=[]),N.push(R)}const w=(R,N,P,U,B,H)=>{const $=P*1.45;t.box("sandstone",Pt(R-$,B,N-$),Pt(R+$,B+.22,N+$),{skip:["ny"]});const G=new rn(P*1.25,P*1.32,.14,28);G.translate(R,B+.29,N),t.add("sandstone",Be(G,2*Math.PI*P,.2));const X=U-.22-.14-.4,Q=new rn(P*.88,P,X,32,1,!0);Q.translate(R,B+.36+X/2,N),t.add(H,Be(Q,2*Math.PI*P,X));const J=new rn(P*1.3,P*.88,.22,28);J.translate(R,B+U-.29,N),t.add("sandstone",Be(J,2*Math.PI*P,.2));const rt=P*1.42;t.box("sandstone",Pt(R-rt,B+U-.18,N-rt),Pt(R+rt,B+U,N+rt)),e.circle(R,N,P*1.2),E(R,N,$*4.6,$*4.6,B,!0)};{const R=b.get("rotunda")??[],N=g(34),P=g(34.96),U=R.length?Math.hypot(g(R[0].x)-N,g(R[0].y)-P):5,B=6.2;for(const G of R)w(g(G.x),g(G.y),Math.max(g(G.r),.26),B,0,"marble");const H=[Pt(U-.42,0,0),Pt(U+.42,0,0),Pt(U+.42,.55,0),Pt(U+.5,.62,0),Pt(U+.5,.72,0),Pt(U-.5,.72,0),Pt(U-.5,.62,0),Pt(U-.42,.55,0),Pt(U-.42,0,0)],$=new ti(H.map(G=>new lt(G.x,G.y)),96);$.translate(N,B,P),t.add("sandstone",Be($,2*Math.PI*U,2))}{const R=b.get("garth")??[];if(R.length){for(const D of R)w(g(D.x),g(D.y),Math.max(g(D.r),.13),3,0,"sandstone");const P=R.map(D=>g(D.x)),U=R.map(D=>g(D.y)),[B,H,$,G]=[Math.min(...P),Math.max(...P),Math.min(...U),Math.max(...U)],X=.2;t.box("sandstone",Pt(B-X,3,$-X),Pt(H+X,3+.55,$+X)),t.box("sandstone",Pt(B-X,3,G-X),Pt(H+X,3+.55,G+X)),t.box("sandstone",Pt(B-X,3,$+X),Pt(B+X,3+.55,G-X)),t.box("sandstone",Pt(H-X,3,$+X),Pt(H+X,3+.55,G-X));const Q=i.outdoorById.get("garth"),[J,rt,pt,ot]=Q.rect,tt=Xe(g(J),g(rt),g(pt),g(ot)),K=new ii;K.moveTo(B+X,$+X),K.lineTo(B+X,G-X),K.lineTo(H-X,G-X),K.lineTo(H-X,$+X),K.closePath(),tt.holes.push(K),t.add("ceiling",Me(tt,3+.5,!0)),t.add("roof",Me(tt,3+.62));const st=Xe(g(J),g(rt),g(pt),g(ot));st.holes.push(K.clone()),t.add("paving",Me(st,.004))}}const M=r.props.find(R=>R.kind==="portico");let T=0;if(M){const R=[...b.get("forecourt")??[]].sort((ot,tt)=>ot.x-tt.x),N=R.length/2,P=R.length>=4&&R.length%2===0?R.filter((ot,tt)=>tt!==N-1&&tt!==N):R,U=5.4;for(const ot of P)w(g(ot.x),g(ot.y),Math.max(g(ot.r),.3),U,0,"sandstone");const B=g(M.x)-.15,H=g(M.x+M.w)+.15,$=g(M.y)-.2,G=g(M.y+M.h)+.15;t.box("sandstone",Pt(B,U,$),Pt(H,U+.95,G)),t.box("sandstone",Pt(B-.1,U+.95,$-.1),Pt(H+.1,U+1.1,G+.1)),T=U+.48;const X=new Mi,Q=H-B+.2;X.moveTo(-Q/2,0),X.lineTo(Q/2,0),X.lineTo(0,1.55),X.closePath();const J=new Or(X,{depth:G-$+.2,bevelEnabled:!1});J.translate((B+H)/2,U+1.1,$-.1),ul(J),t.add("sandstone",J);const rt=g(M.y+M.h);t.box("marble",Pt(g(M.x),Fe,g(M.y)-.3),Pt(g(M.x+M.w),0,rt),{skip:["ny"]}),h.push({x0:g(M.x),z0:g(M.y)-.3,x1:g(M.x+M.w),z1:rt,y:0});const pt=r.props.filter(ot=>ot.kind==="step").sort((ot,tt)=>ot.y-tt.y);pt.forEach((ot,tt)=>{const K=-((tt+1)*-Fe)/(pt.length+1),st=g(ot.x)-.6*(tt+1),D=g(ot.x+ot.w)+.6*(tt+1),_t=g(ot.y),ht=g(ot.y+ot.h);t.box("sandstone",Pt(st,Fe,_t-.02),Pt(D,K,ht),{skip:["ny"]}),h.push({x0:st,z0:_t,x1:D,z1:ht,y:K})})}const z=r.props.filter(R=>R.kind==="plinth"),k=r.props.filter(R=>R.kind==="path"||R.kind==="paving"),V=(R,N,P)=>{const U=Math.max(g(P.x)-R,0,R-g(P.x+P.w)),B=Math.max(g(P.y)-N,0,N-g(P.y+P.h));return Math.hypot(U,B)},W=R=>{const N=z.filter(tt=>tt.in===R.in),P=1.3,U=(tt,K)=>N.every(st=>V(tt,K,st)>=P),B=g(R.x),H=g(R.y);if(U(B,H))return[B,H];const $=i.outdoorById.get(R.in);if(!$)return[B,H];const[G,X,Q,J]=$.rect.map(g),rt=Math.min(1.4,Q/4,J/4);let pt=[B,H],ot=1/0;for(let tt=G+rt;tt<=G+Q-rt;tt+=.1)for(let K=X+rt;K<=X+J-rt;K+=.1){const st=Math.hypot(tt-B,K-H);st>=ot||!U(tt,K)||k.some(D=>D.in===R.in&&V(tt,K,D)<.4)||(pt=[tt,K],ot=st)}return pt};for(const R of r.props){const N=y(R.in);switch(R.kind){case"paving":t.add("paving",Me(Xe(g(R.x),g(R.y),g(R.w),g(R.h)),N+.006));break;case"gravel":t.add("gravel",Me(Xe(g(R.x),g(R.y),g(R.w),g(R.h)),N+.002));break;case"lawn":t.add("lawn",Me(Xe(g(R.x),g(R.y),g(R.w),g(R.h)),N+.008),new zt("#ffffff"));break;case"path":t.add(R.in==="garth"?"paving":"gravel",Me(Xe(g(R.x),g(R.y),g(R.w),g(R.h)),N+.012));break;case"path_loop":{const P=g(R.path_width??.5),U=new Mi;bs(U,g(R.x),g(R.y),g(R.w),g(R.h),g(R.corner_radius??1));const B=new ii;bs(B,g(R.x)+P,g(R.y)+P,g(R.w)-2*P,g(R.h)-2*P,Math.max(.1,g(R.corner_radius??1)-P)),U.holes.push(B),t.add("gravel",Me(U,N+.01,!1,12));break}case"stepping_stone":t.box("sandstone",Pt(g(R.x),N,g(R.y)),Pt(g(R.x+R.w),N+.05,g(R.y+R.h)),{skip:["ny"]});break;case"tree":{const P=R.in.endsWith("atrium"),U=P?.62:N,B=g(R.r),[H,$]=W(R);fl(t,H,$,B,U,o,P?.9:1.1),P?(E(H,$,1.3,1.3,U,!0,1.3),E(H,$,B*5.6,B*5.6,0,!0,1.4),E(H,$,B*2.2,B*2.2,0,!0,.9)):(E(H,$,1.1,1.1,N,!0),E(H,$,B*2.6,B*2.6,N,!0,.45)),e.circle(H,$,.3);break}case"fern":Px(t,g(R.x),g(R.y),g(R.r)*1.3,N,o);break;case"hedge":{const P=Math.min(g(R.x1),g(R.x2)),U=Math.max(g(R.x1),g(R.x2)),B=Math.min(g(R.y1),g(R.y2)),H=Math.max(g(R.y1),g(R.y2)),$=.32,G=R.in==="fern_court"?0:Fe,X=U-P>H-B?"x":"z",Q=(ht,vt)=>!!i.spaceAt(ht/s,vt/s),J=(B+H)/2,rt=(P+U)/2,pt=(ht,vt)=>X==="x"?![-$,0,$].some(mt=>Q(ht,vt+mt)):![-$,0,$].some(mt=>Q(ht+mt,vt)),ot=(X==="x"?pt(P-$,J):pt(rt,B-$))?$:0,tt=(X==="x"?pt(U+$,J):pt(rt,H+$))?$:0,K=X==="x"?P-ot:P-$,st=X==="x"?U+tt:U+$,D=X==="z"?B-ot:B-$,_t=X==="z"?H+tt:H+$;t.box("foliage",Pt(K,G,D),Pt(st,G+1.1,_t),{skip:["ny"],tint:new zt("#e4ecd8")}),e.box(K,D,st,_t);break}case"bench":{const P=g(R.x),U=g(R.y),B=g(R.x+R.w),H=g(R.y+R.h),$=B-P>H-U;t.box("walnut",Pt(P,N+.4,U),Pt(B,N+.47,H));const G=(X,Q,J,rt)=>t.box("sandstone",Pt(X,N,Q),Pt(J,N+.4,rt),{skip:["ny","py"]});$?(G(P+.15,U+.05,P+.33,H-.05),G(B-.33,U+.05,B-.15,H-.05)):(G(P+.05,U+.15,B-.05,U+.33),G(P+.05,H-.33,B-.05,H-.15)),e.box(P,U,B,H),E((P+B)/2,(U+H)/2,B-P,H-U,N);break}case"plinth":{const P=g(R.x+R.w/2),U=g(R.y+R.h/2),B=Math.max(g(R.w)/2,.42),H=R.in==="rotunda"?1:1.1;t.box("marble",Pt(P-B,N,U-B),Pt(P+B,N+H,U+B),{skip:["ny"]}),t.box("sandstone",Pt(P-B-.04,N,U-B-.04),Pt(P+B+.04,N+.1,U+B+.04),{skip:["ny"]}),o();const $=u.get(R.in)??0;u.set(R.in,$+1);let G=0,X=1/0;for(const rt of r.doors){if(!rt.between.includes(R.in))continue;const pt=g(rt.centre[0])-P,ot=g(rt.centre[1])-U;pt*pt+ot*ot<X&&(X=pt*pt+ot*ot,G=Math.atan2(pt,ot))}const{obj:Q,tick:J}=fx(R.in,$,B,G);Q.position.set(P,N+H,U),n.add(Q),J&&(Q.userData.tick=J,c.push(Q)),e.box(P-B,U-B,P+B,U+B),E(P,U,B*2+.08,B*2+.08,N),E(P,U,B*1.3,B*1.3,N+H,!0,.8);break}case"desk":{const P=g(R.x),U=g(R.y),B=g(R.x+R.w),H=g(R.y+R.h);if(t.box("walnut",Pt(P+.05,0,U+.05),Pt(B-.05,1,H-.05),{skip:["ny"]}),t.box("marble",Pt(P,1,U),Pt(B,1.06,H)),t.box("sandstone",Pt(P+.03,0,U+.03),Pt(B-.03,.1,H-.03),{skip:["ny"]}),R.in==="foyer"){const $=Tx(i,{x:R.x+R.w/2,y:R.y+R.h+.45});$.position.set((P+B)/2,1.06,(U+H)/2),n.add($)}e.box(P,U,B,H),E((P+B)/2,(U+H)/2,B-P,H-U,0);break}case"planter":{const P=g(R.x)+.2,U=g(R.y)+.2,B=g(R.x+R.w)-.2,H=g(R.y+R.h)-.2;t.box("sandstone",Pt(P,0,U),Pt(B,.6,H),{skip:["ny","py"]}),t.box("sandstone",Pt(P-.05,.6,U-.05),Pt(B+.05,.66,H+.05)),t.add("gravel",Me(Xe(P+.06,U+.06,B-P-.12,H-U-.12),.62)),e.box(P,U,B,H),E((P+B)/2,(U+H)/2,B-P+.1,H-U+.1,0);break}case"pool":{if(R.in==="east_atrium"){const pt=g(R.x+R.w/2),ot=g(R.y),tt=g(R.h);for(const K of[.14,.5,.86]){const st=ot+tt*K;Lx(t,pt,st,o),e.circle(pt,st,.62),E(pt,st,1.5,1.5,0,!0)}break}const P=g(R.x),U=g(R.y),B=g(R.w),H=g(R.h),$=g(R.corner_radius??.8),G=.22,X=new Mi;bs(X,P,U,B,H,$);const Q=new ii;bs(Q,P+G,U+G,B-2*G,H-2*G,$-G),X.holes.push(Q);const J=new Or(X,{depth:.42,bevelEnabled:!1,curveSegments:16});J.rotateX(Math.PI/2),J.translate(0,.42,0),ul(J),t.add("marble",J);const rt=new Mi;bs(rt,P+G,U+G,B-2*G,H-2*G,$-G),t.add("water",Me(rt,.33,!1,16)),a.push(Pt(P+B/2,.5,U+H/2)),e.box(P,U+$*.3,P+B,U+H-$*.3),e.box(P+$*.3,U,P+B-$*.3,U+H);break}case"pond":{const P=g(R.x),U=g(R.y),B=g(R.rx),H=g(R.ry),$=new ti([new lt(1.12,-.05),new lt(1.12,.1),new lt(1.06,.14),new lt(1,.1),new lt(1,-.05)],72);$.scale(B,1,H),$.translate(P,N,U),t.add("sandstone",Be($,2*Math.PI*Math.max(B,H),.3));const G=new zs(1,72);G.rotateX(-Math.PI/2),G.scale(B,1,H),G.translate(P,N+.04,U),t.add("water",Ds(G)),a.push(Pt(P,N+.4,U)),e.add({kind:"ellipse",x:P,z:U,rx:B*1.08,rz:H*1.08});break}case"fountain":{const P=g(R.x),U=g(R.y),B=g(R.r),H=new ti([new lt(B+.08,0),new lt(B+.08,.45),new lt(B,.5),new lt(B-.12,.45),new lt(B-.12,.1)],64);H.translate(P,N,U),t.add("sandstone",Be(H,2*Math.PI*B,.6));const $=new zs(B-.12,64);$.rotateX(-Math.PI/2),$.translate(P,N+.38,U),t.add("water",Ds($));const G=new ti([new lt(.16,0),new lt(.12,.6),new lt(.08,.95),new lt(.42,1.1),new lt(.47,1.19),new lt(.42,1.2),new lt(.1,1.06),new lt(.06,1.08),new lt(.05,1.35),new lt(.1,1.45),new lt(0,1.5)],40);G.translate(P,N+.3,U),t.add("sandstone",Be(G,1.5,1.5));const X=new Vr(.055,.36,40);X.rotateX(-Math.PI/2),X.translate(P,N+.3+1.16,U),t.add("water",Ds(X)),a.push(Pt(P,N+1,U)),e.circle(P,U,B+.08);break}}}const q=(R,N)=>{for(const H of h)if(R>=H.x0&&R<=H.x1&&N>=H.z0&&N<=H.z1)return H.y;const P=R/s,U=N/s;if(i.spaceAt(P,U))return 0;const B=i.outdoorAt(P,U);return B&&Ts.has(B.id)?0:Fe};return n.add(Rx(v)),{heightAt:q,water:a,gardens:l,animated:c,bounds:p,friezeY:T,portico:M}}function Rx(i){const t=new re,e=.38;for(const n of[!1,!0]){const s=i.filter(d=>d.round===n);if(!s.length)continue;const r=[],o=[],a=[],l=[];for(const d of s){const f=d.y+.018,m=r.length/3;if(n){const[p,y,g,v]=[d.x-d.w/2,d.x+d.w/2,d.z-d.d/2,d.z+d.d/2];r.push(p,f,g,y,f,g,y,f,v,p,f,v),o.push(0,0,1,0,1,1,0,1);for(let S=0;S<4;S++)a.push(0,0,0,d.a);l.push(m,m+2,m+1,m,m+3,m+2);continue}const _=[d.x-d.w/2-e,d.x-d.w/2,d.x+d.w/2,d.x+d.w/2+e],x=[d.z-d.d/2-e,d.z-d.d/2,d.z+d.d/2,d.z+d.d/2+e];for(let p=0;p<4;p++)for(let y=0;y<4;y++){r.push(_[y],f,x[p]),o.push(.5,.5);const g=y>0&&y<3&&p>0&&p<3;a.push(0,0,0,g?d.a:0)}for(let p=0;p<3;p++)for(let y=0;y<3;y++){const g=m+p*4+y;l.push(g,g+4,g+1,g+1,g+4,g+5)}}const c=new ue;c.setAttribute("position",new Ut(r,3)),c.setAttribute("uv",new Ut(o,2)),c.setAttribute("color",new Ut(a,4)),c.setIndex(l);const u=new Dn({map:n?Cx():null,vertexColors:!0,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:_e}),h=new $t(c,u);h.renderOrder=1,t.add(h)}return t}function Cx(){const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,0.7)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new si(i);return n.colorSpace=pe,n}function ul(i){const t=i,e=t.attributes.position,n=t.attributes.normal??(t.computeVertexNormals(),t.attributes.normal),s=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){const o=Math.abs(n.getX(r)),a=Math.abs(n.getY(r)),l=Math.abs(n.getZ(r));a>=o&&a>=l?(s[r*2]=e.getX(r),s[r*2+1]=e.getZ(r)):o>=l?(s[r*2]=e.getZ(r),s[r*2+1]=e.getY(r)):(s[r*2]=e.getX(r),s[r*2+1]=e.getY(r))}t.setAttribute("uv",new Ut(s,2))}function fl(i,t,e,n,s,r,o=1,a=!1){Wg(i,t,e,s,r,{crown:n*1.35*o,trunk:(1.7+n*.9)*o*.85,radius:(.09+n*.06)*1.1,sprig:a?1.5:.78,far:a})}function Px(i,t,e,n,s,r){for(let a=0;a<9;a++){const l=a/9*Math.PI*2+r()*.4,c=n*(.8+r()*.4),u=new on(1,10,6);u.scale(c/2,.025,.09*c),u.rotateZ(.5+r()*.35),u.translate(c/2*.85,.12,0),u.rotateY(l),u.translate(t,s,e);const h=new zt().setHSL(.26,.45,.8+r()*.1);i.add("foliage",Be(u,.6,.3),h)}}function Lx(i,t,e,n){i.box("sandstone",Pt(t-.4,0,e-.4),Pt(t+.4,.16,e+.4),{skip:["ny"]});const s=[[.3,.16],[.3,.22],[.2,.26],[.14,.34],[.13,.42],[.2,.46],[.18,.5],[.3,.6],[.42,.76],[.46,.9],[.44,1],[.4,1.04],[.43,1.07],[.5,1.1],[.52,1.15],[.48,1.17],[.42,1.12],[.4,1.05]].map(([c,u])=>new lt(c,u)),r=new ti(s,48);r.translate(t,0,e),i.add("sandstone",Be(r,2*Math.PI*.45,1.2));for(let c=0;c<16;c++){const u=c/16*Math.PI*2,h=new on(1,10,8);h.scale(.05,.13,.035),h.translate(.425,.74,0),h.rotateY(u),h.translate(t,0,e),i.add("sandstone",Be(h,.3,.3))}const o=new zs(.41,32);o.rotateX(-Math.PI/2),o.translate(t,1.06,e),i.add("gravel",Ds(o),new zt("#7d6a55"));const a=(c,u,h,d,f)=>{const _=Math.cos(h);for(let x=0;x<11;x++){const p=(x+.5)/11,y=p*u,g=_*y,v=Math.sin(h)*y-d*y*y,S=Math.atan2(Math.sin(h)-2*d*y,_),E=.15*u*Math.sin(Math.PI*Math.min(1,.15+p*.95))+.02,b=w=>{w.rotateZ(S),w.translate(g,v,0),w.rotateY(c),w.translate(t,1.1,e),i.add("foliage",Be(w,.4,.2),f)},A=new rn(.006,.008,u/11,4,1,!0);A.rotateZ(-Math.PI/2),b(A);for(const w of[-1,1]){const M=new on(1,6,3);M.scale(.024,.006,E/2),M.translate(0,0,w*E/2),M.rotateY(w*.55),M.rotateX(w*-.25),b(M)}}},l=36;for(let c=0;c<l;c++){const u=c/l*Math.PI*2+n()*.25,h=c%3!==0,d=h?1.25+n()*.35:.85+n()*.25,f=h?.75+n()*.2:1.1+n()*.15,m=h?.5+n()*.15:.4+n()*.12,_=new zt().setHSL(.24+n()*.04,.45,.8+n()*.12);a(u,d,f,m,_)}}const wt=(i,t,e)=>new I(i,t,e);function Ix(i,t,e){const n=i.S,s=i.level,r=new zt(Rs,Rs,Rs),o=v=>{const S=i.spaceById.get(v);if(!S)return{key:"ashlar",ceil:1/0,trim:null,base:v==="garth"||v==="fern_court"?0:Fe};if(S.kind==="room"){const E=new zt(1.25,1.25,1.25).multiplyScalar(Rs);return{key:`wall_${S.wing}`,tint:E,dim:r,ceil:S.ceiling_height,trim:Ra[S.wing]?.trim??"walnut",base:0}}return{key:"plaster",ceil:S.ceiling_height,trim:"marble",base:0}},a=(v,S,E,b,A,w,M,T,z)=>{if(T-M<.001||w-A<.001)return;const k=(N,P)=>S==="x"?wt(N,P,E):wt(E,P,N),V=S==="x"?wt(0,0,b):wt(b,0,0),W=wt(V.z,0,-V.x);let q=[k(A,M),k(w,M),k(w,T),k(A,T)];new I().subVectors(q[1],q[0]).cross(new I().subVectors(q[2],q[0])).dot(V)<0&&(q=[q[1],q[0],q[3],q[2]]),t.quad(v,q,q.map(N=>[N.dot(W),N.y]),z)},l=(v,S,E,b,A,w,M,T,z=A,k=w)=>{const V=o(v);M<.01&&(M=Math.min(M,V.base));const W=Math.min(T,V.ceil);if(a(V.key,S,E,b,A,w,M,Math.max(M,W),V.tint),T>W&&a("ashlar",S,E,b,A,w,Math.max(M,W),T),!V.trim)return;const q=(R,N,P,U,B)=>{if(P<=M+.001)return;N=Math.max(N,M);const H=E,$=E+b*U,[G,X]=[Math.min(H,$),Math.max(H,$)];S==="x"?t.box(R,wt(z,N,G),wt(k,P,X),{skip:[B],tint:V.dim}):t.box(R,wt(G,N,z),wt(X,P,k),{skip:[B],tint:V.dim})};M<.01&&q(V.trim,-.01,.17,.02,"ny"),V.ceil<1/0&&V.ceil<=T+.001&&q("sandstone",V.ceil-.16,V.ceil,.06,"py")},c=v=>v.a[1]===v.b[1]?"x":"z",u=v=>i.spaceById.get(v)?.ceiling_height??0,h=(v,S,E,b)=>s.walls.find(A=>{if(A===v||c(A)!==S)return!1;const w=S==="x"?A.a[1]:A.a[0];if(Math.abs(w-E)>.02)return!1;const M=S==="x"?A.a[0]:A.a[1],T=S==="x"?A.b[0]:A.b[1];return Math.abs(M-b)<.02||Math.abs(T-b)<.02}),d=(v,S,E,b)=>{const A=s.walls.filter(z=>{if(z===v||c(z)===S)return!1;const k=S==="x"?z.a[0]:z.a[1];if(Math.abs(k-b)>.02)return!1;const V=Math.min(S==="x"?z.a[1]:z.a[0],S==="x"?z.b[1]:z.b[0]),W=Math.max(S==="x"?z.a[1]:z.a[0],S==="x"?z.b[1]:z.b[0]);return E>=V-.02&&E<=W+.02});if(!A.length)return v.thickness/2;const w=Math.max(...A.map(z=>z.thickness))/2,M=Math.min(...A.map(z=>z.thickness))/2,T=new Set;for(const z of A){const k=Math.min(S==="x"?z.a[1]:z.a[0],S==="x"?z.b[1]:z.b[0]),V=Math.max(S==="x"?z.a[1]:z.a[0],S==="x"?z.b[1]:z.b[0]);k<E-.02&&T.add(-1),V>E+.02&&T.add(1)}return T.size>1?M-.012:w},f=(v,S,E,b,A,w,M,T,z)=>{if(T-M<.001||Math.abs(b-E)<.001)return;const k=S==="x"?wt(w,0,0):wt(0,0,w),V=(R,N)=>S==="x"?wt(A,N,R):wt(R,N,A);let W=[V(E,M),V(b,M),V(b,T),V(E,T)];new I().subVectors(W[1],W[0]).cross(new I().subVectors(W[2],W[0])).dot(k)<0&&(W=[W[1],W[0],W[3],W[2]]),t.quad(v,W,W.map(R=>[S==="x"?R.z:R.x,R.y]),z)},m=(v,S,E,b,A,w,M)=>{if(M-w<.001)return;const T=v==="x"?wt(A,0,0):wt(0,0,A),z=v==="x"?[wt(b,w,S-E/2),wt(b,w,S+E/2),wt(b,M,S+E/2),wt(b,M,S-E/2)]:[wt(S-E/2,w,b),wt(S+E/2,w,b),wt(S+E/2,M,b),wt(S-E/2,M,b)],V=new I().subVectors(z[1],z[0]).cross(new I().subVectors(z[2],z[0])).dot(T)<0?[z[1],z[0],z[3],z[2]]:z;t.quad("sandstone",V,V.map(W=>[v==="x"?W.z:W.x,W.y]))};for(const v of s.walls){const S=c(v),E=S==="x"?v.a[1]:v.a[0],b=E*n,A=v.thickness;let[w,M]=[S==="x"?v.a[0]:v.a[1],S==="x"?v.b[0]:v.b[1]],[T,z]=v.ends;w>M&&([w,M]=[M,w],[T,z]=[z,T]);const k=T==="join"?h(v,S,E,w):void 0,V=z==="join"?h(v,S,E,M):void 0,W=w*n-(T==="join"&&!k?d(v,S,E,w):0),q=M*n+(z==="join"&&!V?d(v,S,E,M):0),R=A/2/n+.06,N=(X,Q,J)=>{const rt=E+X*R,pt=S==="x"?i.spaceAt(Q,rt):i.spaceAt(rt,Q);return pt?pt.id:i.spaceById.has(J)?"outside":J},P=[],B=Math.max(1,Math.ceil((M-w-.24)/.1));let H=null;for(let X=0;X<=B;X++){const Q=B===0?(w+M)/2:w+.12+(M-w-.24)*X/B,J={at:Q,a:N(-1,Q,v.sides[0]),b:N(1,Q,v.sides[1])};if(!H)P.push({p0:w,p1:M,a:J.a,b:J.b});else if(J.a!==H.a||J.b!==H.b){let rt=(H.at+J.at)/2;for(const pt of[H.a,H.b,J.a,J.b]){const ot=i.spaceById.get(pt)?.rect;if(ot)for(const tt of S==="x"?[ot[0],ot[0]+ot[2]]:[ot[1],ot[1]+ot[3]])tt>H.at&&tt<J.at&&(rt=tt)}P[P.length-1].p1=rt,P.push({p0:rt,p1:M,a:J.a,b:J.b})}H=J}const $=P.map(X=>Math.max(v.height,u(X.a),u(X.b)));P.forEach((X,Q)=>{const J=Q===0,rt=Q===P.length-1,pt=J?W:X.p0*n,ot=rt?q:X.p1*n,tt=$[Q],K=J&&T==="join"&&!k?pt+.008:pt,st=rt&&z==="join"&&!V?ot-.008:ot;if(l(X.a,S,b-A/2,-1,pt,ot,0,tt,K,st),l(X.b,S,b+A/2,1,pt,ot,0,tt,K,st),S==="x"?t.box("sandstone",wt(pt,tt-.001,b-A/2-.01),wt(ot,tt+.06,b+A/2+.01),{skip:["ny"]}):t.box("sandstone",wt(b-A/2-.01,tt-.001,pt),wt(b+A/2+.01,tt+.06,ot),{skip:["ny"]}),!rt&&$[Q+1]!==tt){const D=Math.max(tt,$[Q+1]),_t=Math.min(tt,$[Q+1])+.06;m(S,b,A,ot,tt>$[Q+1]?1:-1,_t,D)}}),T==="jamb"&&m(S,b,A,W,-1,0,$[0]),z==="jamb"&&m(S,b,A,q,1,0,$[$.length-1]);const G=(X,Q,J,rt,pt)=>{for(const[ot,tt]of[[rt.a,-1],[rt.b,1]]){const K=o(ot),st=Math.min(pt,K.ceil),D=K.base;f(K.key,S,b+tt*X.thickness/2,b+tt*A/2,Q,J,D,st,K.tint),pt>st&&f("ashlar",S,b+tt*X.thickness/2,b+tt*A/2,Q,J,st,pt)}};k&&k.thickness<A&&G(k,W,-1,P[0],$[0]),V&&V.thickness<A&&G(V,q,1,P[P.length-1],$[$.length-1]),S==="x"?e.box(W,b-A/2,q,b+A/2):e.box(b-A/2,W,b+A/2,q)}for(const v of s.doors){const S=v.wall_axis==="x"?"x":"z",E=S==="x"?v.centre[0]*n:v.centre[1]*n,b=S==="x"?v.centre[1]*n:v.centre[0]*n,A=v.width*n/2,w=v.wall_thickness,M=v.opening_height,T=Math.max(v.wall_height,...v.between.map(u)),k=((S==="x"?v.normal[1]:v.normal[0])>=0?1:-1)===1?-1:1,V=-k,[W,q]=[E-A,E+A];for(const[U,B]of[[v.between[0],k],[v.between[1],V]]){const H=b+B*w/2;l(U,S,H,B,W,q,M,T);const $=v.kind==="archway"||v.kind==="entrance"?.2:.13,G=.035,X=H,Q=H+B*G,[J,rt]=[Math.min(X,Q),Math.max(X,Q)],pt=o(U).dim,ot=(tt,K,st,D)=>{S==="x"?t.box("sandstone",wt(tt,st,J),wt(K,D,rt),{skip:["ny"],tint:pt}):t.box("sandstone",wt(J,st,tt),wt(rt,D,K),{skip:["ny"],tint:pt})};T-M>$+.02&&(ot(W-$,W+.006,0,M-.006),ot(q-.006,q+$,0,M-.006),ot(W-$,q+$,M-.006,M+$))}const R=(U,B)=>{const H=S==="x"?[wt(W,U,b-w/2),wt(q,U,b-w/2),wt(q,U,b+w/2),wt(W,U,b+w/2)]:[wt(b-w/2,U,W),wt(b+w/2,U,W),wt(b+w/2,U,q),wt(b-w/2,U,q)],$=new I().subVectors(H[1],H[0]).cross(new I().subVectors(H[2],H[0])),G=B?-1:1;return $.y*G<0?[H[1],H[0],H[3],H[2]]:H},N=U=>[U.x,-U.z];let P=R(M,!0);t.quad("sandstone",P,P.map(N)),P=R(T+.06,!1),t.quad("sandstone",P,P.map(N)),P=R(.003,!1),t.quad("marble",P,P.map(N))}const _=v=>{const[S,E,b,A]=v.rect;return{x:S*n,z:E*n,w:b*n,d:A*n}},x=v=>v.ceiling_height+.45,p=(v,S,E)=>{const[b,A]=yh(S),w=b/(E.w/Math.max(1,Math.round(E.w/b))),M=A/(E.d/Math.max(1,Math.round(E.d/A))),T=v.attributes.position,z=v.attributes.uv;for(let k=0;k<T.count;k++)z.setXY(k,(T.getX(k)-E.x)*w,-(T.getZ(k)-E.z)*M);return v},y=(v,S,E,b,A,w,M,T,z)=>{const[k,V,W,q]=T,R=[wt(S,w,E),wt(b,w,E),wt(b,w,A),wt(S,w,A)],N=[[k,V],[W,V],[W,q],[k,q]];t.quad(v,R,N,z)},g=.32;for(const v of s.spaces){const S=_(v),E=v.kind==="room",b=E?Ra[v.wing]:void 0,A=E?`floor_${v.wing}`:v.kind==="rotunda"?"marble":"travertine",w=E?r:void 0,M=Me(Xe(S.x,S.z,S.w,S.d),0);t.add(A,E?p(M,A,S):M,w);const T=v.ceiling_height;if(v.kind==="atrium"){Dx(i,t,v,S);continue}if(v.kind==="rotunda"){Ux(i,t,v,S);continue}const z=E?`ceil_${v.wing}`:"ceiling";t.add("roof",Me(Xe(S.x-.2,S.z-.2,S.w+.4,S.d+.4),x(v)));let k,V;if(v.kind==="corridor"){const D=S.w>S.d;k=D?1.2:S.w*.32,V=D?S.d*.32:1.2}else k=Math.max(1.1,S.w*.3),V=Math.max(1.1,S.d*.3);const W=Xe(S.x,S.z,S.w,S.d);if(!(S.w-2*k>.6&&S.d-2*V>.6)){t.add(z,p(Me(W,T,!0),z,S),w);continue}const R=S.x+k,N=S.x+S.w-k,P=S.z+V,U=S.z+S.d-V,B=new ii;B.moveTo(R,P),B.lineTo(R,U),B.lineTo(N,U),B.lineTo(N,P),B.closePath(),W.holes.push(B),t.add(z,p(Me(W,T,!0),z,S),w);const H=b?.trim??"sandstone",$=T+g,G=(D,_t)=>{const ht=D.distanceTo(_t);t.quad(H,[D,_t,wt(_t.x,$,_t.z),wt(D.x,$,D.z)],[[0,0],[0,ht],[g,ht],[g,0]],w)};G(wt(R,T,P),wt(N,T,P)),G(wt(N,T,P),wt(N,T,U)),G(wt(N,T,U),wt(R,T,U)),G(wt(R,T,U),wt(R,T,P));const X=b?.pane??.7,Q=N-R,J=U-P;let rt=X,pt=X;b?.glazing==="oblong"&&(Q>J?rt=X*2:pt=X*2);const ot=Math.max(1,Math.round(Q/rt)),tt=Math.max(1,Math.round(J/pt));y(E?`laylight_${v.wing}`:"laylight",R,P,N,U,$,!0,[0,0,ot,tt]);const K=.09,st=T-.06;t.box(H,wt(R-K,st,P-K),wt(N+K,T,P),{skip:["py"],tint:w}),t.box(H,wt(R-K,st,U),wt(N+K,T,U+K),{skip:["py"],tint:w}),t.box(H,wt(R-K,st,P),wt(R,T,U),{skip:["py"],tint:w}),t.box(H,wt(N,st,P),wt(N+K,T,U),{skip:["py"],tint:w})}}function Dx(i,t,e,n){const s=i.S,r=e.ceiling_height,o=i.level.props.find(x=>x.kind==="rooflight"&&x.in===e.id),a=o?{x:o.x*s,z:o.y*s,w:o.w*s,d:o.h*s}:{x:n.x+1,z:n.z+1,w:n.w-2,d:n.d-2},l=(x,p,y,g)=>{const v=Xe(x,p,y,g),S=new ii;return S.moveTo(a.x,a.z),S.lineTo(a.x,a.z+a.d),S.lineTo(a.x+a.w,a.z+a.d),S.lineTo(a.x+a.w,a.z),S.closePath(),v.holes.push(S),v};t.add("ceiling",Me(l(n.x,n.z,n.w,n.d),r,!0)),t.add("roof",Me(l(n.x-.2,n.z-.2,n.w+.4,n.d+.4),r+.35));const c=r+.35,u=[[wt(a.x,0,a.z),wt(a.x+a.w,0,a.z)],[wt(a.x+a.w,0,a.z),wt(a.x+a.w,0,a.z+a.d)],[wt(a.x+a.w,0,a.z+a.d),wt(a.x,0,a.z+a.d)],[wt(a.x,0,a.z+a.d),wt(a.x,0,a.z)]];for(const[x,p]of u){const y=[wt(x.x,r,x.z),wt(p.x,r,p.z),wt(p.x,c,p.z),wt(x.x,c,x.z)],g=x.distanceTo(p);t.quad("sandstone",y,[[0,0],[0,g],[c-r,g],[c-r,0]])}const h=r+.3,d=new yn(a.w,a.d);d.rotateX(-Math.PI/2),d.translate(a.x+a.w/2,h,a.z+a.d/2),t.add("glass",d);const f=.06,m=Math.max(2,Math.round(a.w/1.4)),_=Math.max(2,Math.round(a.d/1.4));for(let x=0;x<=m;x++){const p=a.x+a.w*x/m;t.box("bronze",wt(p-f/2,h-.14,a.z),wt(p+f/2,h,a.z+a.d))}for(let x=0;x<=_;x++){const p=a.z+a.d*x/_;t.box("bronze",wt(a.x,h-.1,p-f/2),wt(a.x+a.w,h,p+f/2))}}function Ux(i,t,e,n){const s=i.S,r=e.ceiling_height,o=i.level.props.find(g=>g.kind==="dome"&&g.in===e.id),a=i.level.props.find(g=>g.kind==="oculus"&&g.in===e.id),l=(o?.x??e.centre[0])*s,c=(o?.y??e.centre[1])*s,u=Math.min((o?.r??3.9)*s,Math.min(n.w,n.d)/2-.05),h=(a?.r??1.4)*s,d=(g,v,S,E,b)=>{const A=Xe(g,v,S,E),w=new ii;return w.absarc(l,c,b,0,Math.PI*2,!0),A.holes.push(w),A};t.add("ceiling",Me(d(n.x,n.z,n.w,n.d,u),r,!0,64)),t.add("roof",Me(d(n.x-.2,n.z-.2,n.w+.4,n.d+.4,u+.3),r+.35,!1,64));const f=Math.asin(Math.min(.95,h/u)),m=new on(u,96,32,0,Math.PI*2,f,Math.PI/2-f);m.translate(l,r,c),t.add("coffers",m);const _=new on(u+.3,96,32,0,Math.PI*2,Math.asin(Math.min(.95,h/(u+.3))),Math.PI/2-f);Be(_,2*Math.PI*u,u*1.6),_.translate(l,r,c),t.add("roof",_);const x=r+Math.sqrt(u*u-h*h),p=new ds(h+.05,.12,12,64);p.rotateX(Math.PI/2),p.translate(l,x+.05,c),Be(p,2*Math.PI*h,.6),t.add("sandstone",p);const y=new ds(u-.05,.1,10,96);y.rotateX(Math.PI/2),y.translate(l,r-.02,c),Be(y,2*Math.PI*u,.6),t.add("sandstone",y)}function Nx(i,t,e,n=[]){const s=i.S,r=new re;t.add(r);const o=(l,c,u,h={})=>{const d=Math.min(320,4e3/c),f=d/420,m=document.createElement("canvas");m.width=Math.round(c*d),m.height=Math.round(u*d);const _=m.getContext("2d");_.fillStyle=h.bg??"#efe4d0",_.fillRect(0,0,m.width,m.height),h.border&&(_.strokeStyle=h.border,_.lineWidth=4,_.strokeRect(8,8,m.width-16,m.height-16)),_.textAlign="center",_.textBaseline="middle";const x=l.length;l.forEach((g,v)=>{let S=Math.round(parseFloat(g.font.match(/(\d+)px/)[1])*f);for(_.font=g.font.replace(/\d+px/,`${S}px`);_.measureText(g.text).width>m.width-60&&S>14;)S-=2,_.font=g.font.replace(/\d+px/,`${S}px`);_.fillStyle=g.color;const E=m.height*((v+.5)/x)+(x>1?v===0?4:-3:2)*f;_.globalAlpha=.5,_.fillStyle="#fffaf0",_.fillText(g.text,m.width/2,E+2),_.globalAlpha=1,_.fillStyle=g.color,_.fillText(g.text,m.width/2,E)});const p=new si(m);p.colorSpace=pe,p.anisotropy=8;const y=new me({map:p,roughness:.85,envMapIntensity:.5,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});return new $t(new yn(c,u),y)};for(const l of i.level.doors){if(l.kind==="archway"||l.kind==="entrance")continue;const c=l.wall_axis,u=(c==="x"?l.normal[1]:l.normal[0])>=0?1:-1;for(let h=0;h<2;h++){const d=l.between[h],f=l.between[1-h];if(!i.spaceById.has(d))continue;const m=i.spaceById.get(d),_=i.spaceById.get(f),x=[];let p="#5d4a34";if(_?.kind==="room"){if(p=i.wingDeep(_.wing),m.kind!=="room"||m.wing!==_.wing){const W=i.wingById.get(_.wing);x.push({text:`WING ${W.id}  ·  ${W.title.toUpperCase()}`,font:`600 30px ${xn}`,color:p})}x.push({text:`${_.id}   ${_.name}`,font:`600 62px ${Si}`,color:"#3a2e22"})}else x.push({text:i.placeName(f),font:`600 62px ${Si}`,color:"#3a2e22"});const y=h===0?-u:u,g=l.wall_height,v=Math.min(m.ceiling_height,g),S=l.opening_height+.15,E=v-.2-S,b=x.length>1?.42:.3;if(E<b+.06)continue;const A=Math.min(Math.max(l.width*s+.9,1.9),3),w=o(x,A,b,{border:p+"66"}),M=S+.06+b/2,T=l.wall_thickness/2+.012,z=l.centre[0]*s+(c==="y"?y*T:0),k=l.centre[1]*s+(c==="x"?y*T:0);w.position.set(z,M,k);const V=c==="x"?new I(0,0,y):new I(y,0,0);w.rotation.y=Math.atan2(V.x,V.z),r.add(w)}}for(const l of i.level.props){if(l.kind!=="floor_sign")continue;const c=l.in?i.spaceById.get(l.in):void 0;if(!c)continue;const[u,h,d,f]=c.rect,m=d>=f?"x":"z",_=2.6,x=.52,p=(m==="x"?l.x+l.w/2:l.y+l.h/2)*s,y=m==="x"?[h,h+f]:[u,u+d],g=S=>i.level.doors.filter(E=>E.wall_axis===(m==="x"?"x":"y")&&Math.abs((m==="x"?E.centre[1]:E.centre[0])-S)<.02),v=S=>g(S).some(E=>E.between.some(b=>i.spaceById.get(b)?.wing===l.wing));y.sort((S,E)=>Number(v(E))-Number(v(S)));for(const S of y){const E=(m==="x"?u:h)*s+.4,b=(m==="x"?u+d:h+f)*s-.4,A=g(S).map(N=>{const P=(m==="x"?N.centre[0]:N.centre[1])*s,U=N.width*s/2+.2+.25;return[P-U,P+U]});let w=null;for(let N=0;N<=400;N++){for(const P of[p+N*.05,p-N*.05])if(!(P-_/2<E||P+_/2>b)&&!A.some(([U,B])=>P+_/2>U&&P-_/2<B)){w=P;break}if(w!==null)break}if(w===null)continue;const T=i.level.walls.find(N=>{const P=N.a[1]===N.b[1]?"x":"z";if(P!==m)return!1;const U=P==="x"?N.a[1]:N.a[0];if(Math.abs(U-S)>.02)return!1;const B=Math.min(P==="x"?N.a[0]:N.a[1],P==="x"?N.b[0]:N.b[1])*s,H=Math.max(P==="x"?N.a[0]:N.a[1],P==="x"?N.b[0]:N.b[1])*s;return w>=B&&w<=H})?.thickness??.2,k=(m==="x"?h+f/2:u+d/2)>S?1:-1,V=i.wingDeep(l.wing??"1"),W=o([{text:(l.text??"").toUpperCase(),font:`600 64px ${Si}`,color:V},{text:l.subtitle??"",font:`italic 400 40px ${xn}`,color:"#6a5c4b"}],_,x,{border:V+"66"}),q=S*s+k*(T/2+.012);m==="x"?W.position.set(w,1.72,q):W.position.set(q,1.72,w);const R=m==="x"?new I(0,0,k):new I(k,0,0);W.rotation.y=Math.atan2(R.x,R.z),r.add(W),n.push({x:W.position.x,z:W.position.z,half:_/2});break}}const a=e.portico;if(a&&a.x!==void 0){const l=a.x*s-.15,c=(a.x+a.w)*s+.15,u=(a.y+a.h)*s+.15,h=o([{text:"THE  C++23  GALLERY",font:`600 150px ${Si}`,color:"#5a4630"}],(c-l)*.8,.62,{bg:"#eadcc3"});h.position.set((l+c)/2,e.y,u+.012),r.add(h)}return r}const Ir=.085,Qi=.035,dl=.07,Sr=.024,Fx={corridor:{slot:1.55,maxH:1,gap:1.9,y:1.75},entrance_hall:{slot:1.9,maxH:1.3,gap:2,y:1.95},atrium:{slot:2.2,maxH:1.55,gap:2.6,y:2.2}},pl=[4/3,3/2,4/5,4/3,1,5/4,3/2,3/4];function Ox(i,t=[]){const e=i.S,n=i.level,s=[];let r=0;for(const o of n.spaces){const a=Fx[o.kind];if(!a)continue;const[l,c,u,h]=o.rect,d=[{axis:"x",line:c,lo:l,hi:l+u,inward:1},{axis:"x",line:c+h,lo:l,hi:l+u,inward:-1},{axis:"z",line:l,lo:c,hi:c+h,inward:1},{axis:"z",line:l+u,lo:c,hi:c+h,inward:-1}];for(const f of d){const m=n.walls.filter(y=>{const g=y.a[1]===y.b[1]?"x":"z";return g===f.axis&&Math.abs((g==="x"?y.a[1]:y.a[0])-f.line)<.02}),_=y=>{const g=f.axis==="x"?[y.a[0],y.b[0]]:[y.a[1],y.b[1]];return[Math.min(g[0],g[1]),Math.max(g[0],g[1])]};let x=[];for(const y of m){const[g,v]=_(y),S=Math.max(g,f.lo)*e,E=Math.min(v,f.hi)*e;E>S&&x.push([S,E])}const p=(y,g)=>{x=x.flatMap(([v,S])=>{if(g<=v||y>=S)return[[v,S]];const E=[];return y>v&&E.push([v,y]),g<S&&E.push([g,S]),E})};p(-1/0,f.lo*e+.45),p(f.hi*e-.45,1/0);for(const y of n.doors){if(y.wall_axis!==(f.axis==="x"?"x":"y")||Math.abs((f.axis==="x"?y.centre[1]:y.centre[0])-f.line)>.02)continue;const g=(f.axis==="x"?y.centre[0]:y.centre[1])*e,v=y.width*e/2+.2+.35;p(g-v,g+v)}for(const y of t){const g=f.axis==="x"?y.z:y.x;if(Math.abs(g-f.line*e)>.5)continue;const v=f.axis==="x"?y.x:y.z;p(v-y.half-.45,v+y.half+.45)}for(const[y,g]of x){const v=g-y;let S=Math.floor((v+a.gap)/(a.slot+a.gap)),E=a.slot;if(S===0){if(v<1.7)continue;S=1,E=v-.3}const b=v/S;for(let A=0;A<S;A++){const w=y+b*(A+.5),T=m.find(N=>{const[P,U]=_(N);return w>=P*e-.001&&w<=U*e+.001})?.thickness??.2,z=pl[r++%pl.length];let V=E-2*(Ir+Qi),W=V/z;W>a.maxH&&(W=a.maxH,V=W*z);const q=f.line*e+f.inward*(T/2),R=f.axis==="x"?new I(0,0,f.inward):new I(f.inward,0,0);s.push({space:o.id,x:f.axis==="x"?w:q,z:f.axis==="x"?q:w,y:a.y,normal:R,w:V,h:W,aspect:z})}}}}return s}class zx{constructor(t,e,n,s,r){this.aniso=r;const o=Ox(t,n),a=Math.min(o.length,e.length);o.length>e.length&&console.warn(`[paintings] ${o.length} places but only ${e.length} paintings; ${o.length-a} left empty`);const l=[],c=[],u=new yn(1,1),h=Bx(e.slice(0,a)),d=[],f=new I(0,1,0);for(let m=0;m<a;m++){const _=o[m],x=e[m],p=Math.atan2(_.normal.x,_.normal.z),y=new mn().setFromAxisAngle(f,p),g=new I(1,0,0).applyQuaternion(y),v=(P,U,B)=>new I(_.x,_.y,_.z).addScaledVector(g,P).addScaledVector(_.normal,B).setY(_.y+U),S=(P,U)=>(P.applyQuaternion(y),P.translate(U.x,U.y,U.z),P),E=(P,U,B,H,$,G)=>{const X=G-$,Q=($+G)/2,J=U+2*H;P.push(S(wr(J,H,X),v(0,B/2+H/2,Q))),P.push(S(wr(J,H,X),v(0,-B/2-H/2,Q))),P.push(S(wr(H,B,X),v(-U/2-H/2,0,Q))),P.push(S(wr(H,B,X),v(U/2+H/2,0,Q)))},b=_.w+2*Qi,A=_.h+2*Qi;E(c,_.w,_.h,Qi,0,.03),E(l,b,A,Sr,0,dl),E(l,b+2*Sr,A+2*Sr,Ir-Sr,0,dl*.72);const w=_.w+2*(Qi+Ir),M=_.h+2*(Qi+Ir),T=new me({color:"#8f8676",roughness:.78,envMapIntensity:.3}),z=new $t(u,T);z.position.copy(v(0,0,.028)),z.quaternion.copy(y),z.scale.set(_.w,_.h,1),this.group.add(z),this.hung.push({spot:_,info:x,mesh:z,mat:T,state:"none"});const k=new yn(ml,gl),V=k.attributes.uv,[W,q,R,N]=h.uv(m);for(let P=0;P<V.count;P++)V.setXY(P,V.getX(P)?R:W,V.getY(P)?N:q);d.push(S(k,v(w/2+.12+ml/2,-M/2+gl/2+.05,.008)))}if(l.length){const m=s,_=new me({color:"#d9b46a",metalness:.85,roughness:.36,envMapIntensity:1.3,vertexColors:!0,normalMap:m.normalMap,normalScale:new lt(.25,.25)}),x=new $t(Fn(l),_);x.castShadow=!0,this.group.add(x);const p=new me({color:"#e8dfcc",roughness:.95});this.group.add(new $t(Fn(c),p));const y=new me({map:h.texture,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});this.group.add(new $t(Fn(d),y))}}group=new re;hung=[];loader=new uh;lastCheck=-1;get count(){return this.hung.length}update(t,e){if(!(e-this.lastCheck<.5)){this.lastCheck=e;for(const n of this.hung){const s=Math.hypot(t.x-n.spot.x,t.z-n.spot.z);s<34&&n.state==="none"?(n.state="loading",this.loader.load(`paintings/${n.info.file}`,r=>{if(n.state!=="loading"){r.dispose();return}r.colorSpace=pe,r.anisotropy=this.aniso;const o=n.spot.aspect;o>=1?(r.repeat.set(1,1/o),r.offset.set(0,(1-1/o)/2)):(r.repeat.set(o,1),r.offset.set((1-o)/2,0)),n.tex=r,n.mat.map=r,n.mat.color.set("#ffffff"),n.mat.needsUpdate=!0,n.state="ready"})):s>50&&n.state!=="none"&&(n.tex?.dispose(),n.tex=void 0,n.mat.map=null,n.mat.color.set("#8f8676"),n.mat.needsUpdate=!0,n.state="none")}}}}function wr(i,t,e){const n=new ke(i,t,e),s=n.attributes.position.count;return n.setAttribute("color",new Ut(new Float32Array(s*3).fill(1),3)),n}const ml=.2,gl=.09;function Bx(i){const s=Math.max(1,Math.ceil(i.length/8)),r=document.createElement("canvas");r.width=400*8,r.height=180*s;const o=r.getContext("2d");i.forEach((l,c)=>{const u=c%8*400,h=Math.floor(c/8)*180;o.fillStyle="#f4efe4",o.fillRect(u,h,400,180),o.strokeStyle="rgba(90,70,45,0.25)",o.lineWidth=3,o.strokeRect(u+2,h+2,396,176),o.fillStyle="#3a2e22",o.textAlign="left",o.textBaseline="top";let d=34;o.font=`italic 500 ${d}px ${Si}`;const f=l.title.split(" "),m=[];let _="";for(const x of f){const p=_?`${_} ${x}`:x;o.measureText(p).width>360&&_?(m.push(_),_=x):_=p}m.push(_),m.length>2&&(d=28),o.font=`italic 500 ${d}px ${Si}`,m.slice(0,3).forEach((x,p)=>o.fillText(x,u+20,h+18+p*(d+4))),o.font=`400 22px ${xn}`,o.fillStyle="#6a5c4b",o.fillText(l.medium,u+20,h+180-40)});const a=new si(r);return a.colorSpace=pe,a.anisotropy=8,{texture:a,uv:l=>{const c=l%8/8,u=1-Math.floor(l/8)/s;return[c,u-1/s,c+1/8,u]}}}const zr=.025,kx=.84,Hx=1.16,Vx=.6,Zi=.14,di=.06;function Gx(i){const t=i.S,e=i.level,n=h=>h.a[1]===h.b[1]?"x":"z",s=(h,d)=>h==="x"?d[0]:d[1],r=(h,d)=>h==="x"?d[1]:d[0],o=(h,d,f=.02)=>Math.abs(h-d)<f,a=(h,d)=>{const f=n(h),m=r(f,h.a);let[_,x]=[s(f,h.a),s(f,h.b)],[p,y]=h.ends;_>x&&([_,x]=[x,_],[p,y]=[y,p]);const g=(S,E)=>{if(E==="jamb"){const w=e.doors.find(T=>{if(T.wall_axis!==f)return!1;const z=s(f,T.centre);return o(r(f,T.centre),m)&&(o(z-T.width/2,S)||o(z+T.width/2,S))});if(!w)return .13+di;const M=w.kind==="archway"||w.kind==="entrance"?.2:.13;return(w.wall_height-w.opening_height>M+.02?M:0)+di}const b=e.walls.find(w=>{if(w===h||n(w)===f)return!1;const M=n(w);if(!o(r(M,w.a),S))return!1;const T=Math.min(s(M,w.a),s(M,w.b)),z=Math.max(s(M,w.a),s(M,w.b)),k=m+d*.3;return m>=T-.02&&m<=z+.02&&k>T&&k<z}),A=e.walls.find(w=>w===h||n(w)!==f||w.thickness<=h.thickness||!o(r(f,w.a),m)?!1:o(s(f,w.a),S)||o(s(f,w.b),S));return Math.max(b?b.thickness/2+.02+di:di,A?A.thickness/2+.02+di:di)};let v=[[_*t+g(_,p),x*t-g(x,y)]];for(const S of e.walls)if(!(S===h||n(S)===f)){n(S);for(const[E,b]of[[S.a,S.b],[S.b,S.a]]){if(!o(r(f,E),m))continue;const A=s(f,E);if(A<=_+.02||A>=x-.02||Math.sign(r(f,b)-m)!==d)continue;const w=A*t,M=S.thickness/2+.02+di;v=v.flatMap(([T,z])=>{if(w+M<=T||w-M>=z)return[[T,z]];const k=[];return w-M>T&&k.push([T,w-M]),w+M<z&&k.push([w+M,z]),k})}}return v.filter(([S,E])=>E-S>.3)},l=new Map;for(const h of e.exhibits){const d=i.wallById.get(h.wall);if(!d)continue;const m=n(d)==="x"?h.facing[1]:h.facing[0],_=`${h.wall}|${m}`;let x=l.get(_);x||l.set(_,x={wall:d,sign:m,list:[]}),x.list.push(h)}const c=new Map,u={moved:0,narrowed:0,worst:[]};for(const{wall:h,sign:d,list:f}of l.values()){const m=n(h),_=g=>s(m,g.wall_point)*t;f.sort((g,v)=>_(g)-_(v));const x=f.map((g,v)=>{const S=v>0?_(g)-_(f[v-1]):1/0,E=v<f.length-1?_(f[v+1])-_(g):1/0,b=Math.min(Hx,Math.max(kx,Math.min(S,E)-.2));return{e:g,c:_(g),w:b}}),p=a(h,d);if(!p.length){for(const g of x)c.set(g.e.id,{along:g.c,w:g.w});continue}const y=p.map(()=>[]);for(const g of x){let v=0,S=1/0;p.forEach(([E,b],A)=>{const w=g.c<E?E-g.c:g.c>b?g.c-b:0;w<S&&([v,S]=[A,w])}),y[v].push(g)}y.forEach((g,v)=>{if(!g.length)return;const[S,E]=p[v],b=E-S,A=T=>T+2*zr,w=g.reduce((T,z)=>T+A(z.w),0)+Zi*(g.length-1),M=g.map(T=>({c:T.c,w:T.w}));if(w>b){const T=Math.max(Vx,(b-Zi*(g.length-1))/g.length-2*zr),z=A(T)+Zi,k=S+(b-(z*g.length-Zi))/2+A(T)/2;g.forEach((V,W)=>{V.w=Math.min(V.w,T),V.c=k+W*z})}else{for(let T=0;T<g.length;T++){const z=T===0?S+A(g[T].w)/2:g[T-1].c+A(g[T-1].w)/2+Zi+A(g[T].w)/2;g[T].c=Math.max(g[T].c,z)}for(let T=g.length-1;T>=0;T--){const z=T===g.length-1?E-A(g[T].w)/2:g[T+1].c-A(g[T+1].w)/2-Zi-A(g[T].w)/2;g[T].c=Math.min(g[T].c,z)}}g.forEach((T,z)=>{const k=Math.abs(T.c-M[z].c);k>.005&&(u.moved++,u.worst.push({id:T.e.id,shift:+k.toFixed(3)})),T.w<M[z].w-.005&&u.narrowed++,c.set(T.e.id,{along:T.c,w:T.w})})})}return u.worst.sort((h,d)=>d.shift-h.shift),u.worst=u.worst.slice(0,12),{fitted:c,report:u}}const xl=1.3,Wx=.002,Xx=.0045,Io=i=>({polygonOffset:!0,polygonOffsetFactor:-i,polygonOffsetUnits:-2*i}),_l=1.58,qx=1024,$x=256,Yx=5.5,Zx=24,vl=14,Jx=110,yl=.46,Kx=.93,Ml=1.9,jx=3.4,Qx=new zt("#e9e1d1"),Sl=new zt("#f2ede4"),t_=new zt("#8a6a40"),e_=new zt("#fff2d2"),n_=new zt("#3b3128");class i_{constructor(t,e,n){this.data=t,this.progress=e;const s=t.S,{fitted:r}=Gx(t);for(const M of t.level.exhibits){const z=t.wallById.get(M.wall)?.thickness??.2,k=new I(M.facing[0],0,M.facing[1]),V=r.get(M.id),W=V?.w??1,q=new I(M.wall_point[0]*s,_l,M.wall_point[1]*s);V&&(M.facing[0]!==0?q.z=V.along:q.x=V.along),q.addScaledVector(k,z/2+.037);const R=Math.atan2(k.x,k.z),N=new I(k.z,0,-k.x),P={ex:M,index:this.panels.length,centre:q,normal:k,right:N,w:W,h:xl,aspect:xl/W,yaw:R};this.panels.push(P),this.byId.set(M.id,P)}const o=this.panels.length,a=new ke(1,1,1),l=M=>{const T=M.clone();return T.vertexColors=!1,T},c=l(n.frame),u=l(n.bronze),h=new Xi(a,c,o),d=new ke(1,.007,.03),f=new Xi(d,new Dn({toneMapped:!1}),o),m=new Xi(this.plane,new Dn({map:s_(),transparent:!0,blending:Oo,depthWrite:!1,toneMapped:!1,...Io(1)}),o),_=new Dn({color:new zt("#e9e1d1"),toneMapped:!1,...Io(1)}),x=new Xi(this.plane,_,o),p=new rn(.022,.022,1,12);p.rotateZ(Math.PI/2);const y=new Xi(p,u,o),g=new ke(.018,.018,.16),v=new Xi(g,u,o),S=new le,E=new mn,b=new I,A=new I,w=new I(0,1,0);for(const M of this.panels)E.setFromAxisAngle(w,M.yaw),A.copy(M.centre).addScaledVector(M.normal,-.02),S.compose(A,E,b.set(M.w+2*zr,M.h+2*zr,.035)),h.setMatrixAt(M.index,S),A.copy(M.centre).addScaledVector(M.normal,Wx),S.compose(A,E,b.set(M.w,M.h,1)),x.setMatrixAt(M.index,S),A.copy(M.centre).addScaledVector(M.normal,.13),A.y+=M.h/2+.1,S.compose(A,E,b.set(M.w*.55,1,1)),y.setMatrixAt(M.index,S),A.copy(M.centre).addScaledVector(M.normal,.06),A.y+=M.h/2+.1,S.compose(A,E,b.set(1,1,1)),v.setMatrixAt(M.index,S),A.copy(M.centre).addScaledVector(M.normal,.13),A.y+=M.h/2+.1-.024,S.compose(A,E,b.set(M.w*.52,1,1)),f.setMatrixAt(M.index,S),A.copy(M.centre).addScaledVector(M.normal,-.034),A.y-=.05,S.compose(A,E,b.set(M.w*1.7,M.h+.5,1)),m.setMatrixAt(M.index,S);m.renderOrder=1,h.castShadow=!0,h.receiveShadow=!0,y.castShadow=!1;for(const M of[h,x,y,v,f,m])M.instanceMatrix.needsUpdate=!0,M.computeBoundingSphere(),this.group.add(M);this.cards=x,this.frames=h,this.strips=f,this.washes=m,this.lit=new Float32Array(o),this.shown=new Float32Array(o).fill(-1),this.panels.forEach(M=>this.lit[M.index]=e.has(M.ex.id)?1:0),this.light(new I(1e6,0,1e6),0),e.onChange(M=>{this.layouts.delete(M);const T=this.byId.get(M);T&&this.live.has(T.index)&&this.redraw(T)})}panels=[];byId=new Map;group=new re;live=new Map;layouts=new Map;plane=new yn(1,1);wanted=[];lastPlan=-1;hover={panel:-1,link:null};lit;shown;cards;frames;strips;washes;layout(t){let e=this.layouts.get(t.ex.id);return e||(e=Ex(this.data,{id:t.ex.id,aspect:t.aspect},this.progress.has(t.ex.id)),this.layouts.set(t.ex.id,e)),e}redraw(t,e){const n=this.live.get(t.index);n&&(ll(this.layout(t),n.canvas,t.aspect,n.tier===2?e:void 0),n.tex.needsUpdate=!0)}materialise(t,e){const n=this.live.get(t.index),s=document.createElement("canvas");s.width=e===2?qx:$x,ll(this.layout(t),s,t.aspect,e===2&&this.hover.panel===t.index?this.hover.link??void 0:void 0);const r=new si(s);if(r.colorSpace=pe,r.anisotropy=8,r.generateMipmaps=!0,r.minFilter=_n,n){n.tex.dispose(),n.mat.map=r,n.mat.needsUpdate=!0,n.canvas=s,n.tex=r,n.tier=e;return}const o=new Dn({map:r,transparent:!0,opacity:0,toneMapped:!1,color:"#f2ede4",...Io(2)}),a=new $t(this.plane,o);a.position.copy(t.centre).addScaledVector(t.normal,Xx),a.rotation.y=t.yaw,a.scale.set(t.w,t.h,1),a.matrixAutoUpdate=!1,a.updateMatrix(),this.group.add(a),this.shown[t.index]>=0&&o.color.copy(Sl).multiplyScalar(this.shown[t.index]),this.live.set(t.index,{tier:e,canvas:s,tex:r,mesh:a,mat:o,fade:0})}release(t){const e=this.live.get(t);e&&(this.group.remove(e.mesh),e.tex.dispose(),e.mat.dispose(),this.live.delete(t))}update(t,e,n){n-this.lastPlan>.25&&(this.lastPlan=n,this.plan(t));const s=performance.now();for(const r of this.wanted){if(performance.now()-s>7)break;const o=this.live.get(r.i);o&&o.tier===r.tier||this.materialise(this.panels[r.i],r.tier)}this.light(t,e);for(const r of this.live.values())r.fade<1&&(r.fade=Math.min(1,r.fade+e/.7),r.mat.opacity=r.fade*r.fade*(3-2*r.fade),r.mat.transparent=r.fade<1)}light(t,e){const n=new zt,s=1-Math.exp(-e*2.2);let r=!1;for(const o of this.panels){const a=o.index,l=this.progress.has(o.ex.id)?1:0,c=this.lit[a]+=(l-this.lit[a])*(e>0?s:1),u=Math.hypot(t.x-o.centre.x,t.z-o.centre.z),h=Qn.clamp((u-Ml)/(jx-Ml),0,1),d=1-h*h*(3-2*h),f=yl+(Kx-yl)*d,m=f+(1-f)*c,_=Math.max(c,d);if(Math.abs(m-this.shown[a])<.003&&e>0&&Math.abs(l-c)<.002)continue;this.shown[a]=m,r=!0,this.cards.setColorAt(a,n.copy(Qx).multiplyScalar(m)),this.frames.setColorAt(a,n.setScalar(.5+.5*_)),this.strips.setColorAt(a,n.copy(n_).lerp(e_,_)),this.washes.setColorAt(a,n.copy(t_).multiplyScalar(_));const x=this.live.get(a);x&&x.mat.color.copy(Sl).multiplyScalar(m)}if(r)for(const o of[this.cards,this.frames,this.strips,this.washes])o.instanceColor.needsUpdate=!0}plan(t){const e=[],n=new I;for(const o of this.panels){if(n.subVectors(t,o.centre),n.dot(o.normal)<.05)continue;const a=Math.hypot(n.x,n.z);a<Zx&&e.push({i:o.index,d:a})}e.sort((o,a)=>o.d-a.d);const s=new Map;let r=0;for(const o of e){if(s.size>=Jx+vl)break;o.d<Yx&&r<vl?(s.set(o.i,2),r++):s.set(o.i,1)}for(const o of[...this.live.keys()])s.has(o)||this.release(o);this.wanted=e.filter(o=>s.has(o.i)).map(o=>({i:o.i,tier:s.get(o.i)}))}aim(t,e=4.2){let n=null;const s=new I,r=new Jn;for(const o of this.panels){const a=o.centre.x-t.origin.x,l=o.centre.z-t.origin.z;if(a*a+l*l>(e+1)*(e+1)||t.direction.dot(o.normal)>=-.05||(r.setFromNormalAndCoplanarPoint(o.normal,o.centre),!t.intersectPlane(r,s)))continue;const c=s.distanceTo(t.origin);if(c>e||n&&c>n.dist)continue;const u=s.clone().sub(o.centre),h=u.dot(o.right),d=u.y;if(Math.abs(h)>o.w/2||Math.abs(d)>o.h/2)continue;const f=h/o.w+.5,m=.5-d/o.h;let _=null;for(const x of this.layout(o).links)if(f>=x.x&&f<=x.x+x.w&&m>=x.y&&m<=x.y+x.h){_=x;break}n={panel:o,dist:c,u:f,v:m,link:_}}return n}setHover(t,e){const n=t?.index??-1;if(n===this.hover.panel&&e===this.hover.link)return;const s=this.hover.panel;this.hover={panel:n,link:e},s>=0&&s!==n&&this.redraw(this.panels[s]),t&&this.redraw(t,e??void 0)}nearestDistance(t){let e=1/0;for(const n of this.panels){const s=t.x-n.centre.x,r=t.z-n.centre.z;if(s*s+r*r>64)continue;const o=s*n.normal.x+r*n.normal.z;if(o<0)continue;const a=s*n.right.x+r*n.right.z,l=Math.max(0,Math.abs(a)-n.w/2);e=Math.min(e,Math.hypot(o,l))}return e}standPoint(t,e=1.45){const n=this.byId.get(t);if(!n)return null;const s=n.centre.clone().addScaledVector(n.normal,e);s.y=0;const r=Math.atan2(n.normal.x,n.normal.z),o=Math.atan2(_l-1.62,e);return{pos:s,yaw:r,pitch:o}}refreshAll(){this.layouts.clear();for(const t of[...this.live.keys()])this.release(t);this.lastPlan=-1}}function s_(){const i=document.createElement("canvas");i.width=128,i.height=256;const t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,128,256),t.globalCompositeOperation="lighter",t.save(),t.translate(64,96),t.scale(1,2.3);let e=t.createRadialGradient(0,0,0,0,0,62);e.addColorStop(0,"rgba(255,255,255,0.85)"),e.addColorStop(.45,"rgba(255,255,255,0.42)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(-64,-60,128,120),t.restore(),t.save(),t.translate(64,30),t.scale(1.9,.8),e=t.createRadialGradient(0,0,0,0,0,30),e.addColorStop(0,"rgba(255,255,255,0.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(-34,-30,68,60),t.restore();const n=new si(i);return n.colorSpace=pe,n}const r_=1.62,Ca=.32,o_=2.625,Er=66,a_=34,c_=64,l_=84,Eh=6,h_=Eh/3,u_=2;class f_{constructor(t,e,n,s){this.camera=t,this.world=e,this.heightAt=n,t.rotation.order="YXZ",t.fov=Er,this.fitAspect(t.aspect),addEventListener("keydown",r=>{if(!(r.metaKey||r.ctrlKey||r.altKey)){if(r.code==="Tab"&&this.enabled){r.preventDefault(),r.repeat||this.toggleCloser();return}this.keys.add(r.code)}}),addEventListener("keyup",r=>{this.keys.delete(r.code)}),addEventListener("blur",()=>{this.keys.clear()}),s.addEventListener("mousedown",r=>{r.button===2&&this.enabled&&this.toggleCloser()}),s.addEventListener("contextmenu",r=>r.preventDefault()),addEventListener("mousemove",r=>{if(!this.enabled||document.pointerLockElement!==s)return;const o=.0021*(this.camera.fov/this.fovBase);this.look(r.movementX*o,r.movementY*o)})}pos=new I;yaw=0;pitch=0;yawT=0;pitchT=0;vel=new lt;floorY=0;keys=new Set;closer=!1;autoOut=!1;fovBase=Er;enabled=!1;stick=new lt;nearestExhibit=()=>0;stride=0;onStep=null;surfaceAt=()=>"stone";look(t,e){this.yawT-=t,this.pitchT=Qn.clamp(this.pitchT-e,-1.35,1.35)}fitAspect(t){const e=Qn.radToDeg(2*Math.atan(Math.tan(Qn.degToRad(c_/2))/t)),n=Qn.clamp(e,Er,l_);this.camera.fov*=n/this.fovBase,this.camera.updateProjectionMatrix(),this.fovBase=n}get isCloser(){return this.closer}toggleCloser(){this.closer=!this.closer,this.autoOut=!1}teleport(t,e,n=0){this.closer=!1;const[s,r]=this.world.resolve(t.x,t.z,Ca);this.pos.set(s,0,r),this.floorY=this.heightAt(s,r),this.yaw=this.yawT=e,this.pitch=this.pitchT=n,this.vel.set(0,0),this.apply()}lookTowards(t,e){const n=Math.atan2(Math.sin(t-this.yawT),Math.cos(t-this.yawT));this.yawT+=n,this.pitchT=e}releaseKeys(){this.keys.clear(),this.stick.set(0,0)}update(t){const e=1-Math.exp(-t*22);this.yaw+=(this.yawT-this.yaw)*e,this.pitch+=(this.pitchT-this.pitch)*e;let n=0,s=0;this.enabled&&((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(s-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(s+=1),this.keys.has("KeyA")&&(n-=1),this.keys.has("KeyD")&&(n+=1),this.keys.has("ArrowLeft")&&(this.yawT+=t*1.6),this.keys.has("ArrowRight")&&(this.yawT-=t*1.6));let r=Math.hypot(n,s),o=1;r===0&&this.enabled&&(r=Math.hypot(this.stick.x,this.stick.y),[n,s]=[this.stick.x,this.stick.y],o=Math.min(1,r));const a=o_*o,l=new lt;if(r>0){n/=r,s/=r;const m=Math.sin(this.yaw),_=Math.cos(this.yaw);l.set(n*_+s*m,-n*m+s*_).multiplyScalar(a)}const c=1-Math.exp(-t*(r>0?7:9));if(this.vel.lerp(l,c),this.vel.lengthSq()>1e-6){const m=this.pos.x,_=this.pos.z,[x,p]=this.world.resolve(m+this.vel.x*t,_+this.vel.y*t,Ca);this.pos.x=x,this.pos.z=p;const y=Math.hypot(x-m,p-_);this.stride+=y,this.stride>.78&&(this.stride=0,this.onStep?.(this.surfaceAt(x,p)))}const u=this.heightAt(this.pos.x,this.pos.z);this.floorY+=(u-this.floorY)*(1-Math.exp(-t*9)),this.closer&&this.nearestExhibit(this.pos)>u_&&(this.closer=!1,this.autoOut=!0);const h=this.closer&&this.enabled?a_*(this.fovBase/Er):this.fovBase,d=this.autoOut?h_:Eh,f=this.camera.fov+(h-this.camera.fov)*(1-Math.exp(-t*d));Math.abs(h-f)<.05&&(this.autoOut=!1),Math.abs(f-this.camera.fov)>.01&&(this.camera.fov=f,this.camera.updateProjectionMatrix()),this.apply()}apply(){this.camera.position.set(this.pos.x,this.floorY+r_,this.pos.z),this.camera.rotation.set(this.pitch,this.yaw,0)}get moving(){return this.vel.lengthSq()>.05}}const wl="cpp23-gallery:read";class d_{read;listeners=[];constructor(){let t=[];try{t=JSON.parse(localStorage.getItem(wl)??"[]")}catch{t=[]}this.read=new Set(Array.isArray(t)?t:[])}has(t){return this.read.has(t)}get count(){return this.read.size}countIn(t){let e=0;for(const n of t)this.read.has(n)&&e++;return e}mark(t){if(!this.read.has(t)){this.read.add(t),this.save();for(const e of this.listeners)e(t)}}unmark(t){if(this.read.delete(t)){this.save();for(const e of this.listeners)e(t)}}reset(){const t=[...this.read];this.read.clear(),this.save();for(const e of t)for(const n of this.listeners)n(e)}onChange(t){this.listeners.push(t)}save(){try{localStorage.setItem(wl,JSON.stringify([...this.read]))}catch{}}}class p_{constructor(t,e){this.gardens=t,this.water=e}ctx=null;master;room;air;waterGains=[];nextBird=0;outdoorness=0;_on=!1;get on(){return this._on}setOn(t){if(this._on=t,t&&!this.ctx&&this.start(),!this.ctx)return;t&&this.ctx.resume();const e=this.ctx.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setTargetAtTime(t?.9:0,e,.6)}duck(t){!this.ctx||!this._on||this.master.gain.setTargetAtTime(.9*(1-t*.7),this.ctx.currentTime,.25)}start(){const t=this.ctx=new AudioContext;this.master=t.createGain(),this.master.gain.value=0,this.master.connect(t.destination);const e=this.noise(6,"brown"),n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=320,this.room=t.createGain(),this.room.gain.value=.05,e.connect(n).connect(this.room).connect(this.master),e.start();const s=this.noise(6,"pink"),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=900,r.Q.value=.4,this.air=t.createGain(),this.air.gain.value=0,s.connect(r).connect(this.air).connect(this.master),s.start();for(const o of this.water){const a=this.noise(4,"white"),l=t.createBiquadFilter();l.type="bandpass",l.frequency.value=1800,l.Q.value=.9;const c=t.createGain();c.gain.value=0;const u=t.createOscillator();u.frequency.value=5.3+Math.random()*2;const h=t.createGain();h.gain.value=600,u.connect(h).connect(l.frequency),u.start();const d=this.panner(o);a.connect(l).connect(c).connect(d).connect(this.master),a.start(),this.waterGains.push({g:c,p:o})}}panner(t){const e=this.ctx.createPanner();return e.panningModel="equalpower",e.distanceModel="inverse",e.refDistance=2,e.rolloffFactor=1.2,e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,e}noise(t,e){const n=this.ctx,s=Math.floor(n.sampleRate*t),r=n.createBuffer(1,s,n.sampleRate),o=r.getChannelData(0);let a=0,l=0,c=0,u=0;for(let f=0;f<s;f++){const m=Math.random()*2-1;e==="white"?o[f]=m*.5:e==="brown"?(a=(a+.02*m)/1.02,o[f]=a*3.2):(l=.99765*l+m*.099046,c=.963*c+m*.2965164,u=.57*u+m*1.0526913,o[f]=(l+c+u+m*.1848)*.11)}const h=Math.floor(n.sampleRate*.05);for(let f=0;f<h;f++){const m=f/h;o[f]=o[f]*m+o[s-h+f]*(1-m)}const d=n.createBufferSource();return d.buffer=r,d.loop=!0,d.loopEnd=t-.05,d}update(t,e,n){if(!this.ctx||!this._on)return;const s=this.ctx,r=s.listener,o=t.position,a=new I(0,0,-1).applyQuaternion(t.quaternion);r.positionX&&(r.positionX.value=o.x,r.positionY.value=o.y,r.positionZ.value=o.z,r.forwardX.value=a.x,r.forwardY.value=a.y,r.forwardZ.value=a.z,r.upX.value=0,r.upY.value=1,r.upZ.value=0);let l=1/0;for(const u of this.gardens)l=Math.min(l,Math.hypot(u.x-o.x,u.z-o.z));const c=e?1:Math.max(0,1-l/26)*.35;this.outdoorness+=(c-this.outdoorness)*.02,this.air.gain.setTargetAtTime(.035*this.outdoorness,s.currentTime,.5),this.room.gain.setTargetAtTime(.05*(1-this.outdoorness*.6),s.currentTime,.5);for(const u of this.waterGains)u.g.gain.setTargetAtTime(.022,s.currentTime,.5);if(n>this.nextBird&&(this.nextBird=n+2.5+Math.random()*6,this.outdoorness>.05&&this.gardens.length)){const u=this.gardens[Math.floor(Math.random()*this.gardens.length)],h=new I(u.x+(Math.random()-.5)*14,u.y+3+Math.random()*4,u.z+(Math.random()-.5)*14);this.bird(h,this.outdoorness)}}bird(t,e){const n=this.ctx,s=this.panner(t);s.connect(this.master);const r=n.createGain();r.gain.value=.05*e,r.connect(s);const o=Math.floor(Math.random()*3),a=2+Math.floor(Math.random()*5);let l=n.currentTime+.05;const c=[2600,3400,4200][o]*(.9+Math.random()*.2);for(let u=0;u<a;u++){const h=n.createOscillator();h.type="sine";const d=n.createGain(),f=o===2?.05:.09+Math.random()*.08,m=c*(1+(Math.random()-.5)*.25);h.frequency.setValueAtTime(m,l),h.frequency.exponentialRampToValueAtTime(m*(o===0?1.35:.7),l+f),d.gain.setValueAtTime(0,l),d.gain.linearRampToValueAtTime(1,l+.012),d.gain.exponentialRampToValueAtTime(.001,l+f),h.connect(d).connect(r),h.start(l),h.stop(l+f+.02),l+=f+.04+Math.random()*.08}setTimeout(()=>s.disconnect(),(l-n.currentTime+.5)*1e3)}step(t){if(!this.ctx||!this._on)return;const e=this.ctx,n=e.currentTime,s=t==="gravel"||t==="grass"?.16:.07,r=Math.floor(e.sampleRate*s),o=e.createBuffer(1,r,e.sampleRate),a=o.getChannelData(0);for(let h=0;h<r;h++)a[h]=(Math.random()*2-1)*Math.pow(1-h/r,t==="wood"?6:3);const l=e.createBufferSource();l.buffer=o;const c=e.createBiquadFilter();c.type="bandpass",c.frequency.value={wood:420,stone:1100,gravel:2400,grass:1500}[t]??900,c.Q.value=t==="gravel"?.5:1.1;const u=e.createGain();u.gain.value={wood:.11,stone:.07,gravel:.07,grass:.035}[t]??.06,l.connect(c).connect(u).connect(this.master),l.start(n)}}class m_{walls=[];constructor(t){const e=t.S;for(const n of t.level.walls){const s=n.thickness/2+.02,r=n.a[0]*e,o=n.a[1]*e,a=n.b[0]*e,l=n.b[1]*e;this.walls.push({x0:Math.min(r,a)-s,z0:Math.min(o,l)-s,x1:Math.max(r,a)+s,z1:Math.max(o,l)+s})}}clear(t,e,n,s){for(const r of this.walls)if(g_(t,e,n,s,r))return!1;return!0}}function g_(i,t,e,n,s){let r=0,o=1;const a=[e-i,n-t],l=[i,t],c=[s.x0,s.z0],u=[s.x1,s.z1];for(let h=0;h<2;h++){if(Math.abs(a[h])<1e-9){if(l[h]<c[h]||l[h]>u[h])return!1;continue}let d=(c[h]-l[h])/a[h],f=(u[h]-l[h])/a[h];if(d>f&&([d,f]=[f,d]),r=Math.max(r,d),o=Math.min(o,f),r>o)return!1}return!0}const Do=.9,x_=70,__=.9,El=.04;class v_{constructor(t,e,n,s,r,o,a=()=>!1){this.world=e,this.heightAt=n,this.player=s,this.travel=r,this.sight=o,this.instant=a,this.ringMat=new Dn({color:"#fffaf0",transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});const l=new Vr(.22,.28,56);l.rotateX(-Math.PI/2),this.ring=new $t(l,this.ringMat),this.ring.visible=!1,this.ring.renderOrder=5,t.add(this.ring);const c=u=>u.code==="ShiftLeft"||u.code==="ShiftRight";addEventListener("keydown",u=>{c(u)&&!u.repeat&&(this.held=!0,this.t=0)}),addEventListener("keyup",u=>{c(u)&&this.release()}),addEventListener("blur",()=>this.release())}held=!1;t=0;target=null;ring;ringMat;dir=new I;touch=null;release(){this.held=!1,this.t=0,this.touch=null}touchHold(t){if(!t)return this.release();this.touch=t,this.held=!0,this.t=0}get active(){return this.held&&this.player.enabled&&!this.travel.busy}aim(t){if(this.touch?this.dir.set(this.touch.x,this.touch.y,.5).unproject(t).sub(t.position).normalize():t.getWorldDirection(this.dir),this.dir.y>-.008)return null;const e=t.position,n=this.player.pos.x,s=this.player.pos.z;let r=null;for(let o=El;o<x_;o+=El){const a=e.x+this.dir.x*o,l=e.y+this.dir.y*o,c=e.z+this.dir.z*o;if(l<=this.heightAt(a,c)){r=new I(a,0,c);break}}return!r||Math.hypot(r.x-n,r.z-s)<__||!this.world.free(r.x,r.z,Ca)||!this.sight.clear(n,s,r.x,r.z)?null:r}update(t,e){if(!this.active)return this.ring.visible=!1,this.held||(this.t=0),-1;const n=this.aim(e);if(!n&&this.touch)return this.t=0,this.target=null,this.ring.visible=!1,this.ringMat.opacity=0,-1;if(!n)return this.t=Math.max(0,this.t-t*2),this.target=null,this.ringMat.opacity=Math.max(0,this.ringMat.opacity-t*3),this.ring.visible=this.ringMat.opacity>0,this.t/Do;this.target=n,this.t=this.instant()?Do:this.t+t;const s=Math.min(1,this.t/Do),r=this.heightAt(n.x,n.z)+.012;return this.ring.position.set(n.x,r,n.z),this.ring.scale.setScalar(1.6-.6*s*s*(3-2*s)),this.ringMat.opacity=Math.min(.9,.25+.65*s),this.ring.visible=!0,s>=1?(this.ring.visible=!1,this.ringMat.opacity=0,this.held=!1,this.t=0,this.touch=null,this.travel.go({pos:this.target.clone(),yaw:this.player.yaw,pitch:0},"",!0),0):s}}const Uo=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;class Kn{constructor(t){this.player=t}static OUT=1;static HOLD=.55;static IN=1.5;fade=document.getElementById("fade");caption=document.getElementById("fade-caption");phase="idle";t=0;dest=null;glideFrom=new I;pace={out:Kn.OUT,hold:Kn.HOLD,in:Kn.IN,drift:.55};onDuck=null;get busy(){return this.phase!=="idle"}here(){return{pos:this.player.pos.clone(),yaw:this.player.yaw,pitch:this.player.pitch}}go(t,e,n=!1){this.busy||(this.dest=t,this.pace=n?{out:.55/1.5,hold:.12/1.5,in:.9/1.5,drift:.3}:{out:Kn.OUT,hold:Kn.HOLD,in:Kn.IN,drift:.55},this.caption.innerHTML=e,this.phase="out",this.t=0,this.player.enabled=!1,this.player.releaseKeys())}update(t){if(this.phase!=="idle"){if(this.t+=t,this.phase==="out"){const e=Math.min(1,this.t/this.pace.out);if(this.fade.style.opacity=String(Uo(e)),this.onDuck?.(e),e>=1){this.phase="hold",this.t=0,this.caption.innerHTML&&(this.caption.style.opacity="1");const n=this.dest,s=new I(Math.sin(n.yaw),0,Math.cos(n.yaw)).multiplyScalar(this.pace.drift);this.glideFrom.copy(n.pos).add(s),this.player.teleport(this.glideFrom,n.yaw,n.pitch),this.glideFrom.copy(this.player.pos)}}else if(this.phase==="hold")this.t>=this.pace.hold&&(this.phase="in",this.t=0,this.caption.style.opacity="0");else if(this.phase==="in"){const e=Math.min(1,this.t/this.pace.in);this.fade.style.opacity=String(1-Uo(e)),this.onDuck?.(1-e);const n=this.dest,s=this.glideFrom.clone().lerp(n.pos,Uo(Math.min(1,e*1.1)));this.player.pos.x=s.x,this.player.pos.z=s.z,e>=1&&(this.player.teleport(n.pos,n.yaw,n.pitch),this.phase="idle",this.player.enabled=!0)}}}}class vi{constructor(t){this.host=t}current=null;timers=[];static HOLD_MS=3e3;static FADE_OLD_MS=750;static SHRINK_MS=1600;show(t,e,n){this.timers.forEach(clearTimeout),this.timers=[];const s=this.current;if(s){const _=getComputedStyle(s).transform;s.style.transition=`opacity ${vi.FADE_OLD_MS}ms ease`,s.style.transform=_==="none"?"":_,s.style.opacity="0",setTimeout(()=>s.remove(),vi.FADE_OLD_MS+50)}const r=document.createElement("div");if(r.className="place",r.innerHTML='<div class="wing"></div><div class="name"></div>',r.querySelector(".wing").textContent=t,r.querySelector(".name").textContent=e,r.style.opacity="0",this.host.appendChild(r),this.current=r,!n){r.style.transition=`opacity ${vi.FADE_OLD_MS}ms ease`,requestAnimationFrame(()=>requestAnimationFrame(()=>r.style.opacity="1"));return}const o=r.offsetLeft,a=r.offsetTop,l=r.offsetWidth,c=r.offsetHeight,u=Math.max(1,Math.min(2,innerWidth*.9/l)),h=innerWidth/2-o-l*u/2,d=innerHeight/2-a-c*u/2,f=[...r.children],m=`transform ${vi.SHRINK_MS}ms cubic-bezier(0.45, 0, 0.2, 1)`;r.style.transition="none",r.style.transform=`translate(${h}px, ${d}px) scale(${u})`;for(const _ of f)_.style.transition="none",_.style.transform=`translateX(${(l-_.offsetWidth)/2}px)`;r.classList.add("featured"),r.offsetWidth,r.style.transition="opacity 0.9s ease",r.style.opacity="1",this.timers.push(window.setTimeout(()=>{r.style.transition=`${m}, opacity 0.9s ease`,r.style.transform="translate(0px, 0px) scale(1)";for(const _ of f)_.style.transition=m,_.style.transform="translateX(0px)";r.classList.remove("featured")},vi.HOLD_MS))}}const en=.1,y_=25,bl=220,M_=["N","NE","E","SE","S","SW","W","NW"];class S_{constructor(t){this.data=t;const e=t.level,{x0:n,y0:s,x1:r,y1:o}=e.coordinates.bounds;this.gx0=n-2,this.gy0=s-2,this.gw=Math.ceil((r-n+4)/en),this.gh=Math.ceil((o-s+4)/en);const a=this.gw*this.gh;this.solid=new Uint8Array(a),this.open=new Uint8Array(a),this.seen=new Uint8Array(a);const l=(c,u,h,d,f,m)=>{const _=Math.max(0,Math.floor((u-this.gx0)/en)),x=Math.min(this.gw-1,Math.floor((d-this.gx0)/en)),p=Math.max(0,Math.floor((h-this.gy0)/en)),y=Math.min(this.gh-1,Math.floor((f-this.gy0)/en));for(let g=p;g<=y;g++)c.fill(m,g*this.gw+_,g*this.gw+x+1)};for(const c of[...e.spaces.map(u=>u.rect),...e.outdoor.map(u=>u.rect)]){const[u,h,d,f]=c;l(this.open,u,h,u+d,h+f,1)}for(const c of e.walls){const u=c.thickness/2;l(this.solid,Math.min(c.a[0],c.b[0])-u,Math.min(c.a[1],c.b[1])-u,Math.max(c.a[0],c.b[0])+u,Math.max(c.a[1],c.b[1])+u,1)}for(const c of e.doors){const u=c.width/2,h=c.wall_thickness/2+en*2,[d,f]=c.centre;c.wall_axis==="x"?l(this.solid,d-u,f-h,d+u,f+h,0):l(this.solid,d-h,f-u,d+h,f+u,0)}for(let c=0;c<a;c++)this.solid[c]&&(this.open[c]=0),this.openCount+=this.open[c];this.layer=document.createElement("canvas"),this.layer.width=this.gw,this.layer.height=this.gh,this.image=new ImageData(this.gw,this.gh),this.el=document.createElement("div"),this.el.id="debug",this.el.hidden=!0,document.body.appendChild(this.el)}on=!1;el;gx0;gy0;gw;gh;solid;open;openCount=0;seen;seenCount=0;image;layer;dirty=!0;last={x:1/0,z:1/0,yaw:1/0,t:-1/0};toggle(){return this.on=!this.on,this.el.hidden=!this.on,this.on&&this.reset(),this.on}reset(){this.seen.fill(0),this.seenCount=0;const t=this.image.data;for(let e=0;e<this.gw*this.gh;e++)t[e*4]=22,t[e*4+1]=17,t[e*4+2]=12,t[e*4+3]=175;this.dirty=!0,this.last={x:1/0,z:1/0,yaw:1/0,t:-1/0}}update(t,e,n,s,r,o){if(!this.on)return;const a=this.data.S,l=t/a,c=e/a,u=(-n*180/Math.PI%360+360)%360,h=this.data.spaceAt(l,c)??this.data.outdoorAt(l,c),d=h?h.kind==="room"?`${h.id} ${h.name}`:h.name:"outside",f=this.openCount?100*this.seenCount/this.openCount:0;this.el.innerHTML=`<b>DEBUG</b> &nbsp;x ${t.toFixed(2)} &nbsp;z ${e.toFixed(2)} m &nbsp;·&nbsp; plan ${l.toFixed(2)}, ${c.toFixed(2)} &nbsp;·&nbsp; bearing ${u.toFixed(0).padStart(3,"0")}° ${M_[Math.round(u/45)%8]} &nbsp;·&nbsp; pitch ${(s*180/Math.PI).toFixed(0)}°<br>${w_(d)} &nbsp;·&nbsp; seen ${f.toFixed(1)}% of the plan &nbsp;·&nbsp; <span>M: coverage map · R / Q: read / unread at any range · Shift: step at once · ?: leave debug</span>`,!(!(Math.abs(t-this.last.x)>.05||Math.abs(e-this.last.z)>.05||Math.abs(n-this.last.yaw)>.005)||o-this.last.t<.08)&&(this.last={x:t,z:e,yaw:n,t:o},this.cast(l,c,n,r))}cast(t,e,n,s){const r=y_/this.data.S,o=en*.5,a=Math.ceil(r/o),l=s/2+.03;for(let c=0;c<bl;c++){const u=n+l-2*l*c/(bl-1),h=-Math.sin(u)*o,d=-Math.cos(u)*o;let f=t,m=e;for(let _=0;_<a;_++){const x=Math.floor((f-this.gx0)/en),p=Math.floor((m-this.gy0)/en);if(x<0||p<0||x>=this.gw||p>=this.gh)break;const y=p*this.gw+x;if(this.light(y),this.solid[y])break;f+=h,m+=d}}}light(t){this.seen[t]||(this.seen[t]=1,this.open[t]&&this.seenCount++,this.image.data[t*4+3]=0,this.dirty=!0)}drawOnMap(t){this.on&&(this.dirty&&(this.layer.getContext("2d").putImageData(this.image,0,0),this.dirty=!1),t.save(),t.imageSmoothingEnabled=!1,t.drawImage(this.layer,this.gx0,this.gy0,this.gw*en,this.gh*en),t.restore())}}function w_(i){return i.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t])}function E_(){const i=matchMedia("(pointer: coarse)").matches,t=navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent);return i||t?"touch":"mouse"}const Zn=52,No=.12,b_=10,T_=320,A_=260,R_=1.15;class C_{constructor(t,e){this.canvas=t,this.player=e,t.addEventListener("pointerdown",n=>this.down(n)),t.addEventListener("pointermove",n=>this.move(n)),t.addEventListener("pointerup",n=>this.up(n,!0)),t.addEventListener("pointercancel",n=>this.up(n,!1));for(const n of["gesturestart","gesturechange"])document.addEventListener(n,s=>s.preventDefault())}fingers=new Map;stickEl=document.getElementById("stick");knob=this.stickEl.querySelector(".knob");active=()=>!1;onTap=null;onHold=null;reset(){for(const t of this.fingers.values())clearTimeout(t.timer);[...this.fingers.values()].some(t=>t.holding)&&this.onHold?.(null),this.fingers.clear(),this.player.stick.set(0,0),this.showStick(null)}ndc(t,e){return new lt(t/innerWidth*2-1,-(e/innerHeight)*2+1)}down(t){if(t.pointerType==="mouse"||!this.active())return;t.preventDefault();try{this.canvas.setPointerCapture(t.pointerId)}catch{}const n=![...this.fingers.values()].some(r=>r.kind==="stick")&&t.clientX<innerWidth*.4?"stick":"look",s={id:t.pointerId,kind:n,x0:t.clientX,y0:t.clientY,x:t.clientX,y:t.clientY,t0:performance.now(),moved:!1,holding:!1,timer:0};this.fingers.set(t.pointerId,s),n==="stick"?this.showStick(s):[...this.fingers.values()].filter(o=>o.kind==="look").length===1&&(s.timer=window.setTimeout(()=>{!s.moved&&this.fingers.get(s.id)===s&&this.active()&&(s.holding=!0,this.onHold?.(this.ndc(s.x,s.y)))},A_))}move(t){const e=this.fingers.get(t.pointerId);if(!e)return;t.preventDefault();const n=t.clientX-e.x,s=t.clientY-e.y;if(e.x=t.clientX,e.y=t.clientY,!e.moved&&Math.hypot(e.x-e.x0,e.y-e.y0)>b_&&(e.moved=!0,clearTimeout(e.timer),e.holding&&(e.holding=!1,this.onHold?.(null))),!!this.active()){if(e.kind==="stick"){let r=e.x-e.x0,o=e.y-e.y0;const a=Math.hypot(r,o);a>Zn&&(e.x0+=r*(a-Zn)/a,e.y0+=o*(a-Zn)/a,r=e.x-e.x0,o=e.y-e.y0);const l=Math.min(1,Math.hypot(r,o)/Zn),c=l<No?0:(l-No)/(1-No)/(l||1);this.player.stick.set(r/Zn*c,o/Zn*c),this.showStick(e)}else if(e.moved&&[...this.fingers.values()].find(r=>r.kind==="look")===e){const r=Qn.degToRad(this.player.camera.fov)/innerHeight*R_;this.player.look(n*r,s*r)}}}up(t,e){const n=this.fingers.get(t.pointerId);n&&(clearTimeout(n.timer),this.fingers.delete(t.pointerId),n.holding&&this.onHold?.(null),n.kind==="stick"&&(this.player.stick.set(0,0),this.showStick(null)),e&&!n.moved&&!n.holding&&performance.now()-n.t0<T_&&this.active()&&this.onTap?.(this.ndc(n.x,n.y)))}showStick(t){if(this.stickEl.classList.toggle("live",!!t),!t){this.stickEl.style.left=this.stickEl.style.top="",this.knob.style.transform="";return}this.stickEl.style.left=`${t.x0}px`,this.stickEl.style.top=`${t.y0}px`;const e=t.x-t.x0,n=t.y-t.y0,s=Math.hypot(e,n),r=s>Zn?Zn/s:1;this.knob.style.transform=`translate(${e*r}px, ${n*r}px)`}}const fe=i=>document.getElementById(i),Tl="cpp23-gallery:pos",Al="cpp23-gallery:sound",Rl=4.5,P_=fe("loading-bar"),Dr=fe("loading-text"),bh={data:0,textures:0,fonts:0,build:0},L_={data:.15,textures:.6,fonts:.05,build:.2},I_=()=>{const i=Object.entries(bh).reduce((t,[e,n])=>t+n*L_[e],0);P_.style.width=`${Math.round(i*100)}%`},Ji=(i,t)=>{bh[i]=t,I_()},Fo=()=>new Promise(i=>requestAnimationFrame(()=>i(null)));let We=E_();document.body.classList.toggle("touch",We==="touch");async function D_(){const i=new Rg({antialias:!0,powerPreference:"high-performance"});i.setPixelRatio(Math.min(devicePixelRatio,1.75)),i.setSize(innerWidth,innerHeight),i.outputColorSpace=pe,i.toneMapping=Il,i.toneMappingExposure=1,i.shadowMap.enabled=!0,i.shadowMap.type=Pl,i.shadowMap.autoUpdate=!1,fe("app").appendChild(i.domElement);const t=i.domElement,e=new eh,n=new Ze(66,innerWidth/innerHeight,.12,600),s=Promise.all([document.fonts.load('400 30px "Source Serif 4"'),document.fonts.load('italic 400 30px "Source Serif 4"'),document.fonts.load('600 30px "Source Serif 4"'),document.fonts.load('400 30px "JetBrains Mono"'),document.fonts.load('600 30px "JetBrains Mono"'),document.fonts.load('500 30px "Cormorant Garamond"'),document.fonts.load('600 30px "Cormorant Garamond"')]).then(()=>Ji("fonts",1));Dr.textContent="Reading the syllabus…";const r=await Lg(O=>Ji("data",O));Dr.textContent="Preparing the stone, timber and plaster…";const o=await qg(i,O=>Ji("textures",O));await s,Dr.textContent="Hanging 643 exhibits…",await Fo();const a=new ba(i);e.environment=a.fromScene(new Cg,.04).texture,e.environmentIntensity=.68,e.fog=new Ba("#e8e2d4",70,260),e.add(N_());const l=new Bf("#fff6e6","#c4b597",1.3);e.add(l);const c=new Gf("#fff0d8",2.3),u=new I(-.55,.66,.5).normalize();c.castShadow=!0,c.shadow.mapSize.set(2048,2048);const h=c.shadow.camera;h.left=-28,h.right=28,h.top=28,h.bottom=-28,h.near=1,h.far=160,c.shadow.bias=-4e-4,c.shadow.normalBias=.035,e.add(c,c.target);const d=new Dg,f=new Fg;Ix(r,f,d),Ji("build",.3),await Fo();const m=Ax(r,f,d,e),_=new Set(["glass","water","lawn","gravel","paving","parquet","travertine"]),x=new Set(Object.keys(o.mats).filter(O=>!_.has(O)&&!O.startsWith("laylight")&&!O.startsWith("floor_")));e.add(f.build(o.mats,{cast:x})),Ji("build",.6),await Fo();const p=[];Nx(r,e,{y:m.friezeY,portico:m.portico},p);const y=await fetch("paintings/catalogue.json").then(O=>O.ok?O.json():[]).catch(()=>[]),g=new zx(r,y,p,o.mats.frame,Math.min(8,i.capabilities.getMaxAnisotropy()));e.add(g.group);const v=new d_,S=new i_(r,v,o.mats);e.add(S.group),e.traverse(O=>{if(!O.isMesh||!O.castShadow)return;const ft=O.material;for(const et of Array.isArray(ft)?ft:[ft])et.shadowSide=_e}),Ji("build",1);const E=new f_(n,d,m.heightAt,t),b=new Kn(E),A=new m_(r),w=new v_(e,d,m.heightAt,E,b,A,()=>W.on),M=new p_(m.gardens,m.water);b.onDuck=O=>M.duck(O),E.onStep=O=>M.step(O),E.surfaceAt=(O,ft)=>U_(r,O,ft),E.nearestExhibit=O=>S.nearestDistance(O);const T=r.level.navigation.spawn,z={pos:new I(T.position[0]*r.S,0,T.position[1]*r.S),yaw:Math.atan2(-T.facing[0],-T.facing[1]),pitch:.06};let k=null;try{k=JSON.parse(localStorage.getItem(Tl)??"null")}catch{k=null}E.teleport(z.pos,z.yaw,z.pitch);const V=new bx(r,v,()=>({x:E.pos.x,z:E.pos.z,yaw:E.yaw})),W=new S_(r);V.overlay=O=>W.drawOnMap(O);const q=fe("welcome"),R=fe("hud"),N=fe("enter"),P=fe("restart"),U=fe("open-map"),B=fe("sound-toggle");B.checked=localStorage.getItem(Al)==="on";let H=!1,$=!1;const G="requestPointerLock"in t,X=new C_(t,E),Q=O=>{fe("welcome-eyebrow").textContent=O==="pause"?"Menu":O==="back"?"Welcome back":"Welcome",fe("welcome-lead").hidden=O==="pause",fe("welcome-note").hidden=O==="pause",N.textContent=O==="pause"?"Continue":O==="back"?"Continue where you left off":"Enter the gallery",P.hidden=O!=="back",U.hidden=O!=="pause",fe("reset-wrap").hidden=v.count===0||O==="welcome",B.checked=O==="pause"?M.on:B.checked,q.hidden=!1,q.classList.remove("leaving")},J=()=>{q.classList.add("leaving"),setTimeout(()=>{q.classList.contains("leaving")&&(q.hidden=!0)},900)},rt=fe("resume"),pt=()=>{const O=()=>rt.classList.add("show");try{const ft=t.requestPointerLock();ft&&typeof ft.catch=="function"&&ft.catch(O)}catch{O()}},ot=O=>{if(H||(H=!0,O==="saved"&&k&&E.teleport(new I(k.x,0,k.z),k.yaw,0),c.shadow.needsUpdate=!0),O==="entrance"&&H&&E.teleport(z.pos,z.yaw,z.pitch),M.setOn(B.checked),J(),R.hidden=!1,We==="touch"){$=!0,rt.classList.remove("show");const ft=document.documentElement;if(!document.fullscreenElement)try{const et=ft.requestFullscreen?.({navigationUI:"hide"})??ft.webkitRequestFullscreen?.();et&&typeof et.catch=="function"&&et.catch(()=>{})}catch{}}else pt()},tt=()=>{$=!1,X.reset(),E.releaseKeys(),S.setHover(null,null),Q("pause")},K=O=>{O!==We&&(We=O,document.body.classList.toggle("touch",We==="touch"),We==="touch"?document.pointerLockElement===t&&($=!0,document.exitPointerLock()):($=!1,X.reset()))};addEventListener("pointerdown",O=>{O.pointerType==="touch"||O.pointerType==="pen"?K("touch"):O.pointerType==="mouse"&&G&&K("mouse")},{capture:!0}),N.addEventListener("click",()=>ot(H?"current":k?"saved":"entrance")),P.addEventListener("click",()=>{H=!0,ot("entrance")}),U.addEventListener("click",()=>{J(),st()}),B.addEventListener("change",()=>{localStorage.setItem(Al,B.checked?"on":"off"),H&&M.setOn(B.checked)}),fe("reset").addEventListener("click",()=>{confirm("Forget which exhibits you have read? This cannot be undone.")&&(v.reset(),fe("reset-wrap").hidden=!0,F("Reading progress cleared"))}),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===t?(rt.classList.remove("show"),q.hidden=!0,q.classList.remove("leaving")):(E.releaseKeys(),S.setHover(null,null),!V.isOpen&&H&&!$&&(rt.classList.remove("show"),Q("pause")))}),t.addEventListener("click",()=>{We==="mouse"&&H&&document.pointerLockElement!==t&&!V.isOpen&&ot("current")});const st=()=>{document.pointerLockElement&&document.exitPointerLock(),X.reset(),V.open()},D=(O=!0)=>{V.close(),O&&We==="mouse"&&pt(),O&&We==="touch"&&H&&ot("current")};V.onClose=()=>D(),V.onPlace=O=>{D(),j(O)};const _t=fe("reticle"),ht=_t.querySelector(".dwell"),vt=fe("hint"),mt=new vi(R),Ft=fe("toast");let Mt=0;function F(O){Ft.textContent=O,Ft.classList.add("show"),clearTimeout(Mt),Mt=window.setTimeout(()=>Ft.classList.remove("show"),2600)}function C(O,ft){const et=S.standPoint(O),ut=r.itemById.get(O);if(!et||!ut)return;const St=r.exhibitById.get(O),yt=r.spaceById.get(St.room),Nt=`${yt?.id} ${yt?.name}`;b.go(et,`<small>${pi(Nt)}</small>${pi(O)} · ${pi(Aa(ut.heading))}`)}function j(O){const[ft,et,ut,St]=O.rect,yt=(ft+ut/2)*r.S,Nt=(et+St/2)*r.S;let Qt=yt,he=Nt;for(let De=0,Hn=!1;De<500&&!Hn;De++){const Vn=.18*Math.sqrt(De),wn=De*2.39996,ri=yt+Math.cos(wn)*Vn,En=Nt+Math.sin(wn)*Vn;d.free(ri,En,.95)&&([Qt,he,Hn]=[ri,En,!0])}let Xt=yt-Qt,Ee=Nt-he;if(Math.hypot(Xt,Ee)<.3){const De=r.S,Hn=yt-E.pos.x,Vn=Nt-E.pos.z,wn=Math.hypot(Hn,Vn)||1,ri="doors"in O?O.doors:[],En=r.level.doors.filter(cn=>cn.between.includes(O.id)||ri.includes(cn.id));let gs=-1/0;for(const[cn,Ci]of[[1,0],[-1,0],[0,1],[0,-1]]){const qr=cn>0?(ft+ut)*De-Qt:cn<0?Qt-ft*De:Ci>0?(et+St)*De-he:he-et*De;let Xs=0;for(const $s of En){const Ys=$s.centre[0]*De-Qt,L=$s.centre[1]*De-he;(Ys*cn+L*Ci)/(Math.hypot(Ys,L)||1)>.75&&Xs++}const qs=qr+4*Xs+.6*((Hn*cn+Vn*Ci)/wn);qs>gs&&([gs,Xt,Ee]=[qs,cn,Ci])}}const He=Math.atan2(-Xt,-Ee),te=O.kind==="room"?O:null,Ve=te?`Wing ${te.wing} · ${r.wingById.get(te.wing).title}`:r.level.spaces.includes(O)?"The C++23 Gallery":"Grounds",an=te?`${te.id}  ${te.name}`:O.name;b.go({pos:new I(Qt,0,he),yaw:He,pitch:0},`<small>${pi(Ve)}</small>${pi(an)}`)}function at(){n.updateMatrixWorld();const O=new Pr(n.position.clone(),n.getWorldDirection(new I)),ft=S.aim(O,90);if(!ft)return"";const et=Math.max(0,ft.dist-.15);return A.clear(O.origin.x,O.origin.z,O.origin.x+O.direction.x*et,O.origin.z+O.direction.z*et)?ft.panel.ex.id:""}function dt(O){O&&(kt=O,Tt=0,_t.classList.remove("dwelling"),v.has(O)?(v.unmark(O),F(`${O} marked as unread · ${v.count} of ${r.level.exhibits.length} read`)):F(`${O} will not be marked as read for now`))}let ct=null;t.addEventListener("mousedown",O=>{O.button!==0||document.pointerLockElement!==t||b.busy||ct&&C(ct)}),addEventListener("keydown",O=>{if(!(!H||O.repeat))if(O.code==="KeyM")O.preventDefault(),V.isOpen?D():b.busy||st();else if(O.code==="Escape"&&V.isOpen)D(!1),We==="touch"?tt():Q("pause");else if(O.code==="Escape"&&$)tt();else if(O.code==="KeyR"&&W.on&&E.enabled){const ft=at();if(!ft)return;v.has(ft)?F(`${ft} is already read`):(v.mark(ft),F(`${ft} marked as read · ${v.count} of ${r.level.exhibits.length}`))}else O.code==="KeyQ"&&E.enabled?dt(W.on?at():Ot):O.key==="?"&&F(W.toggle()?"Debug mode on · the map shows what you have seen":"Debug mode off")}),X.active=()=>We==="touch"&&$&&E.enabled,X.onTap=O=>{if(b.busy)return;n.updateMatrixWorld();const ft=new Pr(n.position.clone());ft.direction.set(O.x,O.y,.5).unproject(n).sub(n.position).normalize();const et=S.aim(ft);et&&et.link&&et.dist<3.8&&et.link.id!==et.panel.ex.id&&C(et.link.id)},X.onHold=O=>w.touchHold(O),vt.addEventListener("click",()=>{We==="touch"&&ct&&!b.busy&&C(ct)});const It=fe("t-closer"),Et=fe("t-unread");fe("t-menu").addEventListener("click",()=>$&&!b.busy&&tt()),fe("t-map").addEventListener("click",()=>$&&!b.busy&&st()),It.addEventListener("click",()=>E.enabled&&E.toggleCloser()),Et.addEventListener("click",()=>E.enabled&&dt(Ot)),addEventListener("resize",()=>{n.aspect=innerWidth/innerHeight,E.fitAspect(n.aspect),n.updateProjectionMatrix(),i.setSize(innerWidth,innerHeight)});const Rt=new Xf,Yt=new Pr;let gt="",Tt=0,Ot="",kt="",Ct="",Kt=0;const Gt=new I(1/0,0,1/0);let oe=!1;fe("loading").classList.add("leaving"),setTimeout(()=>fe("loading").hidden=!0,900),Q(k?"back":"welcome"),i.setAnimationLoop(()=>{const O=Math.min(Rt.getDelta(),.05),ft=Rt.elapsedTime,et=document.pointerLockElement===t;b.update(O),E.enabled=(et||oe||We==="touch"&&$)&&!b.busy&&!V.isOpen,E.update(O),o.update(ft);for(const te of m.animated)te.userData.tick(O,ft);const ut=Math.round(E.pos.x/6)*6,St=Math.round(E.pos.z/6)*6;if((ut!==Gt.x||St!==Gt.z)&&(Gt.set(ut,0,St),c.target.position.set(ut,0,St),c.position.copy(c.target.position).addScaledVector(u,80),c.target.updateMatrixWorld(),i.shadowMap.needsUpdate=!0),S.update(n.position,O,ft),g.update(n.position,ft),W.on){const te=2*Math.atan(Math.tan(Qn.degToRad(n.fov)/2)*n.aspect);W.update(E.pos.x,E.pos.z,E.yaw,E.pitch,te,ft)}const yt=w.update(O,n);let Nt=null;if(yt>=0)Ot="",gt="",Tt=0,S.setHover(null,null),ht.style.strokeDasharray=`${yt*100} 100`,_t.classList.toggle("dwelling",yt>0);else if(E.enabled){n.updateMatrixWorld(),Yt.origin.copy(n.position),n.getWorldDirection(Yt.direction);const te=S.aim(Yt);te&&te.link&&te.dist<3.8&&te.link.id!==te.panel.ex.id&&(Nt=te.link.id),S.setHover(te&&Nt?te.panel:null,Nt),Ot=te?te.panel.ex.id:"";const Ve=te&&te.dist<3.3?te.panel.ex.id:"";if(Ve&&kt&&Ve!==kt&&(kt=""),Ve&&!v.has(Ve)&&Ve!==kt){Ve!==gt&&(gt=Ve,Tt=0),Tt+=O;const an=Math.min(1,Tt/Rl);ht.style.strokeDasharray=`${an*100} 100`,_t.classList.toggle("dwelling",Tt>.8),Tt>=Rl&&(v.mark(Ve),F(`Marked as read · ${v.count} of ${r.level.exhibits.length}`),_t.classList.remove("dwelling"))}else gt=Ve,Tt=0,_t.classList.remove("dwelling")}else Ot="",S.setHover(null,null),_t.classList.remove("dwelling");if(We==="touch"&&(It.classList.toggle("on",E.isCloser),It.setAttribute("aria-pressed",String(E.isCloser)),Et.classList.toggle("show",!!Ot&&E.enabled)),Nt!==ct){if(ct=Nt,_t.classList.toggle("link",!!Nt),Nt){const te=r.itemById.get(Nt);vt.innerHTML=`<b>${pi(Nt)}</b>${pi(Aa(te.heading))}`}vt.classList.toggle("show",!!Nt)}const Qt=E.pos.x/r.S,he=E.pos.z/r.S,Xt=r.spaceAt(Qt,he),Ee=Xt?void 0:r.outdoorAt(Qt,he),He=Xt?.id??Ee?.id??"grounds";if(He!==Ct&&!b.busy&&H)if(Ct=He,Xt?.kind==="room"){const te=r.wingById.get(Xt.wing);mt.show(`Wing ${te.id} · ${te.title}`,`${Xt.id}  ${Xt.name}`,!0)}else mt.show(Xt?"The C++23 Gallery":"Grounds",Xt?.name??Ee?.name??"Gardens",!1);if(M.update(n,!Xt,ft),Kt+=O,Kt>2&&H&&!b.busy){Kt=0;try{localStorage.setItem(Tl,JSON.stringify({x:+E.pos.x.toFixed(2),z:+E.pos.z.toFixed(2),yaw:+E.yaw.toFixed(3)}))}catch{}}i.render(e,n)})}function U_(i,t,e){const n=t/i.S,s=e/i.S,r=i.spaceAt(n,s);if(r)return r.kind==="room"?"wood":"stone";const o=i.outdoorAt(n,s);if(o?.id==="forecourt")return"stone";if(o?.id==="garth"){const a=i.level.props.find(l=>l.kind==="lawn"&&l.in==="garth");return a&&n>a.x&&n<a.x+a.w&&s>a.y&&s<a.y+a.h?"grass":"gravel"}return"grass"}function N_(){const i=new on(500,32,16),t=new Bn({side:Ie,depthWrite:!1,fog:!1,uniforms:{sunDir:{value:new I(-.55,.66,.5).normalize()}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }",fragmentShader:`
      varying vec3 vDir; uniform vec3 sunDir;
      void main(){
        float h = clamp(vDir.y, -0.2, 1.0);
        vec3 horizon = vec3(0.94, 0.90, 0.83);
        vec3 zenith = vec3(0.60, 0.73, 0.85);
        vec3 ground = vec3(0.80, 0.78, 0.70);
        vec3 c = h > 0.0 ? mix(horizon, zenith, pow(h, 0.55)) : mix(horizon, ground, min(1.0, -h * 5.0));
        float s = max(dot(normalize(vDir), sunDir), 0.0);
        c += vec3(1.0, 0.93, 0.80) * (pow(s, 400.0) * 1.2 + pow(s, 12.0) * 0.12);
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),e=new $t(i,t);return e.frustumCulled=!1,e.renderOrder=-1,e.onBeforeRender=(n,s,r)=>e.position.copy(r.position),e}function pi(i){return i.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}D_().catch(i=>{console.error(i),Dr.textContent=`Sorry, the gallery could not open: ${i.message??i}`});
