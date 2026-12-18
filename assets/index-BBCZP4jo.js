(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ma="172",wh=0,Ga=1,Eh=2,Ml=1,yl=2,wn=3,Pn=0,Ie=1,xe=2,Xn=0,$i=1,To=2,Wa=3,Xa=4,bh=5,li=100,Th=101,Ah=102,Rh=103,Ch=104,Ph=200,Lh=201,Ih=202,Dh=203,Ao=204,Ro=205,Uh=206,Nh=207,Fh=208,Oh=209,zh=210,Bh=211,kh=212,Hh=213,Vh=214,Co=0,Po=1,Lo=2,Ji=3,Io=4,Do=5,Uo=6,No=7,Sl=0,Gh=1,Wh=2,qn=0,Xh=1,qh=2,$h=3,Yh=4,Zh=5,Jh=6,wl=7,El=300,Ki=301,ji=302,Fo=303,Oo=304,Rr=306,Qi=1e3,fi=1001,zo=1002,$e=1003,Kh=1004,ks=1005,ln=1006,Or=1007,dn=1008,Ln=1009,bl=1010,Tl=1011,Cs=1012,ya=1013,gi=1014,pn=1015,Fs=1016,Sa=1017,wa=1018,ts=1020,Al=35902,Rl=1021,Cl=1022,Qe=1023,Pl=1024,Ll=1025,Yi=1026,es=1027,Ea=1028,ba=1029,Il=1030,Ta=1031,Aa=1033,mr=33776,gr=33777,xr=33778,_r=33779,Bo=35840,ko=35841,Ho=35842,Vo=35843,Go=36196,Wo=37492,Xo=37496,qo=37808,$o=37809,Yo=37810,Zo=37811,Jo=37812,Ko=37813,jo=37814,Qo=37815,ta=37816,ea=37817,na=37818,ia=37819,sa=37820,ra=37821,vr=36492,oa=36494,aa=36495,Dl=36283,ca=36284,la=36285,ha=36286,jh=3200,Qh=3201,Ul=0,tu=1,Gn="",ue="srgb",ns="srgb-linear",wr="linear",oe="srgb",Si=7680,qa=519,eu=512,nu=513,iu=514,Nl=515,su=516,ru=517,ou=518,au=519,$a=35044,Ya="300 es",bn=2e3,Er=2001;class rs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Za=1234567;const ws=Math.PI/180,Ps=180/Math.PI;function Mi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[i&255]+Pe[i>>8&255]+Pe[i>>16&255]+Pe[i>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function Ra(i,t){return(i%t+t)%t}function cu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function lu(i,t,e){return i!==t?(e-i)/(t-i):0}function Es(i,t,e){return(1-e)*i+e*t}function hu(i,t,e,n){return Es(i,t,1-Math.exp(-e*n))}function uu(i,t=1){return t-Math.abs(Ra(i,t*2)-t)}function fu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function du(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function pu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function mu(i,t){return i+Math.random()*(t-i)}function gu(i){return i*(.5-Math.random())}function xu(i){i!==void 0&&(Za=i);let t=Za+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _u(i){return i*ws}function vu(i){return i*Ps}function Mu(i){return(i&i-1)===0&&i!==0}function yu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Su(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wu(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Cr={DEG2RAD:ws,RAD2DEG:Ps,generateUUID:Mi,clamp:Zt,euclideanModulo:Ra,mapLinear:cu,inverseLerp:lu,lerp:Es,damp:hu,pingpong:uu,smoothstep:fu,smootherstep:du,randInt:pu,randFloat:mu,randFloatSpread:gu,seededRandom:xu,degToRad:_u,radToDeg:vu,isPowerOfTwo:Mu,ceilPowerOfTwo:yu,floorPowerOfTwo:Su,setQuaternionFromProperEuler:wu,normalize:Ue,denormalize:Vi};class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,n,s,r,o,a,l,c){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],_=s[0],x=s[3],p=s[6],M=s[1],g=s[4],v=s[7],S=s[2],E=s[5],b=s[8];return r[0]=o*_+a*M+l*S,r[3]=o*x+a*g+l*E,r[6]=o*p+a*v+l*b,r[1]=c*_+u*M+h*S,r[4]=c*x+u*g+h*E,r[7]=c*p+u*v+h*b,r[2]=d*_+f*M+m*S,r[5]=d*x+f*g+m*E,r[8]=d*p+f*v+m*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,m=e*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=h*_,t[1]=(s*c-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zr.makeScale(t,e)),this}rotate(t){return this.premultiply(zr.makeRotation(-t)),this}translate(t,e){return this.premultiply(zr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const zr=new qt;function Fl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ls(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Eu(){const i=Ls("canvas");return i.style.display="block",i}const Ja={};function Gi(i){i in Ja||(Ja[i]=!0,console.warn(i))}function bu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Tu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Au(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ka=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ja=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ru(){const i={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===oe&&(s.r=An(s.r),s.g=An(s.g),s.b=An(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===oe&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gn?wr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ns]:{primaries:t,whitePoint:n,transfer:wr,toXYZ:Ka,fromXYZ:ja,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ue},outputColorSpaceConfig:{drawingBufferColorSpace:ue}},[ue]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:Ka,fromXYZ:ja,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ue}}}),i}const ne=Ru();function An(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let wi;class Cu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{wi===void 0&&(wi=Ls("canvas")),wi.width=t.width,wi.height=t.height;const n=wi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=wi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ls("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=An(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(An(e[n]/255)*255):e[n]=An(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Pu=0;class Ol{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=Mi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Br(s[o].image)):r.push(Br(s[o]))}else r=Br(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Br(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Lu=0;class Te extends rs{constructor(t=Te.DEFAULT_IMAGE,e=Te.DEFAULT_MAPPING,n=fi,s=fi,r=ln,o=dn,a=Qe,l=Ln,c=Te.DEFAULT_ANISOTROPY,u=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Mi(),this.name="",this.source=new Ol(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==El)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qi:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qi:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Te.DEFAULT_IMAGE=null;Te.DEFAULT_MAPPING=El;Te.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,n=0,s=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],_=l[2],x=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(m+x)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const g=(c+1)/2,v=(f+1)/2,S=(p+1)/2,E=(u+d)/4,b=(h+_)/4,A=(m+x)/4;return g>v&&g>S?g<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(g),s=E/n,r=b/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=A/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=b/r,s=A/r),this.set(n,s,r,e),this}let M=Math.sqrt((x-m)*(x-m)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(x-m)/M,this.y=(h-_)/M,this.z=(d-u)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Iu extends rs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Te(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Ol(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xi extends Iu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class zl extends Te{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Du extends Te{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(h!==_||l!==d||c!==f||u!==m){let x=1-a;const p=l*d+c*f+u*m+h*_,M=p>=0?1:-1,g=1-p*p;if(g>Number.EPSILON){const S=Math.sqrt(g),E=Math.atan2(S,p*M);x=Math.sin(x*E)/S,a=Math.sin(a*E)/S}const v=a*M;if(l=l*x+d*v,c=c*x+f*v,u=u*x+m*v,h=h*x+_*v,x===1-a){const S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+u*h+l*f-c*d,t[e+1]=l*m+u*d+c*h-a*f,t[e+2]=c*m+u*f+a*d-l*h,t[e+3]=u*m-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qa.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kr.copy(this).projectOnVector(t),this.sub(kr)}reflect(t){return this.sub(kr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const kr=new I,Qa=new hn;class Dn{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,rn):rn.fromBufferAttribute(r,o),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hs.copy(n.boundingBox)),Hs.applyMatrix4(t.matrixWorld),this.union(Hs)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fs),Vs.subVectors(this.max,fs),Ei.subVectors(t.a,fs),bi.subVectors(t.b,fs),Ti.subVectors(t.c,fs),Nn.subVectors(bi,Ei),Fn.subVectors(Ti,bi),Qn.subVectors(Ei,Ti);let e=[0,-Nn.z,Nn.y,0,-Fn.z,Fn.y,0,-Qn.z,Qn.y,Nn.z,0,-Nn.x,Fn.z,0,-Fn.x,Qn.z,0,-Qn.x,-Nn.y,Nn.x,0,-Fn.y,Fn.x,0,-Qn.y,Qn.x,0];return!Hr(e,Ei,bi,Ti,Vs)||(e=[1,0,0,0,1,0,0,0,1],!Hr(e,Ei,bi,Ti,Vs))?!1:(Gs.crossVectors(Nn,Fn),e=[Gs.x,Gs.y,Gs.z],Hr(e,Ei,bi,Ti,Vs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const _n=[new I,new I,new I,new I,new I,new I,new I,new I],rn=new I,Hs=new Dn,Ei=new I,bi=new I,Ti=new I,Nn=new I,Fn=new I,Qn=new I,fs=new I,Vs=new I,Gs=new I,ti=new I;function Hr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ti.fromArray(i,r);const a=s.x*Math.abs(ti.x)+s.y*Math.abs(ti.y)+s.z*Math.abs(ti.z),l=t.dot(ti),c=e.dot(ti),u=n.dot(ti);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Uu=new Dn,ds=new I,Vr=new I;class Os{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Uu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ds.subVectors(t,this.center);const e=ds.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ds,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ds.copy(t.center).add(Vr)),this.expandByPoint(ds.copy(t.center).sub(Vr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const vn=new I,Gr=new I,Ws=new I,On=new I,Wr=new I,Xs=new I,Xr=new I;class ua{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vn.copy(this.origin).addScaledVector(this.direction,e),vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Gr.copy(t).add(e).multiplyScalar(.5),Ws.copy(e).sub(t).normalize(),On.copy(this.origin).sub(Gr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ws),a=On.dot(this.direction),l=-On.dot(Ws),c=On.lengthSq(),u=Math.abs(1-o*o);let h,d,f,m;if(u>0)if(h=o*l-a,d=o*a-l,m=r*u,h>=0)if(d>=-m)if(d<=m){const _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Gr).addScaledVector(Ws,d),f}intersectSphere(t,e){vn.subVectors(t.center,this.origin);const n=vn.dot(this.direction),s=vn.dot(vn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vn)!==null}intersectTriangle(t,e,n,s,r){Wr.subVectors(e,t),Xs.subVectors(n,t),Xr.crossVectors(Wr,Xs);let o=this.direction.dot(Xr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;On.subVectors(this.origin,t);const l=a*this.direction.dot(Xs.crossVectors(On,Xs));if(l<0)return null;const c=a*this.direction.dot(Wr.cross(On));if(c<0||l+c>o)return null;const u=-a*On.dot(Xr);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,n,s,r,o,a,l,c,u,h,d,f,m,_,x){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,f,m,_,x)}set(t,e,n,s,r,o,a,l,c,u,h,d,f,m,_,x){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ai.setFromMatrixColumn(t,0).length(),r=1/Ai.setFromMatrixColumn(t,1).length(),o=1/Ai.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=o*u,f=o*h,m=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+m*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*u,f=l*h,m=c*u,_=c*h;e[0]=d+_*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-m,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*u,f=l*h,m=c*u,_=c*h;e[0]=d-_*a,e[4]=-o*h,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*u,f=o*h,m=a*u,_=a*h;e[0]=l*u,e[4]=m*c-f,e[8]=d*c+_,e[1]=l*h,e[5]=_*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*u,e[4]=_-d*h,e[8]=m*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+m,e[10]=d-_*h}else if(t.order==="XZY"){const d=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+_,e[5]=o*u,e[9]=f*h-m,e[2]=m*h-f,e[6]=a*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nu,t,Fu)}lookAt(t,e,n){const s=this.elements;return We.subVectors(t,e),We.lengthSq()===0&&(We.z=1),We.normalize(),zn.crossVectors(n,We),zn.lengthSq()===0&&(Math.abs(n.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),zn.crossVectors(n,We)),zn.normalize(),qs.crossVectors(We,zn),s[0]=zn.x,s[4]=qs.x,s[8]=We.x,s[1]=zn.y,s[5]=qs.y,s[9]=We.y,s[2]=zn.z,s[6]=qs.z,s[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],_=n[6],x=n[10],p=n[14],M=n[3],g=n[7],v=n[11],S=n[15],E=s[0],b=s[4],A=s[8],w=s[12],y=s[1],T=s[5],O=s[9],B=s[13],H=s[2],G=s[6],X=s[10],R=s[14],N=s[3],P=s[7],U=s[11],z=s[15];return r[0]=o*E+a*y+l*H+c*N,r[4]=o*b+a*T+l*G+c*P,r[8]=o*A+a*O+l*X+c*U,r[12]=o*w+a*B+l*R+c*z,r[1]=u*E+h*y+d*H+f*N,r[5]=u*b+h*T+d*G+f*P,r[9]=u*A+h*O+d*X+f*U,r[13]=u*w+h*B+d*R+f*z,r[2]=m*E+_*y+x*H+p*N,r[6]=m*b+_*T+x*G+p*P,r[10]=m*A+_*O+x*X+p*U,r[14]=m*w+_*B+x*R+p*z,r[3]=M*E+g*y+v*H+S*N,r[7]=M*b+g*T+v*G+S*P,r[11]=M*A+g*O+v*X+S*U,r[15]=M*w+g*B+v*R+S*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],m=t[3],_=t[7],x=t[11],p=t[15];return m*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+_*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+x*(+e*c*h-e*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-e*l*h+e*a*d+s*o*h-n*o*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],m=t[12],_=t[13],x=t[14],p=t[15],M=h*x*c-_*d*c+_*l*f-a*x*f-h*l*p+a*d*p,g=m*d*c-u*x*c-m*l*f+o*x*f+u*l*p-o*d*p,v=u*_*c-m*h*c+m*a*f-o*_*f-u*a*p+o*h*p,S=m*h*l-u*_*l-m*a*d+o*_*d+u*a*x-o*h*x,E=e*M+n*g+s*v+r*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/E;return t[0]=M*b,t[1]=(_*d*r-h*x*r-_*s*f+n*x*f+h*s*p-n*d*p)*b,t[2]=(a*x*r-_*l*r+_*s*c-n*x*c-a*s*p+n*l*p)*b,t[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*b,t[4]=g*b,t[5]=(u*x*r-m*d*r+m*s*f-e*x*f-u*s*p+e*d*p)*b,t[6]=(m*l*r-o*x*r-m*s*c+e*x*c+o*s*p-e*l*p)*b,t[7]=(o*d*r-u*l*r+u*s*c-e*d*c-o*s*f+e*l*f)*b,t[8]=v*b,t[9]=(m*h*r-u*_*r-m*n*f+e*_*f+u*n*p-e*h*p)*b,t[10]=(o*_*r-m*a*r+m*n*c-e*_*c-o*n*p+e*a*p)*b,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*f-e*a*f)*b,t[12]=S*b,t[13]=(u*_*s-m*h*s+m*n*d-e*_*d-u*n*x+e*h*x)*b,t[14]=(m*a*s-o*_*s-m*n*l+e*_*l+o*n*x-e*a*x)*b,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*d+e*a*d)*b,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,m=r*h,_=o*u,x=o*h,p=a*h,M=l*c,g=l*u,v=l*h,S=n.x,E=n.y,b=n.z;return s[0]=(1-(_+p))*S,s[1]=(f+v)*S,s[2]=(m-g)*S,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(d+p))*E,s[6]=(x+M)*E,s[7]=0,s[8]=(m+g)*b,s[9]=(x-M)*b,s[10]=(1-(d+_))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ai.set(s[0],s[1],s[2]).length();const o=Ai.set(s[4],s[5],s[6]).length(),a=Ai.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],on.copy(this);const c=1/r,u=1/o,h=1/a;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=u,on.elements[5]*=u,on.elements[6]*=u,on.elements[8]*=h,on.elements[9]*=h,on.elements[10]*=h,e.setFromRotationMatrix(on),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=bn){const l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s);let f,m;if(a===bn)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Er)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=bn){const l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(o-r),d=(e+t)*c,f=(n+s)*u;let m,_;if(a===bn)m=(o+r)*h,_=-2*h;else if(a===Er)m=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ai=new I,on=new ce,Nu=new I(0,0,0),Fu=new I(1,1,1),zn=new I,qs=new I,We=new I,tc=new ce,ec=new hn;class Ye{constructor(t=0,e=0,n=0,s=Ye.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ec.setFromEuler(this),this.setFromQuaternion(ec,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ye.DEFAULT_ORDER="XYZ";class Bl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ou=0;const nc=new I,Ri=new hn,Mn=new ce,$s=new I,ps=new I,zu=new I,Bu=new hn,ic=new I(1,0,0),sc=new I(0,1,0),rc=new I(0,0,1),oc={type:"added"},ku={type:"removed"},Ci={type:"childadded",child:null},qr={type:"childremoved",child:null};class Ae extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new I,e=new Ye,n=new hn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new qt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ri.setFromAxisAngle(t,e),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(t,e){return Ri.setFromAxisAngle(t,e),this.quaternion.premultiply(Ri),this}rotateX(t){return this.rotateOnAxis(ic,t)}rotateY(t){return this.rotateOnAxis(sc,t)}rotateZ(t){return this.rotateOnAxis(rc,t)}translateOnAxis(t,e){return nc.copy(t).applyQuaternion(this.quaternion),this.position.add(nc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ic,t)}translateY(t){return this.translateOnAxis(sc,t)}translateZ(t){return this.translateOnAxis(rc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$s.copy(t):$s.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(ps,$s,this.up):Mn.lookAt($s,ps,this.up),this.quaternion.setFromRotationMatrix(Mn),s&&(Mn.extractRotation(s.matrixWorld),Ri.setFromRotationMatrix(Mn),this.quaternion.premultiply(Ri.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(oc),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ku),qr.child=t,this.dispatchEvent(qr),qr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(oc),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,t,zu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,Bu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ae.DEFAULT_UP=new I(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const an=new I,yn=new I,$r=new I,Sn=new I,Pi=new I,Li=new I,ac=new I,Yr=new I,Zr=new I,Jr=new I,Kr=new ae,jr=new ae,Qr=new ae;class cn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){an.subVectors(s,e),yn.subVectors(n,e),$r.subVectors(t,e);const o=an.dot(an),a=an.dot(yn),l=an.dot($r),c=yn.dot(yn),u=yn.dot($r),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-a*u)*d,m=(o*u-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Sn.x),l.addScaledVector(o,Sn.y),l.addScaledVector(a,Sn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Kr.setScalar(0),jr.setScalar(0),Qr.setScalar(0),Kr.fromBufferAttribute(t,e),jr.fromBufferAttribute(t,n),Qr.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Kr,r.x),o.addScaledVector(jr,r.y),o.addScaledVector(Qr,r.z),o}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),yn.subVectors(t,e),an.cross(yn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),an.cross(yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return cn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Pi.subVectors(s,n),Li.subVectors(r,n),Yr.subVectors(t,n);const l=Pi.dot(Yr),c=Li.dot(Yr);if(l<=0&&c<=0)return e.copy(n);Zr.subVectors(t,s);const u=Pi.dot(Zr),h=Li.dot(Zr);if(u>=0&&h<=u)return e.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Pi,o);Jr.subVectors(t,r);const f=Pi.dot(Jr),m=Li.dot(Jr);if(m>=0&&f<=m)return e.copy(r);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Li,a);const x=u*m-f*h;if(x<=0&&h-u>=0&&f-m>=0)return ac.subVectors(r,s),a=(h-u)/(h-u+(f-m)),e.copy(s).addScaledVector(ac,a);const p=1/(x+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Pi,o).addScaledVector(Li,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const kl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function to(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Bt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Ra(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=to(o,r,t+1/3),this.g=to(o,r,t),this.b=to(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=ue){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ue){const n=kl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=An(t.r),this.g=An(t.g),this.b=An(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ue){return ne.fromWorkingColorSpace(Le.copy(this),t),Math.round(Zt(Le.r*255,0,255))*65536+Math.round(Zt(Le.g*255,0,255))*256+Math.round(Zt(Le.b*255,0,255))}getHexString(t=ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Le.copy(this),e);const n=Le.r,s=Le.g,r=Le.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=ue){ne.fromWorkingColorSpace(Le.copy(this),t);const e=Le.r,n=Le.g,s=Le.b;return t!==ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bn),this.setHSL(Bn.h+t,Bn.s+e,Bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bn),t.getHSL(Ys);const n=Es(Bn.h,Ys.h,e),s=Es(Bn.s,Ys.s,e),r=Es(Bn.l,Ys.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Le=new Bt;Bt.NAMES=kl;let Hu=0;class zs extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=$i,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ao,this.blendDst=Ro,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ao&&(n.blendSrc=this.blendSrc),this.blendDst!==Ro&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Tn extends zs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ve=new I,Zs=new ut;class tn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$a,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zs.fromBufferAttribute(this,e),Zs.applyMatrix3(t),this.setXY(e,Zs.x,Zs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Vi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$a&&(t.usage=this.usage),t}}class Hl extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Vl extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Nt extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Vu=0;const Ke=new ce,eo=new Ae,Ii=new I,Xe=new Dn,ms=new Dn,we=new I;class le extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fl(t)?Vl:Hl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ke.makeRotationFromQuaternion(t),this.applyMatrix4(Ke),this}rotateX(t){return Ke.makeRotationX(t),this.applyMatrix4(Ke),this}rotateY(t){return Ke.makeRotationY(t),this.applyMatrix4(Ke),this}rotateZ(t){return Ke.makeRotationZ(t),this.applyMatrix4(Ke),this}translate(t,e,n){return Ke.makeTranslation(t,e,n),this.applyMatrix4(Ke),this}scale(t,e,n){return Ke.makeScale(t,e,n),this.applyMatrix4(Ke),this}lookAt(t){return eo.lookAt(t),eo.updateMatrix(),this.applyMatrix4(eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Xe.setFromBufferAttribute(r),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,Xe.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,Xe.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(Xe.min),this.boundingBox.expandByPoint(Xe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Xe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ms.setFromBufferAttribute(a),this.morphTargetsRelative?(we.addVectors(Xe.min,ms.min),Xe.expandByPoint(we),we.addVectors(Xe.max,ms.max),Xe.expandByPoint(we)):(Xe.expandByPoint(ms.min),Xe.expandByPoint(ms.max))}Xe.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)we.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(we));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)we.fromBufferAttribute(a,c),l&&(Ii.fromBufferAttribute(t,c),we.add(Ii)),s=Math.max(s,n.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new I,l[A]=new I;const c=new I,u=new I,h=new I,d=new ut,f=new ut,m=new ut,_=new I,x=new I;function p(A,w,y){c.fromBufferAttribute(n,A),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,y),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,y),u.sub(c),h.sub(c),f.sub(d),m.sub(d);const T=1/(f.x*m.y-m.x*f.y);isFinite(T)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(T),x.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(T),a[A].add(_),a[w].add(_),a[y].add(_),l[A].add(x),l[w].add(x),l[y].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,w=M.length;A<w;++A){const y=M[A],T=y.start,O=y.count;for(let B=T,H=T+O;B<H;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const g=new I,v=new I,S=new I,E=new I;function b(A){S.fromBufferAttribute(s,A),E.copy(S);const w=a[A];g.copy(w),g.sub(S.multiplyScalar(S.dot(w))).normalize(),v.crossVectors(E,w);const T=v.dot(l[A])<0?-1:1;o.setXYZW(A,g.x,g.y,g.z,T)}for(let A=0,w=M.length;A<w;++A){const y=M[A],T=y.start,O=y.count;for(let B=T,H=T+O;B<H;B+=3)b(t.getX(B+0)),b(t.getX(B+1)),b(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,u=new I,h=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,x),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)we.fromBufferAttribute(t,e),we.normalize(),t.setXYZ(e,we.x,we.y,we.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,m=0;for(let _=0,x=l.length;_<x;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new tn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new le,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cc=new ce,ei=new ua,Js=new Os,lc=new I,Ks=new I,js=new I,Qs=new I,no=new I,tr=new I,hc=new I,er=new I;class $t extends Ae{constructor(t=new le,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){tr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(no.fromBufferAttribute(h,t),o?tr.addScaledVector(no,u):tr.addScaledVector(no.sub(e),u))}e.add(tr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(r),ei.copy(t.ray).recast(t.near),!(Js.containsPoint(ei.origin)===!1&&(ei.intersectSphere(Js,lc)===null||ei.origin.distanceToSquared(lc)>(t.far-t.near)**2))&&(cc.copy(r).invert(),ei.copy(t.ray).applyMatrix4(cc),!(n.boundingBox!==null&&ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ei)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const x=d[m],p=o[x.materialIndex],M=Math.max(x.start,f.start),g=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let v=M,S=g;v<S;v+=3){const E=a.getX(v),b=a.getX(v+1),A=a.getX(v+2);s=nr(this,p,t,n,c,u,h,E,b,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let x=m,p=_;x<p;x+=3){const M=a.getX(x),g=a.getX(x+1),v=a.getX(x+2);s=nr(this,o,t,n,c,u,h,M,g,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const x=d[m],p=o[x.materialIndex],M=Math.max(x.start,f.start),g=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let v=M,S=g;v<S;v+=3){const E=v,b=v+1,A=v+2;s=nr(this,p,t,n,c,u,h,E,b,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let x=m,p=_;x<p;x+=3){const M=x,g=x+1,v=x+2;s=nr(this,o,t,n,c,u,h,M,g,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}}function Gu(i,t,e,n,s,r,o,a){let l;if(t.side===Ie?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Pn,a),l===null)return null;er.copy(a),er.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(er);return c<e.near||c>e.far?null:{distance:c,point:er.clone(),object:i}}function nr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ks),i.getVertexPosition(l,js),i.getVertexPosition(c,Qs);const u=Gu(i,t,e,n,Ks,js,Qs,hc);if(u){const h=new I;cn.getBarycoord(hc,Ks,js,Qs,h),s&&(u.uv=cn.getInterpolatedAttribute(s,a,l,c,h,new ut)),r&&(u.uv1=cn.getInterpolatedAttribute(r,a,l,c,h,new ut)),o&&(u.normal=cn.getInterpolatedAttribute(o,a,l,c,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new I,materialIndex:0};cn.getNormal(Ks,js,Qs,d.normal),u.face=d,u.barycoord=h}return u}class Be extends le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(h,2));function m(_,x,p,M,g,v,S,E,b,A,w){const y=v/b,T=S/A,O=v/2,B=S/2,H=E/2,G=b+1,X=A+1;let R=0,N=0;const P=new I;for(let U=0;U<X;U++){const z=U*T-B;for(let k=0;k<G;k++){const $=k*y-O;P[_]=$*M,P[x]=z*g,P[p]=H,c.push(P.x,P.y,P.z),P[_]=0,P[x]=0,P[p]=E>0?1:-1,u.push(P.x,P.y,P.z),h.push(k/b),h.push(1-U/A),R+=1}}for(let U=0;U<A;U++)for(let z=0;z<b;z++){const k=d+z+G*U,$=d+z+G*(U+1),V=d+(z+1)+G*(U+1),W=d+(z+1)+G*U;l.push(k,$,W),l.push($,V,W),N+=6}a.addGroup(f,N,w),f+=N,d+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function is(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Fe(i){const t={};for(let e=0;e<i.length;e++){const n=is(i[e]);for(const s in n)t[s]=n[s]}return t}function Wu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const Xu={clone:is,merge:Fe};var qu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class In extends zs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qu,this.fragmentShader=$u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=Wu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Wl extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=bn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const kn=new I,uc=new ut,fc=new ut;class qe extends Wl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ps*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ws*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(kn.x,kn.y).multiplyScalar(-t/kn.z),kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(kn.x,kn.y).multiplyScalar(-t/kn.z)}getViewSize(t,e){return this.getViewBounds(t,uc,fc),e.subVectors(fc,uc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ws*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Di=-90,Ui=1;class Yu extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qe(Di,Ui,t,e);s.layers=this.layers,this.add(s);const r=new qe(Di,Ui,t,e);r.layers=this.layers,this.add(r);const o=new qe(Di,Ui,t,e);o.layers=this.layers,this.add(o);const a=new qe(Di,Ui,t,e);a.layers=this.layers,this.add(a);const l=new qe(Di,Ui,t,e);l.layers=this.layers,this.add(l);const c=new qe(Di,Ui,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Xl extends Te{constructor(t,e,n,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Ki,super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Zu extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Be(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ie,blending:Xn});r.uniforms.tEquirect.value=e;const o=new $t(s,r),a=e.minFilter;return e.minFilter===dn&&(e.minFilter=ln),new Yu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Ca{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new Ca(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ql extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ye,this.environmentIntensity=1,this.environmentRotation=new Ye,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Pr extends Te{constructor(t=null,e=1,n=1,s,r,o,a,l,c=$e,u=$e,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dc extends tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ni=new ce,pc=new ce,ir=[],mc=new Dn,Ju=new ce,gs=new $t,xs=new Os;class Fi extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ju)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ni),mc.copy(t.boundingBox).applyMatrix4(Ni),this.boundingBox.union(mc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ni),xs.copy(t.boundingSphere).applyMatrix4(Ni),this.boundingSphere.union(xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(n),t.ray.intersectsSphere(xs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ni),pc.multiplyMatrices(n,Ni),gs.matrixWorld=pc,gs.raycast(t,ir);for(let o=0,a=ir.length;o<a;o++){const l=ir[o];l.instanceId=r,l.object=this,e.push(l)}ir.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new dc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pr(new Float32Array(s*this.count),s,this.count,Ea,pn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const io=new I,Ku=new I,ju=new qt;class Hn{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=io.subVectors(n,e).cross(Ku.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(io),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ju.getNormalMatrix(t),s=this.coplanarPoint(io).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ni=new Os,sr=new I;class Pa{constructor(t=new Hn,e=new Hn,n=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],m=s[9],_=s[10],x=s[11],p=s[12],M=s[13],g=s[14],v=s[15];if(n[0].setComponents(l-r,d-c,x-f,v-p).normalize(),n[1].setComponents(l+r,d+c,x+f,v+p).normalize(),n[2].setComponents(l+o,d+u,x+m,v+M).normalize(),n[3].setComponents(l-o,d-u,x-m,v-M).normalize(),n[4].setComponents(l-a,d-h,x-_,v-g).normalize(),e===bn)n[5].setComponents(l+a,d+h,x+_,v+g).normalize();else if(e===Er)n[5].setComponents(a,h,_,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(t){return ni.center.set(0,0,0),ni.radius=.7071067811865476,ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(sr.x=s.normal.x>0?t.max.x:t.min.x,sr.y=s.normal.y>0?t.max.y:t.min.y,sr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class re extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Yn extends Te{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $l extends Te{constructor(t,e,n,s,r,o,a,l,c,u=Yi){if(u!==Yi&&u!==es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Yi&&(n=gi),n===void 0&&u===es&&(n=ts),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:$e,this.minFilter=l!==void 0?l:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class gn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ut:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,s=[],r=[],o=[],a=new I,l=new ce;for(let f=0;f<=t;f++){const m=f/t;s[f]=this.getTangentAt(m,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Zt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Zt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class La extends gn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ut){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Qu extends La{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ia(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const rr=new I,so=new Ia,ro=new Ia,oo=new Ia;class fa extends gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(rr.subVectors(s[0],s[1]).add(s[0]),c=rr);const h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(rr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=rr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),m<1e-4&&(m=_),x<1e-4&&(x=_),so.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,_,x),ro.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,_,x),oo.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,_,x)}else this.curveType==="catmullrom"&&(so.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),ro.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),oo.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(so.calc(l),ro.calc(l),oo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function gc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function tf(i,t){const e=1-i;return e*e*t}function ef(i,t){return 2*(1-i)*i*t}function nf(i,t){return i*i*t}function bs(i,t,e,n){return tf(i,t)+ef(i,e)+nf(i,n)}function sf(i,t){const e=1-i;return e*e*e*t}function rf(i,t){const e=1-i;return 3*e*e*i*t}function of(i,t){return 3*(1-i)*i*i*t}function af(i,t){return i*i*i*t}function Ts(i,t,e,n,s){return sf(i,t)+rf(i,e)+of(i,n)+af(i,s)}class Yl extends gn{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ts(t,s.x,r.x,o.x,a.x),Ts(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class cf extends gn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ts(t,s.x,r.x,o.x,a.x),Ts(t,s.y,r.y,o.y,a.y),Ts(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zl extends gn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lf extends gn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jl extends gn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(bs(t,s.x,r.x,o.x),bs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kl extends gn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(bs(t,s.x,r.x,o.x),bs(t,s.y,r.y,o.y),bs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jl extends gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(gc(a,l.x,c.x,u.x,h.x),gc(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ut().fromArray(s))}return this}}var br=Object.freeze({__proto__:null,ArcCurve:Qu,CatmullRomCurve3:fa,CubicBezierCurve:Yl,CubicBezierCurve3:cf,EllipseCurve:La,LineCurve:Zl,LineCurve3:lf,QuadraticBezierCurve:Jl,QuadraticBezierCurve3:Kl,SplineCurve:jl});class hf extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new br[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new br[s.type]().fromJSON(s))}return this}}class $n extends hf{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Zl(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Jl(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Yl(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new jl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new La(t,e,n,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Wn extends le{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Zt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/e,h=new I,d=new ut,f=new I,m=new I,_=new I;let x=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:x=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-x,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:x=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-x,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let M=0;M<=e;M++){const g=n+M*u*s,v=Math.sin(g),S=Math.cos(g);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*v,h.y=t[E].y,h.z=t[E].x*S,o.push(h.x,h.y,h.z),d.x=M/e,d.y=E/(t.length-1),a.push(d.x,d.y);const b=l[3*E+0]*v,A=l[3*E+1],w=l[3*E+0]*S;c.push(b,A,w)}}for(let M=0;M<e;M++)for(let g=0;g<t.length-1;g++){const v=g+M*t.length,S=v,E=v+t.length,b=v+t.length+1,A=v+1;r.push(S,E,A),r.push(b,A,E)}this.setIndex(r),this.setAttribute("position",new Nt(o,3)),this.setAttribute("uv",new Nt(a,2)),this.setAttribute("normal",new Nt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.points,t.segments,t.phiStart,t.phiLength)}}class Is extends le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new I,u=new ut;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(a,3)),this.setAttribute("uv",new Nt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Is(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class en extends le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let m=0;const _=[],x=n/2;let p=0;M(),o===!1&&(t>0&&g(!0),e>0&&g(!1)),this.setIndex(u),this.setAttribute("position",new Nt(h,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(f,2));function M(){const v=new I,S=new I;let E=0;const b=(e-t)/n;for(let A=0;A<=r;A++){const w=[],y=A/r,T=y*(e-t)+t;for(let O=0;O<=s;O++){const B=O/s,H=B*l+a,G=Math.sin(H),X=Math.cos(H);S.x=T*G,S.y=-y*n+x,S.z=T*X,h.push(S.x,S.y,S.z),v.set(G,b,X).normalize(),d.push(v.x,v.y,v.z),f.push(B,1-y),w.push(m++)}_.push(w)}for(let A=0;A<s;A++)for(let w=0;w<r;w++){const y=_[w][A],T=_[w+1][A],O=_[w+1][A+1],B=_[w][A+1];(t>0||w!==0)&&(u.push(y,T,B),E+=3),(e>0||w!==r-1)&&(u.push(T,O,B),E+=3)}c.addGroup(p,E,0),p+=E}function g(v){const S=m,E=new ut,b=new I;let A=0;const w=v===!0?t:e,y=v===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,x*y,0),d.push(0,y,0),f.push(.5,.5),m++;const T=m;for(let O=0;O<=s;O++){const H=O/s*l+a,G=Math.cos(H),X=Math.sin(H);b.x=w*X,b.y=x*y,b.z=w*G,h.push(b.x,b.y,b.z),d.push(0,y,0),E.x=G*.5+.5,E.y=X*.5*y+.5,f.push(E.x,E.y),m++}for(let O=0;O<s;O++){const B=S+O,H=T+O;v===!0?u.push(H,H+1,B):u.push(H+1,H,B),A+=3}c.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new en(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Da extends le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(r.slice(),3)),this.setAttribute("uv",new Nt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const g=new I,v=new I,S=new I;for(let E=0;E<e.length;E+=3)f(e[E+0],g),f(e[E+1],v),f(e[E+2],S),l(g,v,S,M)}function l(M,g,v,S){const E=S+1,b=[];for(let A=0;A<=E;A++){b[A]=[];const w=M.clone().lerp(v,A/E),y=g.clone().lerp(v,A/E),T=E-A;for(let O=0;O<=T;O++)O===0&&A===E?b[A][O]=w:b[A][O]=w.clone().lerp(y,O/T)}for(let A=0;A<E;A++)for(let w=0;w<2*(E-A)-1;w++){const y=Math.floor(w/2);w%2===0?(d(b[A][y+1]),d(b[A+1][y]),d(b[A][y])):(d(b[A][y+1]),d(b[A+1][y+1]),d(b[A+1][y]))}}function c(M){const g=new I;for(let v=0;v<r.length;v+=3)g.x=r[v+0],g.y=r[v+1],g.z=r[v+2],g.normalize().multiplyScalar(M),r[v+0]=g.x,r[v+1]=g.y,r[v+2]=g.z}function u(){const M=new I;for(let g=0;g<r.length;g+=3){M.x=r[g+0],M.y=r[g+1],M.z=r[g+2];const v=x(M)/2/Math.PI+.5,S=p(M)/Math.PI+.5;o.push(v,1-S)}m(),h()}function h(){for(let M=0;M<o.length;M+=6){const g=o[M+0],v=o[M+2],S=o[M+4],E=Math.max(g,v,S),b=Math.min(g,v,S);E>.9&&b<.1&&(g<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),S<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,g){const v=M*3;g.x=t[v+0],g.y=t[v+1],g.z=t[v+2]}function m(){const M=new I,g=new I,v=new I,S=new I,E=new ut,b=new ut,A=new ut;for(let w=0,y=0;w<r.length;w+=9,y+=6){M.set(r[w+0],r[w+1],r[w+2]),g.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),E.set(o[y+0],o[y+1]),b.set(o[y+2],o[y+3]),A.set(o[y+4],o[y+5]),S.copy(M).add(g).add(v).divideScalar(3);const T=x(S);_(E,y+0,M,T),_(b,y+2,g,T),_(A,y+4,v,T)}}function _(M,g,v,S){S<0&&M.x===1&&(o[g]=M.x-1),v.x===0&&v.z===0&&(o[g]=S/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Da(t.vertices,t.indices,t.radius,t.details)}}class di extends $n{constructor(t){super(t),this.uuid=Mi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new $n().fromJSON(s))}return this}}const uf={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Ql(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,d,f;if(n&&(r=gf(i,t,r,e)),i.length>80*e){a=c=i[0],l=u=i[1];for(let m=e;m<s;m+=e)h=i[m],d=i[m+1],h<a&&(a=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return Ds(r,o,e,a,l,f,0),o}};function Ql(i,t,e,n,s){let r,o;if(s===Af(i,t,e,n)>0)for(r=t;r<e;r+=n)o=xc(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=xc(r,i[r],i[r+1],o);return o&&Lr(o,o.next)&&(Ns(o),o=o.next),o}function _i(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Lr(e,e.next)||de(e.prev,e,e.next)===0)){if(Ns(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ds(i,t,e,n,s,r,o){if(!i)return;!o&&r&&yf(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?df(i,n,s,r):ff(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ns(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=pf(_i(i),t,e),Ds(i,t,e,n,s,r,2)):o===2&&mf(i,t,e,n,s,r):Ds(_i(i),t,e,n,s,r,1);break}}}function ff(i){const t=i.prev,e=i,n=i.next;if(de(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&Xi(s,a,r,l,o,c,m.x,m.y)&&de(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function df(i,t,e,n){const s=i.prev,r=i,o=i.next;if(de(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,m=u<h?u<d?u:d:h<d?h:d,_=a>l?a>c?a:c:l>c?l:c,x=u>h?u>d?u:d:h>d?h:d,p=da(f,m,t,e,n),M=da(_,x,t,e,n);let g=i.prevZ,v=i.nextZ;for(;g&&g.z>=p&&v&&v.z<=M;){if(g.x>=f&&g.x<=_&&g.y>=m&&g.y<=x&&g!==s&&g!==o&&Xi(a,u,l,h,c,d,g.x,g.y)&&de(g.prev,g,g.next)>=0||(g=g.prevZ,v.x>=f&&v.x<=_&&v.y>=m&&v.y<=x&&v!==s&&v!==o&&Xi(a,u,l,h,c,d,v.x,v.y)&&de(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;g&&g.z>=p;){if(g.x>=f&&g.x<=_&&g.y>=m&&g.y<=x&&g!==s&&g!==o&&Xi(a,u,l,h,c,d,g.x,g.y)&&de(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=x&&v!==s&&v!==o&&Xi(a,u,l,h,c,d,v.x,v.y)&&de(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function pf(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Lr(s,r)&&th(s,n,n.next,r)&&Us(s,r)&&Us(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ns(n),Ns(n.next),n=i=r),n=n.next}while(n!==i);return _i(n)}function mf(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ef(o,a)){let l=eh(o,a);o=_i(o,o.next),l=_i(l,l.next),Ds(o,t,e,n,s,r,0),Ds(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function gf(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Ql(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(wf(c));for(s.sort(xf),r=0;r<s.length;r++)e=_f(s[r],e);return e}function xf(i,t){return i.x-t.x}function _f(i,t){const e=vf(i,t);if(!e)return t;const n=eh(e,i);return _i(n,n.next),_i(e,e.next)}function vf(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let u=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Xi(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),Us(e,i)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&Mf(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function Mf(i,t){return de(i.prev,i,t.prev)<0&&de(t.next,i,i.next)<0}function yf(i,t,e,n){let s=i;do s.z===0&&(s.z=da(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Sf(s)}function Sf(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function da(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function wf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ef(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!bf(i,t)&&(Us(i,t)&&Us(t,i)&&Tf(i,t)&&(de(i.prev,i,t.prev)||de(i,t.prev,t))||Lr(i,t)&&de(i.prev,i,i.next)>0&&de(t.prev,t,t.next)>0)}function de(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Lr(i,t){return i.x===t.x&&i.y===t.y}function th(i,t,e,n){const s=ar(de(i,t,e)),r=ar(de(i,t,n)),o=ar(de(e,n,i)),a=ar(de(e,n,t));return!!(s!==r&&o!==a||s===0&&or(i,e,t)||r===0&&or(i,n,t)||o===0&&or(e,i,n)||a===0&&or(e,t,n))}function or(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ar(i){return i>0?1:i<0?-1:0}function bf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&th(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Us(i,t){return de(i.prev,i,i.next)<0?de(i,t,i.next)>=0&&de(i,i.prev,t)>=0:de(i,t,i.prev)<0||de(i,i.next,t)<0}function Tf(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function eh(i,t){const e=new pa(i.i,i.x,i.y),n=new pa(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xc(i,t,e,n){const s=new pa(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ns(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function pa(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Af(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Rn{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Rn.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];_c(t),vc(n,t);let o=t.length;e.forEach(_c);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,vc(n,e[l]);const a=uf.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function _c(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function vc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Tr extends le{constructor(t=new di([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Nt(s,3)),this.setAttribute("uv",new Nt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Rf;let g,v=!1,S,E,b,A;p&&(g=p.getSpacedPoints(u),v=!0,d=!1,S=p.computeFrenetFrames(u,!1),E=new I,b=new I,A=new I),d||(x=0,f=0,m=0,_=0);const w=a.extractPoints(c);let y=w.shape;const T=w.holes;if(!Rn.isClockWise(y)){y=y.reverse();for(let j=0,rt=T.length;j<rt;j++){const D=T[j];Rn.isClockWise(D)&&(T[j]=D.reverse())}}const B=Rn.triangulateShape(y,T),H=y;for(let j=0,rt=T.length;j<rt;j++){const D=T[j];y=y.concat(D)}function G(j,rt,D){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(rt,D)}const X=y.length,R=B.length;function N(j,rt,D){let wt,ct,Mt;const gt=j.x-rt.x,Ot=j.y-rt.y,St=D.x-j.x,F=D.y-j.y,C=gt*gt+Ot*Ot,Q=gt*F-Ot*St;if(Math.abs(Q)>Number.EPSILON){const ot=Math.sqrt(C),dt=Math.sqrt(St*St+F*F),ht=rt.x-Ot/ot,Ut=rt.y+gt/ot,Et=D.x-F/dt,Ct=D.y+St/dt,Jt=((Et-ht)*F-(Ct-Ut)*St)/(gt*F-Ot*St);wt=ht+gt*Jt-j.x,ct=Ut+Ot*Jt-j.y;const Y=wt*wt+ct*ct;if(Y<=2)return new ut(wt,ct);Mt=Math.sqrt(Y/2)}else{let ot=!1;gt>Number.EPSILON?St>Number.EPSILON&&(ot=!0):gt<-Number.EPSILON?St<-Number.EPSILON&&(ot=!0):Math.sign(Ot)===Math.sign(F)&&(ot=!0),ot?(wt=-Ot,ct=gt,Mt=Math.sqrt(C)):(wt=gt,ct=Ot,Mt=Math.sqrt(C/2))}return new ut(wt/Mt,ct/Mt)}const P=[];for(let j=0,rt=H.length,D=rt-1,wt=j+1;j<rt;j++,D++,wt++)D===rt&&(D=0),wt===rt&&(wt=0),P[j]=N(H[j],H[D],H[wt]);const U=[];let z,k=P.concat();for(let j=0,rt=T.length;j<rt;j++){const D=T[j];z=[];for(let wt=0,ct=D.length,Mt=ct-1,gt=wt+1;wt<ct;wt++,Mt++,gt++)Mt===ct&&(Mt=0),gt===ct&&(gt=0),z[wt]=N(D[wt],D[Mt],D[gt]);U.push(z),k=k.concat(z)}for(let j=0;j<x;j++){const rt=j/x,D=f*Math.cos(rt*Math.PI/2),wt=m*Math.sin(rt*Math.PI/2)+_;for(let ct=0,Mt=H.length;ct<Mt;ct++){const gt=G(H[ct],P[ct],wt);K(gt.x,gt.y,-D)}for(let ct=0,Mt=T.length;ct<Mt;ct++){const gt=T[ct];z=U[ct];for(let Ot=0,St=gt.length;Ot<St;Ot++){const F=G(gt[Ot],z[Ot],wt);K(F.x,F.y,-D)}}}const $=m+_;for(let j=0;j<X;j++){const rt=d?G(y[j],k[j],$):y[j];v?(b.copy(S.normals[0]).multiplyScalar(rt.x),E.copy(S.binormals[0]).multiplyScalar(rt.y),A.copy(g[0]).add(b).add(E),K(A.x,A.y,A.z)):K(rt.x,rt.y,0)}for(let j=1;j<=u;j++)for(let rt=0;rt<X;rt++){const D=d?G(y[rt],k[rt],$):y[rt];v?(b.copy(S.normals[j]).multiplyScalar(D.x),E.copy(S.binormals[j]).multiplyScalar(D.y),A.copy(g[j]).add(b).add(E),K(A.x,A.y,A.z)):K(D.x,D.y,h/u*j)}for(let j=x-1;j>=0;j--){const rt=j/x,D=f*Math.cos(rt*Math.PI/2),wt=m*Math.sin(rt*Math.PI/2)+_;for(let ct=0,Mt=H.length;ct<Mt;ct++){const gt=G(H[ct],P[ct],wt);K(gt.x,gt.y,h+D)}for(let ct=0,Mt=T.length;ct<Mt;ct++){const gt=T[ct];z=U[ct];for(let Ot=0,St=gt.length;Ot<St;Ot++){const F=G(gt[Ot],z[Ot],wt);v?K(F.x,F.y+g[u-1].y,g[u-1].x+D):K(F.x,F.y,h+D)}}}V(),W();function V(){const j=s.length/3;if(d){let rt=0,D=X*rt;for(let wt=0;wt<R;wt++){const ct=B[wt];lt(ct[2]+D,ct[1]+D,ct[0]+D)}rt=u+x*2,D=X*rt;for(let wt=0;wt<R;wt++){const ct=B[wt];lt(ct[0]+D,ct[1]+D,ct[2]+D)}}else{for(let rt=0;rt<R;rt++){const D=B[rt];lt(D[2],D[1],D[0])}for(let rt=0;rt<R;rt++){const D=B[rt];lt(D[0]+X*u,D[1]+X*u,D[2]+X*u)}}n.addGroup(j,s.length/3-j,0)}function W(){const j=s.length/3;let rt=0;tt(H,rt),rt+=H.length;for(let D=0,wt=T.length;D<wt;D++){const ct=T[D];tt(ct,rt),rt+=ct.length}n.addGroup(j,s.length/3-j,1)}function tt(j,rt){let D=j.length;for(;--D>=0;){const wt=D;let ct=D-1;ct<0&&(ct=j.length-1);for(let Mt=0,gt=u+x*2;Mt<gt;Mt++){const Ot=X*Mt,St=X*(Mt+1),F=rt+wt+Ot,C=rt+ct+Ot,Q=rt+ct+St,ot=rt+wt+St;pt(F,C,Q,ot)}}}function K(j,rt,D){l.push(j),l.push(rt),l.push(D)}function lt(j,rt,D){at(j),at(rt),at(D);const wt=s.length/3,ct=M.generateTopUV(n,s,wt-3,wt-2,wt-1);et(ct[0]),et(ct[1]),et(ct[2])}function pt(j,rt,D,wt){at(j),at(rt),at(wt),at(rt),at(D),at(wt);const ct=s.length/3,Mt=M.generateSideWallUV(n,s,ct-6,ct-3,ct-2,ct-1);et(Mt[0]),et(Mt[1]),et(Mt[3]),et(Mt[1]),et(Mt[2]),et(Mt[3])}function at(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function et(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Cf(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new br[s.type]().fromJSON(s)),new Tr(n,t.options)}}const Rf={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new ut(r,o),new ut(a,l),new ut(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],_=t[r*3],x=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ut(o,1-l),new ut(c,1-h),new ut(d,1-m),new ut(_,1-p)]:[new ut(a,1-l),new ut(u,1-h),new ut(f,1-m),new ut(x,1-p)]}};function Cf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ua extends Da{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ua(t.radius,t.detail)}}class mn extends le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,f=[],m=[],_=[],x=[];for(let p=0;p<u;p++){const M=p*d-o;for(let g=0;g<c;g++){const v=g*h-r;m.push(v,-M,0),_.push(0,0,1),x.push(g/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const g=M+c*p,v=M+c*(p+1),S=M+1+c*(p+1),E=M+1+c*p;f.push(g,v,E),f.push(v,S,E)}this.setIndex(f),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ir extends le{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let h=t;const d=(e-t)/s,f=new I,m=new ut;for(let _=0;_<=s;_++){for(let x=0;x<=n;x++){const p=r+x/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,u.push(m.x,m.y)}h+=d}for(let _=0;_<s;_++){const x=_*(n+1);for(let p=0;p<n;p++){const M=p+x,g=M,v=M+n+1,S=M+n+2,E=M+1;a.push(g,v,E),a.push(v,S,E)}}this.setIndex(a),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ir(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Na extends le{constructor(t=new di([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Nt(s,3)),this.setAttribute("normal",new Nt(r,3)),this.setAttribute("uv",new Nt(o,2));function c(u){const h=s.length/3,d=u.extractPoints(e);let f=d.shape;const m=d.holes;Rn.isClockWise(f)===!1&&(f=f.reverse());for(let x=0,p=m.length;x<p;x++){const M=m[x];Rn.isClockWise(M)===!0&&(m[x]=M.reverse())}const _=Rn.triangulateShape(f,m);for(let x=0,p=m.length;x<p;x++){const M=m[x];f=f.concat(M)}for(let x=0,p=f.length;x<p;x++){const M=f[x];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let x=0,p=_.length;x<p;x++){const M=_[x],g=M[0]+h,v=M[1]+h,S=M[2]+h;n.push(g,v,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Pf(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new Na(n,t.curveSegments)}}function Pf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class nn extends le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new I,d=new I,f=[],m=[],_=[],x=[];for(let p=0;p<=n;p++){const M=[],g=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){const E=S/e;h.x=-t*Math.cos(s+E*r)*Math.sin(o+g*a),h.y=t*Math.cos(o+g*a),h.z=t*Math.sin(s+E*r)*Math.sin(o+g*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),x.push(E+v,1-g),M.push(c++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const g=u[p][M+1],v=u[p][M],S=u[p+1][M],E=u[p+1][M+1];(p!==0||o>0)&&f.push(g,v,E),(p!==n-1||l<Math.PI)&&f.push(v,S,E)}this.setIndex(f),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ss extends le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new I,h=new I,d=new I;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){const _=m/s*r,x=f/n*Math.PI*2;h.x=(t+e*Math.cos(x))*Math.cos(_),h.y=(t+e*Math.cos(x))*Math.sin(_),h.z=e*Math.sin(x),a.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){const _=(s+1)*f+m-1,x=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,M=(s+1)*f+m;o.push(_,x,M),o.push(x,p,M)}this.setIndex(o),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ss(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Fa extends le{constructor(t=new Kl(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,l=new I,c=new ut;let u=new I;const h=[],d=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Nt(h,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(f,2));function _(){for(let g=0;g<e;g++)x(g);x(r===!1?e:0),M(),p()}function x(g){u=t.getPointAt(g/e,u);const v=o.normals[g],S=o.binormals[g];for(let E=0;E<=s;E++){const b=E/s*Math.PI*2,A=Math.sin(b),w=-Math.cos(b);l.x=w*v.x+A*S.x,l.y=w*v.y+A*S.y,l.z=w*v.z+A*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let g=1;g<=e;g++)for(let v=1;v<=s;v++){const S=(s+1)*(g-1)+(v-1),E=(s+1)*g+(v-1),b=(s+1)*g+v,A=(s+1)*(g-1)+v;m.push(S,E,A),m.push(E,b,A)}}function M(){for(let g=0;g<=e;g++)for(let v=0;v<=s;v++)c.x=g/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Fa(new br[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class fe extends zs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Lf extends zs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class If extends zs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Mc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Df{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null}}}const Uf=new Df;class Oa{constructor(t){this.manager=t!==void 0?t:Uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Oa.DEFAULT_MATERIAL_NAME="__DEFAULT";class Nf extends Oa{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Mc.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=Ls("img");function l(){u(),Mc.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class nh extends Oa{constructor(t){super(t)}load(t,e,n,s){const r=new Te,o=new Nf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class za extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ff extends za{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ao=new ce,yc=new I,Sc=new I;class ih{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pa,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;yc.setFromMatrixPosition(t.matrixWorld),e.position.copy(yc),Sc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sc),e.updateMatrixWorld(),ao.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ao),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ao)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const wc=new ce,_s=new I,co=new I;class Of extends ih{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_s.setFromMatrixPosition(t.matrixWorld),n.position.copy(_s),co.copy(n.position),co.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(co),n.updateMatrixWorld(),s.makeTranslation(-_s.x,-_s.y,-_s.z),wc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wc)}}class zf extends za{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Of}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class sh extends Wl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Bf extends ih{constructor(){super(new sh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kf extends za{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Bf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Hf extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Vf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ec(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ec();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ec(){return performance.now()}function bc(i,t,e,n){const s=Gf(n);switch(e){case Rl:return i*t;case Pl:return i*t;case Ll:return i*t*2;case Ea:return i*t/s.components*s.byteLength;case ba:return i*t/s.components*s.byteLength;case Il:return i*t*2/s.components*s.byteLength;case Ta:return i*t*2/s.components*s.byteLength;case Cl:return i*t*3/s.components*s.byteLength;case Qe:return i*t*4/s.components*s.byteLength;case Aa:return i*t*4/s.components*s.byteLength;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xr:case _r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:case Vo:return Math.max(i,16)*Math.max(t,8)/4;case Bo:case Ho:return Math.max(i,8)*Math.max(t,8)/2;case Go:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ta:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ea:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case na:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ia:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ra:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vr:case oa:case aa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dl:case ca:return Math.ceil(i/4)*Math.ceil(t/4)*8;case la:case ha:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gf(i){switch(i){case Ln:case bl:return{byteLength:1,components:1};case Cs:case Tl:case Fs:return{byteLength:2,components:1};case Sa:case wa:return{byteLength:2,components:4};case gi:case ya:case pn:return{byteLength:4,components:1};case Al:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ma}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ma);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function rh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wf(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){const m=h[d],_=h[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){const _=h[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qf=`#ifdef USE_ALPHAHASH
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
#endif`,$f=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kf=`#ifdef USE_AOMAP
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
#endif`,jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qf=`#ifdef USE_BATCHING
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
#endif`,td=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ed=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,id=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sd=`#ifdef USE_IRIDESCENCE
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
#endif`,rd=`#ifdef USE_BUMPMAP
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
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pd=`#define PI 3.141592653589793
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
} // validated`,md=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gd=`vec3 transformedNormal = objectNormal;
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
#endif`,xd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_d=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Md=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wd=`#ifdef USE_ENVMAP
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
#endif`,Ed=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bd=`#ifdef USE_ENVMAP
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
#endif`,Td=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ad=`#ifdef USE_ENVMAP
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
#endif`,Rd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ld=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Id=`#ifdef USE_GRADIENTMAP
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
}`,Dd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ud=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fd=`uniform bool receiveShadow;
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
#endif`,Od=`#ifdef USE_ENVMAP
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
#endif`,zd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vd=`PhysicalMaterial material;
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
#endif`,Gd=`struct PhysicalMaterial {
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
}`,Wd=`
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
#endif`,Xd=`#if defined( RE_IndirectDiffuse )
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
#endif`,qd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$d=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tp=`#if defined( USE_POINTS_UV )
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
#endif`,ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ip=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,op=`#ifdef USE_MORPHTARGETS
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
#endif`,ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dp=`#ifdef USE_NORMALMAP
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
#endif`,pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ep=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cp=`float getShadowMask() {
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
}`,Pp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lp=`#ifdef USE_SKINNING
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
#endif`,Ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Up=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Op=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zp=`#ifdef USE_TRANSMISSION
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
#endif`,Bp=`#ifdef USE_TRANSMISSION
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xp=`uniform sampler2D t2D;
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`#include <common>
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
}`,Kp=`#if DEPTH_PACKING == 3200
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
}`,jp=`#define DISTANCE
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
}`,Qp=`#define DISTANCE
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`uniform float scale;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,rm=`uniform vec3 diffuse;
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
}`,om=`#define LAMBERT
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
}`,am=`#define LAMBERT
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
}`,cm=`#define MATCAP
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
}`,lm=`#define MATCAP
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
}`,hm=`#define NORMAL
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
}`,um=`#define NORMAL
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
}`,fm=`#define PHONG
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
}`,dm=`#define PHONG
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
}`,pm=`#define STANDARD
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
}`,mm=`#define STANDARD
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
}`,gm=`#define TOON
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
}`,xm=`#define TOON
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
}`,_m=`uniform float size;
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
}`,vm=`uniform vec3 diffuse;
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
}`,Mm=`#include <common>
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
}`,ym=`uniform vec3 color;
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
}`,Sm=`uniform float rotation;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Xf,alphahash_pars_fragment:qf,alphamap_fragment:$f,alphamap_pars_fragment:Yf,alphatest_fragment:Zf,alphatest_pars_fragment:Jf,aomap_fragment:Kf,aomap_pars_fragment:jf,batching_pars_vertex:Qf,batching_vertex:td,begin_vertex:ed,beginnormal_vertex:nd,bsdfs:id,iridescence_fragment:sd,bumpmap_pars_fragment:rd,clipping_planes_fragment:od,clipping_planes_pars_fragment:ad,clipping_planes_pars_vertex:cd,clipping_planes_vertex:ld,color_fragment:hd,color_pars_fragment:ud,color_pars_vertex:fd,color_vertex:dd,common:pd,cube_uv_reflection_fragment:md,defaultnormal_vertex:gd,displacementmap_pars_vertex:xd,displacementmap_vertex:_d,emissivemap_fragment:vd,emissivemap_pars_fragment:Md,colorspace_fragment:yd,colorspace_pars_fragment:Sd,envmap_fragment:wd,envmap_common_pars_fragment:Ed,envmap_pars_fragment:bd,envmap_pars_vertex:Td,envmap_physical_pars_fragment:Od,envmap_vertex:Ad,fog_vertex:Rd,fog_pars_vertex:Cd,fog_fragment:Pd,fog_pars_fragment:Ld,gradientmap_pars_fragment:Id,lightmap_pars_fragment:Dd,lights_lambert_fragment:Ud,lights_lambert_pars_fragment:Nd,lights_pars_begin:Fd,lights_toon_fragment:zd,lights_toon_pars_fragment:Bd,lights_phong_fragment:kd,lights_phong_pars_fragment:Hd,lights_physical_fragment:Vd,lights_physical_pars_fragment:Gd,lights_fragment_begin:Wd,lights_fragment_maps:Xd,lights_fragment_end:qd,logdepthbuf_fragment:$d,logdepthbuf_pars_fragment:Yd,logdepthbuf_pars_vertex:Zd,logdepthbuf_vertex:Jd,map_fragment:Kd,map_pars_fragment:jd,map_particle_fragment:Qd,map_particle_pars_fragment:tp,metalnessmap_fragment:ep,metalnessmap_pars_fragment:np,morphinstance_vertex:ip,morphcolor_vertex:sp,morphnormal_vertex:rp,morphtarget_pars_vertex:op,morphtarget_vertex:ap,normal_fragment_begin:cp,normal_fragment_maps:lp,normal_pars_fragment:hp,normal_pars_vertex:up,normal_vertex:fp,normalmap_pars_fragment:dp,clearcoat_normal_fragment_begin:pp,clearcoat_normal_fragment_maps:mp,clearcoat_pars_fragment:gp,iridescence_pars_fragment:xp,opaque_fragment:_p,packing:vp,premultiplied_alpha_fragment:Mp,project_vertex:yp,dithering_fragment:Sp,dithering_pars_fragment:wp,roughnessmap_fragment:Ep,roughnessmap_pars_fragment:bp,shadowmap_pars_fragment:Tp,shadowmap_pars_vertex:Ap,shadowmap_vertex:Rp,shadowmask_pars_fragment:Cp,skinbase_vertex:Pp,skinning_pars_vertex:Lp,skinning_vertex:Ip,skinnormal_vertex:Dp,specularmap_fragment:Up,specularmap_pars_fragment:Np,tonemapping_fragment:Fp,tonemapping_pars_fragment:Op,transmission_fragment:zp,transmission_pars_fragment:Bp,uv_pars_fragment:kp,uv_pars_vertex:Hp,uv_vertex:Vp,worldpos_vertex:Gp,background_vert:Wp,background_frag:Xp,backgroundCube_vert:qp,backgroundCube_frag:$p,cube_vert:Yp,cube_frag:Zp,depth_vert:Jp,depth_frag:Kp,distanceRGBA_vert:jp,distanceRGBA_frag:Qp,equirect_vert:tm,equirect_frag:em,linedashed_vert:nm,linedashed_frag:im,meshbasic_vert:sm,meshbasic_frag:rm,meshlambert_vert:om,meshlambert_frag:am,meshmatcap_vert:cm,meshmatcap_frag:lm,meshnormal_vert:hm,meshnormal_frag:um,meshphong_vert:fm,meshphong_frag:dm,meshphysical_vert:pm,meshphysical_frag:mm,meshtoon_vert:gm,meshtoon_frag:xm,points_vert:_m,points_frag:vm,shadow_vert:Mm,shadow_frag:ym,sprite_vert:Sm,sprite_frag:wm},Tt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},un={basic:{uniforms:Fe([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Fe([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Fe([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Fe([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Fe([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Fe([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Fe([Tt.points,Tt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Fe([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Fe([Tt.common,Tt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Fe([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Fe([Tt.sprite,Tt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Fe([Tt.common,Tt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Fe([Tt.lights,Tt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};un.physical={uniforms:Fe([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const cr={r:0,b:0,g:0},ii=new Ye,Em=new ce;function bm(i,t,e,n,s,r,o){const a=new Bt(0);let l=r===!0?0:1,c,u,h=null,d=0,f=null;function m(g){let v=g.isScene===!0?g.background:null;return v&&v.isTexture&&(v=(g.backgroundBlurriness>0?e:t).get(v)),v}function _(g){let v=!1;const S=m(g);S===null?p(a,l):S&&S.isColor&&(p(S,1),v=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(g,v){const S=m(v);S&&(S.isCubeTexture||S.mapping===Rr)?(u===void 0&&(u=new $t(new Be(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:is(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ii.copy(v.backgroundRotation),ii.x*=-1,ii.y*=-1,ii.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Em.makeRotationFromEuler(ii)),u.material.toneMapped=ne.getTransfer(S.colorSpace)!==oe,(h!==S||d!==S.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=S,d=S.version,f=i.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new $t(new mn(2,2),new In({name:"BackgroundMaterial",uniforms:is(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ne.getTransfer(S.colorSpace)!==oe,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,f=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function p(g,v){g.getRGB(cr,Gl(i)),n.buffers.color.setClear(cr.r,cr.g,cr.b,v,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(g,v=1){a.set(g),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,p(a,l)},render:_,addToRenderList:x,dispose:M}}function Tm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(y,T,O,B,H){let G=!1;const X=h(B,O,T);r!==X&&(r=X,c(r.object)),G=f(y,B,O,H),G&&m(y,B,O,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,v(y,T,O,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,T,O){const B=O.wireframe===!0;let H=n[y.id];H===void 0&&(H={},n[y.id]=H);let G=H[T.id];G===void 0&&(G={},H[T.id]=G);let X=G[B];return X===void 0&&(X=d(l()),G[B]=X),X}function d(y){const T=[],O=[],B=[];for(let H=0;H<e;H++)T[H]=0,O[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:O,attributeDivisors:B,object:y,attributes:{},index:null}}function f(y,T,O,B){const H=r.attributes,G=T.attributes;let X=0;const R=O.getAttributes();for(const N in R)if(R[N].location>=0){const U=H[N];let z=G[N];if(z===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(z=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(z=y.instanceColor)),U===void 0||U.attribute!==z||z&&U.data!==z.data)return!0;X++}return r.attributesNum!==X||r.index!==B}function m(y,T,O,B){const H={},G=T.attributes;let X=0;const R=O.getAttributes();for(const N in R)if(R[N].location>=0){let U=G[N];U===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(U=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(U=y.instanceColor));const z={};z.attribute=U,U&&U.data&&(z.data=U.data),H[N]=z,X++}r.attributes=H,r.attributesNum=X,r.index=B}function _(){const y=r.newAttributes;for(let T=0,O=y.length;T<O;T++)y[T]=0}function x(y){p(y,0)}function p(y,T){const O=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;O[y]=1,B[y]===0&&(i.enableVertexAttribArray(y),B[y]=1),H[y]!==T&&(i.vertexAttribDivisor(y,T),H[y]=T)}function M(){const y=r.newAttributes,T=r.enabledAttributes;for(let O=0,B=T.length;O<B;O++)T[O]!==y[O]&&(i.disableVertexAttribArray(O),T[O]=0)}function g(y,T,O,B,H,G,X){X===!0?i.vertexAttribIPointer(y,T,O,H,G):i.vertexAttribPointer(y,T,O,B,H,G)}function v(y,T,O,B){_();const H=B.attributes,G=O.getAttributes(),X=T.defaultAttributeValues;for(const R in G){const N=G[R];if(N.location>=0){let P=H[R];if(P===void 0&&(R==="instanceMatrix"&&y.instanceMatrix&&(P=y.instanceMatrix),R==="instanceColor"&&y.instanceColor&&(P=y.instanceColor)),P!==void 0){const U=P.normalized,z=P.itemSize,k=t.get(P);if(k===void 0)continue;const $=k.buffer,V=k.type,W=k.bytesPerElement,tt=V===i.INT||V===i.UNSIGNED_INT||P.gpuType===ya;if(P.isInterleavedBufferAttribute){const K=P.data,lt=K.stride,pt=P.offset;if(K.isInstancedInterleavedBuffer){for(let at=0;at<N.locationSize;at++)p(N.location+at,K.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let at=0;at<N.locationSize;at++)x(N.location+at);i.bindBuffer(i.ARRAY_BUFFER,$);for(let at=0;at<N.locationSize;at++)g(N.location+at,z/N.locationSize,V,U,lt*W,(pt+z/N.locationSize*at)*W,tt)}else{if(P.isInstancedBufferAttribute){for(let K=0;K<N.locationSize;K++)p(N.location+K,P.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let K=0;K<N.locationSize;K++)x(N.location+K);i.bindBuffer(i.ARRAY_BUFFER,$);for(let K=0;K<N.locationSize;K++)g(N.location+K,z/N.locationSize,V,U,z*W,z/N.locationSize*K*W,tt)}}else if(X!==void 0){const U=X[R];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(N.location,U);break;case 3:i.vertexAttrib3fv(N.location,U);break;case 4:i.vertexAttrib4fv(N.location,U);break;default:i.vertexAttrib1fv(N.location,U)}}}}M()}function S(){A();for(const y in n){const T=n[y];for(const O in T){const B=T[O];for(const H in B)u(B[H].object),delete B[H];delete T[O]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;const T=n[y.id];for(const O in T){const B=T[O];for(const H in B)u(B[H].object),delete B[H];delete T[O]}delete n[y.id]}function b(y){for(const T in n){const O=n[T];if(O[y.id]===void 0)continue;const B=O[y.id];for(const H in B)u(B[H].object),delete B[H];delete O[y.id]}}function A(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:x,disableUnusedAttributes:M}}function Am(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_]*d[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Rm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Qe&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const A=b===Fs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Ln&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==pn&&!A)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:M,maxVaryings:g,maxFragmentUniforms:v,vertexTextures:S,maxSamples:E}}function Cm(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Hn,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const m=h.clippingPlanes,_=h.clipIntersection,x=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!x)r?u(null):c();else{const M=r?0:n,g=M*4;let v=p.clippingState||null;l.value=v,v=u(m,d,g,f);for(let S=0;S!==g;++S)v[S]=e[S];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,m){const _=h!==null?h.length:0;let x=null;if(_!==0){if(x=l.value,m!==!0||x===null){const p=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(x===null||x.length<p)&&(x=new Float32Array(p));for(let g=0,v=f;g!==_;++g,v+=4)o.copy(h[g]).applyMatrix4(M,a),o.normal.toArray(x,v),x[v+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}function Pm(i){let t=new WeakMap;function e(o,a){return a===Fo?o.mapping=Ki:a===Oo&&(o.mapping=ji),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Fo||a===Oo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Zu(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const qi=4,Tc=[.125,.215,.35,.446,.526,.582],hi=20,lo=new sh,Ac=new Bt;let ho=null,uo=0,fo=0,po=!1;const ai=(1+Math.sqrt(5))/2,Oi=1/ai,Rc=[new I(-ai,Oi,0),new I(ai,Oi,0),new I(-Oi,0,ai),new I(Oi,0,ai),new I(0,ai,-Oi),new I(0,ai,Oi),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class ma{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ho=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),fo=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ho,uo,fo),this._renderer.xr.enabled=po,t.scissorTest=!1,lr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ki||t.mapping===ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ho=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),fo=this._renderer.getActiveMipmapLevel(),po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:Fs,format:Qe,colorSpace:ns,depthBuffer:!1},s=Cc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lm(r)),this._blurMaterial=Im(r,t,e)}return s}_compileMaterial(t){const e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,lo)}_sceneToCubeUV(t,e,n,s){const a=new qe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Ac),u.toneMapping=qn,u.autoClear=!1;const f=new Tn({name:"PMREM.Background",side:Ie,depthWrite:!1,depthTest:!1}),m=new $t(new Be,f);let _=!1;const x=t.background;x?x.isColor&&(f.color.copy(x),t.background=null,_=!0):(f.color.copy(Ac),_=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const g=this._cubeSize;lr(s,M*g,p>2?g:0,g,g),u.setRenderTarget(s),_&&u.render(m,a),u.render(t,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ki||t.mapping===ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;lr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,lo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rc[(s-r-1)%Rc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new $t(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*hi-1),_=r/m,x=isFinite(r)?1+Math.floor(u*_):hi;x>hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${hi}`);const p=[];let M=0;for(let b=0;b<hi;++b){const A=b/_,w=Math.exp(-A*A/2);p.push(w),b===0?M+=w:b<x&&(M+=2*w)}for(let b=0;b<p.length;b++)p[b]=p[b]/M;d.envMap.value=t.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:g}=this;d.dTheta.value=m,d.mipInt.value=g-n;const v=this._sizeLods[s],S=3*v*(s>g-qi?s-g+qi:0),E=4*(this._cubeSize-v);lr(e,S,E,3*v,2*v),l.setRenderTarget(e),l.render(h,lo)}}function Lm(i){const t=[],e=[],n=[];let s=i;const r=i-qi+1+Tc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-qi?l=Tc[o-i+qi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,_=3,x=2,p=1,M=new Float32Array(_*m*f),g=new Float32Array(x*m*f),v=new Float32Array(p*m*f);for(let E=0;E<f;E++){const b=E%3*2/3-1,A=E>2?0:-1,w=[b,A,0,b+2/3,A,0,b+2/3,A+1,0,b,A,0,b+2/3,A+1,0,b,A+1,0];M.set(w,_*m*E),g.set(d,x*m*E);const y=[E,E,E,E,E,E];v.set(y,p*m*E)}const S=new le;S.setAttribute("position",new tn(M,_)),S.setAttribute("uv",new tn(g,x)),S.setAttribute("faceIndex",new tn(v,p)),t.push(S),s>qi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Cc(i,t,e){const n=new xi(i,t,e);return n.texture.mapping=Rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Im(i,t,e){const n=new Float32Array(hi),s=new I(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ba(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Pc(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ba(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Lc(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ba(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Ba(){return`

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
	`}function Dm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Fo||l===Oo,u=l===Ki||l===ji;if(c||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ma(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new ma(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Um(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Gi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Nm(i,t,e,n){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(h){const d=[],f=h.index,m=h.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let g=0,v=M.length;g<v;g+=3){const S=M[g+0],E=M[g+1],b=M[g+2];d.push(S,E,E,b,b,S)}}else if(m!==void 0){const M=m.array;_=m.version;for(let g=0,v=M.length/3-1;g<v;g+=3){const S=g+0,E=g+1,b=g+2;d.push(S,E,E,b,b,S)}}else return;const x=new(Fl(d)?Vl:Hl)(d,1);x.version=_;const p=r.get(h);p&&t.remove(p),r.set(h,x)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Fm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function u(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let x=0;for(let p=0;p<m;p++)x+=f[p];e.update(x,n,1)}function h(d,f,m,_){if(m===0)return;const x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*_[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Om(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function zm(i,t,e){const n=new WeakMap,s=new ae;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let y=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],g=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),x===!0&&(v=3);let S=a.attributes.position.count*v,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const b=new Float32Array(S*E*4*h),A=new zl(b,S,E,h);A.type=pn,A.needsUpdate=!0;const w=v*4;for(let T=0;T<h;T++){const O=p[T],B=M[T],H=g[T],G=S*E*4*T;for(let X=0;X<O.count;X++){const R=X*w;m===!0&&(s.fromBufferAttribute(O,X),b[G+R+0]=s.x,b[G+R+1]=s.y,b[G+R+2]=s.z,b[G+R+3]=0),_===!0&&(s.fromBufferAttribute(B,X),b[G+R+4]=s.x,b[G+R+5]=s.y,b[G+R+6]=s.z,b[G+R+7]=0),x===!0&&(s.fromBufferAttribute(H,X),b[G+R+8]=s.x,b[G+R+9]=s.y,b[G+R+10]=s.z,b[G+R+11]=H.itemSize===4?s.w:1)}}d={count:h,texture:A,size:new ut(S,E)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Bm(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const oh=new Te,Ic=new $l(1,1),ah=new zl,ch=new Du,lh=new Xl,Dc=[],Uc=[],Nc=new Float32Array(16),Fc=new Float32Array(9),Oc=new Float32Array(4);function os(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Dc[s];if(r===void 0&&(r=new Float32Array(s),Dc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Dr(i,t){let e=Uc[t];e===void 0&&(e=new Int32Array(t),Uc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function km(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function Vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function Gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function Wm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,n))return;Oc.set(n),i.uniformMatrix2fv(this.addr,!1,Oc),Se(e,n)}}function Xm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,n))return;Fc.set(n),i.uniformMatrix3fv(this.addr,!1,Fc),Se(e,n)}}function qm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,n))return;Nc.set(n),i.uniformMatrix4fv(this.addr,!1,Nc),Se(e,n)}}function $m(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function Zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function Jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function Km(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function Qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function t0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function e0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ic.compareFunction=Nl,r=Ic):r=oh,e.setTexture2D(t||r,s)}function n0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ch,s)}function i0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||lh,s)}function s0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ah,s)}function r0(i){switch(i){case 5126:return km;case 35664:return Hm;case 35665:return Vm;case 35666:return Gm;case 35674:return Wm;case 35675:return Xm;case 35676:return qm;case 5124:case 35670:return $m;case 35667:case 35671:return Ym;case 35668:case 35672:return Zm;case 35669:case 35673:return Jm;case 5125:return Km;case 36294:return jm;case 36295:return Qm;case 36296:return t0;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return s0}}function o0(i,t){i.uniform1fv(this.addr,t)}function a0(i,t){const e=os(t,this.size,2);i.uniform2fv(this.addr,e)}function c0(i,t){const e=os(t,this.size,3);i.uniform3fv(this.addr,e)}function l0(i,t){const e=os(t,this.size,4);i.uniform4fv(this.addr,e)}function h0(i,t){const e=os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function u0(i,t){const e=os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function f0(i,t){const e=os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function d0(i,t){i.uniform1iv(this.addr,t)}function p0(i,t){i.uniform2iv(this.addr,t)}function m0(i,t){i.uniform3iv(this.addr,t)}function g0(i,t){i.uniform4iv(this.addr,t)}function x0(i,t){i.uniform1uiv(this.addr,t)}function _0(i,t){i.uniform2uiv(this.addr,t)}function v0(i,t){i.uniform3uiv(this.addr,t)}function M0(i,t){i.uniform4uiv(this.addr,t)}function y0(i,t,e){const n=this.cache,s=t.length,r=Dr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||oh,r[o])}function S0(i,t,e){const n=this.cache,s=t.length,r=Dr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ch,r[o])}function w0(i,t,e){const n=this.cache,s=t.length,r=Dr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||lh,r[o])}function E0(i,t,e){const n=this.cache,s=t.length,r=Dr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ah,r[o])}function b0(i){switch(i){case 5126:return o0;case 35664:return a0;case 35665:return c0;case 35666:return l0;case 35674:return h0;case 35675:return u0;case 35676:return f0;case 5124:case 35670:return d0;case 35667:case 35671:return p0;case 35668:case 35672:return m0;case 35669:case 35673:return g0;case 5125:return x0;case 36294:return _0;case 36295:return v0;case 36296:return M0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return S0;case 35680:case 36300:case 36308:case 36293:return w0;case 36289:case 36303:case 36311:case 36292:return E0}}class T0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=r0(e.type)}}class A0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b0(e.type)}}class R0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const mo=/(\w+)(\])?(\[|\.)?/g;function zc(i,t){i.seq.push(t),i.map[t.id]=t}function C0(i,t,e){const n=i.name,s=n.length;for(mo.lastIndex=0;;){const r=mo.exec(n),o=mo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){zc(e,c===void 0?new T0(a,i,t):new A0(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new R0(a),zc(e,h)),e=h}}}class Mr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);C0(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Bc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const P0=37297;let L0=0;function I0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const kc=new qt;function D0(i){ne._getMatrix(kc,ne.workingColorSpace,i);const t=`mat3( ${kc.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case wr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+I0(i.getShaderSource(t),o)}else return s}function U0(i,t){const e=D0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function N0(i,t){let e;switch(t){case Xh:e="Linear";break;case qh:e="Reinhard";break;case $h:e="Cineon";break;case Yh:e="ACESFilmic";break;case Jh:e="AgX";break;case wl:e="Neutral";break;case Zh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const hr=new I;function F0(){ne.getLuminanceCoefficients(hr);const i=hr.x.toFixed(4),t=hr.y.toFixed(4),e=hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function z0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function B0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ys(i){return i!==""}function Vc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const k0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ga(i){return i.replace(k0,V0)}const H0=new Map;function V0(i,t){let e=Yt[t];if(e===void 0){const n=H0.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ga(e)}const G0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wc(i){return i.replace(G0,W0)}function W0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function X0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ml?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===yl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(t="SHADOWMAP_TYPE_VSM"),t}function q0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ki:case ji:t="ENVMAP_TYPE_CUBE";break;case Rr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ji:t="ENVMAP_MODE_REFRACTION";break}return t}function Y0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sl:t="ENVMAP_BLENDING_MULTIPLY";break;case Gh:t="ENVMAP_BLENDING_MIX";break;case Wh:t="ENVMAP_BLENDING_ADD";break}return t}function Z0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function J0(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=X0(e),c=q0(e),u=$0(e),h=Y0(e),d=Z0(e),f=O0(e),m=z0(r),_=s.createProgram();let x,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ys).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ys).join(`
`),p.length>0&&(p+=`
`)):(x=[Xc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),p=[Xc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==qn?N0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,U0("linearToOutputTexel",e.outputColorSpace),F0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ys).join(`
`)),o=ga(o),o=Vc(o,e),o=Gc(o,e),a=ga(a),a=Vc(a,e),a=Gc(a,e),o=Wc(o),a=Wc(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Ya?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ya?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const g=M+x+o,v=M+p+a,S=Bc(s,s.VERTEX_SHADER,g),E=Bc(s,s.FRAGMENT_SHADER,v);s.attachShader(_,S),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(T){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(_).trim(),B=s.getShaderInfoLog(S).trim(),H=s.getShaderInfoLog(E).trim();let G=!0,X=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,E);else{const R=Hc(s,S,"vertex"),N=Hc(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+R+`
`+N)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(B===""||H==="")&&(X=!1);X&&(T.diagnostics={runnable:G,programLog:O,vertexShader:{log:B,prefix:x},fragmentShader:{log:H,prefix:p}})}s.deleteShader(S),s.deleteShader(E),A=new Mr(s,_),w=B0(s,_)}let A;this.getUniforms=function(){return A===void 0&&b(this),A};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,P0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=L0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=E,this}let K0=0;class j0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Q0(t),e.set(t,n)),n}}class Q0{constructor(t){this.id=K0++,this.code=t,this.usedTimes=0}}function tg(i,t,e,n,s,r,o){const a=new Bl,l=new j0,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function x(w,y,T,O,B){const H=O.fog,G=B.geometry,X=w.isMeshStandardMaterial?O.environment:null,R=(w.isMeshStandardMaterial?e:t).get(w.envMap||X),N=R&&R.mapping===Rr?R.image.height:null,P=m[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const U=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,z=U!==void 0?U.length:0;let k=0;G.morphAttributes.position!==void 0&&(k=1),G.morphAttributes.normal!==void 0&&(k=2),G.morphAttributes.color!==void 0&&(k=3);let $,V,W,tt;if(P){const jt=un[P];$=jt.vertexShader,V=jt.fragmentShader}else $=w.vertexShader,V=w.fragmentShader,l.update(w),W=l.getVertexShaderID(w),tt=l.getFragmentShaderID(w);const K=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),pt=B.isInstancedMesh===!0,at=B.isBatchedMesh===!0,et=!!w.map,j=!!w.matcap,rt=!!R,D=!!w.aoMap,wt=!!w.lightMap,ct=!!w.bumpMap,Mt=!!w.normalMap,gt=!!w.displacementMap,Ot=!!w.emissiveMap,St=!!w.metalnessMap,F=!!w.roughnessMap,C=w.anisotropy>0,Q=w.clearcoat>0,ot=w.dispersion>0,dt=w.iridescence>0,ht=w.sheen>0,Ut=w.transmission>0,Et=C&&!!w.anisotropyMap,Ct=Q&&!!w.clearcoatMap,Jt=Q&&!!w.clearcoatNormalMap,Y=Q&&!!w.clearcoatRoughnessMap,mt=dt&&!!w.iridescenceMap,It=dt&&!!w.iridescenceThicknessMap,zt=ht&&!!w.sheenColorMap,At=ht&&!!w.sheenRoughnessMap,Vt=!!w.specularMap,Ft=!!w.specularColorMap,Kt=!!w.specularIntensityMap,q=Ut&&!!w.transmissionMap,vt=Ut&&!!w.thicknessMap,st=!!w.gradientMap,ft=!!w.alphaMap,xt=w.alphaTest>0,yt=!!w.alphaHash,Gt=!!w.extensions;let Qt=qn;w.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Qt=i.toneMapping);const pe={shaderID:P,shaderType:w.type,shaderName:w.name,vertexShader:$,fragmentShader:V,defines:w.defines,customVertexShaderID:W,customFragmentShaderID:tt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:at,batchingColor:at&&B._colorsTexture!==null,instancing:pt,instancingColor:pt&&B.instanceColor!==null,instancingMorph:pt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ns,alphaToCoverage:!!w.alphaToCoverage,map:et,matcap:j,envMap:rt,envMapMode:rt&&R.mapping,envMapCubeUVHeight:N,aoMap:D,lightMap:wt,bumpMap:ct,normalMap:Mt,displacementMap:d&&gt,emissiveMap:Ot,normalMapObjectSpace:Mt&&w.normalMapType===tu,normalMapTangentSpace:Mt&&w.normalMapType===Ul,metalnessMap:St,roughnessMap:F,anisotropy:C,anisotropyMap:Et,clearcoat:Q,clearcoatMap:Ct,clearcoatNormalMap:Jt,clearcoatRoughnessMap:Y,dispersion:ot,iridescence:dt,iridescenceMap:mt,iridescenceThicknessMap:It,sheen:ht,sheenColorMap:zt,sheenRoughnessMap:At,specularMap:Vt,specularColorMap:Ft,specularIntensityMap:Kt,transmission:Ut,transmissionMap:q,thicknessMap:vt,gradientMap:st,opaque:w.transparent===!1&&w.blending===$i&&w.alphaToCoverage===!1,alphaMap:ft,alphaTest:xt,alphaHash:yt,combine:w.combine,mapUv:et&&_(w.map.channel),aoMapUv:D&&_(w.aoMap.channel),lightMapUv:wt&&_(w.lightMap.channel),bumpMapUv:ct&&_(w.bumpMap.channel),normalMapUv:Mt&&_(w.normalMap.channel),displacementMapUv:gt&&_(w.displacementMap.channel),emissiveMapUv:Ot&&_(w.emissiveMap.channel),metalnessMapUv:St&&_(w.metalnessMap.channel),roughnessMapUv:F&&_(w.roughnessMap.channel),anisotropyMapUv:Et&&_(w.anisotropyMap.channel),clearcoatMapUv:Ct&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:It&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:At&&_(w.sheenRoughnessMap.channel),specularMapUv:Vt&&_(w.specularMap.channel),specularColorMapUv:Ft&&_(w.specularColorMap.channel),specularIntensityMapUv:Kt&&_(w.specularIntensityMap.channel),transmissionMapUv:q&&_(w.transmissionMap.channel),thicknessMapUv:vt&&_(w.thicknessMap.channel),alphaMapUv:ft&&_(w.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Mt||C),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!G.attributes.uv&&(et||ft),fog:!!H,useFog:w.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:lt,skinning:B.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:k,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qt,decodeVideoTexture:et&&w.map.isVideoTexture===!0&&ne.getTransfer(w.map.colorSpace)===oe,decodeVideoTextureEmissive:Ot&&w.emissiveMap.isVideoTexture===!0&&ne.getTransfer(w.emissiveMap.colorSpace)===oe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===xe,flipSided:w.side===Ie,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Gt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&w.extensions.multiDraw===!0||at)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return pe.vertexUv1s=c.has(1),pe.vertexUv2s=c.has(2),pe.vertexUv3s=c.has(3),c.clear(),pe}function p(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const T in w.defines)y.push(T),y.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(M(y,w),g(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function M(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function g(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){const y=m[w.type];let T;if(y){const O=un[y];T=Xu.clone(O.uniforms)}else T=w.uniforms;return T}function S(w,y){let T;for(let O=0,B=u.length;O<B;O++){const H=u[O];if(H.cacheKey===y){T=H,++T.usedTimes;break}}return T===void 0&&(T=new J0(i,y,w,r),u.push(T)),T}function E(w){if(--w.usedTimes===0){const y=u.indexOf(w);u[y]=u[u.length-1],u.pop(),w.destroy()}}function b(w){l.remove(w)}function A(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:v,acquireProgram:S,releaseProgram:E,releaseShaderCache:b,programs:u,dispose:A}}function eg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ng(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function qc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $c(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,f,m,_,x){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:_,group:x},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=_,p.group=x),t++,p}function a(h,d,f,m,_,x){const p=o(h,d,f,m,_,x);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(h,d,f,m,_,x){const p=o(h,d,f,m,_,x);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||ng),n.length>1&&n.sort(d||qc),s.length>1&&s.sort(d||qc)}function u(){for(let h=t,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function ig(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new $c,i.set(n,[o])):s>=r.length?(o=new $c,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function sg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Bt};break;case"SpotLight":e={position:new I,direction:new I,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function rg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let og=0;function ag(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cg(i){const t=new sg,e=rg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const s=new I,r=new ce,o=new ce;function a(c){let u=0,h=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,m=0,_=0,x=0,p=0,M=0,g=0,v=0,S=0,E=0,b=0;c.sort(ag);for(let w=0,y=c.length;w<y;w++){const T=c[w],O=T.color,B=T.intensity,H=T.distance,G=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=O.r*B,h+=O.g*B,d+=O.b*B;else if(T.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(T.sh.coefficients[X],B);b++}else if(T.isDirectionalLight){const X=t.get(T);if(X.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const R=T.shadow,N=e.get(T);N.shadowIntensity=R.intensity,N.shadowBias=R.bias,N.shadowNormalBias=R.normalBias,N.shadowRadius=R.radius,N.shadowMapSize=R.mapSize,n.directionalShadow[f]=N,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=T.shadow.matrix,M++}n.directional[f]=X,f++}else if(T.isSpotLight){const X=t.get(T);X.position.setFromMatrixPosition(T.matrixWorld),X.color.copy(O).multiplyScalar(B),X.distance=H,X.coneCos=Math.cos(T.angle),X.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),X.decay=T.decay,n.spot[_]=X;const R=T.shadow;if(T.map&&(n.spotLightMap[S]=T.map,S++,R.updateMatrices(T),T.castShadow&&E++),n.spotLightMatrix[_]=R.matrix,T.castShadow){const N=e.get(T);N.shadowIntensity=R.intensity,N.shadowBias=R.bias,N.shadowNormalBias=R.normalBias,N.shadowRadius=R.radius,N.shadowMapSize=R.mapSize,n.spotShadow[_]=N,n.spotShadowMap[_]=G,v++}_++}else if(T.isRectAreaLight){const X=t.get(T);X.color.copy(O).multiplyScalar(B),X.halfWidth.set(T.width*.5,0,0),X.halfHeight.set(0,T.height*.5,0),n.rectArea[x]=X,x++}else if(T.isPointLight){const X=t.get(T);if(X.color.copy(T.color).multiplyScalar(T.intensity),X.distance=T.distance,X.decay=T.decay,T.castShadow){const R=T.shadow,N=e.get(T);N.shadowIntensity=R.intensity,N.shadowBias=R.bias,N.shadowNormalBias=R.normalBias,N.shadowRadius=R.radius,N.shadowMapSize=R.mapSize,N.shadowCameraNear=R.camera.near,N.shadowCameraFar=R.camera.far,n.pointShadow[m]=N,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=T.shadow.matrix,g++}n.point[m]=X,m++}else if(T.isHemisphereLight){const X=t.get(T);X.skyColor.copy(T.color).multiplyScalar(B),X.groundColor.copy(T.groundColor).multiplyScalar(B),n.hemi[p]=X,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const A=n.hash;(A.directionalLength!==f||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==x||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==g||A.numSpotShadows!==v||A.numSpotMaps!==S||A.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=v+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=b,A.directionalLength=f,A.pointLength=m,A.spotLength=_,A.rectAreaLength=x,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=g,A.numSpotShadows=v,A.numSpotMaps=S,A.numLightProbes=b,n.version=og++)}function l(c,u){let h=0,d=0,f=0,m=0,_=0;const x=u.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const g=c[p];if(g.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),h++}else if(g.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(x),v.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),f++}else if(g.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(x),o.identity(),r.copy(g.matrixWorld),r.premultiply(x),o.extractRotation(r),v.halfWidth.set(g.width*.5,0,0),v.halfHeight.set(0,g.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(g.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(x),d++}else if(g.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(x),_++}}}return{setup:a,setupView:l,state:n}}function Yc(i){const t=new cg(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function lg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Yc(i),t.set(s,[a])):r>=o.length?(a=new Yc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ug=`uniform sampler2D shadow_pass;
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
}`;function fg(i,t,e){let n=new Pa;const s=new ut,r=new ut,o=new ae,a=new Lf({depthPacking:Qh}),l=new If,c={},u=e.maxTextureSize,h={[Pn]:Ie,[Ie]:Pn,[xe]:xe},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:hg,fragmentShader:ug}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new le;m.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new $t(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ml;let p=this.type;this.render=function(E,b,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;const w=i.getRenderTarget(),y=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Xn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const B=p!==wn&&this.type===wn,H=p===wn&&this.type!==wn;for(let G=0,X=E.length;G<X;G++){const R=E[G],N=R.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",R,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const P=N.getFrameExtents();if(s.multiply(P),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/P.x),s.x=r.x*P.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/P.y),s.y=r.y*P.y,N.mapSize.y=r.y)),N.map===null||B===!0||H===!0){const z=this.type!==wn?{minFilter:$e,magFilter:$e}:{};N.map!==null&&N.map.dispose(),N.map=new xi(s.x,s.y,z),N.map.texture.name=R.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();const U=N.getViewportCount();for(let z=0;z<U;z++){const k=N.getViewport(z);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),O.viewport(o),N.updateMatrices(R,z),n=N.getFrustum(),v(b,A,N.camera,R,this.type)}N.isPointLightShadow!==!0&&this.type===wn&&M(N,A),N.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(w,y,T)};function M(E,b){const A=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new xi(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(b,null,A,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(b,null,A,f,_,null)}function g(E,b,A,w){let y=null;const T=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)y=T;else if(y=A.isPointLight===!0?l:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const O=y.uuid,B=b.uuid;let H=c[O];H===void 0&&(H={},c[O]=H);let G=H[B];G===void 0&&(G=y.clone(),H[B]=G,b.addEventListener("dispose",S)),y=G}if(y.visible=b.visible,y.wireframe=b.wireframe,w===wn?y.side=b.shadowSide!==null?b.shadowSide:b.side:y.side=b.shadowSide!==null?b.shadowSide:h[b.side],y.alphaMap=b.alphaMap,y.alphaTest=b.alphaTest,y.map=b.map,y.clipShadows=b.clipShadows,y.clippingPlanes=b.clippingPlanes,y.clipIntersection=b.clipIntersection,y.displacementMap=b.displacementMap,y.displacementScale=b.displacementScale,y.displacementBias=b.displacementBias,y.wireframeLinewidth=b.wireframeLinewidth,y.linewidth=b.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const O=i.properties.get(y);O.light=A}return y}function v(E,b,A,w,y){if(E.visible===!1)return;if(E.layers.test(b.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===wn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const B=t.update(E),H=E.material;if(Array.isArray(H)){const G=B.groups;for(let X=0,R=G.length;X<R;X++){const N=G[X],P=H[N.materialIndex];if(P&&P.visible){const U=g(E,P,w,y);E.onBeforeShadow(i,E,b,A,B,U,N),i.renderBufferDirect(A,null,B,U,E,N),E.onAfterShadow(i,E,b,A,B,U,N)}}}else if(H.visible){const G=g(E,H,w,y);E.onBeforeShadow(i,E,b,A,B,G,null),i.renderBufferDirect(A,null,B,G,E,null),E.onAfterShadow(i,E,b,A,B,G,null)}}const O=E.children;for(let B=0,H=O.length;B<H;B++)v(O[B],b,A,w,y)}function S(E){E.target.removeEventListener("dispose",S);for(const A in c){const w=c[A],y=E.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const dg={[Co]:Po,[Lo]:Uo,[Io]:No,[Ji]:Do,[Po]:Co,[Uo]:Lo,[No]:Io,[Do]:Ji};function pg(i,t){function e(){let q=!1;const vt=new ae;let st=null;const ft=new ae(0,0,0,0);return{setMask:function(xt){st!==xt&&!q&&(i.colorMask(xt,xt,xt,xt),st=xt)},setLocked:function(xt){q=xt},setClear:function(xt,yt,Gt,Qt,pe){pe===!0&&(xt*=Qt,yt*=Qt,Gt*=Qt),vt.set(xt,yt,Gt,Qt),ft.equals(vt)===!1&&(i.clearColor(xt,yt,Gt,Qt),ft.copy(vt))},reset:function(){q=!1,st=null,ft.set(-1,0,0,0)}}}function n(){let q=!1,vt=!1,st=null,ft=null,xt=null;return{setReversed:function(yt){if(vt!==yt){const Gt=t.get("EXT_clip_control");vt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);const Qt=xt;xt=null,this.setClear(Qt)}vt=yt},getReversed:function(){return vt},setTest:function(yt){yt?K(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(yt){st!==yt&&!q&&(i.depthMask(yt),st=yt)},setFunc:function(yt){if(vt&&(yt=dg[yt]),ft!==yt){switch(yt){case Co:i.depthFunc(i.NEVER);break;case Po:i.depthFunc(i.ALWAYS);break;case Lo:i.depthFunc(i.LESS);break;case Ji:i.depthFunc(i.LEQUAL);break;case Io:i.depthFunc(i.EQUAL);break;case Do:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case No:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=yt}},setLocked:function(yt){q=yt},setClear:function(yt){xt!==yt&&(vt&&(yt=1-yt),i.clearDepth(yt),xt=yt)},reset:function(){q=!1,st=null,ft=null,xt=null,vt=!1}}}function s(){let q=!1,vt=null,st=null,ft=null,xt=null,yt=null,Gt=null,Qt=null,pe=null;return{setTest:function(jt){q||(jt?K(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(jt){vt!==jt&&!q&&(i.stencilMask(jt),vt=jt)},setFunc:function(jt,Re,ke){(st!==jt||ft!==Re||xt!==ke)&&(i.stencilFunc(jt,Re,ke),st=jt,ft=Re,xt=ke)},setOp:function(jt,Re,ke){(yt!==jt||Gt!==Re||Qt!==ke)&&(i.stencilOp(jt,Re,ke),yt=jt,Gt=Re,Qt=ke)},setLocked:function(jt){q=jt},setClear:function(jt){pe!==jt&&(i.clearStencil(jt),pe=jt)},reset:function(){q=!1,vt=null,st=null,ft=null,xt=null,yt=null,Gt=null,Qt=null,pe=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],m=null,_=!1,x=null,p=null,M=null,g=null,v=null,S=null,E=null,b=new Bt(0,0,0),A=0,w=!1,y=null,T=null,O=null,B=null,H=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,R=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(R=parseFloat(/^WebGL (\d)/.exec(N)[1]),X=R>=1):N.indexOf("OpenGL ES")!==-1&&(R=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),X=R>=2);let P=null,U={};const z=i.getParameter(i.SCISSOR_BOX),k=i.getParameter(i.VIEWPORT),$=new ae().fromArray(z),V=new ae().fromArray(k);function W(q,vt,st,ft){const xt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(q,yt),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<st;Gt++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(vt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return yt}const tt={};tt[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Ji),ct(!1),Mt(Ga),K(i.CULL_FACE),D(Xn);function K(q){u[q]!==!0&&(i.enable(q),u[q]=!0)}function lt(q){u[q]!==!1&&(i.disable(q),u[q]=!1)}function pt(q,vt){return h[q]!==vt?(i.bindFramebuffer(q,vt),h[q]=vt,q===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=vt),q===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function at(q,vt){let st=f,ft=!1;if(q){st=d.get(vt),st===void 0&&(st=[],d.set(vt,st));const xt=q.textures;if(st.length!==xt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Gt=xt.length;yt<Gt;yt++)st[yt]=i.COLOR_ATTACHMENT0+yt;st.length=xt.length,ft=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,ft=!0);ft&&i.drawBuffers(st)}function et(q){return m!==q?(i.useProgram(q),m=q,!0):!1}const j={[li]:i.FUNC_ADD,[Th]:i.FUNC_SUBTRACT,[Ah]:i.FUNC_REVERSE_SUBTRACT};j[Rh]=i.MIN,j[Ch]=i.MAX;const rt={[Ph]:i.ZERO,[Lh]:i.ONE,[Ih]:i.SRC_COLOR,[Ao]:i.SRC_ALPHA,[zh]:i.SRC_ALPHA_SATURATE,[Fh]:i.DST_COLOR,[Uh]:i.DST_ALPHA,[Dh]:i.ONE_MINUS_SRC_COLOR,[Ro]:i.ONE_MINUS_SRC_ALPHA,[Oh]:i.ONE_MINUS_DST_COLOR,[Nh]:i.ONE_MINUS_DST_ALPHA,[Bh]:i.CONSTANT_COLOR,[kh]:i.ONE_MINUS_CONSTANT_COLOR,[Hh]:i.CONSTANT_ALPHA,[Vh]:i.ONE_MINUS_CONSTANT_ALPHA};function D(q,vt,st,ft,xt,yt,Gt,Qt,pe,jt){if(q===Xn){_===!0&&(lt(i.BLEND),_=!1);return}if(_===!1&&(K(i.BLEND),_=!0),q!==bh){if(q!==x||jt!==w){if((p!==li||v!==li)&&(i.blendEquation(i.FUNC_ADD),p=li,v=li),jt)switch(q){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case To:i.blendFunc(i.ONE,i.ONE);break;case Wa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xa:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case To:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Wa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xa:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}M=null,g=null,S=null,E=null,b.set(0,0,0),A=0,x=q,w=jt}return}xt=xt||vt,yt=yt||st,Gt=Gt||ft,(vt!==p||xt!==v)&&(i.blendEquationSeparate(j[vt],j[xt]),p=vt,v=xt),(st!==M||ft!==g||yt!==S||Gt!==E)&&(i.blendFuncSeparate(rt[st],rt[ft],rt[yt],rt[Gt]),M=st,g=ft,S=yt,E=Gt),(Qt.equals(b)===!1||pe!==A)&&(i.blendColor(Qt.r,Qt.g,Qt.b,pe),b.copy(Qt),A=pe),x=q,w=!1}function wt(q,vt){q.side===xe?lt(i.CULL_FACE):K(i.CULL_FACE);let st=q.side===Ie;vt&&(st=!st),ct(st),q.blending===$i&&q.transparent===!1?D(Xn):D(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);const ft=q.stencilWrite;a.setTest(ft),ft&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Ot(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(q){y!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),y=q)}function Mt(q){q!==wh?(K(i.CULL_FACE),q!==T&&(q===Ga?i.cullFace(i.BACK):q===Eh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),T=q}function gt(q){q!==O&&(X&&i.lineWidth(q),O=q)}function Ot(q,vt,st){q?(K(i.POLYGON_OFFSET_FILL),(B!==vt||H!==st)&&(i.polygonOffset(vt,st),B=vt,H=st)):lt(i.POLYGON_OFFSET_FILL)}function St(q){q?K(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function F(q){q===void 0&&(q=i.TEXTURE0+G-1),P!==q&&(i.activeTexture(q),P=q)}function C(q,vt,st){st===void 0&&(P===null?st=i.TEXTURE0+G-1:st=P);let ft=U[st];ft===void 0&&(ft={type:void 0,texture:void 0},U[st]=ft),(ft.type!==q||ft.texture!==vt)&&(P!==st&&(i.activeTexture(st),P=st),i.bindTexture(q,vt||tt[q]),ft.type=q,ft.texture=vt)}function Q(){const q=U[P];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function ot(){try{i.compressedTexImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ht(){try{i.texSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ut(){try{i.texSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Et(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ct(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Jt(){try{i.texStorage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Y(){try{i.texStorage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function mt(){try{i.texImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function It(){try{i.texImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function zt(q){$.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),$.copy(q))}function At(q){V.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),V.copy(q))}function Vt(q,vt){let st=c.get(vt);st===void 0&&(st=new WeakMap,c.set(vt,st));let ft=st.get(q);ft===void 0&&(ft=i.getUniformBlockIndex(vt,q.name),st.set(q,ft))}function Ft(q,vt){const ft=c.get(vt).get(q);l.get(vt)!==ft&&(i.uniformBlockBinding(vt,ft,q.__bindingPointIndex),l.set(vt,ft))}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},P=null,U={},h={},d=new WeakMap,f=[],m=null,_=!1,x=null,p=null,M=null,g=null,v=null,S=null,E=null,b=new Bt(0,0,0),A=0,w=!1,y=null,T=null,O=null,B=null,H=null,$.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:lt,bindFramebuffer:pt,drawBuffers:at,useProgram:et,setBlending:D,setMaterial:wt,setFlipSided:ct,setCullFace:Mt,setLineWidth:gt,setPolygonOffset:Ot,setScissorTest:St,activeTexture:F,bindTexture:C,unbindTexture:Q,compressedTexImage2D:ot,compressedTexImage3D:dt,texImage2D:mt,texImage3D:It,updateUBOMapping:Vt,uniformBlockBinding:Ft,texStorage2D:Jt,texStorage3D:Y,texSubImage2D:ht,texSubImage3D:Ut,compressedTexSubImage2D:Et,compressedTexSubImage3D:Ct,scissor:zt,viewport:At,reset:Kt}}function mg(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,C){return f?new OffscreenCanvas(F,C):Ls("canvas")}function _(F,C,Q){let ot=1;const dt=St(F);if((dt.width>Q||dt.height>Q)&&(ot=Q/Math.max(dt.width,dt.height)),ot<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const ht=Math.floor(ot*dt.width),Ut=Math.floor(ot*dt.height);h===void 0&&(h=m(ht,Ut));const Et=C?m(ht,Ut):h;return Et.width=ht,Et.height=Ut,Et.getContext("2d").drawImage(F,0,0,ht,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+ht+"x"+Ut+")."),Et}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),F;return F}function x(F){return F.generateMipmaps}function p(F){i.generateMipmap(F)}function M(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(F,C,Q,ot,dt=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ht=C;if(C===i.RED&&(Q===i.FLOAT&&(ht=i.R32F),Q===i.HALF_FLOAT&&(ht=i.R16F),Q===i.UNSIGNED_BYTE&&(ht=i.R8)),C===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ht=i.R8UI),Q===i.UNSIGNED_SHORT&&(ht=i.R16UI),Q===i.UNSIGNED_INT&&(ht=i.R32UI),Q===i.BYTE&&(ht=i.R8I),Q===i.SHORT&&(ht=i.R16I),Q===i.INT&&(ht=i.R32I)),C===i.RG&&(Q===i.FLOAT&&(ht=i.RG32F),Q===i.HALF_FLOAT&&(ht=i.RG16F),Q===i.UNSIGNED_BYTE&&(ht=i.RG8)),C===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ht=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ht=i.RG16UI),Q===i.UNSIGNED_INT&&(ht=i.RG32UI),Q===i.BYTE&&(ht=i.RG8I),Q===i.SHORT&&(ht=i.RG16I),Q===i.INT&&(ht=i.RG32I)),C===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),Q===i.UNSIGNED_INT&&(ht=i.RGB32UI),Q===i.BYTE&&(ht=i.RGB8I),Q===i.SHORT&&(ht=i.RGB16I),Q===i.INT&&(ht=i.RGB32I)),C===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),Q===i.UNSIGNED_INT&&(ht=i.RGBA32UI),Q===i.BYTE&&(ht=i.RGBA8I),Q===i.SHORT&&(ht=i.RGBA16I),Q===i.INT&&(ht=i.RGBA32I)),C===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),C===i.RGBA){const Ut=dt?wr:ne.getTransfer(ot);Q===i.FLOAT&&(ht=i.RGBA32F),Q===i.HALF_FLOAT&&(ht=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ht=Ut===oe?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function v(F,C){let Q;return F?C===null||C===gi||C===ts?Q=i.DEPTH24_STENCIL8:C===pn?Q=i.DEPTH32F_STENCIL8:C===Cs&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===gi||C===ts?Q=i.DEPTH_COMPONENT24:C===pn?Q=i.DEPTH_COMPONENT32F:C===Cs&&(Q=i.DEPTH_COMPONENT16),Q}function S(F,C){return x(F)===!0||F.isFramebufferTexture&&F.minFilter!==$e&&F.minFilter!==ln?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function E(F){const C=F.target;C.removeEventListener("dispose",E),A(C),C.isVideoTexture&&u.delete(C)}function b(F){const C=F.target;C.removeEventListener("dispose",b),y(C)}function A(F){const C=n.get(F);if(C.__webglInit===void 0)return;const Q=F.source,ot=d.get(Q);if(ot){const dt=ot[C.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&w(F),Object.keys(ot).length===0&&d.delete(Q)}n.remove(F)}function w(F){const C=n.get(F);i.deleteTexture(C.__webglTexture);const Q=F.source,ot=d.get(Q);delete ot[C.__cacheKey],o.memory.textures--}function y(F){const C=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(C.__webglFramebuffer[ot]))for(let dt=0;dt<C.__webglFramebuffer[ot].length;dt++)i.deleteFramebuffer(C.__webglFramebuffer[ot][dt]);else i.deleteFramebuffer(C.__webglFramebuffer[ot]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ot])}else{if(Array.isArray(C.__webglFramebuffer))for(let ot=0;ot<C.__webglFramebuffer.length;ot++)i.deleteFramebuffer(C.__webglFramebuffer[ot]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ot=0;ot<C.__webglColorRenderbuffer.length;ot++)C.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ot]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const Q=F.textures;for(let ot=0,dt=Q.length;ot<dt;ot++){const ht=n.get(Q[ot]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),o.memory.textures--),n.remove(Q[ot])}n.remove(F)}let T=0;function O(){T=0}function B(){const F=T;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),T+=1,F}function H(F){const C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function G(F,C){const Q=n.get(F);if(F.isVideoTexture&&gt(F),F.isRenderTargetTexture===!1&&F.version>0&&Q.__version!==F.version){const ot=F.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(Q,F,C);return}}e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+C)}function X(F,C){const Q=n.get(F);if(F.version>0&&Q.__version!==F.version){V(Q,F,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+C)}function R(F,C){const Q=n.get(F);if(F.version>0&&Q.__version!==F.version){V(Q,F,C);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+C)}function N(F,C){const Q=n.get(F);if(F.version>0&&Q.__version!==F.version){W(Q,F,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+C)}const P={[Qi]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[zo]:i.MIRRORED_REPEAT},U={[$e]:i.NEAREST,[Kh]:i.NEAREST_MIPMAP_NEAREST,[ks]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[Or]:i.LINEAR_MIPMAP_NEAREST,[dn]:i.LINEAR_MIPMAP_LINEAR},z={[eu]:i.NEVER,[au]:i.ALWAYS,[nu]:i.LESS,[Nl]:i.LEQUAL,[iu]:i.EQUAL,[ou]:i.GEQUAL,[su]:i.GREATER,[ru]:i.NOTEQUAL};function k(F,C){if(C.type===pn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===ln||C.magFilter===Or||C.magFilter===ks||C.magFilter===dn||C.minFilter===ln||C.minFilter===Or||C.minFilter===ks||C.minFilter===dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,P[C.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,P[C.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,P[C.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,U[C.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,U[C.minFilter]),C.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,z[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===$e||C.minFilter!==ks&&C.minFilter!==dn||C.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function $(F,C){let Q=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",E));const ot=C.source;let dt=d.get(ot);dt===void 0&&(dt={},d.set(ot,dt));const ht=H(C);if(ht!==F.__cacheKey){dt[ht]===void 0&&(dt[ht]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),dt[ht].usedTimes++;const Ut=dt[F.__cacheKey];Ut!==void 0&&(dt[F.__cacheKey].usedTimes--,Ut.usedTimes===0&&w(C)),F.__cacheKey=ht,F.__webglTexture=dt[ht].texture}return Q}function V(F,C,Q){let ot=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ot=i.TEXTURE_3D);const dt=$(F,C),ht=C.source;e.bindTexture(ot,F.__webglTexture,i.TEXTURE0+Q);const Ut=n.get(ht);if(ht.version!==Ut.__version||dt===!0){e.activeTexture(i.TEXTURE0+Q);const Et=ne.getPrimaries(ne.workingColorSpace),Ct=C.colorSpace===Gn?null:ne.getPrimaries(C.colorSpace),Jt=C.colorSpace===Gn||Et===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let Y=_(C.image,!1,s.maxTextureSize);Y=Ot(C,Y);const mt=r.convert(C.format,C.colorSpace),It=r.convert(C.type);let zt=g(C.internalFormat,mt,It,C.colorSpace,C.isVideoTexture);k(ot,C);let At;const Vt=C.mipmaps,Ft=C.isVideoTexture!==!0,Kt=Ut.__version===void 0||dt===!0,q=ht.dataReady,vt=S(C,Y);if(C.isDepthTexture)zt=v(C.format===es,C.type),Kt&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,zt,Y.width,Y.height):e.texImage2D(i.TEXTURE_2D,0,zt,Y.width,Y.height,0,mt,It,null));else if(C.isDataTexture)if(Vt.length>0){Ft&&Kt&&e.texStorage2D(i.TEXTURE_2D,vt,zt,Vt[0].width,Vt[0].height);for(let st=0,ft=Vt.length;st<ft;st++)At=Vt[st],Ft?q&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,At.width,At.height,mt,It,At.data):e.texImage2D(i.TEXTURE_2D,st,zt,At.width,At.height,0,mt,It,At.data);C.generateMipmaps=!1}else Ft?(Kt&&e.texStorage2D(i.TEXTURE_2D,vt,zt,Y.width,Y.height),q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Y.width,Y.height,mt,It,Y.data)):e.texImage2D(i.TEXTURE_2D,0,zt,Y.width,Y.height,0,mt,It,Y.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ft&&Kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,zt,Vt[0].width,Vt[0].height,Y.depth);for(let st=0,ft=Vt.length;st<ft;st++)if(At=Vt[st],C.format!==Qe)if(mt!==null)if(Ft){if(q)if(C.layerUpdates.size>0){const xt=bc(At.width,At.height,C.format,C.type);for(const yt of C.layerUpdates){const Gt=At.data.subarray(yt*xt/At.data.BYTES_PER_ELEMENT,(yt+1)*xt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,yt,At.width,At.height,1,mt,Gt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,At.width,At.height,Y.depth,mt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,zt,At.width,At.height,Y.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,At.width,At.height,Y.depth,mt,It,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,zt,At.width,At.height,Y.depth,0,mt,It,At.data)}else{Ft&&Kt&&e.texStorage2D(i.TEXTURE_2D,vt,zt,Vt[0].width,Vt[0].height);for(let st=0,ft=Vt.length;st<ft;st++)At=Vt[st],C.format!==Qe?mt!==null?Ft?q&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,At.width,At.height,mt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,st,zt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?q&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,At.width,At.height,mt,It,At.data):e.texImage2D(i.TEXTURE_2D,st,zt,At.width,At.height,0,mt,It,At.data)}else if(C.isDataArrayTexture)if(Ft){if(Kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,zt,Y.width,Y.height,Y.depth),q)if(C.layerUpdates.size>0){const st=bc(Y.width,Y.height,C.format,C.type);for(const ft of C.layerUpdates){const xt=Y.data.subarray(ft*st/Y.data.BYTES_PER_ELEMENT,(ft+1)*st/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ft,Y.width,Y.height,1,mt,It,xt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,mt,It,Y.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,Y.width,Y.height,Y.depth,0,mt,It,Y.data);else if(C.isData3DTexture)Ft?(Kt&&e.texStorage3D(i.TEXTURE_3D,vt,zt,Y.width,Y.height,Y.depth),q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,mt,It,Y.data)):e.texImage3D(i.TEXTURE_3D,0,zt,Y.width,Y.height,Y.depth,0,mt,It,Y.data);else if(C.isFramebufferTexture){if(Kt)if(Ft)e.texStorage2D(i.TEXTURE_2D,vt,zt,Y.width,Y.height);else{let st=Y.width,ft=Y.height;for(let xt=0;xt<vt;xt++)e.texImage2D(i.TEXTURE_2D,xt,zt,st,ft,0,mt,It,null),st>>=1,ft>>=1}}else if(Vt.length>0){if(Ft&&Kt){const st=St(Vt[0]);e.texStorage2D(i.TEXTURE_2D,vt,zt,st.width,st.height)}for(let st=0,ft=Vt.length;st<ft;st++)At=Vt[st],Ft?q&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,mt,It,At):e.texImage2D(i.TEXTURE_2D,st,zt,mt,It,At);C.generateMipmaps=!1}else if(Ft){if(Kt){const st=St(Y);e.texStorage2D(i.TEXTURE_2D,vt,zt,st.width,st.height)}q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,It,Y)}else e.texImage2D(i.TEXTURE_2D,0,zt,mt,It,Y);x(C)&&p(ot),Ut.__version=ht.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function W(F,C,Q){if(C.image.length!==6)return;const ot=$(F,C),dt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+Q);const ht=n.get(dt);if(dt.version!==ht.__version||ot===!0){e.activeTexture(i.TEXTURE0+Q);const Ut=ne.getPrimaries(ne.workingColorSpace),Et=C.colorSpace===Gn?null:ne.getPrimaries(C.colorSpace),Ct=C.colorSpace===Gn||Ut===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const Jt=C.isCompressedTexture||C.image[0].isCompressedTexture,Y=C.image[0]&&C.image[0].isDataTexture,mt=[];for(let ft=0;ft<6;ft++)!Jt&&!Y?mt[ft]=_(C.image[ft],!0,s.maxCubemapSize):mt[ft]=Y?C.image[ft].image:C.image[ft],mt[ft]=Ot(C,mt[ft]);const It=mt[0],zt=r.convert(C.format,C.colorSpace),At=r.convert(C.type),Vt=g(C.internalFormat,zt,At,C.colorSpace),Ft=C.isVideoTexture!==!0,Kt=ht.__version===void 0||ot===!0,q=dt.dataReady;let vt=S(C,It);k(i.TEXTURE_CUBE_MAP,C);let st;if(Jt){Ft&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Vt,It.width,It.height);for(let ft=0;ft<6;ft++){st=mt[ft].mipmaps;for(let xt=0;xt<st.length;xt++){const yt=st[xt];C.format!==Qe?zt!==null?Ft?q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,xt,0,0,yt.width,yt.height,zt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,xt,Vt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,xt,0,0,yt.width,yt.height,zt,At,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,xt,Vt,yt.width,yt.height,0,zt,At,yt.data)}}}else{if(st=C.mipmaps,Ft&&Kt){st.length>0&&vt++;const ft=St(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,Vt,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(Y){Ft?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,mt[ft].width,mt[ft].height,zt,At,mt[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Vt,mt[ft].width,mt[ft].height,0,zt,At,mt[ft].data);for(let xt=0;xt<st.length;xt++){const Gt=st[xt].image[ft].image;Ft?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,xt+1,0,0,Gt.width,Gt.height,zt,At,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,xt+1,Vt,Gt.width,Gt.height,0,zt,At,Gt.data)}}else{Ft?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,zt,At,mt[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Vt,zt,At,mt[ft]);for(let xt=0;xt<st.length;xt++){const yt=st[xt];Ft?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,xt+1,0,0,zt,At,yt.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,xt+1,Vt,zt,At,yt.image[ft])}}}x(C)&&p(i.TEXTURE_CUBE_MAP),ht.__version=dt.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function tt(F,C,Q,ot,dt,ht){const Ut=r.convert(Q.format,Q.colorSpace),Et=r.convert(Q.type),Ct=g(Q.internalFormat,Ut,Et,Q.colorSpace),Jt=n.get(C),Y=n.get(Q);if(Y.__renderTarget=C,!Jt.__hasExternalTextures){const mt=Math.max(1,C.width>>ht),It=Math.max(1,C.height>>ht);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,ht,Ct,mt,It,C.depth,0,Ut,Et,null):e.texImage2D(dt,ht,Ct,mt,It,0,Ut,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),Mt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,dt,Y.__webglTexture,0,ct(C)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,dt,Y.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(F,C,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,F),C.depthBuffer){const ot=C.depthTexture,dt=ot&&ot.isDepthTexture?ot.type:null,ht=v(C.stencilBuffer,dt),Ut=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=ct(C);Mt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,ht,C.width,C.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,ht,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ht,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,F)}else{const ot=C.textures;for(let dt=0;dt<ot.length;dt++){const ht=ot[dt],Ut=r.convert(ht.format,ht.colorSpace),Et=r.convert(ht.type),Ct=g(ht.internalFormat,Ut,Et,ht.colorSpace),Jt=ct(C);Q&&Mt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Ct,C.width,C.height):Mt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,Ct,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(F,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ot=n.get(C.depthTexture);ot.__renderTarget=C,(!ot.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),G(C.depthTexture,0);const dt=ot.__webglTexture,ht=ct(C);if(C.depthTexture.format===Yi)Mt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(C.depthTexture.format===es)Mt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function pt(F){const C=n.get(F),Q=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){const ot=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ot){const dt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ot.removeEventListener("dispose",dt)};ot.addEventListener("dispose",dt),C.__depthDisposeCallback=dt}C.__boundDepthTexture=ot}if(F.depthTexture&&!C.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");lt(C.__webglFramebuffer,F)}else if(Q){C.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ot]),C.__webglDepthbuffer[ot]===void 0)C.__webglDepthbuffer[ot]=i.createRenderbuffer(),K(C.__webglDepthbuffer[ot],F,!1);else{const dt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=C.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,ht)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),K(C.__webglDepthbuffer,F,!1);else{const ot=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(F,C,Q){const ot=n.get(F);C!==void 0&&tt(ot.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&pt(F)}function et(F){const C=F.texture,Q=n.get(F),ot=n.get(C);F.addEventListener("dispose",b);const dt=F.textures,ht=F.isWebGLCubeRenderTarget===!0,Ut=dt.length>1;if(Ut||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=C.version,o.memory.textures++),ht){Q.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(C.mipmaps&&C.mipmaps.length>0){Q.__webglFramebuffer[Et]=[];for(let Ct=0;Ct<C.mipmaps.length;Ct++)Q.__webglFramebuffer[Et][Ct]=i.createFramebuffer()}else Q.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Et=0;Et<C.mipmaps.length;Et++)Q.__webglFramebuffer[Et]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let Et=0,Ct=dt.length;Et<Ct;Et++){const Jt=n.get(dt[Et]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&Mt(F)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Et=0;Et<dt.length;Et++){const Ct=dt[Et];Q.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[Et]);const Jt=r.convert(Ct.format,Ct.colorSpace),Y=r.convert(Ct.type),mt=g(Ct.internalFormat,Jt,Y,Ct.colorSpace,F.isXRRenderTarget===!0),It=ct(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,mt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Q.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),K(Q.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),k(i.TEXTURE_CUBE_MAP,C);for(let Et=0;Et<6;Et++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ct=0;Ct<C.mipmaps.length;Ct++)tt(Q.__webglFramebuffer[Et][Ct],F,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ct);else tt(Q.__webglFramebuffer[Et],F,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);x(C)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let Et=0,Ct=dt.length;Et<Ct;Et++){const Jt=dt[Et],Y=n.get(Jt);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture),k(i.TEXTURE_2D,Jt),tt(Q.__webglFramebuffer,F,Jt,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,0),x(Jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Et=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,ot.__webglTexture),k(Et,C),C.mipmaps&&C.mipmaps.length>0)for(let Ct=0;Ct<C.mipmaps.length;Ct++)tt(Q.__webglFramebuffer[Ct],F,C,i.COLOR_ATTACHMENT0,Et,Ct);else tt(Q.__webglFramebuffer,F,C,i.COLOR_ATTACHMENT0,Et,0);x(C)&&p(Et),e.unbindTexture()}F.depthBuffer&&pt(F)}function j(F){const C=F.textures;for(let Q=0,ot=C.length;Q<ot;Q++){const dt=C[Q];if(x(dt)){const ht=M(F),Ut=n.get(dt).__webglTexture;e.bindTexture(ht,Ut),p(ht),e.unbindTexture()}}}const rt=[],D=[];function wt(F){if(F.samples>0){if(Mt(F)===!1){const C=F.textures,Q=F.width,ot=F.height;let dt=i.COLOR_BUFFER_BIT;const ht=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(F),Et=C.length>1;if(Et)for(let Ct=0;Ct<C.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Ct=0;Ct<C.length;Ct++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ct]);const Jt=n.get(C[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,Q,ot,0,0,Q,ot,dt,i.NEAREST),l===!0&&(rt.length=0,D.length=0,rt.push(i.COLOR_ATTACHMENT0+Ct),F.depthBuffer&&F.resolveDepthBuffer===!1&&(rt.push(ht),D.push(ht),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let Ct=0;Ct<C.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ct]);const Jt=n.get(C[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){const C=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function ct(F){return Math.min(s.maxSamples,F.samples)}function Mt(F){const C=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function gt(F){const C=o.render.frame;u.get(F)!==C&&(u.set(F,C),F.update())}function Ot(F,C){const Q=F.colorSpace,ot=F.format,dt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Q!==ns&&Q!==Gn&&(ne.getTransfer(Q)===oe?(ot!==Qe||dt!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),C}function St(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.setTexture2D=G,this.setTexture2DArray=X,this.setTexture3D=R,this.setTextureCube=N,this.rebindTextures=at,this.setupRenderTarget=et,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Mt}function gg(i,t){function e(n,s=Gn){let r;const o=ne.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Sa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Al)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bl)return i.BYTE;if(n===Tl)return i.SHORT;if(n===Cs)return i.UNSIGNED_SHORT;if(n===ya)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===Fs)return i.HALF_FLOAT;if(n===Rl)return i.ALPHA;if(n===Cl)return i.RGB;if(n===Qe)return i.RGBA;if(n===Pl)return i.LUMINANCE;if(n===Ll)return i.LUMINANCE_ALPHA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===es)return i.DEPTH_STENCIL;if(n===Ea)return i.RED;if(n===ba)return i.RED_INTEGER;if(n===Il)return i.RG;if(n===Ta)return i.RG_INTEGER;if(n===Aa)return i.RGBA_INTEGER;if(n===mr||n===gr||n===xr||n===_r)if(o===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bo||n===ko||n===Ho||n===Vo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Go||n===Wo||n===Xo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Go||n===Wo)return o===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xo)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qo||n===$o||n===Yo||n===Zo||n===Jo||n===Ko||n===jo||n===Qo||n===ta||n===ea||n===na||n===ia||n===sa||n===ra)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qo)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$o)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yo)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zo)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jo)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ko)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jo)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qo)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ta)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ea)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===na)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ia)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ra)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vr||n===oa||n===aa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vr)return o===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===aa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===ca||n===la||n===ha)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ca)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===la)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ha)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const xg={type:"move"};class go{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const x=e.getJointPose(_,n),p=this._getHandJoint(c,_);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const _g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vg=`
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

}`;class Mg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Te,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new In({vertexShader:_g,fragmentShader:vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yg extends rs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null;const _=new Mg,x=e.getContextAttributes();let p=null,M=null;const g=[],v=[],S=new ut;let E=null;const b=new qe;b.viewport=new ae;const A=new qe;A.viewport=new ae;const w=[b,A],y=new Hf;let T=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let W=g[V];return W===void 0&&(W=new go,g[V]=W),W.getTargetRaySpace()},this.getControllerGrip=function(V){let W=g[V];return W===void 0&&(W=new go,g[V]=W),W.getGripSpace()},this.getHand=function(V){let W=g[V];return W===void 0&&(W=new go,g[V]=W),W.getHandSpace()};function B(V){const W=v.indexOf(V.inputSource);if(W===-1)return;const tt=g[W];tt!==void 0&&(tt.update(V.inputSource,V.frame,c||o),tt.dispatchEvent({type:V.type,data:V.inputSource}))}function H(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",G);for(let V=0;V<g.length;V++){const W=v[V];W!==null&&(v[V]=null,g[V].disconnect(W))}T=null,O=null,_.reset(),t.setRenderTarget(p),f=null,d=null,h=null,s=null,M=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",H),s.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(S),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let tt=null,K=null,lt=null;x.depth&&(lt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=x.stencil?es:Yi,K=x.stencil?ts:gi);const pt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new xi(d.textureWidth,d.textureHeight,{format:Qe,type:Ln,depthTexture:new $l(d.textureWidth,d.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const tt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new xi(f.framebufferWidth,f.framebufferHeight,{format:Qe,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(V){for(let W=0;W<V.removed.length;W++){const tt=V.removed[W],K=v.indexOf(tt);K>=0&&(v[K]=null,g[K].disconnect(tt))}for(let W=0;W<V.added.length;W++){const tt=V.added[W];let K=v.indexOf(tt);if(K===-1){for(let pt=0;pt<g.length;pt++)if(pt>=v.length){v.push(tt),K=pt;break}else if(v[pt]===null){v[pt]=tt,K=pt;break}if(K===-1)break}const lt=g[K];lt&&lt.connect(tt)}}const X=new I,R=new I;function N(V,W,tt){X.setFromMatrixPosition(W.matrixWorld),R.setFromMatrixPosition(tt.matrixWorld);const K=X.distanceTo(R),lt=W.projectionMatrix.elements,pt=tt.projectionMatrix.elements,at=lt[14]/(lt[10]-1),et=lt[14]/(lt[10]+1),j=(lt[9]+1)/lt[5],rt=(lt[9]-1)/lt[5],D=(lt[8]-1)/lt[0],wt=(pt[8]+1)/pt[0],ct=at*D,Mt=at*wt,gt=K/(-D+wt),Ot=gt*-D;if(W.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Ot),V.translateZ(gt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),lt[10]===-1)V.projectionMatrix.copy(W.projectionMatrix),V.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const St=at+gt,F=et+gt,C=ct-Ot,Q=Mt+(K-Ot),ot=j*et/F*St,dt=rt*et/F*St;V.projectionMatrix.makePerspective(C,Q,ot,dt,St,F),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function P(V,W){W===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(W.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let W=V.near,tt=V.far;_.texture!==null&&(_.depthNear>0&&(W=_.depthNear),_.depthFar>0&&(tt=_.depthFar)),y.near=A.near=b.near=W,y.far=A.far=b.far=tt,(T!==y.near||O!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),T=y.near,O=y.far),b.layers.mask=V.layers.mask|2,A.layers.mask=V.layers.mask|4,y.layers.mask=b.layers.mask|A.layers.mask;const K=V.parent,lt=y.cameras;P(y,K);for(let pt=0;pt<lt.length;pt++)P(lt[pt],K);lt.length===2?N(y,b,A):y.projectionMatrix.copy(b.projectionMatrix),U(V,y,K)};function U(V,W,tt){tt===null?V.matrix.copy(W.matrixWorld):(V.matrix.copy(tt.matrixWorld),V.matrix.invert(),V.matrix.multiply(W.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(W.projectionMatrix),V.projectionMatrixInverse.copy(W.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Ps*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let z=null;function k(V,W){if(u=W.getViewerPose(c||o),m=W,u!==null){const tt=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let K=!1;tt.length!==y.cameras.length&&(y.cameras.length=0,K=!0);for(let pt=0;pt<tt.length;pt++){const at=tt[pt];let et=null;if(f!==null)et=f.getViewport(at);else{const rt=h.getViewSubImage(d,at);et=rt.viewport,pt===0&&(t.setRenderTargetTextures(M,rt.colorTexture,d.ignoreDepthValues?void 0:rt.depthStencilTexture),t.setRenderTarget(M))}let j=w[pt];j===void 0&&(j=new qe,j.layers.enable(pt),j.viewport=new ae,w[pt]=j),j.matrix.fromArray(at.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(at.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(et.x,et.y,et.width,et.height),pt===0&&(y.matrix.copy(j.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),K===!0&&y.cameras.push(j)}const lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")){const pt=h.getDepthInformation(tt[0]);pt&&pt.isValid&&pt.texture&&_.init(t,pt,s.renderState)}}for(let tt=0;tt<g.length;tt++){const K=v[tt],lt=g[tt];K!==null&&lt!==void 0&&lt.update(K,W,c||o)}z&&z(V,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),m=null}const $=new rh;$.setAnimationLoop(k),this.setAnimationLoop=function(V){z=V},this.dispose=function(){}}}const si=new Ye,Sg=new ce;function wg(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Gl(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,M,g,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),h(x,p)):p.isMeshPhongMaterial?(r(x,p),u(x,p)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&f(x,p,v)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),_(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,M,g):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Ie&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Ie&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const M=t.get(p),g=M.envMap,v=M.envMapRotation;g&&(x.envMap.value=g,si.copy(v),si.x*=-1,si.y*=-1,si.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),x.envMapRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(si)),x.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,M,g){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*M,x.scale.value=g*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function h(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,M){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ie&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function _(x,p){const M=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Eg(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,g){const v=g.program;n.uniformBlockBinding(M,v)}function c(M,g){let v=s[M.id];v===void 0&&(m(M),v=u(M),s[M.id]=v,M.addEventListener("dispose",x));const S=g.program;n.updateUBOMapping(M,S);const E=t.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function u(M){const g=h();M.__bindingPointIndex=g;const v=i.createBuffer(),S=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,v),v}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const g=s[M.id],v=M.uniforms,S=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let E=0,b=v.length;E<b;E++){const A=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,y=A.length;w<y;w++){const T=A[w];if(f(T,E,w,S)===!0){const O=T.__offset,B=Array.isArray(T.value)?T.value:[T.value];let H=0;for(let G=0;G<B.length;G++){const X=B[G],R=_(X);typeof X=="number"||typeof X=="boolean"?(T.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,O+H,T.__data)):X.isMatrix3?(T.__data[0]=X.elements[0],T.__data[1]=X.elements[1],T.__data[2]=X.elements[2],T.__data[3]=0,T.__data[4]=X.elements[3],T.__data[5]=X.elements[4],T.__data[6]=X.elements[5],T.__data[7]=0,T.__data[8]=X.elements[6],T.__data[9]=X.elements[7],T.__data[10]=X.elements[8],T.__data[11]=0):(X.toArray(T.__data,H),H+=R.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,g,v,S){const E=M.value,b=g+"_"+v;if(S[b]===void 0)return typeof E=="number"||typeof E=="boolean"?S[b]=E:S[b]=E.clone(),!0;{const A=S[b];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return S[b]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function m(M){const g=M.uniforms;let v=0;const S=16;for(let b=0,A=g.length;b<A;b++){const w=Array.isArray(g[b])?g[b]:[g[b]];for(let y=0,T=w.length;y<T;y++){const O=w[y],B=Array.isArray(O.value)?O.value:[O.value];for(let H=0,G=B.length;H<G;H++){const X=B[H],R=_(X),N=v%S,P=N%R.boundary,U=N+P;v+=P,U!==0&&S-U<R.storage&&(v+=S-U),O.__data=new Float32Array(R.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=R.storage}}}const E=v%S;return E>0&&(v+=S-E),M.__size=v,M.__cache={},this}function _(M){const g={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(g.boundary=4,g.storage=4):M.isVector2?(g.boundary=8,g.storage=8):M.isVector3||M.isColor?(g.boundary=16,g.storage=12):M.isVector4?(g.boundary=16,g.storage=16):M.isMatrix3?(g.boundary=48,g.storage=48):M.isMatrix4?(g.boundary=64,g.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),g}function x(M){const g=M.target;g.removeEventListener("dispose",x);const v=o.indexOf(g.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[g.id]),delete s[g.id],delete r[g.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class bg{constructor(t={}){const{canvas:e=Eu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),_=new Int32Array(4);let x=null,p=null;const M=[],g=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ue,this.toneMapping=qn,this.toneMappingExposure=1;const v=this;let S=!1,E=0,b=0,A=null,w=-1,y=null;const T=new ae,O=new ae;let B=null;const H=new Bt(0);let G=0,X=e.width,R=e.height,N=1,P=null,U=null;const z=new ae(0,0,X,R),k=new ae(0,0,X,R);let $=!1;const V=new Pa;let W=!1,tt=!1;this.transmissionResolutionScale=1;const K=new ce,lt=new ce,pt=new I,at=new ae,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let j=!1;function rt(){return A===null?N:1}let D=n;function wt(L,Z){return e.getContext(L,Z)}try{const L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ma}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),D===null){const Z="webgl2";if(D=wt(Z,L),D===null)throw wt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let ct,Mt,gt,Ot,St,F,C,Q,ot,dt,ht,Ut,Et,Ct,Jt,Y,mt,It,zt,At,Vt,Ft,Kt,q;function vt(){ct=new Um(D),ct.init(),Ft=new gg(D,ct),Mt=new Rm(D,ct,t,Ft),gt=new pg(D,ct),Mt.reverseDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),Ot=new Om(D),St=new eg,F=new mg(D,ct,gt,St,Mt,Ft,Ot),C=new Pm(v),Q=new Dm(v),ot=new Wf(D),Kt=new Tm(D,ot),dt=new Nm(D,ot,Ot,Kt),ht=new Bm(D,dt,ot,Ot),zt=new zm(D,Mt,F),Y=new Cm(St),Ut=new tg(v,C,Q,ct,Mt,Kt,Y),Et=new wg(v,St),Ct=new ig,Jt=new lg(ct),It=new bm(v,C,Q,gt,ht,f,l),mt=new fg(v,ht,Mt),q=new Eg(D,Ot,Mt,gt),At=new Am(D,ct,Ot),Vt=new Fm(D,ct,Ot),Ot.programs=Ut.programs,v.capabilities=Mt,v.extensions=ct,v.properties=St,v.renderLists=Ct,v.shadowMap=mt,v.state=gt,v.info=Ot}vt();const st=new yg(v,D);this.xr=st,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const L=ct.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=ct.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(L){L!==void 0&&(N=L,this.setSize(X,R,!1))},this.getSize=function(L){return L.set(X,R)},this.setSize=function(L,Z,nt=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=L,R=Z,e.width=Math.floor(L*N),e.height=Math.floor(Z*N),nt===!0&&(e.style.width=L+"px",e.style.height=Z+"px"),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set(X*N,R*N).floor()},this.setDrawingBufferSize=function(L,Z,nt){X=L,R=Z,N=nt,e.width=Math.floor(L*nt),e.height=Math.floor(Z*nt),this.setViewport(0,0,L,Z)},this.getCurrentViewport=function(L){return L.copy(T)},this.getViewport=function(L){return L.copy(z)},this.setViewport=function(L,Z,nt,it){L.isVector4?z.set(L.x,L.y,L.z,L.w):z.set(L,Z,nt,it),gt.viewport(T.copy(z).multiplyScalar(N).round())},this.getScissor=function(L){return L.copy(k)},this.setScissor=function(L,Z,nt,it){L.isVector4?k.set(L.x,L.y,L.z,L.w):k.set(L,Z,nt,it),gt.scissor(O.copy(k).multiplyScalar(N).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(L){gt.setScissorTest($=L)},this.setOpaqueSort=function(L){P=L},this.setTransparentSort=function(L){U=L},this.getClearColor=function(L){return L.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(L=!0,Z=!0,nt=!0){let it=0;if(L){let J=!1;if(A!==null){const _t=A.texture.format;J=_t===Aa||_t===Ta||_t===ba}if(J){const _t=A.texture.type,Rt=_t===Ln||_t===gi||_t===Cs||_t===ts||_t===Sa||_t===wa,Lt=It.getClearColor(),Dt=It.getClearAlpha(),Wt=Lt.r,Xt=Lt.g,kt=Lt.b;Rt?(m[0]=Wt,m[1]=Xt,m[2]=kt,m[3]=Dt,D.clearBufferuiv(D.COLOR,0,m)):(_[0]=Wt,_[1]=Xt,_[2]=kt,_[3]=Dt,D.clearBufferiv(D.COLOR,0,_))}else it|=D.COLOR_BUFFER_BIT}Z&&(it|=D.DEPTH_BUFFER_BIT),nt&&(it|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),It.dispose(),Ct.dispose(),Jt.dispose(),St.dispose(),C.dispose(),Q.dispose(),ht.dispose(),Kt.dispose(),q.dispose(),Ut.dispose(),st.dispose(),st.removeEventListener("sessionstart",Zn),st.removeEventListener("sessionend",as),Ce.stop()};function ft(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const L=Ot.autoReset,Z=mt.enabled,nt=mt.autoUpdate,it=mt.needsUpdate,J=mt.type;vt(),Ot.autoReset=L,mt.enabled=Z,mt.autoUpdate=nt,mt.needsUpdate=it,mt.type=J}function yt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Gt(L){const Z=L.target;Z.removeEventListener("dispose",Gt),Qt(Z)}function Qt(L){pe(L),St.remove(L)}function pe(L){const Z=St.get(L).programs;Z!==void 0&&(Z.forEach(function(nt){Ut.releaseProgram(nt)}),L.isShaderMaterial&&Ut.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,nt,it,J,_t){Z===null&&(Z=et);const Rt=J.isMesh&&J.matrixWorld.determinant()<0,Lt=xh(L,Z,nt,it,J);gt.setMaterial(it,Rt);let Dt=nt.index,Wt=1;if(it.wireframe===!0){if(Dt=dt.getWireframeAttribute(nt),Dt===void 0)return;Wt=2}const Xt=nt.drawRange,kt=nt.attributes.position;let te=Xt.start*Wt,ie=(Xt.start+Xt.count)*Wt;_t!==null&&(te=Math.max(te,_t.start*Wt),ie=Math.min(ie,(_t.start+_t.count)*Wt)),Dt!==null?(te=Math.max(te,0),ie=Math.min(ie,Dt.count)):kt!=null&&(te=Math.max(te,0),ie=Math.min(ie,kt.count));const _e=ie-te;if(_e<0||_e===1/0)return;Kt.setup(J,it,Lt,nt,Dt);let me,ee=At;if(Dt!==null&&(me=ot.get(Dt),ee=Vt,ee.setIndex(me)),J.isMesh)it.wireframe===!0?(gt.setLineWidth(it.wireframeLinewidth*rt()),ee.setMode(D.LINES)):ee.setMode(D.TRIANGLES);else if(J.isLine){let Ht=it.linewidth;Ht===void 0&&(Ht=1),gt.setLineWidth(Ht*rt()),J.isLineSegments?ee.setMode(D.LINES):J.isLineLoop?ee.setMode(D.LINE_LOOP):ee.setMode(D.LINE_STRIP)}else J.isPoints?ee.setMode(D.POINTS):J.isSprite&&ee.setMode(D.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)ee.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))ee.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const Ht=J._multiDrawStarts,Ee=J._multiDrawCounts,se=J._multiDrawCount,sn=Dt?ot.get(Dt).bytesPerElement:1,yi=St.get(it).currentProgram.getUniforms();for(let Ge=0;Ge<se;Ge++)yi.setValue(D,"_gl_DrawID",Ge),ee.render(Ht[Ge]/sn,Ee[Ge])}else if(J.isInstancedMesh)ee.renderInstances(te,_e,J.count);else if(nt.isInstancedBufferGeometry){const Ht=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Ee=Math.min(nt.instanceCount,Ht);ee.renderInstances(te,_e,Ee)}else ee.render(te,_e)};function jt(L,Z,nt){L.transparent===!0&&L.side===xe&&L.forceSinglePass===!1?(L.side=Ie,L.needsUpdate=!0,Kn(L,Z,nt),L.side=Pn,L.needsUpdate=!0,Kn(L,Z,nt),L.side=xe):Kn(L,Z,nt)}this.compile=function(L,Z,nt=null){nt===null&&(nt=L),p=Jt.get(nt),p.init(Z),g.push(p),nt.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),L!==nt&&L.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();const it=new Set;return L.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const _t=J.material;if(_t)if(Array.isArray(_t))for(let Rt=0;Rt<_t.length;Rt++){const Lt=_t[Rt];jt(Lt,nt,J),it.add(Lt)}else jt(_t,nt,J),it.add(_t)}),g.pop(),p=null,it},this.compileAsync=function(L,Z,nt=null){const it=this.compile(L,Z,nt);return new Promise(J=>{function _t(){if(it.forEach(function(Rt){St.get(Rt).currentProgram.isReady()&&it.delete(Rt)}),it.size===0){J(L);return}setTimeout(_t,10)}ct.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Re=null;function ke(L){Re&&Re(L)}function Zn(){Ce.stop()}function as(){Ce.start()}const Ce=new rh;Ce.setAnimationLoop(ke),typeof self<"u"&&Ce.setContext(self),this.setAnimationLoop=function(L){Re=L,st.setAnimationLoop(L),L===null?Ce.stop():Ce.start()},st.addEventListener("sessionstart",Zn),st.addEventListener("sessionend",as),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(Z),Z=st.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,Z,A),p=Jt.get(L,g.length),p.init(Z),g.push(p),lt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),V.setFromProjectionMatrix(lt),tt=this.localClippingEnabled,W=Y.init(this.clippingPlanes,tt),x=Ct.get(L,M.length),x.init(),M.push(x),st.enabled===!0&&st.isPresenting===!0){const _t=v.xr.getDepthSensingMesh();_t!==null&&Un(_t,Z,-1/0,v.sortObjects)}Un(L,Z,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(P,U),j=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,j&&It.addToRenderList(x,L),this.info.render.frame++,W===!0&&Y.beginShadows();const nt=p.state.shadowsArray;mt.render(nt,L,Z),W===!0&&Y.endShadows(),this.info.autoReset===!0&&this.info.reset();const it=x.opaque,J=x.transmissive;if(p.setupLights(),Z.isArrayCamera){const _t=Z.cameras;if(J.length>0)for(let Rt=0,Lt=_t.length;Rt<Lt;Rt++){const Dt=_t[Rt];cs(it,J,L,Dt)}j&&It.render(L);for(let Rt=0,Lt=_t.length;Rt<Lt;Rt++){const Dt=_t[Rt];Bs(x,L,Dt,Dt.viewport)}}else J.length>0&&cs(it,J,L,Z),j&&It.render(L),Bs(x,L,Z);A!==null&&b===0&&(F.updateMultisampleRenderTarget(A),F.updateRenderTargetMipmap(A)),L.isScene===!0&&L.onAfterRender(v,L,Z),Kt.resetDefaultState(),w=-1,y=null,g.pop(),g.length>0?(p=g[g.length-1],W===!0&&Y.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?x=M[M.length-1]:x=null};function Un(L,Z,nt,it){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)nt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||V.intersectsSprite(L)){it&&at.setFromMatrixPosition(L.matrixWorld).applyMatrix4(lt);const Rt=ht.update(L),Lt=L.material;Lt.visible&&x.push(L,Rt,Lt,nt,at.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||V.intersectsObject(L))){const Rt=ht.update(L),Lt=L.material;if(it&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),at.copy(L.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),at.copy(Rt.boundingSphere.center)),at.applyMatrix4(L.matrixWorld).applyMatrix4(lt)),Array.isArray(Lt)){const Dt=Rt.groups;for(let Wt=0,Xt=Dt.length;Wt<Xt;Wt++){const kt=Dt[Wt],te=Lt[kt.materialIndex];te&&te.visible&&x.push(L,Rt,te,nt,at.z,kt)}}else Lt.visible&&x.push(L,Rt,Lt,nt,at.z,null)}}const _t=L.children;for(let Rt=0,Lt=_t.length;Rt<Lt;Rt++)Un(_t[Rt],Z,nt,it)}function Bs(L,Z,nt,it){const J=L.opaque,_t=L.transmissive,Rt=L.transparent;p.setupLightsView(nt),W===!0&&Y.setGlobalState(v.clippingPlanes,nt),it&&gt.viewport(T.copy(it)),J.length>0&&Jn(J,Z,nt),_t.length>0&&Jn(_t,Z,nt),Rt.length>0&&Jn(Rt,Z,nt),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function cs(L,Z,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[it.id]===void 0&&(p.state.transmissionRenderTarget[it.id]=new xi(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?Fs:Ln,minFilter:dn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const _t=p.state.transmissionRenderTarget[it.id],Rt=it.viewport||T;_t.setSize(Rt.z*v.transmissionResolutionScale,Rt.w*v.transmissionResolutionScale);const Lt=v.getRenderTarget();v.setRenderTarget(_t),v.getClearColor(H),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),j&&It.render(nt);const Dt=v.toneMapping;v.toneMapping=qn;const Wt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),p.setupLightsView(it),W===!0&&Y.setGlobalState(v.clippingPlanes,it),Jn(L,nt,it),F.updateMultisampleRenderTarget(_t),F.updateRenderTargetMipmap(_t),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let kt=0,te=Z.length;kt<te;kt++){const ie=Z[kt],_e=ie.object,me=ie.geometry,ee=ie.material,Ht=ie.group;if(ee.side===xe&&_e.layers.test(it.layers)){const Ee=ee.side;ee.side=Ie,ee.needsUpdate=!0,ls(_e,nt,it,me,ee,Ht),ee.side=Ee,ee.needsUpdate=!0,Xt=!0}}Xt===!0&&(F.updateMultisampleRenderTarget(_t),F.updateRenderTargetMipmap(_t))}v.setRenderTarget(Lt),v.setClearColor(H,G),Wt!==void 0&&(it.viewport=Wt),v.toneMapping=Dt}function Jn(L,Z,nt){const it=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,_t=L.length;J<_t;J++){const Rt=L[J],Lt=Rt.object,Dt=Rt.geometry,Wt=it===null?Rt.material:it,Xt=Rt.group;Lt.layers.test(nt.layers)&&ls(Lt,Z,nt,Dt,Wt,Xt)}}function ls(L,Z,nt,it,J,_t){L.onBeforeRender(v,Z,nt,it,J,_t),L.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),J.onBeforeRender(v,Z,nt,it,L,_t),J.transparent===!0&&J.side===xe&&J.forceSinglePass===!1?(J.side=Ie,J.needsUpdate=!0,v.renderBufferDirect(nt,Z,it,J,L,_t),J.side=Pn,J.needsUpdate=!0,v.renderBufferDirect(nt,Z,it,J,L,_t),J.side=xe):v.renderBufferDirect(nt,Z,it,J,L,_t),L.onAfterRender(v,Z,nt,it,J,_t)}function Kn(L,Z,nt){Z.isScene!==!0&&(Z=et);const it=St.get(L),J=p.state.lights,_t=p.state.shadowsArray,Rt=J.state.version,Lt=Ut.getParameters(L,J.state,_t,Z,nt),Dt=Ut.getProgramCacheKey(Lt);let Wt=it.programs;it.environment=L.isMeshStandardMaterial?Z.environment:null,it.fog=Z.fog,it.envMap=(L.isMeshStandardMaterial?Q:C).get(L.envMap||it.environment),it.envMapRotation=it.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,Wt===void 0&&(L.addEventListener("dispose",Gt),Wt=new Map,it.programs=Wt);let Xt=Wt.get(Dt);if(Xt!==void 0){if(it.currentProgram===Xt&&it.lightsStateVersion===Rt)return Va(L,Lt),Xt}else Lt.uniforms=Ut.getUniforms(L),L.onBeforeCompile(Lt,v),Xt=Ut.acquireProgram(Lt,Dt),Wt.set(Dt,Xt),it.uniforms=Lt.uniforms;const kt=it.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(kt.clippingPlanes=Y.uniform),Va(L,Lt),it.needsLights=vh(L),it.lightsStateVersion=Rt,it.needsLights&&(kt.ambientLightColor.value=J.state.ambient,kt.lightProbe.value=J.state.probe,kt.directionalLights.value=J.state.directional,kt.directionalLightShadows.value=J.state.directionalShadow,kt.spotLights.value=J.state.spot,kt.spotLightShadows.value=J.state.spotShadow,kt.rectAreaLights.value=J.state.rectArea,kt.ltc_1.value=J.state.rectAreaLTC1,kt.ltc_2.value=J.state.rectAreaLTC2,kt.pointLights.value=J.state.point,kt.pointLightShadows.value=J.state.pointShadow,kt.hemisphereLights.value=J.state.hemi,kt.directionalShadowMap.value=J.state.directionalShadowMap,kt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,kt.spotShadowMap.value=J.state.spotShadowMap,kt.spotLightMatrix.value=J.state.spotLightMatrix,kt.spotLightMap.value=J.state.spotLightMap,kt.pointShadowMap.value=J.state.pointShadowMap,kt.pointShadowMatrix.value=J.state.pointShadowMatrix),it.currentProgram=Xt,it.uniformsList=null,Xt}function hs(L){if(L.uniformsList===null){const Z=L.currentProgram.getUniforms();L.uniformsList=Mr.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function Va(L,Z){const nt=St.get(L);nt.outputColorSpace=Z.outputColorSpace,nt.batching=Z.batching,nt.batchingColor=Z.batchingColor,nt.instancing=Z.instancing,nt.instancingColor=Z.instancingColor,nt.instancingMorph=Z.instancingMorph,nt.skinning=Z.skinning,nt.morphTargets=Z.morphTargets,nt.morphNormals=Z.morphNormals,nt.morphColors=Z.morphColors,nt.morphTargetsCount=Z.morphTargetsCount,nt.numClippingPlanes=Z.numClippingPlanes,nt.numIntersection=Z.numClipIntersection,nt.vertexAlphas=Z.vertexAlphas,nt.vertexTangents=Z.vertexTangents,nt.toneMapping=Z.toneMapping}function xh(L,Z,nt,it,J){Z.isScene!==!0&&(Z=et),F.resetTextureUnits();const _t=Z.fog,Rt=it.isMeshStandardMaterial?Z.environment:null,Lt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ns,Dt=(it.isMeshStandardMaterial?Q:C).get(it.envMap||Rt),Wt=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Xt=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),kt=!!nt.morphAttributes.position,te=!!nt.morphAttributes.normal,ie=!!nt.morphAttributes.color;let _e=qn;it.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(_e=v.toneMapping);const me=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,ee=me!==void 0?me.length:0,Ht=St.get(it),Ee=p.state.lights;if(W===!0&&(tt===!0||L!==y)){const De=L===y&&it.id===w;Y.setState(it,L,De)}let se=!1;it.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Ee.state.version||Ht.outputColorSpace!==Lt||J.isBatchedMesh&&Ht.batching===!1||!J.isBatchedMesh&&Ht.batching===!0||J.isBatchedMesh&&Ht.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Ht.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Ht.instancing===!1||!J.isInstancedMesh&&Ht.instancing===!0||J.isSkinnedMesh&&Ht.skinning===!1||!J.isSkinnedMesh&&Ht.skinning===!0||J.isInstancedMesh&&Ht.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ht.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ht.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ht.instancingMorph===!1&&J.morphTexture!==null||Ht.envMap!==Dt||it.fog===!0&&Ht.fog!==_t||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==Y.numPlanes||Ht.numIntersection!==Y.numIntersection)||Ht.vertexAlphas!==Wt||Ht.vertexTangents!==Xt||Ht.morphTargets!==kt||Ht.morphNormals!==te||Ht.morphColors!==ie||Ht.toneMapping!==_e||Ht.morphTargetsCount!==ee)&&(se=!0):(se=!0,Ht.__version=it.version);let sn=Ht.currentProgram;se===!0&&(sn=Kn(it,Z,J));let yi=!1,Ge=!1,us=!1;const he=sn.getUniforms(),Ze=Ht.uniforms;if(gt.useProgram(sn.program)&&(yi=!0,Ge=!0,us=!0),it.id!==w&&(w=it.id,Ge=!0),yi||y!==L){gt.buffers.depth.getReversed()?(K.copy(L.projectionMatrix),Tu(K),Au(K),he.setValue(D,"projectionMatrix",K)):he.setValue(D,"projectionMatrix",L.projectionMatrix),he.setValue(D,"viewMatrix",L.matrixWorldInverse);const He=he.map.cameraPosition;He!==void 0&&He.setValue(D,pt.setFromMatrixPosition(L.matrixWorld)),Mt.logarithmicDepthBuffer&&he.setValue(D,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&he.setValue(D,"isOrthographic",L.isOrthographicCamera===!0),y!==L&&(y=L,Ge=!0,us=!0)}if(J.isSkinnedMesh){he.setOptional(D,J,"bindMatrix"),he.setOptional(D,J,"bindMatrixInverse");const De=J.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),he.setValue(D,"boneTexture",De.boneTexture,F))}J.isBatchedMesh&&(he.setOptional(D,J,"batchingTexture"),he.setValue(D,"batchingTexture",J._matricesTexture,F),he.setOptional(D,J,"batchingIdTexture"),he.setValue(D,"batchingIdTexture",J._indirectTexture,F),he.setOptional(D,J,"batchingColorTexture"),J._colorsTexture!==null&&he.setValue(D,"batchingColorTexture",J._colorsTexture,F));const Je=nt.morphAttributes;if((Je.position!==void 0||Je.normal!==void 0||Je.color!==void 0)&&zt.update(J,nt,sn),(Ge||Ht.receiveShadow!==J.receiveShadow)&&(Ht.receiveShadow=J.receiveShadow,he.setValue(D,"receiveShadow",J.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Ze.envMap.value=Dt,Ze.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&Z.environment!==null&&(Ze.envMapIntensity.value=Z.environmentIntensity),Ge&&(he.setValue(D,"toneMappingExposure",v.toneMappingExposure),Ht.needsLights&&_h(Ze,us),_t&&it.fog===!0&&Et.refreshFogUniforms(Ze,_t),Et.refreshMaterialUniforms(Ze,it,N,R,p.state.transmissionRenderTarget[L.id]),Mr.upload(D,hs(Ht),Ze,F)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Mr.upload(D,hs(Ht),Ze,F),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&he.setValue(D,"center",J.center),he.setValue(D,"modelViewMatrix",J.modelViewMatrix),he.setValue(D,"normalMatrix",J.normalMatrix),he.setValue(D,"modelMatrix",J.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){const De=it.uniformsGroups;for(let He=0,Fr=De.length;He<Fr;He++){const jn=De[He];q.update(jn,sn),q.bind(jn,sn)}}return sn}function _h(L,Z){L.ambientLightColor.needsUpdate=Z,L.lightProbe.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function vh(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(L,Z,nt){St.get(L.texture).__webglTexture=Z,St.get(L.depthTexture).__webglTexture=nt;const it=St.get(L);it.__hasExternalTextures=!0,it.__autoAllocateDepthBuffer=nt===void 0,it.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,Z){const nt=St.get(L);nt.__webglFramebuffer=Z,nt.__useDefaultFramebuffer=Z===void 0};const Mh=D.createFramebuffer();this.setRenderTarget=function(L,Z=0,nt=0){A=L,E=Z,b=nt;let it=!0,J=null,_t=!1,Rt=!1;if(L){const Dt=St.get(L);if(Dt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(D.FRAMEBUFFER,null),it=!1;else if(Dt.__webglFramebuffer===void 0)F.setupRenderTarget(L);else if(Dt.__hasExternalTextures)F.rebindTextures(L,St.get(L.texture).__webglTexture,St.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const kt=L.depthTexture;if(Dt.__boundDepthTexture!==kt){if(kt!==null&&St.has(kt)&&(L.width!==kt.image.width||L.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(L)}}const Wt=L.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Rt=!0);const Xt=St.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Xt[Z])?J=Xt[Z][nt]:J=Xt[Z],_t=!0):L.samples>0&&F.useMultisampledRTT(L)===!1?J=St.get(L).__webglMultisampledFramebuffer:Array.isArray(Xt)?J=Xt[nt]:J=Xt,T.copy(L.viewport),O.copy(L.scissor),B=L.scissorTest}else T.copy(z).multiplyScalar(N).floor(),O.copy(k).multiplyScalar(N).floor(),B=$;if(nt!==0&&(J=Mh),gt.bindFramebuffer(D.FRAMEBUFFER,J)&&it&&gt.drawBuffers(L,J),gt.viewport(T),gt.scissor(O),gt.setScissorTest(B),_t){const Dt=St.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Dt.__webglTexture,nt)}else if(Rt){const Dt=St.get(L.texture),Wt=Z;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Dt.__webglTexture,nt,Wt)}else if(L!==null&&nt!==0){const Dt=St.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Dt.__webglTexture,nt)}w=-1},this.readRenderTargetPixels=function(L,Z,nt,it,J,_t,Rt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=St.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Rt!==void 0&&(Lt=Lt[Rt]),Lt){gt.bindFramebuffer(D.FRAMEBUFFER,Lt);try{const Dt=L.texture,Wt=Dt.format,Xt=Dt.type;if(!Mt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-it&&nt>=0&&nt<=L.height-J&&D.readPixels(Z,nt,it,J,Ft.convert(Wt),Ft.convert(Xt),_t)}finally{const Dt=A!==null?St.get(A).__webglFramebuffer:null;gt.bindFramebuffer(D.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(L,Z,nt,it,J,_t,Rt){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=St.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Rt!==void 0&&(Lt=Lt[Rt]),Lt){const Dt=L.texture,Wt=Dt.format,Xt=Dt.type;if(!Mt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=L.width-it&&nt>=0&&nt<=L.height-J){gt.bindFramebuffer(D.FRAMEBUFFER,Lt);const kt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,kt),D.bufferData(D.PIXEL_PACK_BUFFER,_t.byteLength,D.STREAM_READ),D.readPixels(Z,nt,it,J,Ft.convert(Wt),Ft.convert(Xt),0);const te=A!==null?St.get(A).__webglFramebuffer:null;gt.bindFramebuffer(D.FRAMEBUFFER,te);const ie=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await bu(D,ie,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,kt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,_t),D.deleteBuffer(kt),D.deleteSync(ie),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,Z=null,nt=0){L.isTexture!==!0&&(Gi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,L=arguments[1]);const it=Math.pow(2,-nt),J=Math.floor(L.image.width*it),_t=Math.floor(L.image.height*it),Rt=Z!==null?Z.x:0,Lt=Z!==null?Z.y:0;F.setTexture2D(L,0),D.copyTexSubImage2D(D.TEXTURE_2D,nt,0,0,Rt,Lt,J,_t),gt.unbindTexture()};const yh=D.createFramebuffer(),Sh=D.createFramebuffer();this.copyTextureToTexture=function(L,Z,nt=null,it=null,J=0,_t=null){L.isTexture!==!0&&(Gi("WebGLRenderer: copyTextureToTexture function signature has changed."),it=arguments[0]||null,L=arguments[1],Z=arguments[2],_t=arguments[3]||0,nt=null),_t===null&&(J!==0?(Gi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=J,J=0):_t=0);let Rt,Lt,Dt,Wt,Xt,kt,te,ie,_e;const me=L.isCompressedTexture?L.mipmaps[_t]:L.image;if(nt!==null)Rt=nt.max.x-nt.min.x,Lt=nt.max.y-nt.min.y,Dt=nt.isBox3?nt.max.z-nt.min.z:1,Wt=nt.min.x,Xt=nt.min.y,kt=nt.isBox3?nt.min.z:0;else{const Je=Math.pow(2,-J);Rt=Math.floor(me.width*Je),Lt=Math.floor(me.height*Je),L.isDataArrayTexture?Dt=me.depth:L.isData3DTexture?Dt=Math.floor(me.depth*Je):Dt=1,Wt=0,Xt=0,kt=0}it!==null?(te=it.x,ie=it.y,_e=it.z):(te=0,ie=0,_e=0);const ee=Ft.convert(Z.format),Ht=Ft.convert(Z.type);let Ee;Z.isData3DTexture?(F.setTexture3D(Z,0),Ee=D.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(F.setTexture2DArray(Z,0),Ee=D.TEXTURE_2D_ARRAY):(F.setTexture2D(Z,0),Ee=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,Z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,Z.unpackAlignment);const se=D.getParameter(D.UNPACK_ROW_LENGTH),sn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),yi=D.getParameter(D.UNPACK_SKIP_PIXELS),Ge=D.getParameter(D.UNPACK_SKIP_ROWS),us=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,me.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,me.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Wt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Xt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,kt);const he=L.isDataArrayTexture||L.isData3DTexture,Ze=Z.isDataArrayTexture||Z.isData3DTexture;if(L.isDepthTexture){const Je=St.get(L),De=St.get(Z),He=St.get(Je.__renderTarget),Fr=St.get(De.__renderTarget);gt.bindFramebuffer(D.READ_FRAMEBUFFER,He.__webglFramebuffer),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Fr.__webglFramebuffer);for(let jn=0;jn<Dt;jn++)he&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.get(L).__webglTexture,J,kt+jn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.get(Z).__webglTexture,_t,_e+jn)),D.blitFramebuffer(Wt,Xt,Rt,Lt,te,ie,Rt,Lt,D.DEPTH_BUFFER_BIT,D.NEAREST);gt.bindFramebuffer(D.READ_FRAMEBUFFER,null),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(J!==0||L.isRenderTargetTexture||St.has(L)){const Je=St.get(L),De=St.get(Z);gt.bindFramebuffer(D.READ_FRAMEBUFFER,yh),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Sh);for(let He=0;He<Dt;He++)he?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Je.__webglTexture,J,kt+He):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Je.__webglTexture,J),Ze?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,De.__webglTexture,_t,_e+He):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,De.__webglTexture,_t),J!==0?D.blitFramebuffer(Wt,Xt,Rt,Lt,te,ie,Rt,Lt,D.COLOR_BUFFER_BIT,D.NEAREST):Ze?D.copyTexSubImage3D(Ee,_t,te,ie,_e+He,Wt,Xt,Rt,Lt):D.copyTexSubImage2D(Ee,_t,te,ie,Wt,Xt,Rt,Lt);gt.bindFramebuffer(D.READ_FRAMEBUFFER,null),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ze?L.isDataTexture||L.isData3DTexture?D.texSubImage3D(Ee,_t,te,ie,_e,Rt,Lt,Dt,ee,Ht,me.data):Z.isCompressedArrayTexture?D.compressedTexSubImage3D(Ee,_t,te,ie,_e,Rt,Lt,Dt,ee,me.data):D.texSubImage3D(Ee,_t,te,ie,_e,Rt,Lt,Dt,ee,Ht,me):L.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,_t,te,ie,Rt,Lt,ee,Ht,me.data):L.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,_t,te,ie,me.width,me.height,ee,me.data):D.texSubImage2D(D.TEXTURE_2D,_t,te,ie,Rt,Lt,ee,Ht,me);D.pixelStorei(D.UNPACK_ROW_LENGTH,se),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,sn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,yi),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ge),D.pixelStorei(D.UNPACK_SKIP_IMAGES,us),_t===0&&Z.generateMipmaps&&D.generateMipmap(Ee),gt.unbindTexture()},this.copyTextureToTexture3D=function(L,Z,nt=null,it=null,J=0){return L.isTexture!==!0&&(Gi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),nt=arguments[0]||null,it=arguments[1]||null,L=arguments[2],Z=arguments[3],J=arguments[4]||0),Gi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,Z,nt,it,J)},this.initRenderTarget=function(L){St.get(L).__webglFramebuffer===void 0&&F.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?F.setTextureCube(L,0):L.isData3DTexture?F.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?F.setTexture2DArray(L,0):F.setTexture2D(L,0),gt.unbindTexture()},this.resetState=function(){E=0,b=0,A=null,gt.reset(),Kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}class Tg extends ql{constructor(){super();const t=new Be;t.deleteAttribute("uv");const e=new fe({side:Ie}),n=new fe,s=new zf(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new $t(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new $t(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new $t(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new $t(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new $t(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const u=new $t(t,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);const h=new $t(t,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);const d=new $t(t,zi(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new $t(t,zi(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const m=new $t(t,zi(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);const _=new $t(t,zi(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const x=new $t(t,zi(20));x.position.set(3.235,11.486,-12.541),x.scale.set(2.5,2,.1),this.add(x);const p=new $t(t,zi(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function zi(i){const t=new Tn;return t.color.setScalar(i),t}class Ag{constructor(t,e){this.level=t,this.syllabus=e,this.S=t.recommended_world_scale||1.5;for(const n of t.spaces)this.spaceById.set(n.id,n);for(const n of t.outdoor)this.outdoorById.set(n.id,n);for(const n of t.wings)this.wingById.set(n.id,n);for(const n of t.exhibits)this.exhibitById.set(n.id,n);for(const n of t.doors)this.doorById.set(n.id,n);for(const n of t.walls)this.wallById.set(n.id,n);for(const n of e.sections)for(const s of n.categories){this.categoryTitle.set(s.id,s.title);for(const r of s.items)this.itemById.set(r.id,r)}this.rooms=t.navigation.syllabus_order.map(n=>this.spaceById.get(n)).filter(n=>!!n)}S;spaceById=new Map;outdoorById=new Map;wingById=new Map;exhibitById=new Map;itemById=new Map;categoryTitle=new Map;doorById=new Map;wallById=new Map;rooms;placeName(t){if(t==="outside")return"Forecourt";const e=this.spaceById.get(t);return e?e.kind==="room"?`${e.id} ${e.name}`:e.name:this.outdoorById.get(t)?.name??t}wingDeep(t){return this.level.colours.deep[t]??"#6c5a3f"}wingFloor(t){return this.level.colours.floor[t]??"#eee"}spaceAt(t,e){for(const n of this.level.spaces){const[s,r,o,a]=n.rect;if(t>=s&&t<=s+o&&e>=r&&e<=r+a)return n}}outdoorAt(t,e){for(const n of this.level.outdoor){const[s,r,o,a]=n.rect;if(t>=s&&t<=s+o&&e>=r&&e<=r+a)return n}}}async function Rg(i){let t=0;const e=async r=>{const o=await fetch(r);if(!o.ok)throw new Error(`Could not load ${r} (HTTP ${o.status})`);const a=await o.json();return i(++t/2),a},[n,s]=await Promise.all([e("data/gallery-level.json"),e("data/syllabus.json")]);return new Ag(n,s)}function xa(i){return i.replace(/`([^`]*)`/g,"$1").replace(/\*\*([^*]+)\*\*/g,"$1").replace(/\*([^*]+)\*/g,"$1")}const Cg={1:"Foundation",2:"Intermediate",3:"Advanced"};class Pg{colliders=[];grid=new Map;cell=4;bounds={x0:-1/0,z0:-1/0,x1:1/0,z1:1/0};add(t){this.colliders.push(t);const[e,n,s,r]=Lg(t);for(let o=Math.floor(e/this.cell);o<=Math.floor(s/this.cell);o++)for(let a=Math.floor(n/this.cell);a<=Math.floor(r/this.cell);a++){const l=`${o},${a}`;let c=this.grid.get(l);c||this.grid.set(l,c=[]),c.push(t)}}box(t,e,n,s){this.add({kind:"box",x0:Math.min(t,n),z0:Math.min(e,s),x1:Math.max(t,n),z1:Math.max(e,s)})}circle(t,e,n){this.add({kind:"circle",x:t,z:e,r:n})}resolve(t,e,n){for(let s=0;s<4;s++){let r=!1;const o=new Set;for(let a=Math.floor((t-n)/this.cell);a<=Math.floor((t+n)/this.cell);a++)for(let l=Math.floor((e-n)/this.cell);l<=Math.floor((e+n)/this.cell);l++){const c=this.grid.get(`${a},${l}`);if(c)for(const u of c){if(o.has(u))continue;o.add(u);const h=Ig(u,t,e,n);h&&(t=h[0],e=h[1],r=!0)}}if(!r)break}return t=Math.min(Math.max(t,this.bounds.x0+n),this.bounds.x1-n),e=Math.min(Math.max(e,this.bounds.z0+n),this.bounds.z1-n),[t,e]}free(t,e,n){const[s,r]=this.resolve(t,e,n);return Math.hypot(s-t,r-e)<1e-4}}function Lg(i){switch(i.kind){case"box":return[i.x0,i.z0,i.x1,i.z1];case"circle":return[i.x-i.r,i.z-i.r,i.x+i.r,i.z+i.r];case"ellipse":return[i.x-i.rx,i.z-i.rz,i.x+i.rx,i.z+i.rz]}}function Ig(i,t,e,n){if(i.kind==="box"){const c=Math.min(Math.max(t,i.x0),i.x1),u=Math.min(Math.max(e,i.z0),i.z1),h=t-c,d=e-u,f=h*h+d*d;if(f>=n*n)return null;if(f>1e-9){const M=Math.sqrt(f);return[c+h/M*n,u+d/M*n]}const m=[[t-i.x0,i.x0-n,e],[i.x1-t,i.x1+n,e]],_=[[e-i.z0,t,i.z0-n],[i.z1-e,t,i.z1+n]];let x=[m[0][1],e],p=m[0][0];return m[1][0]<p&&(p=m[1][0],x=[m[1][1],e]),_[0][0]<p&&(p=_[0][0],x=[t,_[0][2]]),_[1][0]<p&&(x=[t,_[1][2]]),x}if(i.kind==="circle"){const c=t-i.x,u=e-i.z,h=Math.hypot(c,u),d=i.r+n;return h>=d?null:h<1e-6?[i.x+d,e]:[i.x+c/h*d,i.z+u/h*d]}const s=i.rx+n,r=i.rz+n,o=(t-i.x)/s,a=(e-i.z)/r,l=Math.hypot(o,a);return l>=1?null:l<1e-6?[i.x+s,e]:[i.x+o/l*s,i.z+a/l*r]}function Cn(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new le;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(e){let u=0;const h=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(const u in r){const h=Zc(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let _=0;_<o[u].length;++_)f.push(o[u][_][d]);const m=Zc(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function Zc(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new tn(o,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let d=0,f=u.count;d<f;d++)for(let m=0;m<e;m++){const _=u.getComponent(d,m);a.setComponent(d+h,m,_)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}class Dg{parts=new Map;add(t,e,n){const s=Ng(e,n);let r=this.parts.get(t);r||this.parts.set(t,r=[]),r.push(s)}box(t,e,n,s={}){const r=Fg(e,n,s.skip??[]);r&&this.add(t,r,s.tint)}quad(t,e,n,s){const r=new le,o=[e[0],e[1],e[2],e[0],e[2],e[3]].flatMap(u=>[u.x,u.y,u.z]),a=new I().subVectors(e[1],e[0]).cross(new I().subVectors(e[2],e[0])).normalize(),l=new Array(6).fill(0).flatMap(()=>[a.x,a.y,a.z]),c=[n[0],n[1],n[2],n[0],n[2],n[3]].flat();r.setAttribute("position",new Nt(o,3)),r.setAttribute("normal",new Nt(l,3)),r.setAttribute("uv",new Nt(c,2)),this.add(t,r,s)}build(t,e={}){const n=new re;for(const[s,r]of this.parts){const o=t[s];if(!o){console.warn("No material for",s);continue}const a=Cn(r,!1);if(!a)continue;a.computeBoundingSphere();const l=new $t(a,o);l.name=s,l.castShadow=e.cast?e.cast.has(s):!0,l.receiveShadow=e.receive??!0,l.matrixAutoUpdate=!1,n.add(l)}return this.parts.clear(),n}}const Ug=new Bt(1,1,1);function Ng(i,t){let e=i.index?i.toNonIndexed():i;for(const r of Object.keys(e.attributes))["position","normal","uv","color"].includes(r)||e.deleteAttribute(r);e.attributes.normal||e.computeVertexNormals();const n=e.attributes.position.count;e.attributes.uv||e.setAttribute("uv",new Nt(new Float32Array(n*2),2));const s=t??Ug;if(!e.attributes.color){const r=new Float32Array(n*3);for(let o=0;o<n;o++)r.set([s.r,s.g,s.b],o*3);e.setAttribute("color",new Nt(r,3))}return e.morphAttributes={},e.clearGroups(),e}function Fg(i,t,e=[]){const n=[],s=[],r=[],o=(m,_,x,p)=>{if(e.includes(m))return;const[M,g,v,S]=x;for(const E of[M,g,v,M,v,S])n.push(...E),s.push(..._),r.push(...p(E))},[a,l,c]=[i.x,i.y,i.z],[u,h,d]=[t.x,t.y,t.z];if(o("px",[1,0,0],[[u,l,d],[u,l,c],[u,h,c],[u,h,d]],m=>[-m[2],m[1]]),o("nx",[-1,0,0],[[a,l,c],[a,l,d],[a,h,d],[a,h,c]],m=>[m[2],m[1]]),o("py",[0,1,0],[[a,h,d],[u,h,d],[u,h,c],[a,h,c]],m=>[m[0],-m[2]]),o("ny",[0,-1,0],[[a,l,c],[u,l,c],[u,l,d],[a,l,d]],m=>[m[0],m[2]]),o("pz",[0,0,1],[[a,l,d],[u,l,d],[u,h,d],[a,h,d]],m=>[m[0],m[1]]),o("nz",[0,0,-1],[[u,l,c],[a,l,c],[a,h,c],[u,h,c]],m=>[-m[0],m[1]]),!n.length)return null;const f=new le;return f.setAttribute("position",new Nt(n,3)),f.setAttribute("normal",new Nt(s,3)),f.setAttribute("uv",new Nt(r,2)),f}function ze(i,t,e){const n=i.attributes.uv;for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*t,n.getY(s)*e);return i}function As(i){const t=i.attributes.position,e=new Float32Array(t.count*2);for(let n=0;n<t.count;n++)e[n*2]=t.getX(n),e[n*2+1]=-t.getZ(n);return i.setAttribute("uv",new Nt(e,2)),i}function Me(i,t,e=!1,n=24){const s=new Na(i,n);if(s.rotateX(Math.PI/2),e){const r=s.attributes.normal;for(let o=0;o<r.count;o++)r.setXYZ(o,0,-1,0)}else{const r=s.index;for(let a=0;a<r.count;a+=3){const l=r.getX(a+1);r.setX(a+1,r.getX(a+2)),r.setX(a+2,l)}const o=s.attributes.normal;for(let a=0;a<o.count;a++)o.setXYZ(a,0,1,0)}return s.translate(0,t,0),As(s)}function Ve(i,t,e,n){const s=new di;return s.moveTo(i,t),s.lineTo(i+e,t),s.lineTo(i+e,t+n),s.lineTo(i,t+n),s.closePath(),s}function vs(i,t,e,n,s,r){r=Math.min(r,n/2,s/2),i.moveTo(t+r,e),i.lineTo(t+n-r,e),i.quadraticCurveTo(t+n,e,t+n,e+r),i.lineTo(t+n,e+s-r),i.quadraticCurveTo(t+n,e+s,t+n-r,e+s),i.lineTo(t+r,e+s),i.quadraticCurveTo(t,e+s,t,e+s-r),i.lineTo(t,e+r),i.quadraticCurveTo(t,e,t+r,e)}function Og(i){let t=i>>>0;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)%1e5/1e5)}const ka=new I(0,1,0);function zg(i=1024){const t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d"),n=i/2;let s=7;const r=()=>(s=s*16807%2147483647)/2147483647,o=(_,x,p,M,g,v)=>{e.save(),e.translate(_,x),e.rotate(p);const S=78+r()*22,E=24+r()*16,b=e.createLinearGradient(0,-g,0,g);b.addColorStop(0,`hsl(${S}, ${E}%, ${v+9}%)`),b.addColorStop(.5,`hsl(${S}, ${E}%, ${v+3}%)`),b.addColorStop(1,`hsl(${S+4}, ${E-6}%, ${v-6}%)`),e.fillStyle=b,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(M*.25,-g*1.05,M*.72,-g*.85,M,0),e.bezierCurveTo(M*.7,g*.9,M*.25,g*1,0,0),e.fill(),e.strokeStyle=`hsla(${S-10}, 30%, ${v+16}%, 0.55)`,e.lineWidth=Math.max(1,g*.08),e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(M*.5,-g*.08,M*.96,0),e.stroke(),e.lineWidth=Math.max(.6,g*.04);for(let A=1;A<5;A++){const w=A/5.5;for(const y of[-1,1])e.beginPath(),e.moveTo(M*w,0),e.lineTo(M*(w+.12),y*g*.55*Math.sin(Math.PI*(w+.1))),e.stroke()}e.restore()};for(let _=0;_<4;_++){const x=_%2*n,p=Math.floor(_/2)*n;e.save(),e.beginPath(),e.rect(x+2,p+2,n-4,n-4),e.clip();const M=[];let g=x+n/2,v=p+4,S=Math.PI/2+(r()-.5)*.3;const E=n/14;for(let y=0;y<12;y++)M.push([g,v]),S+=(r()-.5)*.35,g+=Math.cos(S)*E,v+=Math.sin(S)*E;const b=[];for(let y=1;y<M.length;y++){const[T,O]=M[y],[B,H]=M[y-1],G=Math.atan2(O-H,T-B),X=y/M.length,R=n*(.17+.08*Math.sin(Math.PI*X))*(.85+r()*.3);for(const N of[-1,1]){if(r()<.12)continue;const P=G+N*(.55+r()*.5);b.push([T,O,P,R,R*(.32+r()*.08),r()<.45?0:1])}}const[A,w]=M[M.length-1];b.push([A,w,S,n*.2,n*.07,1]);for(const[y,T,O,B,H,G]of b)G||o(y,T,O,B,H,24+r()*6);e.strokeStyle="#5b4a36",e.lineCap="round";for(let y=1;y<M.length;y++)e.lineWidth=7*(1-y/M.length)+2,e.beginPath(),e.moveTo(M[y-1][0],M[y-1][1]),e.lineTo(M[y][0],M[y][1]),e.stroke();for(const[y,T,O,B,H,G]of b)G&&o(y,T,O,B,H,31+r()*8);e.restore()}const a=e.getImageData(0,0,i,i).data,l=new Uint8Array(a.length);let c=0,u=0,h=0,d=0;for(let _=0;_<a.length;_+=4)a[_+3]>200&&(c+=a[_],u+=a[_+1],h+=a[_+2],d++);const f=[c/d,u/d,h/d];for(let _=0;_<a.length;_+=4){const x=a[_+3],p=x/255;for(let M=0;M<3;M++)l[_+M]=Math.round(a[_+M]*p+f[M]*(1-p));l[_+3]=x}const m=new Pr(l,i,i,Qe);return m.colorSpace=ue,m.mipmaps=Bg(l,i),m.generateMipmaps=!1,m.minFilter=dn,m.magFilter=ln,m.anisotropy=4,m.needsUpdate=!0,m}function Bg(i,t){const e=(a,l)=>{let c=0;for(let u=3;u<a.length;u+=4)a[u]*l>=127.5&&c++;return c/(a.length/4)},n=e(i,1),s=[{data:i,width:t,height:t}];let r=i,o=t;for(;o>1;){const a=o/2,l=new Uint8Array(a*a*4);for(let f=0;f<a;f++)for(let m=0;m<a;m++)for(let _=0;_<4;_++){const x=(p,M)=>r[(M*o+p)*4+_];l[(f*a+m)*4+_]=(x(2*m,2*f)+x(2*m+1,2*f)+x(2*m,2*f+1)+x(2*m+1,2*f+1))/4}let c=.5,u=8;for(let f=0;f<18;f++){const m=(c+u)/2;e(l,m)<n?c=m:u=m}const h=(c+u)/2,d=new Uint8Array(l);for(let f=3;f<d.length;f+=4)d[f]=Math.min(255,Math.round(l[f]*h));s.push({data:d,width:a,height:a}),r=l,o=a}return s}function kg(){const i=new fe({map:zg(),vertexColors:!0,roughness:.72,envMapIntensity:.45,alphaTest:.5,alphaToCoverage:!0});return i.name="leaves",i}function Jc(i,t,e,n,s,r,o=!1){const a=new I().subVectors(e,t),l=a.length(),c=new en(s,n,l+s*.8,r,1,!o);c.translate(0,l/2,0),c.applyQuaternion(new hn().setFromUnitVectors(ka,a.normalize())),c.translate(t.x,t.y,t.z),i.add("bark",ze(c,Math.max(.15,2*Math.PI*n),l))}function Kc(i,t,e){const n=Math.abs(i.y)>.95?new I(1,0,0):ka,s=new I().crossVectors(i,n).normalize();return s.applyAxisAngle(i,e),i.clone().applyAxisAngle(s,t).normalize()}function Hg(i,t,e,n,s,r){const o=!!r.far,a=new I(t,n+r.trunk+r.crown*.62,e),l=r.crown,c=r.crown*.82,u=S=>Math.hypot((S.x-a.x)/l,(S.y-a.y)/c,(S.z-a.z)/l),h=[],d=[],f=[],m=[],_=new Bt,x=new Bt().setHSL(.2+s()*.06,.12+s()*.1,.42+s()*.05),p=(S,E)=>{const b=r.sprig*(.75+s()*.5),A=new I().subVectors(S,a).normalize(),w=E.clone().multiplyScalar(.5).add(A).add(new I(0,-.35-s()*.3,0)).normalize(),y=new I().crossVectors(w,new I(s()-.5,s()-.5,s()-.5)).normalize(),T=S.clone().addScaledVector(y,-b/2),O=S.clone().addScaledVector(y,b/2),B=O.clone().addScaledVector(w,b),H=T.clone().addScaledVector(w,b),G=Math.floor(s()*4),X=G%2*.5,R=Math.floor(G/2)*.5,N=[[X+.5,R],[X,R],[X,R+.5],[X+.5,R+.5]],P=$=>new I(($.x-a.x)/l,($.y-a.y)/c+.35,($.z-a.z)/l).normalize(),U=Cr.clamp(u(S),0,1),z=.55+.45*U*U;_.copy(x).offsetHSL((s()-.5)*.03,0,(s()-.5)*.08),_.setRGB(_.r*2*z,_.g*2*z,_.b*2*z);const k=[T,O,B,H];for(const $ of[[0,1,2,0,2,3],[0,2,1,0,3,2]])for(const V of $){const W=k[V],tt=P(W);h.push(W.x,W.y,W.z),d.push(tt.x,tt.y,tt.z),f.push(N[V][0],N[V][1]),m.push(_.r,_.g,_.b)}},M=(S,E,b,A,w)=>{const y=o?2:3,T=w===0?5:w===1?4:3,O=w===0?12:w===1?8:w===2?6:4,B=[S.clone()],H=[A],G=E.clone(),X=w===0?A*.55:A*.35;for(let U=1;U<=T;U++){G.add(new I(s()-.5,s()-.5,s()-.5).multiplyScalar(w===0?.12:.35)),G.addScaledVector(ka,w===0?.08:.1).normalize();const z=B[U-1].clone().addScaledVector(G,b/T);if(w>0&&u(z)>1){const k=new I().subVectors(a,z).normalize();G.addScaledVector(k,.6).normalize(),z.copy(B[U-1]).addScaledVector(G,b/T)}B.push(z),H.push(A+(X-A)*(U/T))}if(w<y)for(let U=0;U<T;U++)(H[U]>.012||w<2)&&Jc(i,B[U],B[U+1],H[U],H[U+1],O,!0);if(w===0&&Jc(i,S.clone().setY(S.y-.05),S.clone().setY(S.y+.45),A*1.55,A,12),w===y){for(let z=0;z<6;z++){const k=.25+.75*(z/5),$=Math.min(T-1,Math.floor(k*T)),V=k*T-$,W=B[$].clone().lerp(B[$+1],V);p(W,G)}return}const R=w===0?6+Math.floor(s()*2):w===1?(o?6:5)+Math.floor(s()*2):5,N=w===0?.55:.25;let P=s()*Math.PI*2;for(let U=0;U<R;U++){const z=N+(1-N)*(U+.5)/R,k=Math.min(T-1,Math.floor(z*T)),$=z*T-k,V=B[k].clone().lerp(B[k+1],$),W=H[k]+(H[k+1]-H[k])*$;P+=2.39996+(s()-.5)*.4;let tt,K;w===0?(tt=Kc(G,.6+s()*.45+(1-z)*.5,P),K=l*(.85+s()*.3)*(1.1-.4*z)):(tt=Kc(G,.5+s()*.45,P),K=b*(.5+s()*.2)*(1.1-.5*z)),M(V,tt,K,W*(w===0?.62:.6),w+1)}w===0&&M(B[T],G.clone(),l*.9,X,1)},g=new I((s()-.5)*.12,1,(s()-.5)*.12).normalize();M(new I(t,n,e),g,r.trunk+l*.45,r.radius,0);const v=new le;v.setAttribute("position",new Nt(h,3)),v.setAttribute("normal",new Nt(d,3)),v.setAttribute("uv",new Nt(f,2)),v.setAttribute("color",new Nt(m,3)),i.add("leaves",v)}const jc=["ashlar","plaster","linen","parquet","travertine","marble","walnut","bronze","lawn","gravel","paving","bark","foliage","sandstone","wall_1","wall_2","wall_3","wall_4","wall_5","wall_6","wall_7","wall_8","floor_1","floor_2","floor_3","floor_4","floor_5","floor_6","floor_7","floor_8","ceil_1","ceil_2","ceil_3","ceil_4","ceil_5","ceil_6","ceil_7","ceil_8","cherry","greymarble","oak","rosewood","ebony","verde"],_a={1:{trim:"cherry",glazing:"cross",bars:"#7a4a2e",pane:.9},2:{trim:"greymarble",glazing:"grid",bars:"#8c949a",pane:.6},3:{trim:"oak",glazing:"oblong",bars:"#9a8462",pane:.55},4:{trim:"rosewood",glazing:"lozenge",bars:"#6e3a35",pane:.9},5:{trim:"ebony",glazing:"cross",bars:"#3a3440",pane:.8},6:{trim:"walnut",glazing:"grid",bars:"#9b7a3c",pane:.75},7:{trim:"verde",glazing:"lozenge",bars:"#4d5f58",pane:.8},8:{trim:"oak",glazing:"oblong",bars:"#5e4a36",pane:.6}},Rs={ashlar:{tex:"ashlar",tile:3.4,color:"#e9e2d6",rough:.92,normal:.9},plaster:{tex:"plaster",tile:3.2,color:"#fbf6ec",rough:.95,normal:.5},ceiling:{tex:"plaster",tile:4,color:"#fffaf2",rough:.97,normal:.3,side:xe},linen:{tex:"linen",tile:1.1,color:"#ffffff",rough:.96,normal:.6,vertexColors:!0},parquet:{tex:"parquet",tile:1.7,color:"#c4b29e",rough:.55,normal:.6,env:.7},travertine:{tex:"travertine",tile:3,color:"#f5eee2",rough:.6,normal:.6,env:.6},marble:{tex:"marble",tile:2.6,rough:.28,normal:.3,env:.9},walnut:{tex:"walnut",tile:1.4,color:"#e0d2c4",rough:.5,normal:.5},bronze:{tex:"bronze",tile:.8,color:"#f3e2c4",rough:.4,metal:.45,normal:.6,env:1.1},lawn:{tex:"lawn",tile:2,color:"#97a081",rough:.97,normal:.8,vertexColors:!0},gravel:{tex:"gravel",tile:1.4,color:"#e6dccb",rough:.95,normal:1},paving:{tex:"paving",tile:3,color:"#ece2d0",rough:.88,normal:.9},bark:{tex:"bark",tile:1,color:"#d8d2c8",rough:.95,normal:1},foliage:{tex:"foliage",tile:.9,color:"#c3cba9",rough:.85,normal:1,vertexColors:!0},sandstone:{tex:"sandstone",tile:2.2,color:"#f2ebe1",rough:.85,normal:.7},frame:{tex:"bronze",tile:.6,color:"#d9c09a",rough:.38,metal:.55,normal:.3,env:1},roof:{tex:"sandstone",tile:3,color:"#a9a39a",rough:.9,normal:.5},cherry:{tex:"cherry",tile:1.4,color:"#eadbd0",rough:.45,normal:.4,env:.7},greymarble:{tex:"greymarble",tile:2.2,rough:.3,normal:.3,env:.9},oak:{tex:"oak",tile:1.4,rough:.6,normal:.5},rosewood:{tex:"rosewood",tile:1.4,color:"#eadbd0",rough:.45,normal:.4,env:.7},ebony:{tex:"ebony",tile:1.2,color:"#d8d0c8",rough:.4,normal:.3,env:.8},verde:{tex:"verde",tile:2,rough:.3,normal:.3,env:.9}},Vg={1:[{tile:1.7},{tile:1.8,rough:.55,env:.7},{tile:2.4,normal:1.1,relief:2.2}],2:[{tile:1.2},{tile:2.4,rough:.35,env:.9},{tile:2}],3:[{tile:1.4,normal:.8},{tile:2.2,rough:.6},{tile:1.6}],4:[{tile:1.5},{tile:2.6,rough:.5,env:.7},{tile:2,normal:1.1,relief:2.2}],5:[{tile:1.2},{tile:1.8,rough:.5,env:.7},{tile:2.4}],6:[{tile:2.6,rough:.6,env:.7},{tile:1.8,rough:.35,env:.9},{tile:2.4,normal:1,relief:2}],7:[{tile:1.1},{tile:2.4,rough:.5,env:.7},{tile:2}],8:[{tile:1.1,normal:.8},{tile:1.4,rough:.8,normal:.9},{tile:2.8,color:"#fff1da"}]};for(const[i,[t,e,n]]of Object.entries(Vg))Rs[`wall_${i}`]={tex:`wall_${i}`,rough:.92,normal:.6,...t},Rs[`floor_${i}`]={tex:`floor_${i}`,rough:.55,normal:.6,env:.6,...e},Rs[`ceil_${i}`]={tex:`ceil_${i}`,rough:.95,normal:.5,side:xe,...n};const hh={};function uh(i){const t=Rs[i];if(!t)return[1,1];const e=hh[t.tex]??{scale:1,aspect:1},n=t.tile*e.scale;return[n,n*e.aspect]}const Ss=.5;async function Gg(i,t){const e=new nh,n=Math.min(8,i.capabilities.getMaxAnisotropy());let s=0;const r=jc.length*2,o=(m,_)=>new Promise(x=>{e.load(m,p=>{p.wrapS=p.wrapT=Qi,p.anisotropy=n,_&&(p.colorSpace=ue),t(++s/r),x(p)},void 0,()=>{console.warn("Texture missing:",m);const p=new Pr(new Uint8Array(_?[235,228,214,255]:[128,128,255,255]),1,1);p.needsUpdate=!0,t(++s/r),x(p)})});Object.assign(hh,await fetch("textures/layout.json").then(m=>m.ok?m.json():{}).catch(()=>({})));const a={},l={};await Promise.all(jc.map(async m=>{const[_,x]=await Promise.all([o(`textures/${m}.jpg`,!0),o(`textures/${m}_n.jpg`,!1)]);a[m]=_,l[m]=x}));const c={};for(const[m,_]of Object.entries(Rs)){const x=a[_.tex].clone(),[p,M]=uh(m);x.repeat.set(1/p,1/M);const g=l[_.tex].clone();g.repeat.copy(x.repeat);const v=new fe({map:x,normalMap:g,normalScale:new ut(_.normal??.6,_.normal??.6),color:new Bt(_.color??"#ffffff"),roughness:_.rough,metalness:_.metal??0,envMapIntensity:_.env??.55,vertexColors:!0,side:_.side??Pn});v.name=m,(m==="ceiling"||m.startsWith("ceil_"))&&(v.emissive=new Bt("#5c5345"),v.emissiveIntensity=.55,v.emissiveMap=x),_.side===xe&&(v.shadowSide=xe),_.relief&&Wg(v,_.relief),c[m]=v}const u=new fe({color:"#e9f1f2",transparent:!0,opacity:.12,roughness:.05,metalness:0,envMapIntensity:1.2,side:xe,depthWrite:!1});c.glass=u;const h=$g(),d=new fe({color:"#5f7d7c",roughness:.08,metalness:.15,envMapIntensity:1.4,normalMap:h,normalScale:new ut(.25,.25)});h.repeat.set(.5,.5),c.water=d;const f=(m,_,x)=>new fe({color:"#000000",emissive:"#fff4e2",emissiveIntensity:x,emissiveMap:Xg(m,_),roughness:1});c.laylight=f("grid","#8f7f69",1.05);for(const[m,_]of Object.entries(_a))c[`ceil_${m}`].emissiveIntensity*=Ss,c[`laylight_${m}`]=f(_.glazing,_.bars,1.05*.62);return c.leaves=kg(),c.lamp=new fe({color:"#1c160f",emissive:"#ffe9c4",emissiveIntensity:1.4}),c.coffers=new fe({map:qg(),color:"#fffaf1",roughness:.95,side:xe,envMapIntensity:.6}),c.coffers.shadowSide=xe,{mats:c,textures:a,water:d,glass:u,update(m){h.offset.set(m*.006,m*.004)}}}function Wg(i,t){i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      {
        float facing = clamp(dot(normal, nonPerturbedNormal), 0.0, 1.0);
        float lean = dot(normal - nonPerturbedNormal, normalize(vViewPosition));
        float k = pow(facing, ${t.toFixed(2)}) * (1.0 + 0.6 * lean);
        totalEmissiveRadiance *= k;
        diffuseColor.rgb *= mix(1.0, k, 0.6);
      }`)},i.customProgramCacheKey=()=>`relief${t}`}function Xg(i,t){const n=document.createElement("canvas");n.width=n.height=256;const s=n.getContext("2d"),r=s.createRadialGradient(256/2,256/2,256*.1,256/2,256/2,256*.75);r.addColorStop(0,"#fffaf1"),r.addColorStop(1,"#e9dfcf"),s.fillStyle=r,s.fillRect(0,0,256,256);for(let l=0;l<1600;l++)s.fillStyle=`rgba(190,178,158,${Math.random()*.07})`,s.fillRect(Math.random()*256,Math.random()*256,2,2);s.strokeStyle=t,s.fillStyle=t;const o=10;s.fillRect(0,0,256,o/2),s.fillRect(0,256-o/2,256,o/2),s.fillRect(0,0,o/2,256),s.fillRect(256-o/2,0,o/2,256),s.lineCap="square",i==="cross"?(s.lineWidth=o*.45,s.beginPath(),s.moveTo(256/2,0),s.lineTo(256/2,256),s.moveTo(0,256/2),s.lineTo(256,256/2),s.stroke()):i==="lozenge"&&(s.lineWidth=o*.4,s.beginPath(),s.moveTo(256/2,0),s.lineTo(256,256/2),s.lineTo(256/2,256),s.lineTo(0,256/2),s.closePath(),s.stroke());const a=new Yn(n);return a.colorSpace=ue,a.wrapS=a.wrapT=Qi,a.anisotropy=8,a}function qg(){const i=document.createElement("canvas");i.width=2048,i.height=512;const t=i.getContext("2d");t.fillStyle="#efe7d8",t.fillRect(0,0,i.width,i.height);const e=24,n=5,s=i.width/e,r=i.height/n;for(let a=0;a<n;a++)for(let l=0;l<e;l++){const c=l*s,u=a*r,h=9+a*1.5;for(let f=0;f<4;f++){const m=h+f*5;t.fillStyle=`rgba(120,100,75,${.06+f*.04})`,t.fillRect(c+m,u+m,s-2*m,r-2*m)}t.fillStyle="#e6dccb";const d=h+20;t.fillRect(c+d,u+d,s-2*d,r-2*d),t.fillStyle="rgba(180,150,90,0.55)",t.beginPath(),t.arc(c+s/2,u+r/2,Math.min(s,r)*.08,0,Math.PI*2),t.fill()}const o=new Yn(i);return o.colorSpace=ue,o.anisotropy=8,o}function $g(){const t=new Uint8Array(262144),e=(s,r)=>{const o=Math.PI*2/256;return Math.sin(s*o*3+Math.sin(r*o*2)*1.5)*.5+Math.sin(r*o*4+s*o*1)*.35+Math.sin((s+r)*o*5)*.2};for(let s=0;s<256;s++)for(let r=0;r<256;r++){const o=e(r+1,s)-e(r-1,s),a=e(r,s+1)-e(r,s-1),l=new I(-o*2,-a*2,1).normalize(),c=(s*256+r)*4;t[c]=(l.x*.5+.5)*255,t[c+1]=(l.y*.5+.5)*255,t[c+2]=(l.z*.5+.5)*255,t[c+3]=255}const n=new Pr(t,256,256);return n.wrapS=n.wrapT=Qi,n.generateMipmaps=!0,n.minFilter=dn,n.needsUpdate=!0,n}function En(i=new I(0,0,0),t=10,e=1,n=0,s=1,r=2,o=3,a=4,l=5,c=6,u=7){const h=t/2,d=[new I(i.x-h,i.y+h,i.z-h),new I(i.x-h,i.y+h,i.z+h),new I(i.x-h,i.y-h,i.z+h),new I(i.x-h,i.y-h,i.z-h),new I(i.x+h,i.y-h,i.z-h),new I(i.x+h,i.y-h,i.z+h),new I(i.x+h,i.y+h,i.z+h),new I(i.x+h,i.y+h,i.z-h)],f=[d[n],d[s],d[r],d[o],d[a],d[l],d[c],d[u]];return--e>=0?[...En(f[0],h,e,n,o,a,u,c,l,r,s),...En(f[1],h,e,n,u,c,s,r,l,a,o),...En(f[2],h,e,n,u,c,s,r,l,a,o),...En(f[3],h,e,r,o,n,s,c,u,a,l),...En(f[4],h,e,r,o,n,s,c,u,a,l),...En(f[5],h,e,a,o,r,l,c,s,n,u),...En(f[6],h,e,a,o,r,l,c,s,n,u),...En(f[7],h,e,c,l,r,s,n,o,a,u)]:f}const vi=new I(0,1,0);let Yg=null;const xn=()=>Yg??={mirror:new fe({color:"#eef0f3",metalness:1,roughness:.04,envMapIntensity:1.8}),silver:new fe({color:"#d4d6da",metalness:1,roughness:.2,envMapIntensity:1.4}),chrome:new fe({color:"#767c85",metalness:1,roughness:.08,envMapIntensity:1.6}),obsidian:new fe({color:"#0d0b10",metalness:0,roughness:.06,envMapIntensity:1.4}),bronze:new fe({color:"#8a6a45",metalness:.85,roughness:.36,envMapIntensity:1.2}),dark:new fe({color:"#4f3d2c",metalness:.75,roughness:.42,envMapIntensity:1}),gilt:new fe({color:"#d2a950",metalness:1,roughness:.24,envMapIntensity:1.5})},be=(i,t,e=!0)=>{const n=new $t(i,t);return n.castShadow=e,n.receiveShadow=!0,n};function Ur(i,t=0){i.updateMatrixWorld(!0);const e=new Dn().setFromObject(i,!0);i.position.y+=t-e.min.y}function Zg(i,t,e){const n=Math.abs(i.y)>.95?new I(1,0,0):vi,s=new I().crossVectors(i,n).normalize();return s.applyAxisAngle(i,e),i.clone().applyAxisAngle(s,t).normalize()}function Ha(i,t,e,n,s=8){const r=new I().subVectors(t,i),o=r.length(),a=new en(n,e,o,s,1,!1);return a.translate(0,o/2,0),a.applyQuaternion(new hn().setFromUnitVectors(vi,r.normalize())),a.translate(i.x,i.y,i.z),a}function Nr(i,t,e){const n=[[t*1.6,0],[t*1.6,t*.5],[t*.9,t*.9],[t*.55,t*1.4],[t*.5,i-t*.5],[t*.9,i-t*.2],[t*.9,i],[0,i]].map(([s,r])=>new ut(s,r));return be(new Wn(n,32),e)}function Jg(i){const n=i*.95,s=n/27,r=(x,p,M)=>{if(x<0||p<0||M<0||x>=27||p>=27||M>=27)return!1;for(let g=0;g<3;g++){if(+(x%3===1)+ +(p%3===1)+ +(M%3===1)>=2)return!1;x=Math.floor(x/3),p=Math.floor(p/3),M=Math.floor(M/3)}return!0},o=[],a=[],l=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],c=x=>{const[p,M,g]=x;let v,S;return p?[v,S]=[new I(0,1,0),new I(0,0,1)]:M?[v,S]=[new I(0,0,1),new I(1,0,0)]:[v,S]=[new I(1,0,0),new I(0,1,0)],p+M+g>0?[v,S]:[S,v]},u=s/2;for(let x=0;x<27;x++)for(let p=0;p<27;p++)for(let M=0;M<27;M++){if(!r(x,p,M))continue;const g=new I((x+.5)*s-n/2,(p+.5)*s-n/2,(M+.5)*s-n/2);for(const v of l){if(r(x+v[0],p+v[1],M+v[2]))continue;const[S,E]=c(v),b=g.clone().add(new I(...v).multiplyScalar(u)),A=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([w,y])=>b.clone().addScaledVector(S,w*u).addScaledVector(E,y*u));for(const w of[0,1,2,0,2,3])o.push(A[w].x,A[w].y,A[w].z),a.push(...v)}}const h=new le;h.setAttribute("position",new Nt(o,3)),h.setAttribute("normal",new Nt(a,3)),h.applyQuaternion(new hn().setFromUnitVectors(new I(1,1,1).normalize(),vi)),h.rotateY(.3);const d=xn(),f=new re,m=be(h,d.bronze);f.add(m);const _=be(new en(i*.09,i*.06,i*.05,24),d.gilt);return _.position.y=i*.025,Ur(m,i*.035),f.add(_),{obj:f}}function Kg(i){const e=i*1.45/(2*Math.SQRT2),n=[new I(1,1,1),new I(1,-1,-1),new I(-1,1,-1),new I(-1,-1,1)].map(h=>h.multiplyScalar(e)),s=[],r=[],o=h=>{const d=h.reduce((f,m)=>f.add(m),new I).multiplyScalar(.25);for(const[f,m,_]of[[0,1,2],[0,1,3],[0,2,3],[1,2,3]]){let x=[h[f],h[m],h[_]];const p=new I().subVectors(x[1],x[0]).cross(new I().subVectors(x[2],x[0])).normalize(),M=x[0].clone().sub(d);p.dot(M)<0&&(x=[x[0],x[2],x[1]],p.negate());for(const g of x)s.push(g.x,g.y,g.z),r.push(p.x,p.y,p.z)}},a=(h,d)=>{if(d===0)return o(h);for(let f=0;f<4;f++)a(h.map(m=>m.clone().add(h[f]).multiplyScalar(.5)),d-1)};a(n,4);const l=new le;l.setAttribute("position",new Nt(s,3)),l.setAttribute("normal",new Nt(r,3)),l.applyQuaternion(new hn().setFromUnitVectors(new I(1,1,1).normalize(),vi)),l.rotateY(.5);const c=new re,u=be(l,xn().gilt);return c.add(u),Ur(u,.004),{obj:c}}function jg(i){const t=[],e=(s,r,o)=>{if(o===0){t.push(s);return}const a=r.clone().sub(s),l=s.clone().addScaledVector(a,1/3),c=s.clone().addScaledVector(a,2/3),u=s.clone().addScaledVector(a,.5).add(new ut(a.y,-a.x).multiplyScalar(Math.sqrt(3)/6));e(s,l,o-1),e(l,u,o-1),e(u,c,o-1),e(c,r,o-1)},n=[0,1,2].map(s=>new ut(Math.cos(-Math.PI/2+s*2*Math.PI/3),Math.sin(-Math.PI/2+s*2*Math.PI/3)));for(let s=0;s<3;s++)e(n[s],n[(s+1)%3],i);return t}function Qg(i,t){const e=[],n=i.length;for(let r=0;r<n;r++){const o=i[r],a=i[(r+1)%n];e.push(o.x,o.y,-t,a.x,a.y,-t,o.x,o.y,t,a.x,a.y,-t,a.x,a.y,t,o.x,o.y,t)}for(const[r,o,a]of Rn.triangulateShape(i,[])){const c=(i[o].x-i[r].x)*(i[a].y-i[r].y)-(i[o].y-i[r].y)*(i[a].x-i[r].x)>0?[i[r],i[o],i[a]]:[i[r],i[a],i[o]];for(const u of c)e.push(u.x,u.y,t);for(const u of[c[0],c[2],c[1]])e.push(u.x,u.y,-t)}const s=new le;return s.setAttribute("position",new Nt(e,3)),s.computeVertexNormals(),s}function tx(i,t){const e=i*.56,n=4,s=xn(),r=new re;for(let c=0;c<=n;c++){const u=e*.995**(n-c),h=jg(c).map(f=>f.multiplyScalar(u)),d=i*(.012+.009*(n-c));r.add(be(Qg(h,d),(n-c)%2?s.dark:s.gilt))}const o=i*.26;r.position.y=o+e-i*.08;const a=new re;a.position.y=o,a.rotation.x=-.2,r.position.y-=o,a.add(r),a.rotation.y=t,a.rotation.order="YXZ";const l=new re;return l.add(Nr(o,i*.05,s.dark),a),{obj:l}}function ex(i){const t=[];for(const h of[-1,1])for(const d of[-1,1])t.push(new I(h,d,0),new I(h,0,d),new I(0,h,d));t.forEach(h=>h.normalize());const e=[[6,4],[12,8],[24,16],[48,32]],n=[],s=(h,d,f,m)=>{const _=new nn(d,e[m][0],e[m][1]);if(_.translate(h.x,h.y,h.z),n.push(_),m!==0)for(const x of t)f&&x.dot(f)<-.999||s(h.clone().addScaledVector(x,d*(1+1/3)),d/3,x,m-1)},r=i*.27;s(new I,r,null,3);const o=Cn(n,!1);o.rotateY(Math.PI/8);const a=xn(),l=be(o,a.gilt),c=r*1.5+i*.02;l.position.y=c+r-.003;const u=new re;return u.add(Nr(c,i*.055,a.dark),l),{obj:u}}function nx(i){const t=[],e=[],n=(a,l,c,u,h,d)=>{const f=a.clone().addScaledVector(l,c);if(t.push(Ha(a,f,u,u*.7,h>3?10:6)),h===0){const m=new Ua(i*.022,1);m.translate(f.x,f.y,f.z),e.push(m);return}for(let m=0;m<3;m++){const _=Zg(l,.52,d+m*2*Math.PI/3).lerp(vi,.12).normalize();n(f,_,c*.7,u*.62,h-1,d+.9)}};n(new I(0,0,0),vi,i*.5,i*.07,6,.2);const s=xn(),r=new re;r.add(be(Cn(t.map(a=>a.toNonIndexed()),!1),s.dark)),r.add(be(Cn(e.map(a=>a.toNonIndexed()),!1),s.gilt));const o=be(new en(i*.07,i*.13,i*.06,20),s.dark);return o.position.y=i*.03,r.add(o),{obj:r}}function ix(i){const t=i*.95,e=En(new I,1,2),n=new Dn().setFromPoints(e),s=n.max.x-n.min.x,r=t/8,o=(t-r)/s,a=e.map(m=>m.clone().sub(n.getCenter(new I)).multiplyScalar(o)),l=r*.2,c=[];for(let m=1;m<a.length;m++)c.push(Ha(a[m-1],a[m],l,l,12).toNonIndexed());for(const m of a){const _=new nn(l,12,8);_.translate(m.x,m.y,m.z),c.push(_.toNonIndexed())}const u=xn(),h=new re,d=be(Cn(c,!1),u.bronze),f=new re;return f.add(d),f.rotation.y=.45,h.add(f),Ur(f,.002),{obj:h}}function sx(i){const t=i*.5,e=1e3,n=[];for(let h=0;h<e;h++){const d=h/e*2*Math.PI*2,f=Math.cos(3/2*d);n.push(new I(t*(2+f)*.5*Math.cos(d),t*(2+f)*.5*Math.sin(d),t*.5*Math.sin(3/2*d)))}const s=(h,d,f,m)=>{const _=new fa(h,!0),x=h.length,p=_.computeFrenetFrames(x,!0);return h.map((M,g)=>{const v=m+g/x*f*2*Math.PI;return M.clone().addScaledVector(p.normals[g],d*Math.cos(v)).addScaledVector(p.binormals[g],d*Math.sin(v))})},r=xn(),o=[r.gilt,r.bronze,r.dark],a=i*.05,l=a*.46,c=new re;for(let h=0;h<3;h++){const d=s(n,a,17,h*2*Math.PI/3);for(let f=0;f<3;f++){const m=s(d,l,51,f*2*Math.PI/3),_=new Fa(new fa(m,!0),1e3,l*.95,5,!0);c.add(be(_,o[h],!1))}}const u=new re;return c.position.y=i*.85,u.add(c),{obj:u,tick:(h,d)=>{c.rotation.y+=h*.12,c.position.y=i*.85+Math.sin(d*.6)*i*.02}}}function rx(i,t){let e=1/0;for(let s=0;s<i.length;s++)for(let r=s+1;r<i.length;r++)e=Math.min(e,i[s].distanceTo(i[r]));const n=[];for(let s=0;s<i.length;s++)for(let r=s+1;r<i.length;r++)i[s].distanceTo(i[r])<e*1.001&&n.push(Ha(i[s],i[r],t,t,10).toNonIndexed());for(const s of i){const r=new nn(t*1.7,14,10);r.translate(s.x,s.y,s.z),n.push(r.toNonIndexed())}return Cn(n,!1)}function ox(i){const t=i*.62,e=t/Math.sqrt(3),n=(1+Math.sqrt(5))/2,s=(g,v,S)=>new I(g,v,S),r=[];for(const g of[-1,1])for(const v of[-1,1])for(const S of[-1,1])r.push(s(g*e,v*e,S*e));const o=[s(1,1,1),s(1,-1,-1),s(-1,1,-1),s(-1,-1,1)].map(g=>g.multiplyScalar(e)),a=[s(1,0,0),s(-1,0,0),s(0,1,0),s(0,-1,0),s(0,0,1),s(0,0,-1)].map(g=>g.multiplyScalar(e)),l=e/(1+n),c=[];for(const g of[-1,1])for(const v of[-1,1])c.push(s(0,g*l,v*n*l),s(g*l,v*n*l,0),s(v*n*l,0,g*l));let u=1/0;for(let g=0;g<12;g++)for(let v=g+1;v<12;v++)u=Math.min(u,c[g].distanceTo(c[v]));const h=(g,v)=>c[g].distanceTo(c[v])<u*1.001,d=[];for(let g=0;g<12;g++)for(let v=g+1;v<12;v++)for(let S=v+1;S<12;S++)h(g,v)&&h(v,S)&&h(g,S)&&d.push(c[g].clone().add(c[v]).add(c[S]).divideScalar(3));const f=xn(),m=[[r,f.obsidian],[o,f.chrome],[a,f.bronze],[c,f.silver],[d,f.gilt]],_=new re;for(const[g,v]of m){const S=Math.max(.0028,g[0].length()*.022);_.add(be(rx(g,S),v,!1))}_.quaternion.setFromUnitVectors(s(1,1,1).normalize(),vi);const x=i*.3;_.position.y=x+t-.004;const p=new re;p.add(Nr(x,i*.06,f.dark),_);const M=new re;return M.add(p),{obj:M,tick:g=>p.rotation.y+=g*.05}}function ax(i){const e=6*Math.PI,s=i*.52/Math.exp(.1759*e),r=.38,o=420,a=28,l=[],c=[],u=v=>new I(s*Math.exp(.1759*v)*Math.cos(v),s*Math.exp(.1759*v)*Math.sin(v),0);for(let v=0;v<=o;v++){const S=v/o*e,E=s*Math.exp(.1759*S),b=Math.pow(Math.abs(Math.cos(S*9/2)),24),A=r*E*(1+.07*b),w=u(S),y=u(S+.001).sub(w).normalize(),T=new I(0,0,1),O=new I().crossVectors(T,y).normalize();for(let B=0;B<a;B++){const H=B/a*2*Math.PI,G=w.clone().addScaledVector(O,A*Math.cos(H)).addScaledVector(T,A*.78*Math.sin(H));l.push(G.x,G.y,G.z)}}for(let v=0;v<o;v++)for(let S=0;S<a;S++){const E=v*a+S,b=v*a+(S+1)%a,A=E+a,w=b+a;c.push(E,A,b,b,A,w)}const h=new le;h.setAttribute("position",new Nt(l,3)),h.setIndex(c),h.computeVertexNormals();const d=xn(),f=d.gilt.clone();f.side=xe,f.shadowSide=xe;const m=be(h,f);m.rotation.set(0,.6,.35);const _=new re,x=Nr(i*.24,i*.07,d.dark);_.add(x,m),m.updateMatrixWorld(!0);const p=h.attributes.position,M=new I(0,1/0,0),g=new I;for(let v=0;v<p.count;v++)g.fromBufferAttribute(p,v).applyMatrix4(m.matrixWorld),g.y<M.y&&M.copy(g);return m.position.x-=M.x,m.position.z-=M.z,Ur(m,i*.24-.006),{obj:_}}function cx(){const i=xn().mirror,t=1.15,e=new re;e.add(be(new en(.05,.12,.5,20),i).translateY(.25));const n=.45*t,s=.014*t,r=new re;for(const[u,h,d]of[[Math.PI/2,0,.42],[Math.PI/2,Math.PI/3,.42],[Math.PI/2,-Math.PI/3,.42],[0,0,.45],[.41,0,.38]]){const f=be(new ss(d*t,s,8,96),i);f.rotation.set(u,h,0),r.add(f)}r.add(be(new nn(.08*t,24,16),i)),r.rotation.z=.41;const o=[];let a=r;const l=[[.34,new Ye(.6,0,.3),new I(.09,0,0)],[.25,new Ye(0,.9,1.1),new I(0,0,-.13)],[.165,new Ye(1.2,.4,0),new I(0,.17,0)]];for(const[u,h,d]of l){const f=new re,m=be(new ss(u,s*.8,8,72),i,!1);m.rotation.copy(h),f.add(m),a.add(f),o.push([f,d]),a=f}const c=new re;return c.position.y=.5+n+s-.006,c.add(r),e.add(c),{obj:e,tick:u=>{c.rotation.y+=u*.06;for(const[h,d]of o)h.rotation.x+=u*d.x,h.rotation.y+=u*d.y,h.rotation.z+=u*d.z}}}function lx(i,t,e,n=0){const s=e*1.1;return i==="rotunda"?cx():i==="north_atrium"?[sx,ox,ax][t%3](s):[Jg,Kg,tx,ex,nx,ix][t%6](s,n)}const hx=/\b(\d\.\d{1,2}\.\d{1,2})\b/g;function Qc(i,t){const e=[],n=i.replace(/\r\n/g,`
`).split(`
`);let s=[];const r=()=>{s.length&&e.push({t:"p",runs:xo(s.join(" "),t)}),s=[]};for(let o=0;o<n.length;o++){const a=n[o],l=a.match(/^\s*```(\w*)\s*$/);if(l){r();const h=[];for(o++;o<n.length&&!/^\s*```\s*$/.test(n[o]);)h.push(n[o++]);e.push({t:"code",lang:l[1]||"cpp",lines:h});continue}const c=a.match(/^\s*([-*+]|\d+\.)\s+(.*)$/);if(c){r(),e.push({t:"li",marker:/\d/.test(c[1])?c[1]:"•",runs:xo(c[2],t)});continue}if(!a.trim()){r();continue}const u=e[e.length-1];if(!s.length&&u&&u.t==="li"&&/^\s{2,}/.test(a)){u.runs.push({t:"text",s:" "},...xo(a.trim(),t));continue}s.push(a.trim())}return r(),e}function xo(i,t){const e=[];let n=0,s=!1,r=!1,o="";const a=()=>{if(!o)return;let l=0;for(const c of o.matchAll(hx))t(c[1])&&(c.index>l&&e.push({t:"text",s:o.slice(l,c.index),bold:s,em:r}),e.push({t:"link",s:c[1],id:c[1]}),l=c.index+c[1].length);l<o.length&&e.push({t:"text",s:o.slice(l),bold:s,em:r}),o=""};for(;n<i.length;){const l=i[n];if(l==="\\"&&n+1<i.length){o+=i[n+1],n+=2;continue}if(l==="`"){let c=1;for(;i[n+c]==="`";)c++;const u="`".repeat(c),h=i.indexOf(u,n+c);if(h>0){a(),e.push({t:"code",s:i.slice(n+c,h).trim()||i.slice(n+c,h)}),n=h+c;continue}}if(i.startsWith("**",n)){a(),s=!s,n+=2;continue}if((l==="*"||l==="_")&&ux(i,n)){a(),r=!r,n+=1;continue}o+=l,n++}return a(),e}function ux(i,t){const e=i[t-1]??" ",n=i[t+1]??" ",s=/[\p{L}\p{N}]/u;if(i[t]==="_"&&s.test(e)&&s.test(n))return!1;const r=!/\s/.test(n)&&(/\s|[([{"'—–-]/.test(e)||t===0),o=!/\s/.test(e)&&(/\s|[)\]}.,;:!?"'—–-]/.test(n)||t===i.length-1);return r||o}const fx={plain:"#2b2620",kw:"#7a3b62",type:"#1d6a68",str:"#7a5a14",num:"#a14f1c",com:"#8a8173",pre:"#5d4f9c",fn:"#2f4f86",err:"#a33a2a"},dx=new Set("alignas alignof and asm auto break case catch class co_await co_return co_yield concept const consteval constexpr constinit const_cast continue decltype default delete do dynamic_cast else enum explicit export extern false final for friend goto if import inline module mutable namespace new noexcept not nullptr operator or override private protected public register reinterpret_cast requires return sizeof static static_assert static_cast struct switch template this thread_local throw true try typedef typeid typename union using virtual volatile while".split(" ")),px=new Set("bool char char8_t char16_t char32_t double float int long short signed unsigned void wchar_t size_t ptrdiff_t int8_t int16_t int32_t int64_t uint8_t uint16_t uint32_t uint64_t intptr_t uintptr_t byte".split(" ")),mx=new Set("if then else fi for do done while case esac in function export return".split(" "));function gx(i,t){const e=[];let n=!1;for(const s of i){const r=[],o=/\/\/\s*error\b/.test(s);let a=0;const l=(c,u)=>{if(!u)return;const h=r[r.length-1];h&&h.k===c?h.s+=u:r.push({k:c,s:u})};if(t==="bash"||t==="cmake"||t==="sh"){const c=s.search(/(^|\s)#/),u=c>=0?s.slice(0,c):s;for(const h of u.matchAll(/("[^"]*"|'[^']*'|\$\{?\w+\}?|\b\w+\b|\s+|.)/g)){const d=h[0];/^["']/.test(d)?l("str",d):/^\$/.test(d)?l("type",d):mx.has(d)||t==="cmake"&&/^[a-z_]+$/.test(d)&&/\(/.test(u.slice(h.index+d.length,h.index+d.length+1))?l("kw",d):/^-{1,2}\w/.test(u.slice(h.index))&&/^-/.test(d)?l("num",d):l("plain",d)}c>=0&&l("com",s.slice(c)),e.push(r);continue}for(;a<s.length;){const c=s.slice(a);if(n){const h=c.indexOf("*/");if(h<0){l("com",c),a=s.length;break}l("com",c.slice(0,h+2)),a+=h+2,n=!1;continue}let u;if(c.startsWith("//")){l(o?"err":"com",c);break}if(c.startsWith("/*")){n=!0;continue}if(/^\s*#/.test(s)&&a===0){const h=s.match(/^(\s*#\s*\w+)(.*)$/);if(h){l("pre",h[1]);const d=h[2],f=d.indexOf("//"),m=f>=0?d.slice(0,f):d;l(/[<"]/.test(m)?"str":"plain",m),f>=0&&l("com",d.slice(f));break}}if(u=c.match(/^(u8|u|U|L)?R"([^(]*)\((.*?)\)\2"/)){l("str",u[0]),a+=u[0].length;continue}if(u=c.match(/^(u8|u|U|L)?"(\\.|[^"\\])*"(\w*)/)){l("str",u[0]),a+=u[0].length;continue}if(u=c.match(/^(u8|u|U|L)?'(\\.|[^'\\])+'/)){l("str",u[0]),a+=u[0].length;continue}if(u=c.match(/^(0[xX][\da-fA-F']+|0[bB][01']+|\d[\d']*\.?[\d']*([eE][+-]?\d+)?)[a-zA-Z_]*/)){l("num",u[0]),a+=u[0].length;continue}if(u=c.match(/^[A-Za-z_]\w*/)){const h=u[0],d=c.slice(h.length);dx.has(h)?l("kw",h):px.has(h)||/_t$/.test(h)||/^std$/.test(h)||/^[A-Z]/.test(h)?l("type",h):/^\s*\(/.test(d)?l("fn",h):l("plain",h),a+=h.length;continue}l("plain",s[a]),a++}if(o)for(const c of r)c.k==="plain"&&(c.k="err");e.push(r)}return e}const fh=1024,fn='"Source Serif 4", Georgia, serif',dh='"JetBrains Mono", Menlo, monospace',pi='"Cormorant Garamond", "Source Serif 4", Georgia, serif',xx="#f8f2e6",ur="#2b2620",_o="#7d7264",_x="#efe6d3",vx="#e0d3ba";let vo=null;function Mx(){return vo||(vo=document.createElement("canvas").getContext("2d")),vo}const fr=new Map;function Oe(i,t){const e=t+"|"+i;let n=fr.get(e);if(n===void 0){const s=Mx();s.font=t,n=s.measureText(i).width,fr.size>4e4&&fr.clear(),fr.set(e,n)}return n}const ci=(i,t=400,e=!1)=>`${e?"italic ":""}${t} ${i}px ${fn}`,mi=(i,t=400)=>`${t} ${i}px ${dh}`;function Mo(i,t,e,n,s,r,o,a){const l=[];for(const f of i){if(f.t==="code"){if(o.heading){const x=mi(Math.round(s*.82),600);for(const p of f.s.split(/(\s+)/))p&&l.push({text:/^\s+$/.test(p)?" ":p,font:x,color:"#5b3f26",space:/^\s+$/.test(p)});continue}const _=mi(Math.round(s*.84),400);l.push({text:f.s,font:_,color:"#4b3a2a",pill:!0,space:!1});continue}if(f.t==="link"){const _=o.linkColour(f.id);l.push({text:f.s,font:mi(Math.round(s*.84),600),color:_,link:f.id,underline:_,space:!1});continue}const m=ci(s,f.bold?600:o.weight??400,!!f.em);for(const _ of f.s.split(/(\s+)/))_&&(/^\s+$/.test(_)?l.push({text:" ",font:m,color:o.color,space:!0}):l.push({text:_,font:m,color:o.color,space:!1}))}let c=0,u=e+s;a.length;let h=0;const d=()=>{c=0,u+=r,h=0,a.length};for(const f of l){if(f.space){c>0&&(h=Oe(" ",f.font));continue}const m=f.pill?s*.22:0;let _=Oe(f.text,f.font)+m*2;if(c>0&&c+h+_>n&&d(),_>n){let x=f.text;for(;x.length;){let p=x.length;for(;p>1&&Oe(x.slice(0,p),f.font)+m*2>n-c;)p--;const M=x.slice(0,p),g=Oe(M,f.font)+m*2;a.push({...f,x:t+c+m,y:u,text:M,w:g-m*2}),c+=g,x=x.slice(p),x.length&&d()}continue}c+=h,h=0,a.push({x:t+c+m,y:u,text:f.text,font:f.font,color:f.color,pill:f.pill,link:f.link,underline:f.underline,w:_-m*2}),c+=_}return u-e+r-s}function yx(i,t,e){const n=i.itemById.get(t.id),s=i.exhibitById.get(t.id),r=fh,o=Math.round(r*t.aspect),a=64,l=r-a*2,c=i.wingDeep(s.wing),u=p=>i.itemById.has(p),h=Qc(n.explanation,u),d=Qc(n.heading,()=>!1)[0],f=p=>i.wingDeep(i.exhibitById.get(p)?.wing??s.wing);for(let p=40;p>=17;p--){const M=m(p);if(M.height<=o||p===17)return M}throw new Error("unreachable");function m(p){const M=[],g=[],v=[];g.push({kind:"rect",x:0,y:0,w:r,h:12,fill:c});let S=58;const E=25,b=mi(E,600);M.push({x:a,y:S+E,text:s.id,font:b,color:c,w:Oe(s.id,b)});const A=i.categoryTitle.get(s.room)??"",w=ci(E,400,!0),y=Oe(s.id+"   ",b);let T=A;const O=Cg[s.difficulty],B=ci(E,600),H=Oe(O,B);for(;T.length>4&&Oe(T,w)>l-y-H-24;)T=T.slice(0,-2).trimEnd()+"…";M.push({x:a+y,y:S+E,text:T,font:w,color:_o,w:Oe(T,w)}),M.push({x:r-a-H,y:S+E,text:O,font:B,color:c,w:H}),S+=E+30;let G=Math.min(62,Math.round(p*1.75)),X=[],R=0;for(;G>=32&&(X=[],R=Mo(d.t==="code"?[]:d.runs,a,S,l,G,G*1.16,{color:ur,weight:600,linkColour:f,heading:!0},X),!(R<=G*1.16*3+2));G-=2);M.push(...X),S+=R+22,g.push({kind:"line",x:a,y:S,w:120,h:0,stroke:c,lw:3}),S+=30;const N=Math.round(p*1.45);for(const et of h)if(S+=_(et,p),et.t==="p")S+=Mo(et.runs,a,S,l,p,N,{color:ur,linkColour:f},M);else if(et.t==="li"){const j=ci(p,600);M.push({x:a+6,y:S+p,text:et.marker,font:j,color:c,w:Oe(et.marker,j)}),S+=Mo(et.runs,a+38,S,l-38,p,N,{color:ur,linkColour:f},M)}else S+=x(et,S,p,M,g);const P=n.see_also.filter(et=>i.itemById.has(et));let U=0;const z=[],k=[],$=[];if(P.length){const j=ci(23,400),rt=mi(21,600),D=50,wt=12;let ct=0,Mt=39;for(const gt of P){const Ot=i.itemById.get(gt),St=f(gt),F=Oe(gt,rt);let C=xa(Ot.heading);const Q=l-F-60;for(;C.length>3&&Oe(C,j)>Math.min(Q,l*.62);)C=C.slice(0,-2).trimEnd()+"…";const ot=F+16+Oe(C,j)+40;ct>0&&ct+ot>l&&(ct=0,Mt+=D+wt),k.push({kind:"rect",x:a+ct,y:Mt,w:ot,h:D,fill:"#fffaf0",stroke:St,r:25,lw:2,link:gt}),z.push({x:a+ct+20,y:Mt+33,text:gt,font:rt,color:St,w:F}),z.push({x:a+ct+20+F+16,y:Mt+33,text:C,font:j,color:ur,w:0}),$.push({id:gt,x:a+ct,y:Mt,w:ot,h:D}),ct+=ot+wt}U=Mt+D,z.unshift({x:a,y:21,text:"SEE ALSO",font:`600 21px ${fn}`,color:_o,w:0})}const V=74,W=o-V-U-20,K=Math.max(S+34,W);for(const et of z)M.push({...et,y:et.y+K});for(const et of k)g.push({...et,y:et.y+K});for(const et of $)v.push({...et,y:et.y+K});const lt=Math.max(K+U+20,o-V);g.push({kind:"line",x:a,y:lt+8,w:l,h:0,stroke:"#d9cdb7",lw:2});const pt=ci(21,400,!0),at=`${s.order} of ${s.of} in room ${s.room}`;if(M.push({x:a,y:lt+46,text:at,font:pt,color:_o,w:0}),e){const et=ci(21,600),j="✓  Read";M.push({x:r-a-Oe(j,et),y:lt+46,text:j,font:et,color:c,w:0})}for(const et of M)et.link&&v.push({id:et.link,x:et.x-4,y:et.y-p,w:et.w+8,h:p*1.35});return{pieces:M,shapes:g,links:v.map(et=>({id:et.id,x:et.x/r,y:et.y/o,w:et.w/r,h:et.h/o})),height:lt+V}}function _(p,M){return p.t==="code"?M*.55:p.t==="li"?M*.15:M*.5}function x(p,M,g,v,S){const b=l-44,A=p.lines.map(U=>U.replace(/\t/g,"    ")),w=Oe("M",mi(100))/100,y=Math.max(8,...A.map(U=>U.length)),T=Math.min(21,Math.round(g*.8)),O=Math.max(T,Math.min(Math.round(g*.86),Math.floor(b/(y*w)))),B=mi(O),H=Math.round(O*1.42),G=Math.floor(b/(w*O)),X=gx(A,p.lang);let R=0;const N=M+22;X.forEach((U,z)=>{const k=[];for(const tt of U)for(const K of tt.s)k.push({c:K,k:tt.k});const $=Math.min((A[z].match(/^\s*/)?.[0].length??0)+4,Math.floor(G/3));let V=0,W=!0;for(;V<k.length||W;){const tt=W?0:$,K=G-tt;let lt=Math.min(k.length,V+K);if(lt<k.length){for(let et=lt;et>V+K*.5;et--)if(k[et-1].c===" "||k[et-1].c===","){lt=et;break}}let pt=tt,at=V;for(;at<lt;){let et=at;for(;et<lt&&k[et].k===k[at].k;)et++;const j=k.slice(at,et).map(rt=>rt.c).join("");v.push({x:a+22+pt*w*O,y:N+R*H+O,text:j,font:B,color:fx[k[at].k],w:0}),pt+=et-at,at=et}for(W||v.push({x:a+22+(tt-2)*w*O,y:N+R*H+O,text:"↪",font:B,color:"#b4a88f",w:0}),V=lt;!W&&V<k.length&&k[V].c===" ";)V++;if(R++,W=!1,V>=k.length)break}});const P=R*H+44-(H-O)+6;return S.push({kind:"rect",x:a,y:M,w:l,h:P,fill:_x,stroke:vx,r:10,lw:2}),P}}function tl(i,t,e,n){const s=t.width,r=Math.round(s*e);t.height=r;const o=t.getContext("2d"),a=s/fh;o.setTransform(1,0,0,1,0,0),o.fillStyle=xx,o.fillRect(0,0,s,r);const l=o.createRadialGradient(s/2,r*.45,s*.2,s/2,r/2,Math.max(s,r)*.75);l.addColorStop(0,"rgba(255,255,255,0.0)"),l.addColorStop(1,"rgba(150,120,80,0.10)"),o.fillStyle=l,o.fillRect(0,0,s,r),o.setTransform(a,0,0,a,0,0),o.textBaseline="alphabetic";for(const c of i.shapes){if(c.kind==="line"){o.strokeStyle=c.stroke,o.lineWidth=c.lw??1,o.beginPath(),o.moveTo(c.x,c.y),o.lineTo(c.x+c.w,c.y),o.stroke();continue}o.beginPath(),c.r?o.roundRect(c.x,c.y,c.w,c.h,c.r):o.rect(c.x,c.y,c.w,c.h),c.fill&&(o.fillStyle=c.fill,o.fill()),c.link&&c.link===n&&c.stroke&&(o.globalAlpha=.16,o.fillStyle=c.stroke,o.fill(),o.globalAlpha=1),c.stroke&&(o.strokeStyle=c.stroke,o.lineWidth=(c.lw??1)*(c.link&&c.link===n?2:1),o.stroke())}for(const c of i.pieces){if(o.font=c.font,c.pill){const u=parseFloat(c.font.split(" ")[1]);o.fillStyle="rgba(176,150,110,0.16)",o.beginPath(),o.roundRect(c.x-u*.2,c.y-u*.95,c.w+u*.4,u*1.3,u*.25),o.fill()}o.fillStyle=c.color,o.fillText(c.text,c.x,c.y),c.underline&&(o.strokeStyle=c.underline,o.globalAlpha=n===c.link?1:.55,o.lineWidth=2,o.beginPath(),o.moveTo(c.x,c.y+5),o.lineTo(c.x+c.w,c.y+5),o.stroke(),o.globalAlpha=1)}if(o.setTransform(1,0,0,1,0,0),s>=512){o.globalAlpha=.035;for(let c=0;c<2400;c++)o.fillStyle=c%2?"#6b5a40":"#ffffff",o.fillRect(Math.random()*s,Math.random()*r,1.5,1.5);o.globalAlpha=1}}const el=i=>!!i&&i.kind==="room",Bi=i=>document.getElementById(i);class Sx{constructor(t,e,n){this.data=t,this.progress=e,this.where=n,this.canvas.addEventListener("mousemove",s=>this.move(s)),this.canvas.addEventListener("mouseleave",()=>{this.hover=null,this.tip.hidden=!0,this.draw()}),this.canvas.addEventListener("click",s=>{this.move(s),this.hover&&this.onPlace&&this.onPlace(this.hover)}),Bi("map-close").addEventListener("click",()=>this.onClose?.()),addEventListener("resize",()=>this.isOpen&&this.draw())}root=Bi("map");canvas=Bi("map-canvas");tip=Bi("map-tip");hover=null;view={s:1,ox:0,oy:0};isOpen=!1;onPlace=null;onClose=null;overlay=null;open(){this.isOpen=!0,this.root.hidden=!1,this.root.classList.remove("closing"),this.side(),requestAnimationFrame(()=>this.draw())}close(){this.isOpen&&(this.isOpen=!1,this.root.classList.add("closing"),setTimeout(()=>{this.isOpen||(this.root.hidden=!0)},420))}side(){const t=this.data.level.exhibits.length,e=this.progress.count;Bi("map-summary").textContent=e===0?`${t} exhibits in ${this.data.rooms.length} rooms. None read yet.`:`You have read ${e} of ${t} exhibits.`;const n=Bi("map-wings");n.innerHTML="";for(const s of this.data.level.wings){const r=s.rooms.flatMap(c=>this.data.spaceById.get(c)?.exhibits??[]),o=this.progress.countIn(r),a=document.createElement("li"),l=this.data.wingDeep(s.id);a.innerHTML=`<div class="t"><span class="sw" style="background:${l}"></span><span>${s.id} · ${s.title}</span><span class="n">${o} / ${r.length}</span></div><div class="pb"><i style="width:${100*o/Math.max(1,r.length)}%;background:${l}"></i></div>`,n.appendChild(a)}}move(t){const e=this.canvas.getBoundingClientRect(),n=(t.clientX-e.left-this.view.ox)/this.view.s,s=(t.clientY-e.top-this.view.oy)/this.view.s,r=this.data.spaceAt(n,s)??this.data.outdoorAt(n,s)??null;if(r!==this.hover&&(this.hover=r,this.draw()),this.canvas.style.cursor=r?"pointer":"default",el(r)){const o=r,a=o.exhibits??[],l=this.progress.countIn(a),c=this.data.wingById.get(o.wing);this.tip.innerHTML=`<div><b>${o.id}</b>${o.name}</div><div class="sub">Wing ${c.id} · ${c.title}</div><div class="sub">${l} of ${a.length} read${l===a.length?" · complete":""}</div>`}else if(r){const o=this.data.level.spaces.includes(r);this.tip.innerHTML=`<div>${r.name}</div><div class="sub">${o?"The C++23 Gallery":"Grounds"}</div>`}if(r){this.tip.hidden=!1;const o=Math.min(t.clientX-e.left+16,e.width-300);this.tip.style.left=`${o}px`,this.tip.style.top=`${t.clientY-e.top+16}px`}else this.tip.hidden=!0}draw(){if(!this.isOpen)return;const t=this.canvas,e=Math.min(devicePixelRatio||1,2),n=t.clientWidth,s=t.clientHeight;t.width=Math.round(n*e),t.height=Math.round(s*e);const r=t.getContext("2d");r.setTransform(e,0,0,e,0,0),r.clearRect(0,0,n,s);const{x0:o,y0:a,x1:l,y1:c}=this.data.level.coordinates.bounds,u=46,h=Math.min((n-u*2)/(l-o),(s-u*2)/(c-a)),d=(n-(l-o)*h)/2-o*h,f=(s-(c-a)*h)/2-a*h;this.view={s:h,ox:d,oy:f},r.setTransform(e*h,0,0,e*h,e*d,e*f);const m=1/h;r.fillStyle="#e1e7d3",r.beginPath(),r.roundRect(o-2,a-2,l-o+4,c-a+4,2),r.fill();for(const M of this.data.level.outdoor){const[g,v,S,E]=M.rect;r.fillStyle=M.id==="forecourt"?"#e8e0cf":M.id==="garth"?"#ebe3d1":"#d6e2c4",r.fillRect(g,v,S,E)}for(const M of this.data.level.props)M.kind==="lawn"&&(r.fillStyle="#d3dfc0",r.fillRect(M.x,M.y,M.w,M.h)),M.kind==="pond"&&(r.fillStyle="#c9dde0",r.beginPath(),r.ellipse(M.x,M.y,M.rx,M.ry,0,0,Math.PI*2),r.fill()),M.kind==="fountain"&&(r.fillStyle="#c9dde0",r.beginPath(),r.arc(M.x,M.y,M.r,0,Math.PI*2),r.fill()),M.kind==="tree"&&(r.fillStyle="rgba(120,150,95,0.55)",r.beginPath(),r.arc(M.x,M.y,M.r*1.2,0,Math.PI*2),r.fill());for(const M of this.data.level.spaces){const[g,v,S,E]=M.rect;M.kind==="room"?(r.fillStyle=this.data.wingFloor(M.wing),r.fillRect(g,v,S,E)):(r.fillStyle=M.kind==="rotunda"?"#f4eee2":"#faf6ee",r.fillRect(g,v,S,E))}for(const M of this.data.level.props)M.kind==="pool"&&ph(r,M);if(this.hover){const[M,g,v,S]=this.hover.rect;r.fillStyle="rgba(255,255,255,0.45)",r.fillRect(M,g,v,S)}r.lineCap="square";for(const M of this.data.level.walls)r.strokeStyle=M.kind==="exterior"?"#5d5044":"#8b7d6c",r.lineWidth=Math.max(M.thickness*1.1,(M.kind==="exterior"?2.2:1.3)*m),r.beginPath(),r.moveTo(M.a[0],M.a[1]),r.lineTo(M.b[0],M.b[1]),r.stroke();if(this.hover){const[M,g,v,S]=this.hover.rect;r.strokeStyle=el(this.hover)?this.data.wingDeep(this.hover.wing):this.data.level.spaces.includes(this.hover)?"#8b7d6c":"#6f7d5c",r.lineWidth=2.5*m,r.strokeRect(M+1.5*m,g+1.5*m,v-3*m,S-3*m)}r.textAlign="center",r.textBaseline="middle";for(const M of this.data.level.spaces){const[g,v,S,E]=M.rect,b=g+S/2,A=v+E/2;if(M.kind==="room"){const w=this.data.wingDeep(M.wing),y=M.exhibits??[],T=y.length?this.progress.countIn(y)/y.length:0,O=Math.min(21,Math.min(S,E)*h/2-4)*m,B=Math.max(1.6,Math.min(2.6,O/m/8))*m;if(r.lineWidth=B,r.lineCap="round",T>=1){r.save();const G=r.createRadialGradient(b,A,O*.7,b,A,O+16*m);G.addColorStop(0,"rgba(255,214,120,0.85)"),G.addColorStop(.45,"rgba(255,214,120,0.35)"),G.addColorStop(1,"rgba(255,214,120,0)"),r.fillStyle=G,r.beginPath(),r.arc(b,A,O+16*m,0,Math.PI*2),r.fill(),r.shadowColor="rgba(255,196,80,0.95)",r.shadowBlur=10*e,r.fillStyle="#fffaf0",r.beginPath(),r.arc(b,A,O,0,Math.PI*2),r.fill(),r.strokeStyle=w,r.stroke(),r.restore()}else r.strokeStyle=w+"30",r.beginPath(),r.arc(b,A,O,0,Math.PI*2),r.stroke(),T>0&&(r.strokeStyle=w,r.beginPath(),r.arc(b,A,O,-Math.PI/2,-Math.PI/2+T*Math.PI*2),r.stroke());const H=Math.min(13,Math.max(8,O*1.55/m/Math.max(3,M.id.length)/.6))*m;r.fillStyle=w,r.font=`600 ${H}px "JetBrains Mono", monospace`,r.fillText(M.id,b,A+H*.04)}else{const w=12*m;r.font=`italic 400 ${w}px "Source Serif 4", Georgia, serif`,r.fillStyle="#8a7c6a";const y=E>S*1.6;r.save();const T=this.data.level.props.some(O=>O.kind==="pool"&&O.in===M.id)?S*.28:0;r.translate(b-T,A),y&&r.rotate(-Math.PI/2),r.fillText(M.name,0,0),r.restore()}}for(const M of this.data.level.outdoor){const[g,v,S,E]=M.rect,b=11*m;r.font=`italic 400 ${b}px "Source Serif 4", Georgia, serif`,r.fillStyle="#6f7d5c",r.save(),r.translate(g+S/2,M.id==="garth"?v+E*.18:v+E/2),E>S*1.8&&r.rotate(-Math.PI/2),r.fillText(M.name,0,0),r.restore()}this.overlay?.(r);const _=this.where(),x=_.x/this.data.S,p=_.z/this.data.S;r.save(),r.translate(x,p),r.fillStyle="rgba(138,106,69,0.18)",r.beginPath(),r.arc(0,0,16*m,0,Math.PI*2),r.fill(),r.rotate(-_.yaw),r.fillStyle="#6c3f24",r.strokeStyle="#fffaf0",r.lineWidth=2*m,r.beginPath(),r.moveTo(0,-10*m),r.lineTo(6.5*m,7*m),r.lineTo(0,3.5*m),r.lineTo(-6.5*m,7*m),r.closePath(),r.stroke(),r.fill(),r.restore()}}function ph(i,t,e=1){if(t.in!=="east_atrium"){i.fillStyle=`rgba(201,221,224,${e})`,i.beginPath(),i.roundRect(t.x,t.y,t.w,t.h,t.corner_radius??.5),i.fill();return}const n=t.x+t.w/2;for(const s of[.14,.5,.86]){const r=t.y+t.h*s;i.fillStyle=`rgba(150,180,120,${.55*e})`,i.beginPath(),i.arc(n,r,.62,0,Math.PI*2),i.fill(),i.fillStyle=`rgba(216,203,178,${e})`,i.fillRect(n-.27,r-.27,.54,.54),i.fillStyle=`rgba(190,172,140,${e})`,i.beginPath(),i.arc(n,r,.24,0,Math.PI*2),i.fill(),i.fillStyle=`rgba(110,145,85,${e})`,i.beginPath(),i.arc(n,r,.15,0,Math.PI*2),i.fill()}}function wx(i,t,e=1.7){const n=i.level,{x0:s,y0:r,x1:o,y1:a}=n.coordinates.bounds,l=2048,c=74,u=150,h=(l-c*2)/(o-s),d=Math.round(u+c*2+(a-r)*h),f=e*d/l,m=document.createElement("canvas");m.width=l,m.height=d;const _=m.getContext("2d"),x="#3b2d20";_.fillStyle="rgba(255,255,255,0.07)",_.fillRect(0,0,l,d),_.textAlign="center",_.textBaseline="middle",_.fillStyle=x,_.font=`600 80px ${fn}`,_.fillText("The C++23 Gallery",l/2,c+40),_.font=`italic 400 38px ${fn}`;const p=n.spaces.filter(P=>P.kind==="room").length;_.fillText(`${n.exhibits.length} exhibits in ${p} rooms, across ${n.wings.length} wings`,l/2,c+108);const M=c-s*h,g=c+u-r*h;_.save(),_.setTransform(h,0,0,h,M,g);const v=1/h;for(const P of n.outdoor){const[U,z,k,$]=P.rect;_.fillStyle=P.id==="forecourt"||P.id==="garth"?"rgba(214,200,170,0.45)":"rgba(150,180,120,0.42)",_.fillRect(U,z,k,$)}for(const P of n.props)_.fillStyle="rgba(120,165,175,0.5)",P.kind==="pond"&&(_.beginPath(),_.ellipse(P.x,P.y,P.rx,P.ry,0,0,Math.PI*2),_.fill()),P.kind==="fountain"&&(_.beginPath(),_.arc(P.x,P.y,P.r,0,Math.PI*2),_.fill()),P.kind==="tree"&&(_.fillStyle="rgba(95,130,75,0.5)",_.beginPath(),_.arc(P.x,P.y,P.r*1.2,0,Math.PI*2),_.fill());for(const P of n.spaces){const[U,z,k,$]=P.rect;P.kind==="room"?(_.fillStyle=i.wingFloor(P.wing),_.globalAlpha=.62):(_.fillStyle="#f3ead8",_.globalAlpha=.45),_.fillRect(U,z,k,$)}_.globalAlpha=1;for(const P of n.props)P.kind==="pool"&&ph(_,P,.85);_.lineCap="square";for(const P of n.walls)_.strokeStyle=P.kind==="exterior"?"#3b2d20":"#5e4c3a",_.lineWidth=Math.max(P.thickness*1.1,(P.kind==="exterior"?4:2.4)*v),_.beginPath(),_.moveTo(P.a[0],P.a[1]),_.lineTo(P.b[0],P.b[1]),_.stroke();for(const P of n.spaces){const[U,z,k,$]=P.rect,V=U+k/2,W=z+$/2;if(P.kind==="room"){const tt=i.wingDeep(P.wing),K=Math.min(60,Math.min(k,$)*h/2-11)*v,lt=Math.min(38,Math.max(22,K*1.55/v/Math.max(3,P.id.length)/.6))*v;_.fillStyle=tt,_.font=`600 ${lt}px ${dh}`,_.fillText(P.id,V,W+lt*.04)}else{_.font=`italic 400 ${24*v}px ${fn}`,_.fillStyle=x,_.save();const tt=n.props.some(K=>K.kind==="pool"&&K.in===P.id)?k*.28:0;_.translate(V-tt,W),$>k*1.6&&_.rotate(-Math.PI/2),_.fillText(P.name,0,0),_.restore()}}for(const P of n.outdoor){const[U,z,k,$]=P.rect;_.font=`italic 400 ${22*v}px ${fn}`,_.fillStyle="#3f5232",_.save(),_.translate(U+k/2,P.id==="garth"?z+$*.18:z+$/2),$>k*1.8&&_.rotate(-Math.PI/2),_.fillText(P.name,0,0),_.restore()}_.fillStyle="rgba(140,40,30,0.22)",_.beginPath(),_.arc(t.x,t.y,26*v,0,Math.PI*2),_.fill(),_.fillStyle="#8c2a1e",_.beginPath(),_.arc(t.x,t.y,10*v,0,Math.PI*2),_.fill(),_.font=`italic 600 ${24*v}px ${fn}`,_.textAlign="left",_.fillText("You are here",t.x+32*v,t.y),_.restore();const S=l-c-40,E=c+60;_.fillStyle=x,_.beginPath(),_.moveTo(S,E-40),_.lineTo(S+17,E+22),_.lineTo(S,E+10),_.lineTo(S-17,E+22),_.closePath(),_.fill(),_.font=`600 28px ${pi}`,_.textAlign="center",_.fillText("N",S,E+52);const b=new Yn(m);b.colorSpace=ue,b.anisotropy=8;const A=new re,w=.012,y=new $t(new Be(e,f,w),new fe({color:"#dfeae6",transparent:!0,opacity:.12,roughness:.03,metalness:0,envMapIntensity:1.6,depthWrite:!1}));y.renderOrder=1;const T=new $t(new mn(e,f),new fe({map:b,transparent:!0,roughness:.9,metalness:0,envMapIntensity:.35,side:xe,depthWrite:!1}));T.position.z=w/2+8e-4,T.renderOrder=2;const O=new fe({color:"#8a6a45",metalness:.85,roughness:.36,envMapIntensity:1.2}),B=.045,H=.034,G=[],X=(P,U,z,k,$=H)=>{const V=new $t(new Be(P,U,$),O);V.position.set(z,k,0),V.castShadow=!0,V.receiveShadow=!0,G.push(V)};X(e+B*2,B,0,f/2+B/2),X(e+B*2,B,0,-f/2-B/2),X(B,f,-e/2-B/2,0),X(B,f,e/2+B/2,0);for(const P of[-1,1]){const U=(k,$,V,W)=>{const tt=new $t(new Be(k,$,.004),O);tt.position.set(V,W,P*(w/2+.002)),G.push(tt)};U(e,.012,0,f/2-.012/2),U(e,.012,0,-f/2+.012/2),U(.012,f-.012*2,-e/2+.012/2,0),U(.012,f-.012*2,e/2-.012/2,0)}const R=new re;R.add(y,T,...G);const N=.07;R.position.y=N+B+f/2,A.add(R);for(const P of[-1,1]){const U=new $t(new Be(.26,N,.24),O);U.position.set(P*(e/2-.2),N/2,0),U.castShadow=!0,U.receiveShadow=!0;const z=new $t(new Be(.3,.012,.28),O);z.position.set(P*(e/2-.2),.006,0),z.receiveShadow=!0,A.add(U,z)}return A}const Pt=(i,t,e)=>new I(i,t,e),Ne=-.45,Ms=new Set(["garth","fern_court"]);function Ex(i,t,e,n){const s=i.S,r=i.level,o=Og(23),a=[],l=[],c=[],u=new Map,h=[],{x0:d,y0:f,x1:m,y1:_}=r.coordinates.bounds,x=14,p={x0:d*s-x,z0:f*s-x,x1:m*s+x,z1:_*s+x},M=R=>Ms.has(R)||i.spaceById.has(R)?0:Ne,g=R=>R*s,v=[],S=(R,N)=>!!i.spaceAt(R/s,N/s),E=(R,N,P,U,z,k=!1,$=1)=>v.push({x:R,z:N,w:P,d:U,y:z,round:k,a:(S(R,N)?.5:.28)*$});{const N=Me(Ve(p.x0-70,p.z0-70,p.x1-p.x0+140,p.z1-p.z0+140),Ne,!1,1);t.add("lawn",N,new Bt("#ffffff"));const P=1.05,U=(k,$,V,W)=>t.box("foliage",Pt(k,Ne,$),Pt(V,Ne+P,W),{skip:["ny"],tint:new Bt("#dfe8d0")}),z=.7;U(p.x0-z,p.z0-z,p.x1+z,p.z0),U(p.x0-z,p.z1,p.x1+z,p.z1+z),U(p.x0-z,p.z0,p.x0,p.z1),U(p.x1,p.z0,p.x1+z,p.z1),e.bounds={x0:p.x0+.1,z0:p.z0+.1,x1:p.x1-.1,z1:p.z1-.1};for(let k=0;k<46;k++){const $=k%4,V=o(),W=4+o()*16;let tt=0,K=0;$===0&&(tt=p.x0+V*(p.x1-p.x0),K=p.z0-W),$===1&&(tt=p.x0+V*(p.x1-p.x0),K=p.z1+W),$===2&&(tt=p.x0-W,K=p.z0+V*(p.z1-p.z0)),$===3&&(tt=p.x1+W,K=p.z0+V*(p.z1-p.z0)),il(t,tt,K,1.6+o()*1.4,Ne,o,1.25,!0)}}for(const R of r.outdoor){const[N,P,U,z]=R.rect;R.id==="fern_court"&&t.add("lawn",Me(Ve(g(N),g(P),g(U),g(z)),0),new Bt("#b9c4a8")),R.id!=="forecourt"&&!Ms.has(R.id)&&l.push(Pt(g(R.centre[0]),Ne+1.5,g(R.centre[1]))),Ms.has(R.id)&&l.push(Pt(g(R.centre[0]),1.5,g(R.centre[1])))}for(const R of r.spaces){const[N,P,U,z]=R.rect;t.box("sandstone",Pt(g(N)-.25,Ne,g(P)-.25),Pt(g(N+U)+.25,-.004,g(P+z)+.25),{skip:["ny","py"]})}for(const R of r.doors){if(R.kind!=="garden")continue;const N=R.between.find(et=>i.outdoorById.has(et));if(Ms.has(N))continue;const P=R.between[0]===N?-1:1,U=R.normal[0]*P,z=R.normal[1]*P,k=g(R.centre[0]),$=g(R.centre[1]),V=g(R.width)/2+.3;for(let et=0;et<2;et++){const j=-.15-et*.15,rt=R.wall_thickness/2+.25+et*.38,D=rt+.38+(et===1?.2:0),wt=k+U*rt,ct=$+z*rt,Mt=k+U*D,gt=$+z*D,Ot=Math.min(wt,Mt)-(U===0?V:0),St=Math.max(wt,Mt)+(U===0?V:0),F=Math.min(ct,gt)-(z===0?V:0),C=Math.max(ct,gt)+(z===0?V:0);t.box("sandstone",Pt(Ot,Ne,F),Pt(St,j,C),{skip:["ny"]}),h.push({x0:Ot,z0:F,x1:St,z1:C,y:j})}const W=0,tt=R.wall_thickness/2+.25,K=Math.min(k+U*W,k+U*tt)-(U===0?V:0),lt=Math.max(k+U*W,k+U*tt)+(U===0?V:0),pt=Math.min($+z*W,$+z*tt)-(z===0?V:0),at=Math.max($+z*W,$+z*tt)+(z===0?V:0);t.box("sandstone",Pt(K,Ne,pt),Pt(lt,0,at),{skip:["ny"]}),h.push({x0:K,z0:pt,x1:lt,z1:at,y:0})}const b=new Map,A=R=>r.doors.some(N=>{if(!N.between.includes(R.in))return!1;const P=N.wall_axis==="x"?R.x-N.centre[0]:R.y-N.centre[1],U=N.wall_axis==="x"?R.y-N.centre[1]:R.x-N.centre[0];return Math.abs(P)<N.width/2+(R.r??.1)+.2&&Math.abs(U)<1.2});for(const R of r.props)if(R.kind==="column"&&!A(R)){let N=b.get(R.in);N||b.set(R.in,N=[]),N.push(R)}const w=(R,N,P,U,z,k)=>{const $=P*1.45;t.box("sandstone",Pt(R-$,z,N-$),Pt(R+$,z+.22,N+$),{skip:["ny"]});const V=new en(P*1.25,P*1.32,.14,28);V.translate(R,z+.29,N),t.add("sandstone",ze(V,2*Math.PI*P,.2));const W=U-.22-.14-.4,tt=new en(P*.88,P,W,32,1,!0);tt.translate(R,z+.36+W/2,N),t.add(k,ze(tt,2*Math.PI*P,W));const K=new en(P*1.3,P*.88,.22,28);K.translate(R,z+U-.29,N),t.add("sandstone",ze(K,2*Math.PI*P,.2));const lt=P*1.42;t.box("sandstone",Pt(R-lt,z+U-.18,N-lt),Pt(R+lt,z+U,N+lt)),e.circle(R,N,P*1.2),E(R,N,$*4.6,$*4.6,z,!0)};{const R=b.get("rotunda")??[],N=g(34),P=g(34.96),U=R.length?Math.hypot(g(R[0].x)-N,g(R[0].y)-P):5,z=6.2;for(const V of R)w(g(V.x),g(V.y),Math.max(g(V.r),.26),z,0,"marble");const k=[Pt(U-.42,0,0),Pt(U+.42,0,0),Pt(U+.42,.55,0),Pt(U+.5,.62,0),Pt(U+.5,.72,0),Pt(U-.5,.72,0),Pt(U-.5,.62,0),Pt(U-.42,.55,0),Pt(U-.42,0,0)],$=new Wn(k.map(V=>new ut(V.x,V.y)),96);$.translate(N,z,P),t.add("sandstone",ze($,2*Math.PI*U,2))}{const R=b.get("garth")??[];if(R.length){for(const D of R)w(g(D.x),g(D.y),Math.max(g(D.r),.13),3,0,"sandstone");const P=R.map(D=>g(D.x)),U=R.map(D=>g(D.y)),[z,k,$,V]=[Math.min(...P),Math.max(...P),Math.min(...U),Math.max(...U)],W=.2;t.box("sandstone",Pt(z-W,3,$-W),Pt(k+W,3+.55,$+W)),t.box("sandstone",Pt(z-W,3,V-W),Pt(k+W,3+.55,V+W)),t.box("sandstone",Pt(z-W,3,$+W),Pt(z+W,3+.55,V-W)),t.box("sandstone",Pt(k-W,3,$+W),Pt(k+W,3+.55,V-W));const tt=i.outdoorById.get("garth"),[K,lt,pt,at]=tt.rect,et=Ve(g(K),g(lt),g(pt),g(at)),j=new $n;j.moveTo(z+W,$+W),j.lineTo(z+W,V-W),j.lineTo(k-W,V-W),j.lineTo(k-W,$+W),j.closePath(),et.holes.push(j),t.add("ceiling",Me(et,3+.5,!0)),t.add("roof",Me(et,3+.62));const rt=Ve(g(K),g(lt),g(pt),g(at));rt.holes.push(j.clone()),t.add("paving",Me(rt,.004))}}const y=r.props.find(R=>R.kind==="portico");let T=0;if(y){const R=[...b.get("forecourt")??[]].sort((at,et)=>at.x-et.x),N=R.length/2,P=R.length>=4&&R.length%2===0?R.filter((at,et)=>et!==N-1&&et!==N):R,U=5.4;for(const at of P)w(g(at.x),g(at.y),Math.max(g(at.r),.3),U,0,"sandstone");const z=g(y.x)-.15,k=g(y.x+y.w)+.15,$=g(y.y)-.2,V=g(y.y+y.h)+.15;t.box("sandstone",Pt(z,U,$),Pt(k,U+.95,V)),t.box("sandstone",Pt(z-.1,U+.95,$-.1),Pt(k+.1,U+1.1,V+.1)),T=U+.48;const W=new di,tt=k-z+.2;W.moveTo(-tt/2,0),W.lineTo(tt/2,0),W.lineTo(0,1.55),W.closePath();const K=new Tr(W,{depth:V-$+.2,bevelEnabled:!1});K.translate((z+k)/2,U+1.1,$-.1),nl(K),t.add("sandstone",K);const lt=g(y.y+y.h);t.box("marble",Pt(g(y.x),Ne,g(y.y)-.3),Pt(g(y.x+y.w),0,lt),{skip:["ny"]}),h.push({x0:g(y.x),z0:g(y.y)-.3,x1:g(y.x+y.w),z1:lt,y:0});const pt=r.props.filter(at=>at.kind==="step").sort((at,et)=>at.y-et.y);pt.forEach((at,et)=>{const j=-((et+1)*-Ne)/(pt.length+1),rt=g(at.x)-.6*(et+1),D=g(at.x+at.w)+.6*(et+1),wt=g(at.y),ct=g(at.y+at.h);t.box("sandstone",Pt(rt,Ne,wt-.02),Pt(D,j,ct),{skip:["ny"]}),h.push({x0:rt,z0:wt,x1:D,z1:ct,y:j})})}const O=r.props.filter(R=>R.kind==="plinth"),B=r.props.filter(R=>R.kind==="path"||R.kind==="paving"),H=(R,N,P)=>{const U=Math.max(g(P.x)-R,0,R-g(P.x+P.w)),z=Math.max(g(P.y)-N,0,N-g(P.y+P.h));return Math.hypot(U,z)},G=R=>{const N=O.filter(et=>et.in===R.in),P=1.3,U=(et,j)=>N.every(rt=>H(et,j,rt)>=P),z=g(R.x),k=g(R.y);if(U(z,k))return[z,k];const $=i.outdoorById.get(R.in);if(!$)return[z,k];const[V,W,tt,K]=$.rect.map(g),lt=Math.min(1.4,tt/4,K/4);let pt=[z,k],at=1/0;for(let et=V+lt;et<=V+tt-lt;et+=.1)for(let j=W+lt;j<=W+K-lt;j+=.1){const rt=Math.hypot(et-z,j-k);rt>=at||!U(et,j)||B.some(D=>D.in===R.in&&H(et,j,D)<.4)||(pt=[et,j],at=rt)}return pt};for(const R of r.props){const N=M(R.in);switch(R.kind){case"paving":t.add("paving",Me(Ve(g(R.x),g(R.y),g(R.w),g(R.h)),N+.006));break;case"gravel":t.add("gravel",Me(Ve(g(R.x),g(R.y),g(R.w),g(R.h)),N+.002));break;case"lawn":t.add("lawn",Me(Ve(g(R.x),g(R.y),g(R.w),g(R.h)),N+.008),new Bt("#ffffff"));break;case"path":t.add(R.in==="garth"?"paving":"gravel",Me(Ve(g(R.x),g(R.y),g(R.w),g(R.h)),N+.012));break;case"path_loop":{const P=g(R.path_width??.5),U=new di;vs(U,g(R.x),g(R.y),g(R.w),g(R.h),g(R.corner_radius??1));const z=new $n;vs(z,g(R.x)+P,g(R.y)+P,g(R.w)-2*P,g(R.h)-2*P,Math.max(.1,g(R.corner_radius??1)-P)),U.holes.push(z),t.add("gravel",Me(U,N+.01,!1,12));break}case"stepping_stone":t.box("sandstone",Pt(g(R.x),N,g(R.y)),Pt(g(R.x+R.w),N+.05,g(R.y+R.h)),{skip:["ny"]});break;case"tree":{const P=R.in.endsWith("atrium"),U=P?.62:N,z=g(R.r),[k,$]=G(R);il(t,k,$,z,U,o,P?.9:1.1),P?(E(k,$,1.3,1.3,U,!0,1.3),E(k,$,z*5.6,z*5.6,0,!0,1.4),E(k,$,z*2.2,z*2.2,0,!0,.9)):(E(k,$,1.1,1.1,N,!0),E(k,$,z*2.6,z*2.6,N,!0,.45)),e.circle(k,$,.3);break}case"fern":Ax(t,g(R.x),g(R.y),g(R.r)*1.3,N,o);break;case"hedge":{const P=Math.min(g(R.x1),g(R.x2)),U=Math.max(g(R.x1),g(R.x2)),z=Math.min(g(R.y1),g(R.y2)),k=Math.max(g(R.y1),g(R.y2)),$=.32,V=R.in==="fern_court"?0:Ne,W=U-P>k-z?"x":"z",tt=(ct,Mt)=>!!i.spaceAt(ct/s,Mt/s),K=(z+k)/2,lt=(P+U)/2,pt=(ct,Mt)=>W==="x"?![-$,0,$].some(gt=>tt(ct,Mt+gt)):![-$,0,$].some(gt=>tt(ct+gt,Mt)),at=(W==="x"?pt(P-$,K):pt(lt,z-$))?$:0,et=(W==="x"?pt(U+$,K):pt(lt,k+$))?$:0,j=W==="x"?P-at:P-$,rt=W==="x"?U+et:U+$,D=W==="z"?z-at:z-$,wt=W==="z"?k+et:k+$;t.box("foliage",Pt(j,V,D),Pt(rt,V+1.1,wt),{skip:["ny"],tint:new Bt("#e4ecd8")}),e.box(j,D,rt,wt);break}case"bench":{const P=g(R.x),U=g(R.y),z=g(R.x+R.w),k=g(R.y+R.h),$=z-P>k-U;t.box("walnut",Pt(P,N+.4,U),Pt(z,N+.47,k));const V=(W,tt,K,lt)=>t.box("sandstone",Pt(W,N,tt),Pt(K,N+.4,lt),{skip:["ny","py"]});$?(V(P+.15,U+.05,P+.33,k-.05),V(z-.33,U+.05,z-.15,k-.05)):(V(P+.05,U+.15,z-.05,U+.33),V(P+.05,k-.33,z-.05,k-.15)),e.box(P,U,z,k),E((P+z)/2,(U+k)/2,z-P,k-U,N);break}case"plinth":{const P=g(R.x+R.w/2),U=g(R.y+R.h/2),z=Math.max(g(R.w)/2,.42),k=R.in==="rotunda"?1:1.1;t.box("marble",Pt(P-z,N,U-z),Pt(P+z,N+k,U+z),{skip:["ny"]}),t.box("sandstone",Pt(P-z-.04,N,U-z-.04),Pt(P+z+.04,N+.1,U+z+.04),{skip:["ny"]}),o();const $=u.get(R.in)??0;u.set(R.in,$+1);let V=0,W=1/0;for(const lt of r.doors){if(!lt.between.includes(R.in))continue;const pt=g(lt.centre[0])-P,at=g(lt.centre[1])-U;pt*pt+at*at<W&&(W=pt*pt+at*at,V=Math.atan2(pt,at))}const{obj:tt,tick:K}=lx(R.in,$,z,V);tt.position.set(P,N+k,U),n.add(tt),K&&(tt.userData.tick=K,c.push(tt)),e.box(P-z,U-z,P+z,U+z),E(P,U,z*2+.08,z*2+.08,N),E(P,U,z*1.3,z*1.3,N+k,!0,.8);break}case"desk":{const P=g(R.x),U=g(R.y),z=g(R.x+R.w),k=g(R.y+R.h);if(t.box("walnut",Pt(P+.05,0,U+.05),Pt(z-.05,1,k-.05),{skip:["ny"]}),t.box("marble",Pt(P,1,U),Pt(z,1.06,k)),t.box("sandstone",Pt(P+.03,0,U+.03),Pt(z-.03,.1,k-.03),{skip:["ny"]}),R.in==="foyer"){const $=wx(i,{x:R.x+R.w/2,y:R.y+R.h+.45});$.position.set((P+z)/2,1.06,(U+k)/2),n.add($)}e.box(P,U,z,k),E((P+z)/2,(U+k)/2,z-P,k-U,0);break}case"planter":{const P=g(R.x)+.2,U=g(R.y)+.2,z=g(R.x+R.w)-.2,k=g(R.y+R.h)-.2;t.box("sandstone",Pt(P,0,U),Pt(z,.6,k),{skip:["ny","py"]}),t.box("sandstone",Pt(P-.05,.6,U-.05),Pt(z+.05,.66,k+.05)),t.add("gravel",Me(Ve(P+.06,U+.06,z-P-.12,k-U-.12),.62)),e.box(P,U,z,k),E((P+z)/2,(U+k)/2,z-P+.1,k-U+.1,0);break}case"pool":{if(R.in==="east_atrium"){const pt=g(R.x+R.w/2),at=g(R.y),et=g(R.h);for(const j of[.14,.5,.86]){const rt=at+et*j;Rx(t,pt,rt,o),e.circle(pt,rt,.62),E(pt,rt,1.5,1.5,0,!0)}break}const P=g(R.x),U=g(R.y),z=g(R.w),k=g(R.h),$=g(R.corner_radius??.8),V=.22,W=new di;vs(W,P,U,z,k,$);const tt=new $n;vs(tt,P+V,U+V,z-2*V,k-2*V,$-V),W.holes.push(tt);const K=new Tr(W,{depth:.42,bevelEnabled:!1,curveSegments:16});K.rotateX(Math.PI/2),K.translate(0,.42,0),nl(K),t.add("marble",K);const lt=new di;vs(lt,P+V,U+V,z-2*V,k-2*V,$-V),t.add("water",Me(lt,.33,!1,16)),a.push(Pt(P+z/2,.5,U+k/2)),e.box(P,U+$*.3,P+z,U+k-$*.3),e.box(P+$*.3,U,P+z-$*.3,U+k);break}case"pond":{const P=g(R.x),U=g(R.y),z=g(R.rx),k=g(R.ry),$=new Wn([new ut(1.12,-.05),new ut(1.12,.1),new ut(1.06,.14),new ut(1,.1),new ut(1,-.05)],72);$.scale(z,1,k),$.translate(P,N,U),t.add("sandstone",ze($,2*Math.PI*Math.max(z,k),.3));const V=new Is(1,72);V.rotateX(-Math.PI/2),V.scale(z,1,k),V.translate(P,N+.04,U),t.add("water",As(V)),a.push(Pt(P,N+.4,U)),e.add({kind:"ellipse",x:P,z:U,rx:z*1.08,rz:k*1.08});break}case"fountain":{const P=g(R.x),U=g(R.y),z=g(R.r),k=new Wn([new ut(z+.08,0),new ut(z+.08,.45),new ut(z,.5),new ut(z-.12,.45),new ut(z-.12,.1)],64);k.translate(P,N,U),t.add("sandstone",ze(k,2*Math.PI*z,.6));const $=new Is(z-.12,64);$.rotateX(-Math.PI/2),$.translate(P,N+.38,U),t.add("water",As($));const V=new Wn([new ut(.16,0),new ut(.12,.6),new ut(.08,.95),new ut(.42,1.1),new ut(.47,1.19),new ut(.42,1.2),new ut(.1,1.06),new ut(.06,1.08),new ut(.05,1.35),new ut(.1,1.45),new ut(0,1.5)],40);V.translate(P,N+.3,U),t.add("sandstone",ze(V,1.5,1.5));const W=new Ir(.055,.36,40);W.rotateX(-Math.PI/2),W.translate(P,N+.3+1.16,U),t.add("water",As(W)),a.push(Pt(P,N+1,U)),e.circle(P,U,z+.08);break}}}const X=(R,N)=>{for(const k of h)if(R>=k.x0&&R<=k.x1&&N>=k.z0&&N<=k.z1)return k.y;const P=R/s,U=N/s;if(i.spaceAt(P,U))return 0;const z=i.outdoorAt(P,U);return z&&Ms.has(z.id)?0:Ne};return n.add(bx(v)),{heightAt:X,water:a,gardens:l,animated:c,bounds:p,friezeY:T,portico:y}}function bx(i){const t=new re,e=.38;for(const n of[!1,!0]){const s=i.filter(d=>d.round===n);if(!s.length)continue;const r=[],o=[],a=[],l=[];for(const d of s){const f=d.y+.018,m=r.length/3;if(n){const[p,M,g,v]=[d.x-d.w/2,d.x+d.w/2,d.z-d.d/2,d.z+d.d/2];r.push(p,f,g,M,f,g,M,f,v,p,f,v),o.push(0,0,1,0,1,1,0,1);for(let S=0;S<4;S++)a.push(0,0,0,d.a);l.push(m,m+2,m+1,m,m+3,m+2);continue}const _=[d.x-d.w/2-e,d.x-d.w/2,d.x+d.w/2,d.x+d.w/2+e],x=[d.z-d.d/2-e,d.z-d.d/2,d.z+d.d/2,d.z+d.d/2+e];for(let p=0;p<4;p++)for(let M=0;M<4;M++){r.push(_[M],f,x[p]),o.push(.5,.5);const g=M>0&&M<3&&p>0&&p<3;a.push(0,0,0,g?d.a:0)}for(let p=0;p<3;p++)for(let M=0;M<3;M++){const g=m+p*4+M;l.push(g,g+4,g+1,g+1,g+4,g+5)}}const c=new le;c.setAttribute("position",new Nt(r,3)),c.setAttribute("uv",new Nt(o,2)),c.setAttribute("color",new Nt(a,4)),c.setIndex(l);const u=new Tn({map:n?Tx():null,vertexColors:!0,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:xe}),h=new $t(c,u);h.renderOrder=1,t.add(h)}return t}function Tx(){const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,0.7)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new Yn(i);return n.colorSpace=ue,n}function nl(i){const t=i,e=t.attributes.position,n=t.attributes.normal??(t.computeVertexNormals(),t.attributes.normal),s=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){const o=Math.abs(n.getX(r)),a=Math.abs(n.getY(r)),l=Math.abs(n.getZ(r));a>=o&&a>=l?(s[r*2]=e.getX(r),s[r*2+1]=e.getZ(r)):o>=l?(s[r*2]=e.getZ(r),s[r*2+1]=e.getY(r)):(s[r*2]=e.getX(r),s[r*2+1]=e.getY(r))}t.setAttribute("uv",new Nt(s,2))}function il(i,t,e,n,s,r,o=1,a=!1){Hg(i,t,e,s,r,{crown:n*1.35*o,trunk:(1.7+n*.9)*o*.85,radius:(.09+n*.06)*1.1,sprig:a?1.5:.78,far:a})}function Ax(i,t,e,n,s,r){for(let a=0;a<9;a++){const l=a/9*Math.PI*2+r()*.4,c=n*(.8+r()*.4),u=new nn(1,10,6);u.scale(c/2,.025,.09*c),u.rotateZ(.5+r()*.35),u.translate(c/2*.85,.12,0),u.rotateY(l),u.translate(t,s,e);const h=new Bt().setHSL(.26,.45,.8+r()*.1);i.add("foliage",ze(u,.6,.3),h)}}function Rx(i,t,e,n){i.box("sandstone",Pt(t-.4,0,e-.4),Pt(t+.4,.16,e+.4),{skip:["ny"]});const s=[[.3,.16],[.3,.22],[.2,.26],[.14,.34],[.13,.42],[.2,.46],[.18,.5],[.3,.6],[.42,.76],[.46,.9],[.44,1],[.4,1.04],[.43,1.07],[.5,1.1],[.52,1.15],[.48,1.17],[.42,1.12],[.4,1.05]].map(([c,u])=>new ut(c,u)),r=new Wn(s,48);r.translate(t,0,e),i.add("sandstone",ze(r,2*Math.PI*.45,1.2));for(let c=0;c<16;c++){const u=c/16*Math.PI*2,h=new nn(1,10,8);h.scale(.05,.13,.035),h.translate(.425,.74,0),h.rotateY(u),h.translate(t,0,e),i.add("sandstone",ze(h,.3,.3))}const o=new Is(.41,32);o.rotateX(-Math.PI/2),o.translate(t,1.06,e),i.add("gravel",As(o),new Bt("#7d6a55"));const a=(c,u,h,d,f)=>{const _=Math.cos(h);for(let x=0;x<11;x++){const p=(x+.5)/11,M=p*u,g=_*M,v=Math.sin(h)*M-d*M*M,S=Math.atan2(Math.sin(h)-2*d*M,_),E=.15*u*Math.sin(Math.PI*Math.min(1,.15+p*.95))+.02,b=w=>{w.rotateZ(S),w.translate(g,v,0),w.rotateY(c),w.translate(t,1.1,e),i.add("foliage",ze(w,.4,.2),f)},A=new en(.006,.008,u/11,4,1,!0);A.rotateZ(-Math.PI/2),b(A);for(const w of[-1,1]){const y=new nn(1,6,3);y.scale(.024,.006,E/2),y.translate(0,0,w*E/2),y.rotateY(w*.55),y.rotateX(w*-.25),b(y)}}},l=36;for(let c=0;c<l;c++){const u=c/l*Math.PI*2+n()*.25,h=c%3!==0,d=h?1.25+n()*.35:.85+n()*.25,f=h?.75+n()*.2:1.1+n()*.15,m=h?.5+n()*.15:.4+n()*.12,_=new Bt().setHSL(.24+n()*.04,.45,.8+n()*.12);a(u,d,f,m,_)}}const bt=(i,t,e)=>new I(i,t,e);function Cx(i,t,e){const n=i.S,s=i.level,r=new Bt(Ss,Ss,Ss),o=v=>{const S=i.spaceById.get(v);if(!S)return{key:"ashlar",ceil:1/0,trim:null,base:v==="garth"||v==="fern_court"?0:Ne};if(S.kind==="room"){const E=new Bt(1.25,1.25,1.25).multiplyScalar(Ss);return{key:`wall_${S.wing}`,tint:E,dim:r,ceil:S.ceiling_height,trim:_a[S.wing]?.trim??"walnut",base:0}}return{key:"plaster",ceil:S.ceiling_height,trim:"marble",base:0}},a=(v,S,E,b,A,w,y,T,O)=>{if(T-y<.001||w-A<.001)return;const B=(N,P)=>S==="x"?bt(N,P,E):bt(E,P,N),H=S==="x"?bt(0,0,b):bt(b,0,0),G=bt(H.z,0,-H.x);let X=[B(A,y),B(w,y),B(w,T),B(A,T)];new I().subVectors(X[1],X[0]).cross(new I().subVectors(X[2],X[0])).dot(H)<0&&(X=[X[1],X[0],X[3],X[2]]),t.quad(v,X,X.map(N=>[N.dot(G),N.y]),O)},l=(v,S,E,b,A,w,y,T,O=A,B=w)=>{const H=o(v);y<.01&&(y=Math.min(y,H.base));const G=Math.min(T,H.ceil);if(a(H.key,S,E,b,A,w,y,Math.max(y,G),H.tint),T>G&&a("ashlar",S,E,b,A,w,Math.max(y,G),T),!H.trim)return;const X=(R,N,P,U,z)=>{if(P<=y+.001)return;N=Math.max(N,y);const k=E,$=E+b*U,[V,W]=[Math.min(k,$),Math.max(k,$)];S==="x"?t.box(R,bt(O,N,V),bt(B,P,W),{skip:[z],tint:H.dim}):t.box(R,bt(V,N,O),bt(W,P,B),{skip:[z],tint:H.dim})};y<.01&&X(H.trim,-.01,.17,.02,"ny"),H.ceil<1/0&&H.ceil<=T+.001&&X("sandstone",H.ceil-.16,H.ceil,.06,"py")},c=v=>v.a[1]===v.b[1]?"x":"z",u=v=>i.spaceById.get(v)?.ceiling_height??0,h=(v,S,E,b)=>s.walls.find(A=>{if(A===v||c(A)!==S)return!1;const w=S==="x"?A.a[1]:A.a[0];if(Math.abs(w-E)>.02)return!1;const y=S==="x"?A.a[0]:A.a[1],T=S==="x"?A.b[0]:A.b[1];return Math.abs(y-b)<.02||Math.abs(T-b)<.02}),d=(v,S,E,b)=>{const A=s.walls.filter(O=>{if(O===v||c(O)===S)return!1;const B=S==="x"?O.a[0]:O.a[1];if(Math.abs(B-b)>.02)return!1;const H=Math.min(S==="x"?O.a[1]:O.a[0],S==="x"?O.b[1]:O.b[0]),G=Math.max(S==="x"?O.a[1]:O.a[0],S==="x"?O.b[1]:O.b[0]);return E>=H-.02&&E<=G+.02});if(!A.length)return v.thickness/2;const w=Math.max(...A.map(O=>O.thickness))/2,y=Math.min(...A.map(O=>O.thickness))/2,T=new Set;for(const O of A){const B=Math.min(S==="x"?O.a[1]:O.a[0],S==="x"?O.b[1]:O.b[0]),H=Math.max(S==="x"?O.a[1]:O.a[0],S==="x"?O.b[1]:O.b[0]);B<E-.02&&T.add(-1),H>E+.02&&T.add(1)}return T.size>1?y-.012:w},f=(v,S,E,b,A,w,y,T,O)=>{if(T-y<.001||Math.abs(b-E)<.001)return;const B=S==="x"?bt(w,0,0):bt(0,0,w),H=(R,N)=>S==="x"?bt(A,N,R):bt(R,N,A);let G=[H(E,y),H(b,y),H(b,T),H(E,T)];new I().subVectors(G[1],G[0]).cross(new I().subVectors(G[2],G[0])).dot(B)<0&&(G=[G[1],G[0],G[3],G[2]]),t.quad(v,G,G.map(R=>[S==="x"?R.z:R.x,R.y]),O)},m=(v,S,E,b,A,w,y)=>{if(y-w<.001)return;const T=v==="x"?bt(A,0,0):bt(0,0,A),O=v==="x"?[bt(b,w,S-E/2),bt(b,w,S+E/2),bt(b,y,S+E/2),bt(b,y,S-E/2)]:[bt(S-E/2,w,b),bt(S+E/2,w,b),bt(S+E/2,y,b),bt(S-E/2,y,b)],H=new I().subVectors(O[1],O[0]).cross(new I().subVectors(O[2],O[0])).dot(T)<0?[O[1],O[0],O[3],O[2]]:O;t.quad("sandstone",H,H.map(G=>[v==="x"?G.z:G.x,G.y]))};for(const v of s.walls){const S=c(v),E=S==="x"?v.a[1]:v.a[0],b=E*n,A=v.thickness;let[w,y]=[S==="x"?v.a[0]:v.a[1],S==="x"?v.b[0]:v.b[1]],[T,O]=v.ends;w>y&&([w,y]=[y,w],[T,O]=[O,T]);const B=T==="join"?h(v,S,E,w):void 0,H=O==="join"?h(v,S,E,y):void 0,G=w*n-(T==="join"&&!B?d(v,S,E,w):0),X=y*n+(O==="join"&&!H?d(v,S,E,y):0),R=A/2/n+.06,N=(W,tt,K)=>{const lt=E+W*R,pt=S==="x"?i.spaceAt(tt,lt):i.spaceAt(lt,tt);return pt?pt.id:i.spaceById.has(K)?"outside":K},P=[],z=Math.max(1,Math.ceil((y-w-.24)/.1));let k=null;for(let W=0;W<=z;W++){const tt=z===0?(w+y)/2:w+.12+(y-w-.24)*W/z,K={at:tt,a:N(-1,tt,v.sides[0]),b:N(1,tt,v.sides[1])};if(!k)P.push({p0:w,p1:y,a:K.a,b:K.b});else if(K.a!==k.a||K.b!==k.b){let lt=(k.at+K.at)/2;for(const pt of[k.a,k.b,K.a,K.b]){const at=i.spaceById.get(pt)?.rect;if(at)for(const et of S==="x"?[at[0],at[0]+at[2]]:[at[1],at[1]+at[3]])et>k.at&&et<K.at&&(lt=et)}P[P.length-1].p1=lt,P.push({p0:lt,p1:y,a:K.a,b:K.b})}k=K}const $=P.map(W=>Math.max(v.height,u(W.a),u(W.b)));P.forEach((W,tt)=>{const K=tt===0,lt=tt===P.length-1,pt=K?G:W.p0*n,at=lt?X:W.p1*n,et=$[tt],j=K&&T==="join"&&!B?pt+.008:pt,rt=lt&&O==="join"&&!H?at-.008:at;if(l(W.a,S,b-A/2,-1,pt,at,0,et,j,rt),l(W.b,S,b+A/2,1,pt,at,0,et,j,rt),S==="x"?t.box("sandstone",bt(pt,et-.001,b-A/2-.01),bt(at,et+.06,b+A/2+.01),{skip:["ny"]}):t.box("sandstone",bt(b-A/2-.01,et-.001,pt),bt(b+A/2+.01,et+.06,at),{skip:["ny"]}),!lt&&$[tt+1]!==et){const D=Math.max(et,$[tt+1]),wt=Math.min(et,$[tt+1])+.06;m(S,b,A,at,et>$[tt+1]?1:-1,wt,D)}}),T==="jamb"&&m(S,b,A,G,-1,0,$[0]),O==="jamb"&&m(S,b,A,X,1,0,$[$.length-1]);const V=(W,tt,K,lt,pt)=>{for(const[at,et]of[[lt.a,-1],[lt.b,1]]){const j=o(at),rt=Math.min(pt,j.ceil),D=j.base;f(j.key,S,b+et*W.thickness/2,b+et*A/2,tt,K,D,rt,j.tint),pt>rt&&f("ashlar",S,b+et*W.thickness/2,b+et*A/2,tt,K,rt,pt)}};B&&B.thickness<A&&V(B,G,-1,P[0],$[0]),H&&H.thickness<A&&V(H,X,1,P[P.length-1],$[$.length-1]),S==="x"?e.box(G,b-A/2,X,b+A/2):e.box(b-A/2,G,b+A/2,X)}for(const v of s.doors){const S=v.wall_axis==="x"?"x":"z",E=S==="x"?v.centre[0]*n:v.centre[1]*n,b=S==="x"?v.centre[1]*n:v.centre[0]*n,A=v.width*n/2,w=v.wall_thickness,y=v.opening_height,T=Math.max(v.wall_height,...v.between.map(u)),B=((S==="x"?v.normal[1]:v.normal[0])>=0?1:-1)===1?-1:1,H=-B,[G,X]=[E-A,E+A];for(const[U,z]of[[v.between[0],B],[v.between[1],H]]){const k=b+z*w/2;l(U,S,k,z,G,X,y,T);const $=v.kind==="archway"||v.kind==="entrance"?.2:.13,V=.035,W=k,tt=k+z*V,[K,lt]=[Math.min(W,tt),Math.max(W,tt)],pt=o(U).dim,at=(et,j,rt,D)=>{S==="x"?t.box("sandstone",bt(et,rt,K),bt(j,D,lt),{skip:["ny"],tint:pt}):t.box("sandstone",bt(K,rt,et),bt(lt,D,j),{skip:["ny"],tint:pt})};T-y>$+.02&&(at(G-$,G+.006,0,y-.006),at(X-.006,X+$,0,y-.006),at(G-$,X+$,y-.006,y+$))}const R=(U,z)=>{const k=S==="x"?[bt(G,U,b-w/2),bt(X,U,b-w/2),bt(X,U,b+w/2),bt(G,U,b+w/2)]:[bt(b-w/2,U,G),bt(b+w/2,U,G),bt(b+w/2,U,X),bt(b-w/2,U,X)],$=new I().subVectors(k[1],k[0]).cross(new I().subVectors(k[2],k[0])),V=z?-1:1;return $.y*V<0?[k[1],k[0],k[3],k[2]]:k},N=U=>[U.x,-U.z];let P=R(y,!0);t.quad("sandstone",P,P.map(N)),P=R(T+.06,!1),t.quad("sandstone",P,P.map(N)),P=R(.003,!1),t.quad("marble",P,P.map(N))}const _=v=>{const[S,E,b,A]=v.rect;return{x:S*n,z:E*n,w:b*n,d:A*n}},x=v=>v.ceiling_height+.45,p=(v,S,E)=>{const[b,A]=uh(S),w=b/(E.w/Math.max(1,Math.round(E.w/b))),y=A/(E.d/Math.max(1,Math.round(E.d/A))),T=v.attributes.position,O=v.attributes.uv;for(let B=0;B<T.count;B++)O.setXY(B,(T.getX(B)-E.x)*w,-(T.getZ(B)-E.z)*y);return v},M=(v,S,E,b,A,w,y,T,O)=>{const[B,H,G,X]=T,R=[bt(S,w,E),bt(b,w,E),bt(b,w,A),bt(S,w,A)],N=[[B,H],[G,H],[G,X],[B,X]];t.quad(v,R,N,O)},g=.32;for(const v of s.spaces){const S=_(v),E=v.kind==="room",b=E?_a[v.wing]:void 0,A=E?`floor_${v.wing}`:v.kind==="rotunda"?"marble":"travertine",w=E?r:void 0,y=Me(Ve(S.x,S.z,S.w,S.d),0);t.add(A,E?p(y,A,S):y,w);const T=v.ceiling_height;if(v.kind==="atrium"){Px(i,t,v,S);continue}if(v.kind==="rotunda"){Lx(i,t,v,S);continue}const O=E?`ceil_${v.wing}`:"ceiling";t.add("roof",Me(Ve(S.x-.2,S.z-.2,S.w+.4,S.d+.4),x(v)));let B,H;if(v.kind==="corridor"){const D=S.w>S.d;B=D?1.2:S.w*.32,H=D?S.d*.32:1.2}else B=Math.max(1.1,S.w*.3),H=Math.max(1.1,S.d*.3);const G=Ve(S.x,S.z,S.w,S.d);if(!(S.w-2*B>.6&&S.d-2*H>.6)){t.add(O,p(Me(G,T,!0),O,S),w);continue}const R=S.x+B,N=S.x+S.w-B,P=S.z+H,U=S.z+S.d-H,z=new $n;z.moveTo(R,P),z.lineTo(R,U),z.lineTo(N,U),z.lineTo(N,P),z.closePath(),G.holes.push(z),t.add(O,p(Me(G,T,!0),O,S),w);const k=b?.trim??"sandstone",$=T+g,V=(D,wt)=>{const ct=D.distanceTo(wt);t.quad(k,[D,wt,bt(wt.x,$,wt.z),bt(D.x,$,D.z)],[[0,0],[0,ct],[g,ct],[g,0]],w)};V(bt(R,T,P),bt(N,T,P)),V(bt(N,T,P),bt(N,T,U)),V(bt(N,T,U),bt(R,T,U)),V(bt(R,T,U),bt(R,T,P));const W=b?.pane??.7,tt=N-R,K=U-P;let lt=W,pt=W;b?.glazing==="oblong"&&(tt>K?lt=W*2:pt=W*2);const at=Math.max(1,Math.round(tt/lt)),et=Math.max(1,Math.round(K/pt));M(E?`laylight_${v.wing}`:"laylight",R,P,N,U,$,!0,[0,0,at,et]);const j=.09,rt=T-.06;t.box(k,bt(R-j,rt,P-j),bt(N+j,T,P),{skip:["py"],tint:w}),t.box(k,bt(R-j,rt,U),bt(N+j,T,U+j),{skip:["py"],tint:w}),t.box(k,bt(R-j,rt,P),bt(R,T,U),{skip:["py"],tint:w}),t.box(k,bt(N,rt,P),bt(N+j,T,U),{skip:["py"],tint:w})}}function Px(i,t,e,n){const s=i.S,r=e.ceiling_height,o=i.level.props.find(x=>x.kind==="rooflight"&&x.in===e.id),a=o?{x:o.x*s,z:o.y*s,w:o.w*s,d:o.h*s}:{x:n.x+1,z:n.z+1,w:n.w-2,d:n.d-2},l=(x,p,M,g)=>{const v=Ve(x,p,M,g),S=new $n;return S.moveTo(a.x,a.z),S.lineTo(a.x,a.z+a.d),S.lineTo(a.x+a.w,a.z+a.d),S.lineTo(a.x+a.w,a.z),S.closePath(),v.holes.push(S),v};t.add("ceiling",Me(l(n.x,n.z,n.w,n.d),r,!0)),t.add("roof",Me(l(n.x-.2,n.z-.2,n.w+.4,n.d+.4),r+.35));const c=r+.35,u=[[bt(a.x,0,a.z),bt(a.x+a.w,0,a.z)],[bt(a.x+a.w,0,a.z),bt(a.x+a.w,0,a.z+a.d)],[bt(a.x+a.w,0,a.z+a.d),bt(a.x,0,a.z+a.d)],[bt(a.x,0,a.z+a.d),bt(a.x,0,a.z)]];for(const[x,p]of u){const M=[bt(x.x,r,x.z),bt(p.x,r,p.z),bt(p.x,c,p.z),bt(x.x,c,x.z)],g=x.distanceTo(p);t.quad("sandstone",M,[[0,0],[0,g],[c-r,g],[c-r,0]])}const h=r+.3,d=new mn(a.w,a.d);d.rotateX(-Math.PI/2),d.translate(a.x+a.w/2,h,a.z+a.d/2),t.add("glass",d);const f=.06,m=Math.max(2,Math.round(a.w/1.4)),_=Math.max(2,Math.round(a.d/1.4));for(let x=0;x<=m;x++){const p=a.x+a.w*x/m;t.box("bronze",bt(p-f/2,h-.14,a.z),bt(p+f/2,h,a.z+a.d))}for(let x=0;x<=_;x++){const p=a.z+a.d*x/_;t.box("bronze",bt(a.x,h-.1,p-f/2),bt(a.x+a.w,h,p+f/2))}}function Lx(i,t,e,n){const s=i.S,r=e.ceiling_height,o=i.level.props.find(g=>g.kind==="dome"&&g.in===e.id),a=i.level.props.find(g=>g.kind==="oculus"&&g.in===e.id),l=(o?.x??e.centre[0])*s,c=(o?.y??e.centre[1])*s,u=Math.min((o?.r??3.9)*s,Math.min(n.w,n.d)/2-.05),h=(a?.r??1.4)*s,d=(g,v,S,E,b)=>{const A=Ve(g,v,S,E),w=new $n;return w.absarc(l,c,b,0,Math.PI*2,!0),A.holes.push(w),A};t.add("ceiling",Me(d(n.x,n.z,n.w,n.d,u),r,!0,64)),t.add("roof",Me(d(n.x-.2,n.z-.2,n.w+.4,n.d+.4,u+.3),r+.35,!1,64));const f=Math.asin(Math.min(.95,h/u)),m=new nn(u,96,32,0,Math.PI*2,f,Math.PI/2-f);m.translate(l,r,c),t.add("coffers",m);const _=new nn(u+.3,96,32,0,Math.PI*2,Math.asin(Math.min(.95,h/(u+.3))),Math.PI/2-f);ze(_,2*Math.PI*u,u*1.6),_.translate(l,r,c),t.add("roof",_);const x=r+Math.sqrt(u*u-h*h),p=new ss(h+.05,.12,12,64);p.rotateX(Math.PI/2),p.translate(l,x+.05,c),ze(p,2*Math.PI*h,.6),t.add("sandstone",p);const M=new ss(u-.05,.1,10,96);M.rotateX(Math.PI/2),M.translate(l,r-.02,c),ze(M,2*Math.PI*u,.6),t.add("sandstone",M)}function Ix(i,t,e,n=[]){const s=i.S,r=new re;t.add(r);const o=(l,c,u,h={})=>{const d=Math.min(320,4e3/c),f=d/420,m=document.createElement("canvas");m.width=Math.round(c*d),m.height=Math.round(u*d);const _=m.getContext("2d");_.fillStyle=h.bg??"#efe4d0",_.fillRect(0,0,m.width,m.height),h.border&&(_.strokeStyle=h.border,_.lineWidth=4,_.strokeRect(8,8,m.width-16,m.height-16)),_.textAlign="center",_.textBaseline="middle";const x=l.length;l.forEach((g,v)=>{let S=Math.round(parseFloat(g.font.match(/(\d+)px/)[1])*f);for(_.font=g.font.replace(/\d+px/,`${S}px`);_.measureText(g.text).width>m.width-60&&S>14;)S-=2,_.font=g.font.replace(/\d+px/,`${S}px`);_.fillStyle=g.color;const E=m.height*((v+.5)/x)+(x>1?v===0?4:-3:2)*f;_.globalAlpha=.5,_.fillStyle="#fffaf0",_.fillText(g.text,m.width/2,E+2),_.globalAlpha=1,_.fillStyle=g.color,_.fillText(g.text,m.width/2,E)});const p=new Yn(m);p.colorSpace=ue,p.anisotropy=8;const M=new fe({map:p,roughness:.85,envMapIntensity:.5,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});return new $t(new mn(c,u),M)};for(const l of i.level.doors){if(l.kind==="archway"||l.kind==="entrance")continue;const c=l.wall_axis,u=(c==="x"?l.normal[1]:l.normal[0])>=0?1:-1;for(let h=0;h<2;h++){const d=l.between[h],f=l.between[1-h];if(!i.spaceById.has(d))continue;const m=i.spaceById.get(d),_=i.spaceById.get(f),x=[];let p="#5d4a34";if(_?.kind==="room"){if(p=i.wingDeep(_.wing),m.kind!=="room"||m.wing!==_.wing){const G=i.wingById.get(_.wing);x.push({text:`WING ${G.id}  ·  ${G.title.toUpperCase()}`,font:`600 30px ${fn}`,color:p})}x.push({text:`${_.id}   ${_.name}`,font:`600 62px ${pi}`,color:"#3a2e22"})}else x.push({text:i.placeName(f),font:`600 62px ${pi}`,color:"#3a2e22"});const M=h===0?-u:u,g=l.wall_height,v=Math.min(m.ceiling_height,g),S=l.opening_height+.15,E=v-.2-S,b=x.length>1?.42:.3;if(E<b+.06)continue;const A=Math.min(Math.max(l.width*s+.9,1.9),3),w=o(x,A,b,{border:p+"66"}),y=S+.06+b/2,T=l.wall_thickness/2+.012,O=l.centre[0]*s+(c==="y"?M*T:0),B=l.centre[1]*s+(c==="x"?M*T:0);w.position.set(O,y,B);const H=c==="x"?new I(0,0,M):new I(M,0,0);w.rotation.y=Math.atan2(H.x,H.z),r.add(w)}}for(const l of i.level.props){if(l.kind!=="floor_sign")continue;const c=l.in?i.spaceById.get(l.in):void 0;if(!c)continue;const[u,h,d,f]=c.rect,m=d>=f?"x":"z",_=2.6,x=.52,p=(m==="x"?l.x+l.w/2:l.y+l.h/2)*s,M=m==="x"?[h,h+f]:[u,u+d],g=S=>i.level.doors.filter(E=>E.wall_axis===(m==="x"?"x":"y")&&Math.abs((m==="x"?E.centre[1]:E.centre[0])-S)<.02),v=S=>g(S).some(E=>E.between.some(b=>i.spaceById.get(b)?.wing===l.wing));M.sort((S,E)=>Number(v(E))-Number(v(S)));for(const S of M){const E=(m==="x"?u:h)*s+.4,b=(m==="x"?u+d:h+f)*s-.4,A=g(S).map(N=>{const P=(m==="x"?N.centre[0]:N.centre[1])*s,U=N.width*s/2+.2+.25;return[P-U,P+U]});let w=null;for(let N=0;N<=400;N++){for(const P of[p+N*.05,p-N*.05])if(!(P-_/2<E||P+_/2>b)&&!A.some(([U,z])=>P+_/2>U&&P-_/2<z)){w=P;break}if(w!==null)break}if(w===null)continue;const T=i.level.walls.find(N=>{const P=N.a[1]===N.b[1]?"x":"z";if(P!==m)return!1;const U=P==="x"?N.a[1]:N.a[0];if(Math.abs(U-S)>.02)return!1;const z=Math.min(P==="x"?N.a[0]:N.a[1],P==="x"?N.b[0]:N.b[1])*s,k=Math.max(P==="x"?N.a[0]:N.a[1],P==="x"?N.b[0]:N.b[1])*s;return w>=z&&w<=k})?.thickness??.2,B=(m==="x"?h+f/2:u+d/2)>S?1:-1,H=i.wingDeep(l.wing??"1"),G=o([{text:(l.text??"").toUpperCase(),font:`600 64px ${pi}`,color:H},{text:l.subtitle??"",font:`italic 400 40px ${fn}`,color:"#6a5c4b"}],_,x,{border:H+"66"}),X=S*s+B*(T/2+.012);m==="x"?G.position.set(w,1.72,X):G.position.set(X,1.72,w);const R=m==="x"?new I(0,0,B):new I(B,0,0);G.rotation.y=Math.atan2(R.x,R.z),r.add(G),n.push({x:G.position.x,z:G.position.z,half:_/2});break}}const a=e.portico;if(a&&a.x!==void 0){const l=a.x*s-.15,c=(a.x+a.w)*s+.15,u=(a.y+a.h)*s+.15,h=o([{text:"THE  C++23  GALLERY",font:`600 150px ${pi}`,color:"#5a4630"}],(c-l)*.8,.62,{bg:"#eadcc3"});h.position.set((l+c)/2,e.y,u+.012),r.add(h)}return r}const yr=.085,Wi=.035,sl=.07,dr=.024,Dx={corridor:{slot:1.55,maxH:1,gap:1.9,y:1.75},entrance_hall:{slot:1.9,maxH:1.3,gap:2,y:1.95},atrium:{slot:2.2,maxH:1.55,gap:2.6,y:2.2}},rl=[4/3,3/2,4/5,4/3,1,5/4,3/2,3/4];function Ux(i,t=[]){const e=i.S,n=i.level,s=[];let r=0;for(const o of n.spaces){const a=Dx[o.kind];if(!a)continue;const[l,c,u,h]=o.rect,d=[{axis:"x",line:c,lo:l,hi:l+u,inward:1},{axis:"x",line:c+h,lo:l,hi:l+u,inward:-1},{axis:"z",line:l,lo:c,hi:c+h,inward:1},{axis:"z",line:l+u,lo:c,hi:c+h,inward:-1}];for(const f of d){const m=n.walls.filter(M=>{const g=M.a[1]===M.b[1]?"x":"z";return g===f.axis&&Math.abs((g==="x"?M.a[1]:M.a[0])-f.line)<.02}),_=M=>{const g=f.axis==="x"?[M.a[0],M.b[0]]:[M.a[1],M.b[1]];return[Math.min(g[0],g[1]),Math.max(g[0],g[1])]};let x=[];for(const M of m){const[g,v]=_(M),S=Math.max(g,f.lo)*e,E=Math.min(v,f.hi)*e;E>S&&x.push([S,E])}const p=(M,g)=>{x=x.flatMap(([v,S])=>{if(g<=v||M>=S)return[[v,S]];const E=[];return M>v&&E.push([v,M]),g<S&&E.push([g,S]),E})};p(-1/0,f.lo*e+.45),p(f.hi*e-.45,1/0);for(const M of n.doors){if(M.wall_axis!==(f.axis==="x"?"x":"y")||Math.abs((f.axis==="x"?M.centre[1]:M.centre[0])-f.line)>.02)continue;const g=(f.axis==="x"?M.centre[0]:M.centre[1])*e,v=M.width*e/2+.2+.35;p(g-v,g+v)}for(const M of t){const g=f.axis==="x"?M.z:M.x;if(Math.abs(g-f.line*e)>.5)continue;const v=f.axis==="x"?M.x:M.z;p(v-M.half-.45,v+M.half+.45)}for(const[M,g]of x){const v=g-M;let S=Math.floor((v+a.gap)/(a.slot+a.gap)),E=a.slot;if(S===0){if(v<1.7)continue;S=1,E=v-.3}const b=v/S;for(let A=0;A<S;A++){const w=M+b*(A+.5),T=m.find(N=>{const[P,U]=_(N);return w>=P*e-.001&&w<=U*e+.001})?.thickness??.2,O=rl[r++%rl.length];let H=E-2*(yr+Wi),G=H/O;G>a.maxH&&(G=a.maxH,H=G*O);const X=f.line*e+f.inward*(T/2),R=f.axis==="x"?new I(0,0,f.inward):new I(f.inward,0,0);s.push({space:o.id,x:f.axis==="x"?w:X,z:f.axis==="x"?X:w,y:a.y,normal:R,w:H,h:G,aspect:O})}}}}return s}class Nx{constructor(t,e,n,s,r){this.aniso=r;const o=Ux(t,n),a=Math.min(o.length,e.length);o.length>e.length&&console.warn(`[paintings] ${o.length} places but only ${e.length} paintings; ${o.length-a} left empty`);const l=[],c=[],u=new mn(1,1),h=Fx(e.slice(0,a)),d=[],f=new I(0,1,0);for(let m=0;m<a;m++){const _=o[m],x=e[m],p=Math.atan2(_.normal.x,_.normal.z),M=new hn().setFromAxisAngle(f,p),g=new I(1,0,0).applyQuaternion(M),v=(P,U,z)=>new I(_.x,_.y,_.z).addScaledVector(g,P).addScaledVector(_.normal,z).setY(_.y+U),S=(P,U)=>(P.applyQuaternion(M),P.translate(U.x,U.y,U.z),P),E=(P,U,z,k,$,V)=>{const W=V-$,tt=($+V)/2,K=U+2*k;P.push(S(pr(K,k,W),v(0,z/2+k/2,tt))),P.push(S(pr(K,k,W),v(0,-z/2-k/2,tt))),P.push(S(pr(k,z,W),v(-U/2-k/2,0,tt))),P.push(S(pr(k,z,W),v(U/2+k/2,0,tt)))},b=_.w+2*Wi,A=_.h+2*Wi;E(c,_.w,_.h,Wi,0,.03),E(l,b,A,dr,0,sl),E(l,b+2*dr,A+2*dr,yr-dr,0,sl*.72);const w=_.w+2*(Wi+yr),y=_.h+2*(Wi+yr),T=new fe({color:"#8f8676",roughness:.78,envMapIntensity:.3}),O=new $t(u,T);O.position.copy(v(0,0,.028)),O.quaternion.copy(M),O.scale.set(_.w,_.h,1),this.group.add(O),this.hung.push({spot:_,info:x,mesh:O,mat:T,state:"none"});const B=new mn(ol,al),H=B.attributes.uv,[G,X,R,N]=h.uv(m);for(let P=0;P<H.count;P++)H.setXY(P,H.getX(P)?R:G,H.getY(P)?N:X);d.push(S(B,v(w/2+.12+ol/2,-y/2+al/2+.05,.008)))}if(l.length){const m=s,_=new fe({color:"#d9b46a",metalness:.85,roughness:.36,envMapIntensity:1.3,vertexColors:!0,normalMap:m.normalMap,normalScale:new ut(.25,.25)}),x=new $t(Cn(l),_);x.castShadow=!0,this.group.add(x);const p=new fe({color:"#e8dfcc",roughness:.95});this.group.add(new $t(Cn(c),p));const M=new fe({map:h.texture,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});this.group.add(new $t(Cn(d),M))}}group=new re;hung=[];loader=new nh;lastCheck=-1;get count(){return this.hung.length}update(t,e){if(!(e-this.lastCheck<.5)){this.lastCheck=e;for(const n of this.hung){const s=Math.hypot(t.x-n.spot.x,t.z-n.spot.z);s<34&&n.state==="none"?(n.state="loading",this.loader.load(`paintings/${n.info.file}`,r=>{if(n.state!=="loading"){r.dispose();return}r.colorSpace=ue,r.anisotropy=this.aniso;const o=n.spot.aspect;o>=1?(r.repeat.set(1,1/o),r.offset.set(0,(1-1/o)/2)):(r.repeat.set(o,1),r.offset.set((1-o)/2,0)),n.tex=r,n.mat.map=r,n.mat.color.set("#ffffff"),n.mat.needsUpdate=!0,n.state="ready"})):s>50&&n.state!=="none"&&(n.tex?.dispose(),n.tex=void 0,n.mat.map=null,n.mat.color.set("#8f8676"),n.mat.needsUpdate=!0,n.state="none")}}}}function pr(i,t,e){const n=new Be(i,t,e),s=n.attributes.position.count;return n.setAttribute("color",new Nt(new Float32Array(s*3).fill(1),3)),n}const ol=.2,al=.09;function Fx(i){const s=Math.max(1,Math.ceil(i.length/8)),r=document.createElement("canvas");r.width=400*8,r.height=180*s;const o=r.getContext("2d");i.forEach((l,c)=>{const u=c%8*400,h=Math.floor(c/8)*180;o.fillStyle="#f4efe4",o.fillRect(u,h,400,180),o.strokeStyle="rgba(90,70,45,0.25)",o.lineWidth=3,o.strokeRect(u+2,h+2,396,176),o.fillStyle="#3a2e22",o.textAlign="left",o.textBaseline="top";let d=34;o.font=`italic 500 ${d}px ${pi}`;const f=l.title.split(" "),m=[];let _="";for(const x of f){const p=_?`${_} ${x}`:x;o.measureText(p).width>360&&_?(m.push(_),_=x):_=p}m.push(_),m.length>2&&(d=28),o.font=`italic 500 ${d}px ${pi}`,m.slice(0,3).forEach((x,p)=>o.fillText(x,u+20,h+18+p*(d+4))),o.font=`400 22px ${fn}`,o.fillStyle="#6a5c4b",o.fillText(l.medium,u+20,h+180-40)});const a=new Yn(r);return a.colorSpace=ue,a.anisotropy=8,{texture:a,uv:l=>{const c=l%8/8,u=1-Math.floor(l/8)/s;return[c,u-1/s,c+1/8,u]}}}const Ar=.025,Ox=.84,zx=1.16,Bx=.6,ki=.14,ri=.06;function kx(i){const t=i.S,e=i.level,n=h=>h.a[1]===h.b[1]?"x":"z",s=(h,d)=>h==="x"?d[0]:d[1],r=(h,d)=>h==="x"?d[1]:d[0],o=(h,d,f=.02)=>Math.abs(h-d)<f,a=(h,d)=>{const f=n(h),m=r(f,h.a);let[_,x]=[s(f,h.a),s(f,h.b)],[p,M]=h.ends;_>x&&([_,x]=[x,_],[p,M]=[M,p]);const g=(S,E)=>{if(E==="jamb"){const w=e.doors.find(T=>{if(T.wall_axis!==f)return!1;const O=s(f,T.centre);return o(r(f,T.centre),m)&&(o(O-T.width/2,S)||o(O+T.width/2,S))});if(!w)return .13+ri;const y=w.kind==="archway"||w.kind==="entrance"?.2:.13;return(w.wall_height-w.opening_height>y+.02?y:0)+ri}const b=e.walls.find(w=>{if(w===h||n(w)===f)return!1;const y=n(w);if(!o(r(y,w.a),S))return!1;const T=Math.min(s(y,w.a),s(y,w.b)),O=Math.max(s(y,w.a),s(y,w.b)),B=m+d*.3;return m>=T-.02&&m<=O+.02&&B>T&&B<O}),A=e.walls.find(w=>w===h||n(w)!==f||w.thickness<=h.thickness||!o(r(f,w.a),m)?!1:o(s(f,w.a),S)||o(s(f,w.b),S));return Math.max(b?b.thickness/2+.02+ri:ri,A?A.thickness/2+.02+ri:ri)};let v=[[_*t+g(_,p),x*t-g(x,M)]];for(const S of e.walls)if(!(S===h||n(S)===f)){n(S);for(const[E,b]of[[S.a,S.b],[S.b,S.a]]){if(!o(r(f,E),m))continue;const A=s(f,E);if(A<=_+.02||A>=x-.02||Math.sign(r(f,b)-m)!==d)continue;const w=A*t,y=S.thickness/2+.02+ri;v=v.flatMap(([T,O])=>{if(w+y<=T||w-y>=O)return[[T,O]];const B=[];return w-y>T&&B.push([T,w-y]),w+y<O&&B.push([w+y,O]),B})}}return v.filter(([S,E])=>E-S>.3)},l=new Map;for(const h of e.exhibits){const d=i.wallById.get(h.wall);if(!d)continue;const m=n(d)==="x"?h.facing[1]:h.facing[0],_=`${h.wall}|${m}`;let x=l.get(_);x||l.set(_,x={wall:d,sign:m,list:[]}),x.list.push(h)}const c=new Map,u={moved:0,narrowed:0,worst:[]};for(const{wall:h,sign:d,list:f}of l.values()){const m=n(h),_=g=>s(m,g.wall_point)*t;f.sort((g,v)=>_(g)-_(v));const x=f.map((g,v)=>{const S=v>0?_(g)-_(f[v-1]):1/0,E=v<f.length-1?_(f[v+1])-_(g):1/0,b=Math.min(zx,Math.max(Ox,Math.min(S,E)-.2));return{e:g,c:_(g),w:b}}),p=a(h,d);if(!p.length){for(const g of x)c.set(g.e.id,{along:g.c,w:g.w});continue}const M=p.map(()=>[]);for(const g of x){let v=0,S=1/0;p.forEach(([E,b],A)=>{const w=g.c<E?E-g.c:g.c>b?g.c-b:0;w<S&&([v,S]=[A,w])}),M[v].push(g)}M.forEach((g,v)=>{if(!g.length)return;const[S,E]=p[v],b=E-S,A=T=>T+2*Ar,w=g.reduce((T,O)=>T+A(O.w),0)+ki*(g.length-1),y=g.map(T=>({c:T.c,w:T.w}));if(w>b){const T=Math.max(Bx,(b-ki*(g.length-1))/g.length-2*Ar),O=A(T)+ki,B=S+(b-(O*g.length-ki))/2+A(T)/2;g.forEach((H,G)=>{H.w=Math.min(H.w,T),H.c=B+G*O})}else{for(let T=0;T<g.length;T++){const O=T===0?S+A(g[T].w)/2:g[T-1].c+A(g[T-1].w)/2+ki+A(g[T].w)/2;g[T].c=Math.max(g[T].c,O)}for(let T=g.length-1;T>=0;T--){const O=T===g.length-1?E-A(g[T].w)/2:g[T+1].c-A(g[T+1].w)/2-ki-A(g[T].w)/2;g[T].c=Math.min(g[T].c,O)}}g.forEach((T,O)=>{const B=Math.abs(T.c-y[O].c);B>.005&&(u.moved++,u.worst.push({id:T.e.id,shift:+B.toFixed(3)})),T.w<y[O].w-.005&&u.narrowed++,c.set(T.e.id,{along:T.c,w:T.w})})})}return u.worst.sort((h,d)=>d.shift-h.shift),u.worst=u.worst.slice(0,12),{fitted:c,report:u}}const cl=1.3,Hx=.002,Vx=.0045,yo=i=>({polygonOffset:!0,polygonOffsetFactor:-i,polygonOffsetUnits:-2*i}),ll=1.58,Gx=1024,Wx=256,Xx=5.5,qx=24,hl=14,$x=110,ul=.46,Yx=.93,fl=1.9,Zx=3.4,Jx=new Bt("#e9e1d1"),dl=new Bt("#f2ede4"),Kx=new Bt("#8a6a40"),jx=new Bt("#fff2d2"),Qx=new Bt("#3b3128");class t_{constructor(t,e,n){this.data=t,this.progress=e;const s=t.S,{fitted:r}=kx(t);for(const y of t.level.exhibits){const O=t.wallById.get(y.wall)?.thickness??.2,B=new I(y.facing[0],0,y.facing[1]),H=r.get(y.id),G=H?.w??1,X=new I(y.wall_point[0]*s,ll,y.wall_point[1]*s);H&&(y.facing[0]!==0?X.z=H.along:X.x=H.along),X.addScaledVector(B,O/2+.037);const R=Math.atan2(B.x,B.z),N=new I(B.z,0,-B.x),P={ex:y,index:this.panels.length,centre:X,normal:B,right:N,w:G,h:cl,aspect:cl/G,yaw:R};this.panels.push(P),this.byId.set(y.id,P)}const o=this.panels.length,a=new Be(1,1,1),l=y=>{const T=y.clone();return T.vertexColors=!1,T},c=l(n.frame),u=l(n.bronze),h=new Fi(a,c,o),d=new Be(1,.007,.03),f=new Fi(d,new Tn({toneMapped:!1}),o),m=new Fi(this.plane,new Tn({map:e_(),transparent:!0,blending:To,depthWrite:!1,toneMapped:!1,...yo(1)}),o),_=new Tn({color:new Bt("#e9e1d1"),toneMapped:!1,...yo(1)}),x=new Fi(this.plane,_,o),p=new en(.022,.022,1,12);p.rotateZ(Math.PI/2);const M=new Fi(p,u,o),g=new Be(.018,.018,.16),v=new Fi(g,u,o),S=new ce,E=new hn,b=new I,A=new I,w=new I(0,1,0);for(const y of this.panels)E.setFromAxisAngle(w,y.yaw),A.copy(y.centre).addScaledVector(y.normal,-.02),S.compose(A,E,b.set(y.w+2*Ar,y.h+2*Ar,.035)),h.setMatrixAt(y.index,S),A.copy(y.centre).addScaledVector(y.normal,Hx),S.compose(A,E,b.set(y.w,y.h,1)),x.setMatrixAt(y.index,S),A.copy(y.centre).addScaledVector(y.normal,.13),A.y+=y.h/2+.1,S.compose(A,E,b.set(y.w*.55,1,1)),M.setMatrixAt(y.index,S),A.copy(y.centre).addScaledVector(y.normal,.06),A.y+=y.h/2+.1,S.compose(A,E,b.set(1,1,1)),v.setMatrixAt(y.index,S),A.copy(y.centre).addScaledVector(y.normal,.13),A.y+=y.h/2+.1-.024,S.compose(A,E,b.set(y.w*.52,1,1)),f.setMatrixAt(y.index,S),A.copy(y.centre).addScaledVector(y.normal,-.034),A.y-=.05,S.compose(A,E,b.set(y.w*1.7,y.h+.5,1)),m.setMatrixAt(y.index,S);m.renderOrder=1,h.castShadow=!0,h.receiveShadow=!0,M.castShadow=!1;for(const y of[h,x,M,v,f,m])y.instanceMatrix.needsUpdate=!0,y.computeBoundingSphere(),this.group.add(y);this.cards=x,this.frames=h,this.strips=f,this.washes=m,this.lit=new Float32Array(o),this.shown=new Float32Array(o).fill(-1),this.panels.forEach(y=>this.lit[y.index]=e.has(y.ex.id)?1:0),this.light(new I(1e6,0,1e6),0),e.onChange(y=>{this.layouts.delete(y);const T=this.byId.get(y);T&&this.live.has(T.index)&&this.redraw(T)})}panels=[];byId=new Map;group=new re;live=new Map;layouts=new Map;plane=new mn(1,1);wanted=[];lastPlan=-1;hover={panel:-1,link:null};lit;shown;cards;frames;strips;washes;layout(t){let e=this.layouts.get(t.ex.id);return e||(e=yx(this.data,{id:t.ex.id,aspect:t.aspect},this.progress.has(t.ex.id)),this.layouts.set(t.ex.id,e)),e}redraw(t,e){const n=this.live.get(t.index);n&&(tl(this.layout(t),n.canvas,t.aspect,n.tier===2?e:void 0),n.tex.needsUpdate=!0)}materialise(t,e){const n=this.live.get(t.index),s=document.createElement("canvas");s.width=e===2?Gx:Wx,tl(this.layout(t),s,t.aspect,e===2&&this.hover.panel===t.index?this.hover.link??void 0:void 0);const r=new Yn(s);if(r.colorSpace=ue,r.anisotropy=8,r.generateMipmaps=!0,r.minFilter=dn,n){n.tex.dispose(),n.mat.map=r,n.mat.needsUpdate=!0,n.canvas=s,n.tex=r,n.tier=e;return}const o=new Tn({map:r,transparent:!0,opacity:0,toneMapped:!1,color:"#f2ede4",...yo(2)}),a=new $t(this.plane,o);a.position.copy(t.centre).addScaledVector(t.normal,Vx),a.rotation.y=t.yaw,a.scale.set(t.w,t.h,1),a.matrixAutoUpdate=!1,a.updateMatrix(),this.group.add(a),this.shown[t.index]>=0&&o.color.copy(dl).multiplyScalar(this.shown[t.index]),this.live.set(t.index,{tier:e,canvas:s,tex:r,mesh:a,mat:o,fade:0})}release(t){const e=this.live.get(t);e&&(this.group.remove(e.mesh),e.tex.dispose(),e.mat.dispose(),this.live.delete(t))}update(t,e,n){n-this.lastPlan>.25&&(this.lastPlan=n,this.plan(t));const s=performance.now();for(const r of this.wanted){if(performance.now()-s>7)break;const o=this.live.get(r.i);o&&o.tier===r.tier||this.materialise(this.panels[r.i],r.tier)}this.light(t,e);for(const r of this.live.values())r.fade<1&&(r.fade=Math.min(1,r.fade+e/.7),r.mat.opacity=r.fade*r.fade*(3-2*r.fade),r.mat.transparent=r.fade<1)}light(t,e){const n=new Bt,s=1-Math.exp(-e*2.2);let r=!1;for(const o of this.panels){const a=o.index,l=this.progress.has(o.ex.id)?1:0,c=this.lit[a]+=(l-this.lit[a])*(e>0?s:1),u=Math.hypot(t.x-o.centre.x,t.z-o.centre.z),h=Cr.clamp((u-fl)/(Zx-fl),0,1),d=1-h*h*(3-2*h),f=ul+(Yx-ul)*d,m=f+(1-f)*c,_=Math.max(c,d);if(Math.abs(m-this.shown[a])<.003&&e>0&&Math.abs(l-c)<.002)continue;this.shown[a]=m,r=!0,this.cards.setColorAt(a,n.copy(Jx).multiplyScalar(m)),this.frames.setColorAt(a,n.setScalar(.5+.5*_)),this.strips.setColorAt(a,n.copy(Qx).lerp(jx,_)),this.washes.setColorAt(a,n.copy(Kx).multiplyScalar(_));const x=this.live.get(a);x&&x.mat.color.copy(dl).multiplyScalar(m)}if(r)for(const o of[this.cards,this.frames,this.strips,this.washes])o.instanceColor.needsUpdate=!0}plan(t){const e=[],n=new I;for(const o of this.panels){if(n.subVectors(t,o.centre),n.dot(o.normal)<.05)continue;const a=Math.hypot(n.x,n.z);a<qx&&e.push({i:o.index,d:a})}e.sort((o,a)=>o.d-a.d);const s=new Map;let r=0;for(const o of e){if(s.size>=$x+hl)break;o.d<Xx&&r<hl?(s.set(o.i,2),r++):s.set(o.i,1)}for(const o of[...this.live.keys()])s.has(o)||this.release(o);this.wanted=e.filter(o=>s.has(o.i)).map(o=>({i:o.i,tier:s.get(o.i)}))}aim(t,e=4.2){let n=null;const s=new I,r=new Hn;for(const o of this.panels){const a=o.centre.x-t.origin.x,l=o.centre.z-t.origin.z;if(a*a+l*l>(e+1)*(e+1)||t.direction.dot(o.normal)>=-.05||(r.setFromNormalAndCoplanarPoint(o.normal,o.centre),!t.intersectPlane(r,s)))continue;const c=s.distanceTo(t.origin);if(c>e||n&&c>n.dist)continue;const u=s.clone().sub(o.centre),h=u.dot(o.right),d=u.y;if(Math.abs(h)>o.w/2||Math.abs(d)>o.h/2)continue;const f=h/o.w+.5,m=.5-d/o.h;let _=null;for(const x of this.layout(o).links)if(f>=x.x&&f<=x.x+x.w&&m>=x.y&&m<=x.y+x.h){_=x;break}n={panel:o,dist:c,u:f,v:m,link:_}}return n}setHover(t,e){const n=t?.index??-1;if(n===this.hover.panel&&e===this.hover.link)return;const s=this.hover.panel;this.hover={panel:n,link:e},s>=0&&s!==n&&this.redraw(this.panels[s]),t&&this.redraw(t,e??void 0)}nearestDistance(t){let e=1/0;for(const n of this.panels){const s=t.x-n.centre.x,r=t.z-n.centre.z;if(s*s+r*r>64)continue;const o=s*n.normal.x+r*n.normal.z;if(o<0)continue;const a=s*n.right.x+r*n.right.z,l=Math.max(0,Math.abs(a)-n.w/2);e=Math.min(e,Math.hypot(o,l))}return e}standPoint(t,e=1.45){const n=this.byId.get(t);if(!n)return null;const s=n.centre.clone().addScaledVector(n.normal,e);s.y=0;const r=Math.atan2(n.normal.x,n.normal.z),o=Math.atan2(ll-1.62,e);return{pos:s,yaw:r,pitch:o}}refreshAll(){this.layouts.clear();for(const t of[...this.live.keys()])this.release(t);this.lastPlan=-1}}function e_(){const i=document.createElement("canvas");i.width=128,i.height=256;const t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,128,256),t.globalCompositeOperation="lighter",t.save(),t.translate(64,96),t.scale(1,2.3);let e=t.createRadialGradient(0,0,0,0,0,62);e.addColorStop(0,"rgba(255,255,255,0.85)"),e.addColorStop(.45,"rgba(255,255,255,0.42)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(-64,-60,128,120),t.restore(),t.save(),t.translate(64,30),t.scale(1.9,.8),e=t.createRadialGradient(0,0,0,0,0,30),e.addColorStop(0,"rgba(255,255,255,0.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(-34,-30,68,60),t.restore();const n=new Yn(i);return n.colorSpace=ue,n}const n_=1.62,va=.32,i_=2.625,So=66,s_=34,mh=6,r_=mh/3,o_=2;class a_{constructor(t,e,n,s){this.camera=t,this.world=e,this.heightAt=n,t.rotation.order="YXZ",t.fov=So,addEventListener("keydown",r=>{if(!(r.metaKey||r.ctrlKey||r.altKey)){if(r.code==="Tab"&&this.enabled){r.preventDefault(),r.repeat||this.toggleCloser();return}this.keys.add(r.code)}}),addEventListener("keyup",r=>{this.keys.delete(r.code)}),addEventListener("blur",()=>{this.keys.clear()}),s.addEventListener("mousedown",r=>{r.button===2&&this.enabled&&this.toggleCloser()}),s.addEventListener("contextmenu",r=>r.preventDefault()),addEventListener("mousemove",r=>{if(!this.enabled||document.pointerLockElement!==s)return;const o=.0021*(this.camera.fov/So);this.yawT-=r.movementX*o,this.pitchT=Cr.clamp(this.pitchT-r.movementY*o,-1.35,1.35)})}pos=new I;yaw=0;pitch=0;yawT=0;pitchT=0;vel=new ut;floorY=0;keys=new Set;closer=!1;autoOut=!1;enabled=!1;nearestExhibit=()=>0;stride=0;onStep=null;surfaceAt=()=>"stone";toggleCloser(){this.closer=!this.closer,this.autoOut=!1}teleport(t,e,n=0){this.closer=!1;const[s,r]=this.world.resolve(t.x,t.z,va);this.pos.set(s,0,r),this.floorY=this.heightAt(s,r),this.yaw=this.yawT=e,this.pitch=this.pitchT=n,this.vel.set(0,0),this.apply()}lookTowards(t,e){const n=Math.atan2(Math.sin(t-this.yawT),Math.cos(t-this.yawT));this.yawT+=n,this.pitchT=e}releaseKeys(){this.keys.clear()}update(t){const e=1-Math.exp(-t*22);this.yaw+=(this.yawT-this.yaw)*e,this.pitch+=(this.pitchT-this.pitch)*e;let n=0,s=0;this.enabled&&((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(s-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(s+=1),this.keys.has("KeyA")&&(n-=1),this.keys.has("KeyD")&&(n+=1),this.keys.has("ArrowLeft")&&(this.yawT+=t*1.6),this.keys.has("ArrowRight")&&(this.yawT-=t*1.6));const r=Math.hypot(n,s),o=i_,a=new ut;if(r>0){n/=r,s/=r;const f=Math.sin(this.yaw),m=Math.cos(this.yaw);a.set(n*m+s*f,-n*f+s*m).multiplyScalar(o)}const l=1-Math.exp(-t*(r>0?7:9));if(this.vel.lerp(a,l),this.vel.lengthSq()>1e-6){const f=this.pos.x,m=this.pos.z,[_,x]=this.world.resolve(f+this.vel.x*t,m+this.vel.y*t,va);this.pos.x=_,this.pos.z=x;const p=Math.hypot(_-f,x-m);this.stride+=p,this.stride>.78&&(this.stride=0,this.onStep?.(this.surfaceAt(_,x)))}const c=this.heightAt(this.pos.x,this.pos.z);this.floorY+=(c-this.floorY)*(1-Math.exp(-t*9)),this.closer&&this.nearestExhibit(this.pos)>o_&&(this.closer=!1,this.autoOut=!0);const u=this.closer&&this.enabled?s_:So,h=this.autoOut?r_:mh,d=this.camera.fov+(u-this.camera.fov)*(1-Math.exp(-t*h));Math.abs(u-d)<.05&&(this.autoOut=!1),Math.abs(d-this.camera.fov)>.01&&(this.camera.fov=d,this.camera.updateProjectionMatrix()),this.apply()}apply(){this.camera.position.set(this.pos.x,this.floorY+n_,this.pos.z),this.camera.rotation.set(this.pitch,this.yaw,0)}get moving(){return this.vel.lengthSq()>.05}}const pl="cpp23-gallery:read";class c_{read;listeners=[];constructor(){let t=[];try{t=JSON.parse(localStorage.getItem(pl)??"[]")}catch{t=[]}this.read=new Set(Array.isArray(t)?t:[])}has(t){return this.read.has(t)}get count(){return this.read.size}countIn(t){let e=0;for(const n of t)this.read.has(n)&&e++;return e}mark(t){if(!this.read.has(t)){this.read.add(t),this.save();for(const e of this.listeners)e(t)}}unmark(t){if(this.read.delete(t)){this.save();for(const e of this.listeners)e(t)}}reset(){const t=[...this.read];this.read.clear(),this.save();for(const e of t)for(const n of this.listeners)n(e)}onChange(t){this.listeners.push(t)}save(){try{localStorage.setItem(pl,JSON.stringify([...this.read]))}catch{}}}class l_{constructor(t,e){this.gardens=t,this.water=e}ctx=null;master;room;air;waterGains=[];nextBird=0;outdoorness=0;_on=!1;get on(){return this._on}setOn(t){if(this._on=t,t&&!this.ctx&&this.start(),!this.ctx)return;t&&this.ctx.resume();const e=this.ctx.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setTargetAtTime(t?.9:0,e,.6)}duck(t){!this.ctx||!this._on||this.master.gain.setTargetAtTime(.9*(1-t*.7),this.ctx.currentTime,.25)}start(){const t=this.ctx=new AudioContext;this.master=t.createGain(),this.master.gain.value=0,this.master.connect(t.destination);const e=this.noise(6,"brown"),n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=320,this.room=t.createGain(),this.room.gain.value=.05,e.connect(n).connect(this.room).connect(this.master),e.start();const s=this.noise(6,"pink"),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=900,r.Q.value=.4,this.air=t.createGain(),this.air.gain.value=0,s.connect(r).connect(this.air).connect(this.master),s.start();for(const o of this.water){const a=this.noise(4,"white"),l=t.createBiquadFilter();l.type="bandpass",l.frequency.value=1800,l.Q.value=.9;const c=t.createGain();c.gain.value=0;const u=t.createOscillator();u.frequency.value=5.3+Math.random()*2;const h=t.createGain();h.gain.value=600,u.connect(h).connect(l.frequency),u.start();const d=this.panner(o);a.connect(l).connect(c).connect(d).connect(this.master),a.start(),this.waterGains.push({g:c,p:o})}}panner(t){const e=this.ctx.createPanner();return e.panningModel="equalpower",e.distanceModel="inverse",e.refDistance=2,e.rolloffFactor=1.2,e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,e}noise(t,e){const n=this.ctx,s=Math.floor(n.sampleRate*t),r=n.createBuffer(1,s,n.sampleRate),o=r.getChannelData(0);let a=0,l=0,c=0,u=0;for(let f=0;f<s;f++){const m=Math.random()*2-1;e==="white"?o[f]=m*.5:e==="brown"?(a=(a+.02*m)/1.02,o[f]=a*3.2):(l=.99765*l+m*.099046,c=.963*c+m*.2965164,u=.57*u+m*1.0526913,o[f]=(l+c+u+m*.1848)*.11)}const h=Math.floor(n.sampleRate*.05);for(let f=0;f<h;f++){const m=f/h;o[f]=o[f]*m+o[s-h+f]*(1-m)}const d=n.createBufferSource();return d.buffer=r,d.loop=!0,d.loopEnd=t-.05,d}update(t,e,n){if(!this.ctx||!this._on)return;const s=this.ctx,r=s.listener,o=t.position,a=new I(0,0,-1).applyQuaternion(t.quaternion);r.positionX&&(r.positionX.value=o.x,r.positionY.value=o.y,r.positionZ.value=o.z,r.forwardX.value=a.x,r.forwardY.value=a.y,r.forwardZ.value=a.z,r.upX.value=0,r.upY.value=1,r.upZ.value=0);let l=1/0;for(const u of this.gardens)l=Math.min(l,Math.hypot(u.x-o.x,u.z-o.z));const c=e?1:Math.max(0,1-l/26)*.35;this.outdoorness+=(c-this.outdoorness)*.02,this.air.gain.setTargetAtTime(.035*this.outdoorness,s.currentTime,.5),this.room.gain.setTargetAtTime(.05*(1-this.outdoorness*.6),s.currentTime,.5);for(const u of this.waterGains)u.g.gain.setTargetAtTime(.022,s.currentTime,.5);if(n>this.nextBird&&(this.nextBird=n+2.5+Math.random()*6,this.outdoorness>.05&&this.gardens.length)){const u=this.gardens[Math.floor(Math.random()*this.gardens.length)],h=new I(u.x+(Math.random()-.5)*14,u.y+3+Math.random()*4,u.z+(Math.random()-.5)*14);this.bird(h,this.outdoorness)}}bird(t,e){const n=this.ctx,s=this.panner(t);s.connect(this.master);const r=n.createGain();r.gain.value=.05*e,r.connect(s);const o=Math.floor(Math.random()*3),a=2+Math.floor(Math.random()*5);let l=n.currentTime+.05;const c=[2600,3400,4200][o]*(.9+Math.random()*.2);for(let u=0;u<a;u++){const h=n.createOscillator();h.type="sine";const d=n.createGain(),f=o===2?.05:.09+Math.random()*.08,m=c*(1+(Math.random()-.5)*.25);h.frequency.setValueAtTime(m,l),h.frequency.exponentialRampToValueAtTime(m*(o===0?1.35:.7),l+f),d.gain.setValueAtTime(0,l),d.gain.linearRampToValueAtTime(1,l+.012),d.gain.exponentialRampToValueAtTime(.001,l+f),h.connect(d).connect(r),h.start(l),h.stop(l+f+.02),l+=f+.04+Math.random()*.08}setTimeout(()=>s.disconnect(),(l-n.currentTime+.5)*1e3)}step(t){if(!this.ctx||!this._on)return;const e=this.ctx,n=e.currentTime,s=t==="gravel"||t==="grass"?.16:.07,r=Math.floor(e.sampleRate*s),o=e.createBuffer(1,r,e.sampleRate),a=o.getChannelData(0);for(let h=0;h<r;h++)a[h]=(Math.random()*2-1)*Math.pow(1-h/r,t==="wood"?6:3);const l=e.createBufferSource();l.buffer=o;const c=e.createBiquadFilter();c.type="bandpass",c.frequency.value={wood:420,stone:1100,gravel:2400,grass:1500}[t]??900,c.Q.value=t==="gravel"?.5:1.1;const u=e.createGain();u.gain.value={wood:.11,stone:.07,gravel:.07,grass:.035}[t]??.06,l.connect(c).connect(u).connect(this.master),l.start(n)}}class h_{walls=[];constructor(t){const e=t.S;for(const n of t.level.walls){const s=n.thickness/2+.02,r=n.a[0]*e,o=n.a[1]*e,a=n.b[0]*e,l=n.b[1]*e;this.walls.push({x0:Math.min(r,a)-s,z0:Math.min(o,l)-s,x1:Math.max(r,a)+s,z1:Math.max(o,l)+s})}}clear(t,e,n,s){for(const r of this.walls)if(u_(t,e,n,s,r))return!1;return!0}}function u_(i,t,e,n,s){let r=0,o=1;const a=[e-i,n-t],l=[i,t],c=[s.x0,s.z0],u=[s.x1,s.z1];for(let h=0;h<2;h++){if(Math.abs(a[h])<1e-9){if(l[h]<c[h]||l[h]>u[h])return!1;continue}let d=(c[h]-l[h])/a[h],f=(u[h]-l[h])/a[h];if(d>f&&([d,f]=[f,d]),r=Math.max(r,d),o=Math.min(o,f),r>o)return!1}return!0}const wo=.9,f_=70,d_=.9,ml=.04;class p_{constructor(t,e,n,s,r,o,a=()=>!1){this.world=e,this.heightAt=n,this.player=s,this.travel=r,this.sight=o,this.instant=a,this.ringMat=new Tn({color:"#fffaf0",transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});const l=new Ir(.22,.28,56);l.rotateX(-Math.PI/2),this.ring=new $t(l,this.ringMat),this.ring.visible=!1,this.ring.renderOrder=5,t.add(this.ring);const c=u=>u.code==="ShiftLeft"||u.code==="ShiftRight";addEventListener("keydown",u=>{c(u)&&!u.repeat&&(this.held=!0,this.t=0)}),addEventListener("keyup",u=>{c(u)&&this.release()}),addEventListener("blur",()=>this.release())}held=!1;t=0;target=null;ring;ringMat;dir=new I;release(){this.held=!1,this.t=0}get active(){return this.held&&this.player.enabled&&!this.travel.busy}aim(t){if(t.getWorldDirection(this.dir),this.dir.y>-.008)return null;const e=t.position,n=this.player.pos.x,s=this.player.pos.z;let r=null;for(let o=ml;o<f_;o+=ml){const a=e.x+this.dir.x*o,l=e.y+this.dir.y*o,c=e.z+this.dir.z*o;if(l<=this.heightAt(a,c)){r=new I(a,0,c);break}}return!r||Math.hypot(r.x-n,r.z-s)<d_||!this.world.free(r.x,r.z,va)||!this.sight.clear(n,s,r.x,r.z)?null:r}update(t,e){if(!this.active)return this.ring.visible=!1,this.held||(this.t=0),-1;const n=this.aim(e);if(!n)return this.t=Math.max(0,this.t-t*2),this.target=null,this.ringMat.opacity=Math.max(0,this.ringMat.opacity-t*3),this.ring.visible=this.ringMat.opacity>0,this.t/wo;this.target=n,this.t=this.instant()?wo:this.t+t;const s=Math.min(1,this.t/wo),r=this.heightAt(n.x,n.z)+.012;return this.ring.position.set(n.x,r,n.z),this.ring.scale.setScalar(1.6-.6*s*s*(3-2*s)),this.ringMat.opacity=Math.min(.9,.25+.65*s),this.ring.visible=!0,s>=1?(this.ring.visible=!1,this.ringMat.opacity=0,this.held=!1,this.t=0,this.travel.go({pos:this.target.clone(),yaw:this.player.yaw,pitch:0},"",!0),0):s}}const Eo=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;class Vn{constructor(t){this.player=t}static OUT=1;static HOLD=.55;static IN=1.5;fade=document.getElementById("fade");caption=document.getElementById("fade-caption");phase="idle";t=0;dest=null;glideFrom=new I;pace={out:Vn.OUT,hold:Vn.HOLD,in:Vn.IN,drift:.55};onDuck=null;get busy(){return this.phase!=="idle"}here(){return{pos:this.player.pos.clone(),yaw:this.player.yaw,pitch:this.player.pitch}}go(t,e,n=!1){this.busy||(this.dest=t,this.pace=n?{out:.55/1.5,hold:.12/1.5,in:.9/1.5,drift:.3}:{out:Vn.OUT,hold:Vn.HOLD,in:Vn.IN,drift:.55},this.caption.innerHTML=e,this.phase="out",this.t=0,this.player.enabled=!1,this.player.releaseKeys())}update(t){if(this.phase!=="idle"){if(this.t+=t,this.phase==="out"){const e=Math.min(1,this.t/this.pace.out);if(this.fade.style.opacity=String(Eo(e)),this.onDuck?.(e),e>=1){this.phase="hold",this.t=0,this.caption.innerHTML&&(this.caption.style.opacity="1");const n=this.dest,s=new I(Math.sin(n.yaw),0,Math.cos(n.yaw)).multiplyScalar(this.pace.drift);this.glideFrom.copy(n.pos).add(s),this.player.teleport(this.glideFrom,n.yaw,n.pitch),this.glideFrom.copy(this.player.pos)}}else if(this.phase==="hold")this.t>=this.pace.hold&&(this.phase="in",this.t=0,this.caption.style.opacity="0");else if(this.phase==="in"){const e=Math.min(1,this.t/this.pace.in);this.fade.style.opacity=String(1-Eo(e)),this.onDuck?.(1-e);const n=this.dest,s=this.glideFrom.clone().lerp(n.pos,Eo(Math.min(1,e*1.1)));this.player.pos.x=s.x,this.player.pos.z=s.z,e>=1&&(this.player.teleport(n.pos,n.yaw,n.pitch),this.phase="idle",this.player.enabled=!0)}}}}class ui{constructor(t){this.host=t}current=null;timers=[];static HOLD_MS=3e3;static FADE_OLD_MS=750;static SHRINK_MS=1600;show(t,e,n){this.timers.forEach(clearTimeout),this.timers=[];const s=this.current;if(s){const _=getComputedStyle(s).transform;s.style.transition=`opacity ${ui.FADE_OLD_MS}ms ease`,s.style.transform=_==="none"?"":_,s.style.opacity="0",setTimeout(()=>s.remove(),ui.FADE_OLD_MS+50)}const r=document.createElement("div");if(r.className="place",r.innerHTML='<div class="wing"></div><div class="name"></div>',r.querySelector(".wing").textContent=t,r.querySelector(".name").textContent=e,r.style.opacity="0",this.host.appendChild(r),this.current=r,!n){r.style.transition=`opacity ${ui.FADE_OLD_MS}ms ease`,requestAnimationFrame(()=>requestAnimationFrame(()=>r.style.opacity="1"));return}const o=r.offsetLeft,a=r.offsetTop,l=r.offsetWidth,c=r.offsetHeight,u=Math.max(1,Math.min(2,innerWidth*.9/l)),h=innerWidth/2-o-l*u/2,d=innerHeight/2-a-c*u/2,f=[...r.children],m=`transform ${ui.SHRINK_MS}ms cubic-bezier(0.45, 0, 0.2, 1)`;r.style.transition="none",r.style.transform=`translate(${h}px, ${d}px) scale(${u})`;for(const _ of f)_.style.transition="none",_.style.transform=`translateX(${(l-_.offsetWidth)/2}px)`;r.classList.add("featured"),r.offsetWidth,r.style.transition="opacity 0.9s ease",r.style.opacity="1",this.timers.push(window.setTimeout(()=>{r.style.transition=`${m}, opacity 0.9s ease`,r.style.transform="translate(0px, 0px) scale(1)";for(const _ of f)_.style.transition=m,_.style.transform="translateX(0px)";r.classList.remove("featured")},ui.HOLD_MS))}}const je=.1,m_=25,gl=220,g_=["N","NE","E","SE","S","SW","W","NW"];class x_{constructor(t){this.data=t;const e=t.level,{x0:n,y0:s,x1:r,y1:o}=e.coordinates.bounds;this.gx0=n-2,this.gy0=s-2,this.gw=Math.ceil((r-n+4)/je),this.gh=Math.ceil((o-s+4)/je);const a=this.gw*this.gh;this.solid=new Uint8Array(a),this.open=new Uint8Array(a),this.seen=new Uint8Array(a);const l=(c,u,h,d,f,m)=>{const _=Math.max(0,Math.floor((u-this.gx0)/je)),x=Math.min(this.gw-1,Math.floor((d-this.gx0)/je)),p=Math.max(0,Math.floor((h-this.gy0)/je)),M=Math.min(this.gh-1,Math.floor((f-this.gy0)/je));for(let g=p;g<=M;g++)c.fill(m,g*this.gw+_,g*this.gw+x+1)};for(const c of[...e.spaces.map(u=>u.rect),...e.outdoor.map(u=>u.rect)]){const[u,h,d,f]=c;l(this.open,u,h,u+d,h+f,1)}for(const c of e.walls){const u=c.thickness/2;l(this.solid,Math.min(c.a[0],c.b[0])-u,Math.min(c.a[1],c.b[1])-u,Math.max(c.a[0],c.b[0])+u,Math.max(c.a[1],c.b[1])+u,1)}for(const c of e.doors){const u=c.width/2,h=c.wall_thickness/2+je*2,[d,f]=c.centre;c.wall_axis==="x"?l(this.solid,d-u,f-h,d+u,f+h,0):l(this.solid,d-h,f-u,d+h,f+u,0)}for(let c=0;c<a;c++)this.solid[c]&&(this.open[c]=0),this.openCount+=this.open[c];this.layer=document.createElement("canvas"),this.layer.width=this.gw,this.layer.height=this.gh,this.image=new ImageData(this.gw,this.gh),this.el=document.createElement("div"),this.el.id="debug",this.el.hidden=!0,document.body.appendChild(this.el)}on=!1;el;gx0;gy0;gw;gh;solid;open;openCount=0;seen;seenCount=0;image;layer;dirty=!0;last={x:1/0,z:1/0,yaw:1/0,t:-1/0};toggle(){return this.on=!this.on,this.el.hidden=!this.on,this.on&&this.reset(),this.on}reset(){this.seen.fill(0),this.seenCount=0;const t=this.image.data;for(let e=0;e<this.gw*this.gh;e++)t[e*4]=22,t[e*4+1]=17,t[e*4+2]=12,t[e*4+3]=175;this.dirty=!0,this.last={x:1/0,z:1/0,yaw:1/0,t:-1/0}}update(t,e,n,s,r,o){if(!this.on)return;const a=this.data.S,l=t/a,c=e/a,u=(-n*180/Math.PI%360+360)%360,h=this.data.spaceAt(l,c)??this.data.outdoorAt(l,c),d=h?h.kind==="room"?`${h.id} ${h.name}`:h.name:"outside",f=this.openCount?100*this.seenCount/this.openCount:0;this.el.innerHTML=`<b>DEBUG</b> &nbsp;x ${t.toFixed(2)} &nbsp;z ${e.toFixed(2)} m &nbsp;·&nbsp; plan ${l.toFixed(2)}, ${c.toFixed(2)} &nbsp;·&nbsp; bearing ${u.toFixed(0).padStart(3,"0")}° ${g_[Math.round(u/45)%8]} &nbsp;·&nbsp; pitch ${(s*180/Math.PI).toFixed(0)}°<br>${__(d)} &nbsp;·&nbsp; seen ${f.toFixed(1)}% of the plan &nbsp;·&nbsp; <span>M: coverage map · R / Q: read / unread at any range · Shift: step at once · ?: leave debug</span>`,!(!(Math.abs(t-this.last.x)>.05||Math.abs(e-this.last.z)>.05||Math.abs(n-this.last.yaw)>.005)||o-this.last.t<.08)&&(this.last={x:t,z:e,yaw:n,t:o},this.cast(l,c,n,r))}cast(t,e,n,s){const r=m_/this.data.S,o=je*.5,a=Math.ceil(r/o),l=s/2+.03;for(let c=0;c<gl;c++){const u=n+l-2*l*c/(gl-1),h=-Math.sin(u)*o,d=-Math.cos(u)*o;let f=t,m=e;for(let _=0;_<a;_++){const x=Math.floor((f-this.gx0)/je),p=Math.floor((m-this.gy0)/je);if(x<0||p<0||x>=this.gw||p>=this.gh)break;const M=p*this.gw+x;if(this.light(M),this.solid[M])break;f+=h,m+=d}}}light(t){this.seen[t]||(this.seen[t]=1,this.open[t]&&this.seenCount++,this.image.data[t*4+3]=0,this.dirty=!0)}drawOnMap(t){this.on&&(this.dirty&&(this.layer.getContext("2d").putImageData(this.image,0,0),this.dirty=!1),t.save(),t.imageSmoothingEnabled=!1,t.drawImage(this.layer,this.gx0,this.gy0,this.gw*je,this.gh*je),t.restore())}}function __(i){return i.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t])}const ge=i=>document.getElementById(i),xl="cpp23-gallery:pos",_l="cpp23-gallery:sound",vl=4.5,v_=ge("loading-bar"),Sr=ge("loading-text"),gh={data:0,textures:0,fonts:0,build:0},M_={data:.15,textures:.6,fonts:.05,build:.2},y_=()=>{const i=Object.entries(gh).reduce((t,[e,n])=>t+n*M_[e],0);v_.style.width=`${Math.round(i*100)}%`},Hi=(i,t)=>{gh[i]=t,y_()},bo=()=>new Promise(i=>requestAnimationFrame(()=>i(null)));async function S_(){const i=new bg({antialias:!0,powerPreference:"high-performance"});i.setPixelRatio(Math.min(devicePixelRatio,1.75)),i.setSize(innerWidth,innerHeight),i.outputColorSpace=ue,i.toneMapping=wl,i.toneMappingExposure=1,i.shadowMap.enabled=!0,i.shadowMap.type=yl,i.shadowMap.autoUpdate=!1,ge("app").appendChild(i.domElement);const t=i.domElement,e=new ql,n=new qe(66,innerWidth/innerHeight,.12,600),s=Promise.all([document.fonts.load('400 30px "Source Serif 4"'),document.fonts.load('italic 400 30px "Source Serif 4"'),document.fonts.load('600 30px "Source Serif 4"'),document.fonts.load('400 30px "JetBrains Mono"'),document.fonts.load('600 30px "JetBrains Mono"'),document.fonts.load('500 30px "Cormorant Garamond"'),document.fonts.load('600 30px "Cormorant Garamond"')]).then(()=>Hi("fonts",1));Sr.textContent="Reading the syllabus…";const r=await Rg(Y=>Hi("data",Y));Sr.textContent="Preparing the stone, timber and plaster…";const o=await Gg(i,Y=>Hi("textures",Y));await s,Sr.textContent="Hanging 643 exhibits…",await bo();const a=new ma(i);e.environment=a.fromScene(new Tg,.04).texture,e.environmentIntensity=.68,e.fog=new Ca("#e8e2d4",70,260),e.add(E_());const l=new Ff("#fff6e6","#c4b597",1.3);e.add(l);const c=new kf("#fff0d8",2.3),u=new I(-.55,.66,.5).normalize();c.castShadow=!0,c.shadow.mapSize.set(2048,2048);const h=c.shadow.camera;h.left=-28,h.right=28,h.top=28,h.bottom=-28,h.near=1,h.far=160,c.shadow.bias=-4e-4,c.shadow.normalBias=.035,e.add(c,c.target);const d=new Pg,f=new Dg;Cx(r,f,d),Hi("build",.3),await bo();const m=Ex(r,f,d,e),_=new Set(["glass","water","lawn","gravel","paving","parquet","travertine"]),x=new Set(Object.keys(o.mats).filter(Y=>!_.has(Y)&&!Y.startsWith("laylight")&&!Y.startsWith("floor_")));e.add(f.build(o.mats,{cast:x})),Hi("build",.6),await bo();const p=[];Ix(r,e,{y:m.friezeY,portico:m.portico},p);const M=await fetch("paintings/catalogue.json").then(Y=>Y.ok?Y.json():[]).catch(()=>[]),g=new Nx(r,M,p,o.mats.frame,Math.min(8,i.capabilities.getMaxAnisotropy()));e.add(g.group);const v=new c_,S=new t_(r,v,o.mats);e.add(S.group),e.traverse(Y=>{if(!Y.isMesh||!Y.castShadow)return;const mt=Y.material;for(const It of Array.isArray(mt)?mt:[mt])It.shadowSide=xe}),Hi("build",1);const E=new a_(n,d,m.heightAt,t),b=new Vn(E),A=new h_(r),w=new p_(e,d,m.heightAt,E,b,A,()=>G.on),y=new l_(m.gardens,m.water);b.onDuck=Y=>y.duck(Y),E.onStep=Y=>y.step(Y),E.surfaceAt=(Y,mt)=>w_(r,Y,mt),E.nearestExhibit=Y=>S.nearestDistance(Y);const T=r.level.navigation.spawn,O={pos:new I(T.position[0]*r.S,0,T.position[1]*r.S),yaw:Math.atan2(-T.facing[0],-T.facing[1]),pitch:.06};let B=null;try{B=JSON.parse(localStorage.getItem(xl)??"null")}catch{B=null}E.teleport(O.pos,O.yaw,O.pitch);const H=new Sx(r,v,()=>({x:E.pos.x,z:E.pos.z,yaw:E.yaw})),G=new x_(r);H.overlay=Y=>G.drawOnMap(Y);const X=ge("welcome"),R=ge("hud"),N=ge("enter"),P=ge("restart"),U=ge("open-map"),z=ge("sound-toggle");z.checked=localStorage.getItem(_l)==="on";let k=!1;const $=Y=>{ge("welcome-eyebrow").textContent=Y==="pause"?"Menu":Y==="back"?"Welcome back":"Welcome",ge("welcome-lead").hidden=Y==="pause",ge("welcome-note").hidden=Y==="pause",N.textContent=Y==="pause"?"Continue":Y==="back"?"Continue where you left off":"Enter the gallery",P.hidden=Y!=="back",U.hidden=Y!=="pause",ge("reset-wrap").hidden=v.count===0||Y==="welcome",z.checked=Y==="pause"?y.on:z.checked,X.hidden=!1,X.classList.remove("leaving")},V=()=>{X.classList.add("leaving"),setTimeout(()=>{X.classList.contains("leaving")&&(X.hidden=!0)},900)},W=ge("resume"),tt=()=>{const Y=()=>W.classList.add("show");try{const mt=t.requestPointerLock();mt&&typeof mt.catch=="function"&&mt.catch(Y)}catch{Y()}},K=Y=>{k||(k=!0,Y==="saved"&&B&&E.teleport(new I(B.x,0,B.z),B.yaw,0),c.shadow.needsUpdate=!0),Y==="entrance"&&k&&E.teleport(O.pos,O.yaw,O.pitch),y.setOn(z.checked),V(),R.hidden=!1,tt()};N.addEventListener("click",()=>K(k?"current":B?"saved":"entrance")),P.addEventListener("click",()=>{k=!0,K("entrance")}),U.addEventListener("click",()=>{V(),lt()}),z.addEventListener("change",()=>{localStorage.setItem(_l,z.checked?"on":"off"),k&&y.setOn(z.checked)}),ge("reset").addEventListener("click",()=>{confirm("Forget which exhibits you have read? This cannot be undone.")&&(v.reset(),ge("reset-wrap").hidden=!0,ct("Reading progress cleared"))}),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===t?(W.classList.remove("show"),X.hidden=!0,X.classList.remove("leaving")):(E.releaseKeys(),S.setHover(null,null),!H.isOpen&&k&&(W.classList.remove("show"),$("pause")))}),t.addEventListener("click",()=>{k&&document.pointerLockElement!==t&&!H.isOpen&&K("current")});const lt=()=>{document.pointerLockElement&&document.exitPointerLock(),H.open()},pt=(Y=!0)=>{H.close(),Y&&tt()};H.onClose=()=>pt(),H.onPlace=Y=>{pt(),gt(Y)};const at=ge("reticle"),et=at.querySelector(".dwell"),j=ge("hint"),rt=new ui(R),D=ge("toast");let wt=0;function ct(Y){D.textContent=Y,D.classList.add("show"),clearTimeout(wt),wt=window.setTimeout(()=>D.classList.remove("show"),2600)}function Mt(Y,mt){const It=S.standPoint(Y),zt=r.itemById.get(Y);if(!It||!zt)return;const At=r.exhibitById.get(Y),Vt=r.spaceById.get(At.room),Ft=`${Vt?.id} ${Vt?.name}`;b.go(It,`<small>${oi(Ft)}</small>${oi(Y)} · ${oi(xa(zt.heading))}`)}function gt(Y){const[mt,It,zt,At]=Y.rect,Vt=(mt+zt/2)*r.S,Ft=(It+At/2)*r.S;let Kt=Vt,q=Ft;for(let Qt=0,pe=!1;Qt<500&&!pe;Qt++){const jt=.18*Math.sqrt(Qt),Re=Qt*2.39996,ke=Vt+Math.cos(Re)*jt,Zn=Ft+Math.sin(Re)*jt;d.free(ke,Zn,.95)&&([Kt,q,pe]=[ke,Zn,!0])}let vt=Vt-Kt,st=Ft-q;if(Math.hypot(vt,st)<.3){const Qt=r.S,pe=Vt-E.pos.x,jt=Ft-E.pos.z,Re=Math.hypot(pe,jt)||1,ke="doors"in Y?Y.doors:[],Zn=r.level.doors.filter(Ce=>Ce.between.includes(Y.id)||ke.includes(Ce.id));let as=-1/0;for(const[Ce,Un]of[[1,0],[-1,0],[0,1],[0,-1]]){const Bs=Ce>0?(mt+zt)*Qt-Kt:Ce<0?Kt-mt*Qt:Un>0?(It+At)*Qt-q:q-It*Qt;let cs=0;for(const ls of Zn){const Kn=ls.centre[0]*Qt-Kt,hs=ls.centre[1]*Qt-q;(Kn*Ce+hs*Un)/(Math.hypot(Kn,hs)||1)>.75&&cs++}const Jn=Bs+4*cs+.6*((pe*Ce+jt*Un)/Re);Jn>as&&([as,vt,st]=[Jn,Ce,Un])}}const ft=Math.atan2(-vt,-st),xt=Y.kind==="room"?Y:null,yt=xt?`Wing ${xt.wing} · ${r.wingById.get(xt.wing).title}`:r.level.spaces.includes(Y)?"The C++23 Gallery":"Grounds",Gt=xt?`${xt.id}  ${xt.name}`:Y.name;b.go({pos:new I(Kt,0,q),yaw:ft,pitch:0},`<small>${oi(yt)}</small>${oi(Gt)}`)}function Ot(){n.updateMatrixWorld();const Y=new ua(n.position.clone(),n.getWorldDirection(new I)),mt=S.aim(Y,90);if(!mt)return"";const It=Math.max(0,mt.dist-.15);return A.clear(Y.origin.x,Y.origin.z,Y.origin.x+Y.direction.x*It,Y.origin.z+Y.direction.z*It)?mt.panel.ex.id:""}let St=null;t.addEventListener("mousedown",Y=>{Y.button!==0||document.pointerLockElement!==t||b.busy||St&&Mt(St)}),addEventListener("keydown",Y=>{if(!(!k||Y.repeat))if(Y.code==="KeyM")Y.preventDefault(),H.isOpen?pt():b.busy||lt();else if(Y.code==="Escape"&&H.isOpen)pt(!1),$("pause");else if(Y.code==="KeyR"&&G.on&&E.enabled){const mt=Ot();if(!mt)return;v.has(mt)?ct(`${mt} is already read`):(v.mark(mt),ct(`${mt} marked as read · ${v.count} of ${r.level.exhibits.length}`))}else if(Y.code==="KeyQ"&&E.enabled){const mt=G.on?Ot():dt;if(!mt)return;ht=mt,ot=0,at.classList.remove("dwelling"),v.has(mt)?(v.unmark(mt),ct(`${mt} marked as unread · ${v.count} of ${r.level.exhibits.length} read`)):ct(`${mt} will not be marked as read for now`)}else Y.key==="?"&&ct(G.toggle()?"Debug mode on · the map shows what you have seen":"Debug mode off")}),addEventListener("resize",()=>{n.aspect=innerWidth/innerHeight,n.updateProjectionMatrix(),i.setSize(innerWidth,innerHeight)});const F=new Vf,C=new ua;let Q="",ot=0,dt="",ht="",Ut="",Et=0;const Ct=new I(1/0,0,1/0);let Jt=!1;ge("loading").classList.add("leaving"),setTimeout(()=>ge("loading").hidden=!0,900),$(B?"back":"welcome"),i.setAnimationLoop(()=>{const Y=Math.min(F.getDelta(),.05),mt=F.elapsedTime,It=document.pointerLockElement===t;b.update(Y),E.enabled=(It||Jt)&&!b.busy&&!H.isOpen,E.update(Y),o.update(mt);for(const xt of m.animated)xt.userData.tick(Y,mt);const zt=Math.round(E.pos.x/6)*6,At=Math.round(E.pos.z/6)*6;if((zt!==Ct.x||At!==Ct.z)&&(Ct.set(zt,0,At),c.target.position.set(zt,0,At),c.position.copy(c.target.position).addScaledVector(u,80),c.target.updateMatrixWorld(),i.shadowMap.needsUpdate=!0),S.update(n.position,Y,mt),g.update(n.position,mt),G.on){const xt=2*Math.atan(Math.tan(Cr.degToRad(n.fov)/2)*n.aspect);G.update(E.pos.x,E.pos.z,E.yaw,E.pitch,xt,mt)}const Vt=w.update(Y,n);let Ft=null;if(Vt>=0)dt="",Q="",ot=0,S.setHover(null,null),et.style.strokeDasharray=`${Vt*100} 100`,at.classList.toggle("dwelling",Vt>0);else if(E.enabled){n.updateMatrixWorld(),C.origin.copy(n.position),n.getWorldDirection(C.direction);const xt=S.aim(C);xt&&xt.link&&xt.dist<3.8&&xt.link.id!==xt.panel.ex.id&&(Ft=xt.link.id),S.setHover(xt&&Ft?xt.panel:null,Ft),dt=xt?xt.panel.ex.id:"";const yt=xt&&xt.dist<3.3?xt.panel.ex.id:"";if(yt&&ht&&yt!==ht&&(ht=""),yt&&!v.has(yt)&&yt!==ht){yt!==Q&&(Q=yt,ot=0),ot+=Y;const Gt=Math.min(1,ot/vl);et.style.strokeDasharray=`${Gt*100} 100`,at.classList.toggle("dwelling",ot>.8),ot>=vl&&(v.mark(yt),ct(`Marked as read · ${v.count} of ${r.level.exhibits.length}`),at.classList.remove("dwelling"))}else Q=yt,ot=0,at.classList.remove("dwelling")}else dt="",S.setHover(null,null),at.classList.remove("dwelling");if(Ft!==St){if(St=Ft,at.classList.toggle("link",!!Ft),Ft){const xt=r.itemById.get(Ft);j.innerHTML=`<b>${oi(Ft)}</b>${oi(xa(xt.heading))}`}j.classList.toggle("show",!!Ft)}const Kt=E.pos.x/r.S,q=E.pos.z/r.S,vt=r.spaceAt(Kt,q),st=vt?void 0:r.outdoorAt(Kt,q),ft=vt?.id??st?.id??"grounds";if(ft!==Ut&&!b.busy&&k)if(Ut=ft,vt?.kind==="room"){const xt=r.wingById.get(vt.wing);rt.show(`Wing ${xt.id} · ${xt.title}`,`${vt.id}  ${vt.name}`,!0)}else rt.show(vt?"The C++23 Gallery":"Grounds",vt?.name??st?.name??"Gardens",!1);if(y.update(n,!vt,mt),Et+=Y,Et>2&&k&&!b.busy){Et=0;try{localStorage.setItem(xl,JSON.stringify({x:+E.pos.x.toFixed(2),z:+E.pos.z.toFixed(2),yaw:+E.yaw.toFixed(3)}))}catch{}}i.render(e,n)})}function w_(i,t,e){const n=t/i.S,s=e/i.S,r=i.spaceAt(n,s);if(r)return r.kind==="room"?"wood":"stone";const o=i.outdoorAt(n,s);if(o?.id==="forecourt")return"stone";if(o?.id==="garth"){const a=i.level.props.find(l=>l.kind==="lawn"&&l.in==="garth");return a&&n>a.x&&n<a.x+a.w&&s>a.y&&s<a.y+a.h?"grass":"gravel"}return"grass"}function E_(){const i=new nn(500,32,16),t=new In({side:Ie,depthWrite:!1,fog:!1,uniforms:{sunDir:{value:new I(-.55,.66,.5).normalize()}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }",fragmentShader:`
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
      }`}),e=new $t(i,t);return e.frustumCulled=!1,e.renderOrder=-1,e.onBeforeRender=(n,s,r)=>e.position.copy(r.position),e}function oi(i){return i.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}S_().catch(i=>{console.error(i),Sr.textContent=`Sorry, the gallery could not open: ${i.message??i}`});
